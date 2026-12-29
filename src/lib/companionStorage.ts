export type PlaystyleMode = 'story' | 'platinum' | '100%';

interface CompanionState {
  playstyle: PlaystyleMode;
  focusMode: boolean;
  currentLabel: string;
  nextCutoff: string;
  updatedAt: number;
}
type CompanionPatch = Partial<Omit<CompanionState, 'updatedAt'>>;
type BrowserStorageHost = Pick<Window, 'localStorage' | 'addEventListener' | 'removeEventListener'>;

export const COMPANION_STORAGE_KEY = 'ff-guides:companion:ff13-lr';

export const PLAYSTYLES: Record<PlaystyleMode, { label: string; shortLabel: string; description: string }> = {
  story: {
    label: 'Story / Casual · Zero Missables',
    shortLabel: 'Story / Casual',
    description: 'Main quests and Whither Faith count toward progress. Time-window and point-of-no-return warnings still apply.',
  },
  platinum: {
    label: 'Platinum / Trophies',
    shortLabel: 'Platinum / Trophies',
    description: 'Follow the trophy route, aim for 50 side quests for the Extra Day, and finish the six NG+ trophies. Hard Mode is not required.',
  },
  '100%': {
    label: 'True 100%',
    shortLabel: 'True 100%',
    description: 'Track route pickups, every quest branch and garb for your edition, and the Hard Mode NG+ finale across multiple runs.',
  },
};

export function isPlaystyleMode(value: unknown): value is PlaystyleMode {
  return value === 'story' || value === 'platinum' || value === '100%';
}

export const DEFAULT_COMPANION: Readonly<CompanionState> = {
  playstyle: '100%',
  focusMode: false,
  currentLabel: '',
  nextCutoff: '',
  updatedAt: 0,
};

function parseCompanion(raw: string | null): Readonly<CompanionState> {
  if (!raw) return DEFAULT_COMPANION;
  try {
    const value = JSON.parse(raw) as Partial<CompanionState> | null;
    if (!value || typeof value !== 'object') return DEFAULT_COMPANION;
    return {
      playstyle: isPlaystyleMode(value.playstyle) ? value.playstyle : DEFAULT_COMPANION.playstyle,
      focusMode: value.focusMode === true,
      currentLabel: typeof value.currentLabel === 'string' ? value.currentLabel : '',
      nextCutoff: typeof value.nextCutoff === 'string' ? value.nextCutoff : '',
      updatedAt: typeof value.updatedAt === 'number' && Number.isFinite(value.updatedAt) ? value.updatedAt : 0,
    };
  } catch {
    return DEFAULT_COMPANION;
  }
}

// The device-local store deliberately has no dependency on account or progress state.
export function createCompanionStore(getBrowser: () => BrowserStorageHost | undefined) {
  let snapshot: Readonly<CompanionState> | undefined;
  const listeners = new Set<() => void>();

  const read = (area?: Storage) => {
    try {
      const storage = getBrowser()?.localStorage;
      if (storage && (!area || area === storage)) return parseCompanion(storage.getItem(COMPANION_STORAGE_KEY));
    } catch {
      // Keep the in-memory settings if storage is unavailable.
    }
  };
  const getSnapshot = () => (snapshot ??= read() ?? DEFAULT_COMPANION);

  const publish = (next: Readonly<CompanionState>) => {
    snapshot = next;
    for (const notify of listeners) notify();
  };

  const receiveStorage = (event: StorageEvent) => {
    if (event.key !== COMPANION_STORAGE_KEY && event.key !== null) return;
    const next = read(event.storageArea ?? undefined);
    if (next) publish(next);
  };

  const subscribe = (notify: () => void) => {
    const host = getBrowser();
    listeners.add(notify);
    if (listeners.size === 1) {
      host?.addEventListener('storage', receiveStorage);
      const stored = read();
      if (stored && (!snapshot || stored.updatedAt >= snapshot.updatedAt)) snapshot = stored;
    }
    return () => {
      listeners.delete(notify);
      if (listeners.size === 0) host?.removeEventListener('storage', receiveStorage);
    };
  };

  const update = (patch: CompanionPatch) => {
    const previous = getSnapshot();
    const stored = read();
    const base = stored && stored.updatedAt > previous.updatedAt ? stored : previous;
    const next = { ...base, ...patch };
    if (
      next.playstyle === base.playstyle && next.focusMode === base.focusMode &&
      next.currentLabel === base.currentLabel && next.nextCutoff === base.nextCutoff
    ) {
      if (base !== previous) publish(base);
      return;
    }

    next.updatedAt = Math.max(Date.now(), base.updatedAt + 1);
    try {
      getBrowser()?.localStorage.setItem(COMPANION_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // The controls still work for this session when writes are blocked.
    }
    publish(next);
  };

  return { getSnapshot, subscribe, update };
}

export const {
  getSnapshot: getCompanion,
  subscribe: subscribeCompanion,
  update: updateCompanion,
} = createCompanionStore(() => (typeof window === 'undefined' ? undefined : window));
