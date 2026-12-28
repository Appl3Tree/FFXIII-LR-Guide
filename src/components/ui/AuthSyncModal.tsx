import { CircleCheck, Cloud, Download, LogOut, RefreshCw, ShieldCheck } from 'lucide-react';
import {
  useEffect,
  useId,
  useRef,
  useState,
  type FormEvent,
  type KeyboardEvent as ReactKeyboardEvent,
} from 'react';
import { useGuideProgress } from '../../hooks/useGuideProgress';
import { ModalShell } from './ModalShell';

interface AuthSyncModalProps {
  open: boolean;
  onClose: () => void;
  onOpenBackup: () => void;
}

type AuthMode = 'signin' | 'signup' | 'reset';

const AUTH_TABS: readonly { id: AuthMode; label: string }[] = [
  { id: 'signin', label: 'Sign In' },
  { id: 'signup', label: 'Create Account' },
  { id: 'reset', label: 'Reset Password' },
];

const JARGON_PATTERN = /firebase|firestore|localstorage|\buid\b|\bjson\b|vite_|quota|permission-denied|auth\//i;

function sanitizeAuthMessage(err: unknown, fallback: string): string {
  if (err instanceof Error && err.message && !JARGON_PATTERN.test(err.message)) {
    return err.message;
  }
  return fallback;
}

export function AuthSyncModal({ open, onClose, onOpenBackup }: AuthSyncModalProps) {
  const {
    user,
    firebaseEnabled,
    syncStatus,
    syncError,
    ensureAuthReady,
    signInEmail,
    signUpEmail,
    resetPassword,
    signInGoogle,
    signOut,
    retrySync,
    clearSyncError,
  } = useGuideProgress();

  const [mode, setMode] = useState<AuthMode>('signin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [localError, setLocalError] = useState<string | null>(null);
  const [infoMessage, setInfoMessage] = useState<string | null>(null);

  const emailId = useId();
  const passwordId = useId();
  const tabBaseId = useId();
  const panelId = useId();
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    setPassword('');
    setLocalError(null);
    setInfoMessage(null);
    if (!open) return;
    clearSyncError();
    void ensureAuthReady();
  }, [open, ensureAuthReady, clearSyncError]);

  const switchMode = (nextMode: AuthMode) => {
    setMode(nextMode);
    setPassword('');
    setLocalError(null);
    setInfoMessage(null);
  };

  const handleTabKeyDown = (e: ReactKeyboardEvent<HTMLButtonElement>, idx: number) => {
    let nextIdx: number | null = null;
    if (e.key === 'ArrowRight') {
      nextIdx = (idx + 1) % AUTH_TABS.length;
    } else if (e.key === 'ArrowLeft') {
      nextIdx = (idx - 1 + AUTH_TABS.length) % AUTH_TABS.length;
    } else if (e.key === 'Home') {
      nextIdx = 0;
    } else if (e.key === 'End') {
      nextIdx = AUTH_TABS.length - 1;
    }
    if (nextIdx !== null) {
      e.preventDefault();
      const targetTab = AUTH_TABS[nextIdx]!;
      switchMode(targetTab.id);
      tabRefs.current[nextIdx]?.focus();
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLocalError(null);
    setInfoMessage(null);
    const trimmedEmail = email.trim();
    if (!trimmedEmail) {
      setLocalError('Please enter your email address.');
      return;
    }
    if (mode === 'signup' && password.length < 10) {
      setLocalError('Password must be at least 10 characters when creating an account.');
      return;
    }
    if (mode === 'signin' && password.length < 6) {
      setLocalError('Password must be at least 6 characters.');
      return;
    }

    setBusy(true);
    try {
      if (mode === 'signin') {
        await signInEmail(trimmedEmail, password);
        setPassword('');
        onClose();
      } else if (mode === 'signup') {
        await signUpEmail(trimmedEmail, password);
        setPassword('');
        onClose();
      } else {
        await resetPassword(trimmedEmail);
        setInfoMessage('Password reset instructions have been sent if an account matches that email.');
      }
    } catch (err) {
      setLocalError(sanitizeAuthMessage(err, 'Unable to complete sign-in right now.'));
    } finally {
      setBusy(false);
    }
  };

  const handleGoogle = async () => {
    setPassword('');
    setLocalError(null);
    setInfoMessage(null);
    setBusy(true);
    try {
      await signInGoogle();
      onClose();
    } catch (err) {
      setLocalError(sanitizeAuthMessage(err, 'Google sign-in could not be completed.'));
    } finally {
      setBusy(false);
    }
  };

  const handleSignOut = async () => {
    setLocalError(null);
    setBusy(true);
    try {
      await signOut();
      setEmail('');
      setPassword('');
    } catch (err) {
      setLocalError(sanitizeAuthMessage(err, 'Could not sign out right now. Please try again.'));
    } finally {
      setBusy(false);
    }
  };

  const handleRetrySync = async () => {
    setLocalError(null);
    setBusy(true);
    try {
      await retrySync();
    } catch (err) {
      setLocalError(
        sanitizeAuthMessage(
          err,
          'Could not sync right now. Your progress remains saved on this device.',
        ),
      );
    } finally {
      setBusy(false);
    }
  };

  const displayError =
    localError ??
    (syncError && !JARGON_PATTERN.test(syncError)
      ? syncError
      : syncError
        ? 'Could not sync right now. Your progress remains saved on this device.'
        : null);

  const statusText = (() => {
    switch (syncStatus) {
      case 'saved':
        return 'All checklist progress and notes are synced.';
      case 'saving':
        return 'Saving recent changes…';
      case 'loading-cloud':
        return 'Loading your saved cloud progress…';
      case 'conflict':
        return 'Different progress was found on this device and in your cloud save.';
      case 'error':
        return 'Could not reach cloud sync. Changes remain safely saved on this device.';
      case 'signed-out':
        return 'Signed out — progress is saved automatically on this device.';
      default:
        return 'Progress is saved automatically on this device.';
    }
  })();

  return (
    <ModalShell
      open={open}
      onClose={onClose}
      title="Save & Sync"
      subtitle="Keep your 100% checklist, scratchpad notes, and preferences safe across devices."
    >
      <div className="space-y-4">
        {!firebaseEnabled ? (
          <div className="callout-brass p-4 space-y-3">
            <div className="flex items-start gap-2.5">
              <ShieldCheck
                className="w-5 h-5 text-[var(--accent-brass-strong)] shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <div className="space-y-1.5 text-sm text-[var(--text-secondary)]">
                <p className="font-semibold text-[var(--text-primary)]">
                  Automatic Device Saving Active
                </p>
                <p>
                  Every checked quest, Last One kill, and day note is saved automatically on this
                  device. Cloud account sync is not enabled on this edition, so you can use Backup
                  &amp; Restore anytime to export a backup file or transfer your save to another
                  device.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenBackup();
              }}
              className="lr-touch-target lr-bevel-cta w-full px-4 py-2.5 text-sm"
            >
              <Download className="w-4 h-4" aria-hidden="true" />
              <span>Open Backup &amp; Restore</span>
            </button>
          </div>
        ) : user ? (
          <div className="space-y-4">
            <div className="lr-plate-inset p-4 space-y-2">
              <div className="flex items-center gap-2 text-sm font-semibold text-[var(--text-primary)]">
                <CircleCheck className="w-4 h-4 text-[var(--accent-emerald)]" aria-hidden="true" />
                <span>Signed in as {user.email ?? 'Account holder'}</span>
              </div>
              <p className="text-xs text-[var(--text-secondary)]">{statusText}</p>
            </div>

            {displayError && (
              <div role="alert" className="callout-crimson p-3 text-sm text-[var(--text-primary)]">
                {displayError}
              </div>
            )}

            <div className="flex flex-wrap gap-2.5">
              <button
                type="button"
                disabled={busy}
                onClick={() => void handleRetrySync()}
                className="lr-touch-target inline-flex items-center gap-2 px-3.5 py-2 text-xs font-clock font-bold uppercase tracking-wider lr-btn-ghost disabled:opacity-60"
              >
                <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Sync Now</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenBackup();
                }}
                className="lr-touch-target inline-flex items-center gap-2 px-3.5 py-2 text-xs font-clock font-bold uppercase tracking-wider lr-btn-ghost"
              >
                <Download className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Backup &amp; Restore</span>
              </button>

              <button
                type="button"
                disabled={busy}
                onClick={() => void handleSignOut()}
                className="lr-touch-target inline-flex items-center gap-2 px-3.5 py-2 text-xs font-clock font-bold uppercase tracking-wider lr-btn-ghost ml-auto disabled:opacity-60"
              >
                <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Sign Out</span>
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-xs text-[var(--text-secondary)] lr-plate-inset p-3">
              <Cloud className="w-4 h-4 text-[var(--accent-brass-strong)] shrink-0" aria-hidden="true" />
              <span>{statusText}</span>
            </div>

            <div className="grid grid-cols-3 gap-1.5" role="tablist" aria-label="Account options">
              {AUTH_TABS.map((tab, idx) => {
                const isSelected = mode === tab.id;
                return (
                  <button
                    key={tab.id}
                    ref={(el) => {
                      tabRefs.current[idx] = el;
                    }}
                    id={`${tabBaseId}-${tab.id}`}
                    type="button"
                    role="tab"
                    tabIndex={isSelected ? 0 : -1}
                    aria-selected={isSelected}
                    aria-controls={panelId}
                    onClick={() => switchMode(tab.id)}
                    onKeyDown={(e) => handleTabKeyDown(e, idx)}
                    className={`lr-touch-target px-2 py-2 text-xs font-clock font-bold uppercase tracking-wider ${
                      isSelected ? 'lr-btn-active' : 'lr-btn-ghost'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <div
              id={panelId}
              role="tabpanel"
              aria-labelledby={`${tabBaseId}-${mode}`}
              className="space-y-4"
            >
              {displayError && (
                <div role="alert" className="callout-crimson p-3 text-sm text-[var(--text-primary)]">
                  {displayError}
                </div>
              )}

              {infoMessage && (
                <div role="status" className="callout-brass p-3 text-sm text-[var(--text-primary)]">
                  {infoMessage}
                </div>
              )}

              <form onSubmit={(e) => void handleSubmit(e)} className="space-y-3">
                <div>
                  <label
                    htmlFor={emailId}
                    className="block text-xs font-clock font-bold uppercase tracking-wider text-[var(--text-secondary)] mb-1"
                  >
                    Email Address
                  </label>
                  <input
                    id={emailId}
                    type="email"
                    autoComplete="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-3 py-2 text-base sm:text-sm lr-control"
                  />
                </div>

                {mode !== 'reset' && (
                  <div>
                    <label
                      htmlFor={passwordId}
                      className="block text-xs font-clock font-bold uppercase tracking-wider text-[var(--text-secondary)] mb-1"
                    >
                      Password
                    </label>
                    <input
                      id={passwordId}
                      type="password"
                      autoComplete={mode === 'signup' ? 'new-password' : 'current-password'}
                      required
                      minLength={mode === 'signup' ? 10 : 6}
                      maxLength={128}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full px-3 py-2 text-base sm:text-sm lr-control"
                    />
                  </div>
                )}

                <button
                  type="submit"
                  disabled={busy}
                  className="lr-touch-target lr-bevel-cta w-full px-4 py-2.5 text-sm disabled:opacity-60"
                >
                  {busy
                    ? 'Please wait…'
                    : mode === 'signin'
                      ? 'Sign In & Sync'
                      : mode === 'signup'
                        ? 'Create Account'
                        : 'Send Reset Link'}
                </button>
              </form>

              {mode !== 'reset' && (
                <button
                  type="button"
                  disabled={busy}
                  onClick={() => void handleGoogle()}
                  className="lr-touch-target w-full px-4 py-2.5 text-xs font-clock font-bold uppercase tracking-wider lr-btn-ghost disabled:opacity-60"
                >
                  Continue with Google
                </button>
              )}
            </div>

            <div className="pt-2 border-t border-[var(--border-subtle)] flex items-center justify-between gap-2">
              <span className="text-xs text-[var(--text-muted)]">Prefer an offline file?</span>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenBackup();
                }}
                className="lr-touch-target inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-clock font-bold uppercase tracking-wider lr-btn-ghost"
              >
                <Download className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Backup &amp; Restore</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </ModalShell>
  );
}
