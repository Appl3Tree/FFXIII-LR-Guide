import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import type { User } from 'firebase/auth';
import type { FirebaseServices } from '../lib/firebase';
import { firebaseEnabled, GUIDE_SLUG } from '../lib/firebaseConfig';
import {
  createDefaultState,
  getLocalStorageKey,
  hashPersistedState,
  isPlainRecord,
  isSafeStorageKey,
  LOCAL_STORAGE_KEY,
  MAX_CHECKED_KEYS,
  MAX_NOTE_KEYS,
  MAX_NOTE_LENGTH,
  parseAndValidateBackupJson,
  parsePersistedState,
  sanitizePreferences,
  serializeBackupJson,
} from '../lib/storage';
import {
  GuideSyncEngine,
  type CloudSyncAdapter,
  type ConditionalWriteResult,
  type SyncMeta,
} from '../lib/syncEngine';
import type {
  GuidePersistedState,
  GuidePreferences,
  SyncConflict,
  SyncStatus,
} from '../types/guide';

const SYNC_DEBOUNCE_MS = 900;
const AUTH_HINT_KEY = 'ff13-lrGuide.authHint';
const THEME_MIRROR_KEY = 'ff13-lrGuide.theme';

class UserFacingAuthError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'UserFacingAuthError';
  }
}

export interface GuideProgressContextValue {
  state: GuidePersistedState;
  user: User | null;
  firebaseEnabled: boolean;
  syncStatus: SyncStatus;
  syncError: string | null;
  conflict: SyncConflict | null;
  isChecked: (id: string) => boolean;
  toggleChecked: (id: string) => void;
  setCheckedMany: (ids: string[], value: boolean) => void;
  setNote: (key: string, text: string, generation: number) => void;
  updatePreferences: (patch: Partial<GuidePreferences>) => void;
  resetProgress: (generation: number) => void;
  exportBackup: () => string;
  getAuthGeneration: () => number;
  importBackup: (rawJson: string, generation: number) => { checkedCount: number; notesCount: number };
  ensureAuthReady: () => Promise<void>;
  signInEmail: (email: string, password: string) => Promise<void>;
  signUpEmail: (email: string, password: string) => Promise<void>;
  resetPassword: (email: string) => Promise<void>;
  signInGoogle: () => Promise<void>;
  signOut: () => Promise<void>;
  retrySync: () => Promise<void>;
  resolveConflict: (choice: 'local' | 'cloud' | 'merge') => Promise<void>;
  clearSyncError: () => void;
}

const GuideProgressContext = createContext<GuideProgressContextValue | null>(null);

function readScopedLocalState(uid: string | null): GuidePersistedState {
  if (typeof window === 'undefined') return createDefaultState();
  try {
    const raw = window.localStorage.getItem(getLocalStorageKey(uid));
    if (raw) return parsePersistedState(JSON.parse(raw));
    if (uid === null) {
      const legacy = window.localStorage.getItem(LOCAL_STORAGE_KEY);
      if (legacy) return parsePersistedState(JSON.parse(legacy));
    }
    return createDefaultState();
  } catch {
    return createDefaultState();
  }
}

function hasScopedLocalRecord(uid: string | null): boolean {
  if (typeof window === 'undefined') return false;
  try {
    if (window.localStorage.getItem(getLocalStorageKey(uid)) !== null) return true;
    if (uid === null) {
      return window.localStorage.getItem(LOCAL_STORAGE_KEY) !== null;
    }
    return false;
  } catch {
    return false;
  }
}

function writeScopedLocalState(uid: string | null, next: GuidePersistedState): boolean {
  if (typeof window === 'undefined') return true;
  try {
    window.localStorage.setItem(getLocalStorageKey(uid), JSON.stringify(next));
    return true;
  } catch {
    return false;
  }
}

function clearScopedLocalState(uid: string | null): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.removeItem(getLocalStorageKey(uid));
    if (uid === null) {
      window.localStorage.removeItem(LOCAL_STORAGE_KEY);
    }
  } catch {
    // Ignore storage removal errors
  }
}

function getSyncMetaStorageKey(uid: string): string {
  return `${LOCAL_STORAGE_KEY}:meta:uid:${uid}`;
}

function readScopedSyncMeta(uid: string): SyncMeta | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(getSyncMetaStorageKey(uid));
    if (!raw) return null;
    const parsed: unknown = JSON.parse(raw);
    if (!isPlainRecord(parsed)) return null;
    const lastSyncedCloudHash =
      typeof parsed.lastSyncedCloudHash === 'string'
        ? parsed.lastSyncedCloudHash
        : parsed.lastSyncedCloudHash === null
          ? null
          : undefined;
    if (lastSyncedCloudHash === undefined) return null;
    const lastSyncedBase =
      parsed.lastSyncedBase === null || parsed.lastSyncedBase === undefined
        ? null
        : parsePersistedState(parsed.lastSyncedBase);
    return { lastSyncedCloudHash, lastSyncedBase };
  } catch {
    return null;
  }
}

function writeScopedSyncMeta(uid: string, meta: SyncMeta): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(getSyncMetaStorageKey(uid), JSON.stringify(meta));
  } catch {
    // Non-fatal; state write handles browser storage warnings
  }
}

function hasAuthHint(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    return window.localStorage.getItem(AUTH_HINT_KEY) === '1';
  } catch {
    return false;
  }
}

function setAuthHint(signedIn: boolean): void {
  if (typeof window === 'undefined') return;
  try {
    if (signedIn) window.localStorage.setItem(AUTH_HINT_KEY, '1');
    else window.localStorage.removeItem(AUTH_HINT_KEY);
  } catch {
    // Ignore storage errors
  }
}

function formatAuthError(err: unknown): string {
  if (err instanceof UserFacingAuthError) {
    return err.message;
  }
  if (typeof err === 'object' && err !== null && 'code' in err) {
    const code = String(err.code ?? '');
    switch (code) {
      case 'auth/popup-blocked':
        return 'Sign-in popup was blocked. Allow popups or use Email/Password sign-in.';
      case 'auth/popup-closed-by-user':
      case 'auth/cancelled-popup-request':
        return 'Google sign-in popup was closed before completing.';
      case 'auth/invalid-credential':
      case 'auth/wrong-password':
      case 'auth/user-not-found':
        return 'Invalid email or password.';
      case 'auth/email-already-in-use':
        return 'Unable to complete registration with that email. Try signing in or resetting your password.';
      case 'auth/weak-password':
        return 'Please choose a stronger password (at least 10 characters).';
      case 'auth/invalid-email':
        return 'Please enter a valid email address.';
      case 'auth/too-many-requests':
        return 'Too many attempts. Please wait before trying again.';
      case 'auth/network-request-failed':
        return 'Could not connect right now. Check your internet connection and try again.';
      default:
        return 'Could not complete sign-in. Please try again.';
    }
  }
  return 'Could not complete sign-in. Please try again.';
}

async function loadFirebaseServices(): Promise<FirebaseServices | null> {
  if (!firebaseEnabled) return null;
  // Lazy code-split: guests without an auth hint never download or initialize Firebase SDKs.
  const mod = await import('../lib/firebase');
  return mod.getFirebaseServices();
}

export function GuideProgressProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<GuidePersistedState>(() => readScopedLocalState(null));
  const [user, setUser] = useState<User | null>(null);
  const [syncStatus, setSyncStatus] = useState<SyncStatus>(
    firebaseEnabled ? 'signed-out' : 'local-only',
  );
  const [syncError, setSyncError] = useState<string | null>(null);
  const [conflict, setConflict] = useState<SyncConflict | null>(null);

  const latestStateRef = useRef<GuidePersistedState>(state);
  const lastExternalHashRef = useRef<string | null>(null);
  const servicesRef = useRef<FirebaseServices | null>(null);
  const authReadyPromiseRef = useRef<Promise<FirebaseServices | null> | null>(null);
  const authUnsubRef = useRef<(() => void) | null>(null);
  const disposedRef = useRef(false);
  const debounceTimerRef = useRef<number | null>(null);
  const engineRef = useRef<GuideSyncEngine | null>(null);

  if (!engineRef.current) {
    const adapter: CloudSyncAdapter = {
      readCloud: async (uid: string) => {
        const svc = servicesRef.current ?? (await loadFirebaseServices());
        if (!svc || !firebaseEnabled) return null;
        servicesRef.current = svc;
        const ref = svc.doc(svc.db, 'users', uid, 'guides', GUIDE_SLUG);
        const snap = await svc.getDoc(ref);
        if (!snap.exists()) return null;
        return parsePersistedState(snap.data());
      },
      writeCloudConditional: async (
        uid: string,
        nextState: GuidePersistedState,
        expectedRemoteHash: string | null,
      ): Promise<ConditionalWriteResult> => {
        const svc = servicesRef.current ?? (await loadFirebaseServices());
        if (!svc || !firebaseEnabled) {
          throw new Error('Cloud sync is not available right now.');
        }
        servicesRef.current = svc;
        const ref = svc.doc(svc.db, 'users', uid, 'guides', GUIDE_SLUG);
        const sanitizedNext = parsePersistedState(nextState);
        const nextHash = hashPersistedState(sanitizedNext);

        return svc.runTransaction(svc.db, async (tx) => {
          const snap = await tx.get(ref);
          const remoteState = snap.exists() ? parsePersistedState(snap.data()) : null;
          const remoteHash = remoteState ? hashPersistedState(remoteState) : null;

          if (remoteHash === nextHash) {
            return { status: 'saved', hash: nextHash };
          }
          if (remoteHash !== expectedRemoteHash) {
            return {
              status: 'conflict',
              remoteState: remoteState ?? createDefaultState(),
              remoteHash,
            };
          }

          tx.set(ref, {
            checked: sanitizedNext.checked,
            notes: sanitizedNext.notes,
            preferences: sanitizedNext.preferences,
            guideSlug: GUIDE_SLUG,
            schemaVersion: 2,
            updatedAt: svc.serverTimestamp(),
          });
          return { status: 'saved', hash: nextHash };
        });
      },
      readLocal: readScopedLocalState,
      hasLocalRecord: hasScopedLocalRecord,
      writeLocal: writeScopedLocalState,
      clearLocal: clearScopedLocalState,
      readSyncMeta: readScopedSyncMeta,
      writeSyncMeta: writeScopedSyncMeta,
    };

    engineRef.current = new GuideSyncEngine(state, adapter, {
      onStateChange: (next) => {
        latestStateRef.current = next;
        setState(next);
      },
      onStatusChange: setSyncStatus,
      onErrorChange: setSyncError,
      onConflictChange: setConflict,
    });
  }

  const applyUserMutation = useCallback(
    (updater: (prev: GuidePersistedState) => GuidePersistedState) => {
      const prev = latestStateRef.current;
      const next = updater(prev);
      if (next === prev) return;
      lastExternalHashRef.current = null;
      latestStateRef.current = next;
      engineRef.current!.setLocalState(next, true);
      setState(next);
    },
    [],
  );

  const attachAuthListener = useCallback((svc: FirebaseServices): FirebaseServices => {
    servicesRef.current = svc;
    if (!authUnsubRef.current && !disposedRef.current) {
      const engine = engineRef.current!;
      authUnsubRef.current = svc.onAuthStateChanged(svc.auth, async (nextUser) => {
        if (disposedRef.current) return;
        if (debounceTimerRef.current !== null) {
          window.clearTimeout(debounceTimerRef.current);
          debounceTimerRef.current = null;
        }
        setAuthHint(Boolean(nextUser));
        setUser(nextUser);
        await engine.handleAuthChange(nextUser?.uid ?? null);
      });
    }
    return svc;
  }, []);

  const ensureServices = useCallback((): Promise<FirebaseServices | null> => {
    if (!firebaseEnabled) return Promise.resolve(null);
    if (servicesRef.current) {
      return Promise.resolve(attachAuthListener(servicesRef.current));
    }
    if (authReadyPromiseRef.current) return authReadyPromiseRef.current;

    const promise = loadFirebaseServices()
      .then((svc) => {
        if (disposedRef.current || !svc) {
          authReadyPromiseRef.current = null;
          return null;
        }
        return attachAuthListener(svc);
      })
      .catch((err) => {
        authReadyPromiseRef.current = null;
        throw err;
      });

    authReadyPromiseRef.current = promise;
    return promise;
  }, [attachAuthListener]);

  const ensureAuthReady = useCallback(async (): Promise<void> => {
    await ensureServices();
  }, [ensureServices]);

  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key === AUTH_HINT_KEY) {
        if (e.newValue === '1' && firebaseEnabled) {
          void ensureServices();
        }
        return;
      }
      const activeUid = engineRef.current?.getActiveUid() ?? null;
      if (activeUid && e.key === getSyncMetaStorageKey(activeUid) && e.newValue) {
        const meta = readScopedSyncMeta(activeUid);
        if (meta) {
          engineRef.current?.applyExternalSyncMeta(activeUid, meta);
        }
        return;
      }
      const persistUid = engineRef.current?.getPersistUid() ?? null;
      if (e.key !== getLocalStorageKey(persistUid) || !e.newValue) return;
      try {
        const external = parsePersistedState(JSON.parse(e.newValue));
        const extHash = hashPersistedState(external);
        if (extHash !== hashPersistedState(latestStateRef.current)) {
          lastExternalHashRef.current = extHash;
          latestStateRef.current = external;
          engineRef.current?.applyExternalStorageState(external);
          setState(external);
        }
      } catch {
        // Ignore corrupted cross-tab value
      }
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, [ensureServices]);

  useEffect(() => {
    const root = document.documentElement;
    const nextTheme = state.preferences.theme === 'light' ? 'light' : 'dark';
    if (nextTheme === 'dark') root.classList.add('dark');
    else root.classList.remove('dark');
    root.style.colorScheme = nextTheme;
    try {
      window.localStorage.setItem(THEME_MIRROR_KEY, nextTheme);
    } catch {
      // Ignore storage errors
    }
  }, [state.preferences.theme]);

  const triggerBestEffortFlush = useCallback((): void => {
    if (debounceTimerRef.current !== null) {
      window.clearTimeout(debounceTimerRef.current);
      debounceTimerRef.current = null;
    }
    const engine = engineRef.current;
    if (!engine || !firebaseEnabled || !engine.isCloudReady()) return;
    if (hashPersistedState(latestStateRef.current) === engine.getLastSyncedHash()) return;
    void engine.drainCloudWrites();
  }, []);

  useEffect(() => {
    disposedRef.current = false;
    const engine = engineRef.current!;
    if (firebaseEnabled && hasAuthHint()) {
      void ensureServices();
    }

    return () => {
      disposedRef.current = true;
      engine.dispose();
      authUnsubRef.current?.();
      authUnsubRef.current = null;
      authReadyPromiseRef.current = null;
    };
  }, [ensureServices]);

  useEffect(() => {
    const engine = engineRef.current;
    if (
      !firebaseEnabled ||
      !user ||
      !engine ||
      !engine.isCloudReady() ||
      conflict ||
      syncStatus === 'error'
    ) {
      return;
    }
    if (debounceTimerRef.current !== null) window.clearTimeout(debounceTimerRef.current);
    debounceTimerRef.current = window.setTimeout(() => {
      debounceTimerRef.current = null;
      const hash = hashPersistedState(latestStateRef.current);
      if (hash === engine.getLastSyncedHash() || hash === lastExternalHashRef.current) return;
      void engine.drainCloudWrites();
    }, SYNC_DEBOUNCE_MS);
    return () => {
      if (debounceTimerRef.current !== null) {
        window.clearTimeout(debounceTimerRef.current);
        debounceTimerRef.current = null;
      }
    };
  }, [state, user, conflict, syncStatus]);

  useEffect(() => {
    const handleFlush = () => triggerBestEffortFlush();
    const handleVisibility = () => {
      if (document.visibilityState === 'hidden') triggerBestEffortFlush();
    };
    const handleOnline = () => {
      if (firebaseEnabled) void engineRef.current?.retrySync();
    };
    window.addEventListener('pagehide', handleFlush);
    window.addEventListener('online', handleOnline);
    document.addEventListener('visibilitychange', handleVisibility);
    return () => {
      window.removeEventListener('pagehide', handleFlush);
      window.removeEventListener('online', handleOnline);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, [triggerBestEffortFlush]);

  const isChecked = useCallback(
    (id: string) => Object.prototype.hasOwnProperty.call(state.checked, id),
    [state.checked],
  );

  const toggleChecked = useCallback(
    (id: string) => {
      if (!isSafeStorageKey(id)) return;
      applyUserMutation((prev) => {
        const nextChecked = { ...prev.checked };
        if (Object.prototype.hasOwnProperty.call(nextChecked, id)) {
          delete nextChecked[id];
        } else {
          if (Object.keys(nextChecked).length >= MAX_CHECKED_KEYS) return prev;
          nextChecked[id] = true;
        }
        return { ...prev, checked: nextChecked };
      });
    },
    [applyUserMutation],
  );

  const setCheckedMany = useCallback(
    (ids: string[], value: boolean) => {
      applyUserMutation((prev) => {
        const nextChecked = { ...prev.checked };
        let count = Object.keys(nextChecked).length;
        for (const id of ids) {
          if (!isSafeStorageKey(id)) continue;
          const exists = Object.prototype.hasOwnProperty.call(nextChecked, id);
          if (value && !exists) {
            if (count >= MAX_CHECKED_KEYS) break;
            nextChecked[id] = true;
            count += 1;
          } else if (!value && exists) {
            delete nextChecked[id];
            count -= 1;
          }
        }
        return { ...prev, checked: nextChecked };
      });
    },
    [applyUserMutation],
  );

  const setNote = useCallback(
    (key: string, text: string, generation: number) => {
      if (generation !== engineRef.current!.getAuthGeneration() || !isSafeStorageKey(key)) return;
      applyUserMutation((prev) => {
        const nextNotes = { ...prev.notes };
        if (text.trim().length === 0) {
          delete nextNotes[key];
        } else {
          if (
            !Object.prototype.hasOwnProperty.call(nextNotes, key) &&
            Object.keys(nextNotes).length >= MAX_NOTE_KEYS
          ) {
            return prev;
          }
          nextNotes[key] = text.slice(0, MAX_NOTE_LENGTH);
        }
        return { ...prev, notes: nextNotes };
      });
    },
    [applyUserMutation],
  );

  const updatePreferences = useCallback(
    (patch: Partial<GuidePreferences>) => {
      applyUserMutation((prev) => ({
        ...prev,
        preferences: sanitizePreferences({ ...prev.preferences, ...patch }),
      }));
    },
    [applyUserMutation],
  );

  const resetProgress = useCallback(
    (generation: number) => {
      if (!engineRef.current!.canImportBackup(generation)) {
        throw new Error('Your sign-in changed while this window was open. No progress was cleared.');
      }
      applyUserMutation((prev) => {
        const preferences = { ...prev.preferences };
        delete preferences.reviewedCutoffs;
        delete preferences.routeBookmark;
        return { checked: {}, notes: {}, preferences };
      });
    },
    [applyUserMutation],
  );

  const exportBackup = useCallback(
    () => serializeBackupJson(latestStateRef.current, GUIDE_SLUG),
    [],
  );

  const getAuthGeneration = useCallback(() => engineRef.current!.getAuthGeneration(), []);

  const importBackup = useCallback(
    (rawJson: string, generation: number) => {
      if (!engineRef.current!.canImportBackup(generation)) {
        throw new Error(
          'Your sign-in changed while this window was open. Reopen Backup and choose the file again.',
        );
      }
      const validated = parseAndValidateBackupJson(rawJson, GUIDE_SLUG);
      applyUserMutation(() => validated);
      return {
        checkedCount: Object.keys(validated.checked).length,
        notesCount: Object.keys(validated.notes).length,
      };
    },
    [applyUserMutation],
  );

  const signInEmail = useCallback(
    async (email: string, password: string) => {
      const svc = await ensureServices();
      if (!svc) throw new UserFacingAuthError('Cloud sign-in is not available right now.');
      setSyncError(null);
      try {
        await svc.signInWithEmailAndPassword(svc.auth, email.trim(), password);
        setAuthHint(true);
      } catch (err) {
        const msg = formatAuthError(err);
        setSyncError(msg);
        throw new Error(msg);
      }
    },
    [ensureServices],
  );

  const signUpEmail = useCallback(
    async (email: string, password: string) => {
      const svc = await ensureServices();
      if (!svc) throw new UserFacingAuthError('Cloud sign-in is not available right now.');
      setSyncError(null);
      try {
        await svc.createUserWithEmailAndPassword(svc.auth, email.trim(), password);
        setAuthHint(true);
      } catch (err) {
        const msg = formatAuthError(err);
        setSyncError(msg);
        throw new Error(msg);
      }
    },
    [ensureServices],
  );

  const resetPassword = useCallback(
    async (email: string) => {
      const svc = await ensureServices();
      if (!svc) throw new UserFacingAuthError('Cloud sign-in is not available right now.');
      setSyncError(null);
      try {
        await svc.sendPasswordResetEmail(svc.auth, email.trim());
      } catch (err) {
        if (typeof err === 'object' && err !== null && 'code' in err && err.code === 'auth/user-not-found') {
          return;
        }
        const msg = formatAuthError(err);
        setSyncError(msg);
        throw new Error(msg);
      }
    },
    [ensureServices],
  );

  const signInGoogle = useCallback(async () => {
    const svc = await ensureServices();
    if (!svc) throw new Error('Cloud sign-in is not available right now.');
    setSyncError(null);
    try {
      await svc.signInWithPopup(svc.auth, svc.googleProvider);
      setAuthHint(true);
    } catch (err) {
      const msg = formatAuthError(err);
      setSyncError(msg);
      throw new Error(msg);
    }
  }, [ensureServices]);

  const signOut = useCallback(async () => {
    const svc = await ensureServices();
    if (!svc) return;
    if (debounceTimerRef.current !== null) {
      window.clearTimeout(debounceTimerRef.current);
      debounceTimerRef.current = null;
    }
    const engine = engineRef.current;
    const persistUid = engine?.getPersistUid() ?? null;
    writeScopedLocalState(persistUid, latestStateRef.current);
    if (
      engine &&
      engine.isCloudReady() &&
      (typeof navigator === 'undefined' || navigator.onLine !== false) &&
      hashPersistedState(latestStateRef.current) !== engine.getLastSyncedHash()
    ) {
      let timerId: number | null = null;
      const deadline = new Promise<void>((resolve) => {
        timerId = window.setTimeout(resolve, 2500);
      });
      try {
        await Promise.race([engine.drainCloudWrites(), deadline]);
      } finally {
        if (timerId !== null) window.clearTimeout(timerId);
      }
    }
    if (
      persistUid !== null &&
      engine?.isCloudReady() &&
      hashPersistedState(latestStateRef.current) === engine.getLastSyncedHash()
    ) {
      clearScopedLocalState(persistUid);
      try {
        if (typeof window !== 'undefined') {
          window.localStorage.removeItem(getSyncMetaStorageKey(persistUid));
        }
      } catch {
        // Ignore storage removal errors
      }
    }
    setAuthHint(false);
    await svc.signOut(svc.auth);
  }, [ensureServices]);

  const retrySync = useCallback(async () => {
    if (!firebaseEnabled) return;
    await engineRef.current?.retrySync();
  }, []);

  const resolveConflict = useCallback(async (choice: 'local' | 'cloud' | 'merge') => {
    await engineRef.current?.resolveConflict(choice);
  }, []);

  const clearSyncError = useCallback(() => setSyncError(null), []);

  const value = useMemo<GuideProgressContextValue>(
    () => ({
      state,
      user,
      firebaseEnabled,
      syncStatus,
      syncError,
      conflict,
      isChecked,
      toggleChecked,
      setCheckedMany,
      setNote,
      updatePreferences,
      resetProgress,
      exportBackup,
      getAuthGeneration,
      importBackup,
      ensureAuthReady,
      signInEmail,
      signUpEmail,
      resetPassword,
      signInGoogle,
      signOut,
      retrySync,
      resolveConflict,
      clearSyncError,
    }),
    [
      state,
      user,
      syncStatus,
      syncError,
      conflict,
      isChecked,
      toggleChecked,
      setCheckedMany,
      setNote,
      updatePreferences,
      resetProgress,
      exportBackup,
      getAuthGeneration,
      importBackup,
      ensureAuthReady,
      signInEmail,
      signUpEmail,
      resetPassword,
      signInGoogle,
      signOut,
      retrySync,
      resolveConflict,
      clearSyncError,
    ],
  );

  return (
    <GuideProgressContext.Provider value={value}>
      {children}
    </GuideProgressContext.Provider>
  );
}

export function useGuideProgress(): GuideProgressContextValue {
  const ctx = useContext(GuideProgressContext);
  if (!ctx) throw new Error('useGuideProgress must be used inside GuideProgressProvider');
  return ctx;
}
