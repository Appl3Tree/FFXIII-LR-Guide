import type {
  GuidePersistedState,
  GuidePlatform,
  GuidePreferences,
  ScopeTag,
  SyncConflict,
} from '../types/guide';

export const LOCAL_STORAGE_KEY = 'ff13-lrGuide.state.v2';
export const EXPORT_FORMAT_ID = 'ff-perfect-guide-backup-v2';
export const MAX_IMPORT_BYTES = 1_048_576;
export const MAX_CHECKED_KEYS = 5_000;
export const MAX_NOTE_KEYS = 500;
export const MAX_NOTE_LENGTH = 4_000;
export const MAX_KEY_LENGTH = 160;
export const MAX_REVIEWED_CUTOFFS = 60;
export const MIN_ACTIVE_DAY = 0;
export const MAX_ACTIVE_DAY = 14;
export const ROUTE_BOOKMARK_PATTERN = /^day-(?:0|[1-9]|1[0-4]):[a-z0-9-]{1,80}$/;

const FORBIDDEN_KEYS: readonly string[] = ['__proto__', 'constructor', 'prototype'];
const OBJECT_PROTO_KEYS_LOWER: Record<string, true> = Object.create(null);
for (const protoKey of Object.getOwnPropertyNames(Object.prototype)) {
  OBJECT_PROTO_KEYS_LOWER[protoKey.toLowerCase()] = true;
}
const VALID_SCOPES: Record<ScopeTag, true> = {
  base: true,
  missable: true,
  postgame: true,
  dlc: true,
  'ng-plus': true,
  'platform-specific': true,
};

export const DEFAULT_PREFERENCES: GuidePreferences = {
  spoilerSafe: true,
  theme: 'dark',
  activeDay: 1,
  hideCompleted: false,
  activeScopes: ['base', 'missable', 'postgame', 'dlc', 'ng-plus', 'platform-specific'],
};

export function isValidActiveDay(value: unknown): value is number {
  return (
    typeof value === 'number' &&
    Number.isInteger(value) &&
    value >= MIN_ACTIVE_DAY &&
    value <= MAX_ACTIVE_DAY
  );
}

export function parseRouteBookmark(
  bookmark: string,
): { day: number; blockId: string } | undefined {
  if (!ROUTE_BOOKMARK_PATTERN.test(bookmark)) return undefined;
  const colonIdx = bookmark.indexOf(':');
  const day = Number(bookmark.slice(4, colonIdx));
  const blockId = bookmark.slice(colonIdx + 1);
  if (!isValidActiveDay(day)) return undefined;
  return { day, blockId };
}

export function getLocalStorageKey(uid: string | null): string {
  return uid ? `${LOCAL_STORAGE_KEY}:uid:${uid}` : `${LOCAL_STORAGE_KEY}:guest`;
}

export function createDefaultState(): GuidePersistedState {
  return {
    checked: {},
    notes: {},
    preferences: {
      ...DEFAULT_PREFERENCES,
      activeScopes: [...DEFAULT_PREFERENCES.activeScopes],
    },
  };
}

export function isPlainRecord(value: unknown): value is Record<string, unknown> {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) {
    return false;
  }
  const proto = Object.getPrototypeOf(value);
  return proto === Object.prototype || proto === null;
}

const SAFE_STORAGE_KEY_PATTERN = /^[a-z0-9][a-z0-9_-]{0,159}$/i;

export function isSafeStorageKey(key: string): boolean {
  if (typeof key !== 'string' || key.length === 0 || key.length > MAX_KEY_LENGTH) {
    return false;
  }
  if (!SAFE_STORAGE_KEY_PATTERN.test(key)) {
    return false;
  }
  const lower = key.toLowerCase();
  return (
    !FORBIDDEN_KEYS.includes(lower) &&
    !OBJECT_PROTO_KEYS_LOWER[lower] &&
    !(key in Object.prototype) &&
    !/^__.*__$/.test(key)
  );
}

function findDisallowedKey(record: Record<string, unknown>): string | null {
  for (const forbidden of FORBIDDEN_KEYS) {
    if (Object.prototype.hasOwnProperty.call(record, forbidden)) {
      return forbidden;
    }
  }
  for (const key of Object.keys(record)) {
    if (FORBIDDEN_KEYS.includes(key.toLowerCase())) {
      return key;
    }
  }
  return null;
}

export function sanitizeCheckedMap(input: unknown): Record<string, true> {
  const result: Record<string, true> = {};
  let count = 0;
  if (Array.isArray(input)) {
    for (const item of input) {
      if (typeof item === 'string' && isSafeStorageKey(item)) {
        if (!Object.prototype.hasOwnProperty.call(result, item)) {
          if (count >= MAX_CHECKED_KEYS) break;
          result[item] = true;
          count += 1;
        }
      }
    }
    return result;
  }
  if (!isPlainRecord(input)) return result;
  for (const [key, val] of Object.entries(input)) {
    if (!isSafeStorageKey(key) || val !== true) continue;
    if (!Object.prototype.hasOwnProperty.call(result, key)) {
      if (count >= MAX_CHECKED_KEYS) break;
      result[key] = true;
      count += 1;
    }
  }
  return result;
}

export function sanitizeNotesMap(input: unknown): Record<string, string> {
  const result: Record<string, string> = {};
  let count = 0;
  if (!isPlainRecord(input)) return result;
  for (const [key, val] of Object.entries(input)) {
    if (!isSafeStorageKey(key) || typeof val !== 'string') continue;
    const trimmed = val.slice(0, MAX_NOTE_LENGTH);
    if (trimmed.trim().length > 0) {
      if (!Object.prototype.hasOwnProperty.call(result, key)) {
        if (count >= MAX_NOTE_KEYS) break;
        count += 1;
      }
      result[key] = trimmed;
    }
  }
  return result;
}

export function sanitizePreferences(input: unknown): GuidePreferences {
  if (!isPlainRecord(input)) {
    return {
      ...DEFAULT_PREFERENCES,
      activeScopes: [...DEFAULT_PREFERENCES.activeScopes],
    };
  }
  const spoilerSafe =
    typeof input.spoilerSafe === 'boolean'
      ? input.spoilerSafe
      : DEFAULT_PREFERENCES.spoilerSafe;
  const theme = input.theme === 'light' || input.theme === 'dark' ? input.theme : 'dark';
  const activeDay = isValidActiveDay(input.activeDay)
    ? input.activeDay
    : DEFAULT_PREFERENCES.activeDay;
  const routeBookmark =
    typeof input.routeBookmark === 'string' && ROUTE_BOOKMARK_PATTERN.test(input.routeBookmark)
      ? input.routeBookmark
      : undefined;
  const hideCompleted =
    typeof input.hideCompleted === 'boolean'
      ? input.hideCompleted
      : DEFAULT_PREFERENCES.hideCompleted;

  let activeScopes = [...DEFAULT_PREFERENCES.activeScopes];
  if (Array.isArray(input.activeScopes)) {
    const filtered = input.activeScopes.filter(
      (s): s is ScopeTag =>
        typeof s === 'string' && Object.prototype.hasOwnProperty.call(VALID_SCOPES, s),
    );
    if (filtered.length > 0) {
      activeScopes = Array.from(new Set(filtered));
    }
  }

  const platform: GuidePlatform | undefined =
    input.platform === 'steam' ||
    input.platform === 'win-store' ||
    input.platform === 'ps3' ||
    input.platform === 'xbox'
      ? input.platform
      : undefined;

  let reviewedCutoffs: string[] | undefined;
  if (Array.isArray(input.reviewedCutoffs)) {
    const clean = Array.from(
      new Set(
        input.reviewedCutoffs.filter(
          (id): id is string =>
            typeof id === 'string' && isSafeStorageKey(id) && id.length <= 80,
        ),
      ),
    ).slice(-MAX_REVIEWED_CUTOFFS);
    if (clean.length > 0) reviewedCutoffs = clean;
  }

  return {
    spoilerSafe,
    theme,
    ...(platform ? { platform } : {}),
    ...(reviewedCutoffs ? { reviewedCutoffs } : {}),
    activeDay,
    ...(routeBookmark ? { routeBookmark } : {}),
    hideCompleted,
    activeScopes,
  };
}

export function parsePersistedState(raw: unknown): GuidePersistedState {
  if (!isPlainRecord(raw)) return createDefaultState();
  return {
    checked: sanitizeCheckedMap(raw.checked),
    notes: sanitizeNotesMap(raw.notes),
    preferences: sanitizePreferences(raw.preferences),
  };
}

export function hasMeaningfulProgress(state: GuidePersistedState): boolean {
  return (
    Object.keys(state.checked).length > 0 ||
    Object.keys(state.notes).length > 0 ||
    (state.preferences.reviewedCutoffs?.length ?? 0) > 0
  );
}

export function hashPersistedState(state: GuidePersistedState): string {
  const checkedKeys = Object.keys(state.checked).sort();
  const noteEntries = Object.keys(state.notes)
    .sort()
    .map((k) => [k, state.notes[k]]);
  const scopes = [...state.preferences.activeScopes].sort();
  return JSON.stringify({
    c: checkedKeys,
    n: noteEntries,
    p: {
      spoilerSafe: state.preferences.spoilerSafe,
      theme: state.preferences.theme,
      platform: state.preferences.platform,
      reviewedCutoffs: [...(state.preferences.reviewedCutoffs ?? [])].sort(),
      activeDay: state.preferences.activeDay,
      routeBookmark: state.preferences.routeBookmark,
      hideCompleted: state.preferences.hideCompleted,
      activeScopes: scopes,
    },
  });
}

export function isSameProgress(a: GuidePersistedState, b: GuidePersistedState): boolean {
  const aChecked = Object.keys(a.checked).sort();
  const bChecked = Object.keys(b.checked).sort();
  if (aChecked.length !== bChecked.length) return false;
  for (let i = 0; i < aChecked.length; i += 1) {
    if (aChecked[i] !== bChecked[i]) return false;
  }
  const aNotes = Object.keys(a.notes).sort();
  const bNotes = Object.keys(b.notes).sort();
  if (aNotes.length !== bNotes.length) return false;
  for (let i = 0; i < aNotes.length; i += 1) {
    const key = aNotes[i]!;
    if (key !== bNotes[i] || a.notes[key] !== b.notes[key]) return false;
  }
  const aReviewed = new Set(a.preferences.reviewedCutoffs ?? []);
  const bReviewed = new Set(b.preferences.reviewedCutoffs ?? []);
  if (aReviewed.size !== bReviewed.size) return false;
  for (const id of aReviewed) {
    if (!bReviewed.has(id)) return false;
  }
  return true;
}

export function mergeStates(
  local: GuidePersistedState,
  cloud: GuidePersistedState,
  base: GuidePersistedState | null = null,
): GuidePersistedState {
  const mergedChecked: Record<string, true> = {};
  const allCheckedKeys = new Set([
    ...Object.keys(local.checked),
    ...Object.keys(cloud.checked),
  ]);
  for (const key of allCheckedKeys) {
    const inLocal = Object.prototype.hasOwnProperty.call(local.checked, key);
    const inCloud = Object.prototype.hasOwnProperty.call(cloud.checked, key);
    if (inLocal && inCloud) {
      mergedChecked[key] = true;
    } else if (base) {
      const inBase = Object.prototype.hasOwnProperty.call(base.checked, key);
      if (!inBase) {
        mergedChecked[key] = true;
      }
    } else {
      mergedChecked[key] = true;
    }
  }

  const safeSlice = (text: string, maxLen: number): string => {
    if (text.length <= maxLen) return text;
    if (maxLen <= 0) return '';
    const lastCode = text.charCodeAt(maxLen - 1);
    if (lastCode >= 0xd800 && lastCode <= 0xdbff) {
      return text.slice(0, maxLen - 1);
    }
    return text.slice(0, maxLen);
  };

  const mergedNotes: Record<string, string> = {};
  const allNoteKeys = new Set([...Object.keys(local.notes), ...Object.keys(cloud.notes)]);
  const sep = '\n---\n[Cloud]: ';
  const budget = MAX_NOTE_LENGTH - sep.length;
  const maxHalf = Math.floor(budget / 2);

  for (const key of allNoteKeys) {
    const localVal = Object.prototype.hasOwnProperty.call(local.notes, key)
      ? local.notes[key]!
      : undefined;
    const cloudVal = Object.prototype.hasOwnProperty.call(cloud.notes, key)
      ? cloud.notes[key]!
      : undefined;
    const baseVal =
      base && Object.prototype.hasOwnProperty.call(base.notes, key)
        ? base.notes[key]!
        : undefined;

    if (localVal === undefined && cloudVal !== undefined) {
      if (!base || baseVal !== cloudVal) mergedNotes[key] = cloudVal;
    } else if (cloudVal === undefined && localVal !== undefined) {
      if (!base || baseVal !== localVal) mergedNotes[key] = localVal;
    } else if (localVal !== undefined && cloudVal !== undefined) {
      if (localVal.trim() === cloudVal.trim()) {
        mergedNotes[key] = localVal;
      } else if (base && localVal === baseVal) {
        mergedNotes[key] = cloudVal;
      } else if (base && cloudVal === baseVal) {
        mergedNotes[key] = localVal;
      } else {
        const lTrim = localVal.trim();
        const cTrim = cloudVal.trim();
        if (lTrim.length + cTrim.length <= budget) {
          mergedNotes[key] = `${lTrim}${sep}${cTrim}`;
        } else if (lTrim.length <= maxHalf) {
          mergedNotes[key] = `${lTrim}${sep}${safeSlice(cTrim, budget - lTrim.length)}`;
        } else if (cTrim.length <= maxHalf) {
          mergedNotes[key] = `${safeSlice(lTrim, budget - cTrim.length)}${sep}${cTrim}`;
        } else {
          mergedNotes[key] = `${safeSlice(lTrim, maxHalf)}${sep}${safeSlice(cTrim, budget - maxHalf)}`;
        }
      }
    }
  }

  const localReviewed = local.preferences.reviewedCutoffs ?? [];
  const cloudReviewed = cloud.preferences.reviewedCutoffs ?? [];
  const localReviewedSet = new Set(localReviewed);
  const cloudReviewedSet = new Set(cloudReviewed);
  const mergedReviewed = new Set([...localReviewedSet, ...cloudReviewedSet]);
  for (const id of base?.preferences.reviewedCutoffs ?? []) {
    if (!localReviewedSet.has(id) || !cloudReviewedSet.has(id)) {
      mergedReviewed.delete(id);
    }
  }

  const mergedPlatform =
    base &&
    local.preferences.platform === base.preferences.platform &&
    cloud.preferences.platform !== base.preferences.platform
      ? cloud.preferences.platform
      : local.preferences.platform ?? cloud.preferences.platform;

  return {
    checked: sanitizeCheckedMap(mergedChecked),
    notes: sanitizeNotesMap(mergedNotes),
    preferences: sanitizePreferences({
      ...local.preferences,
      platform: mergedPlatform,
      reviewedCutoffs: [...mergedReviewed].sort(),
    }),
  };
}

export function buildSyncConflict(
  local: GuidePersistedState,
  cloud: GuidePersistedState,
  base: GuidePersistedState | null = null,
  reason: 'initial-load' | 'concurrent-write' = 'initial-load',
): SyncConflict {
  const localOnlyKeys = Object.keys(local.checked)
    .filter((k) => !Object.prototype.hasOwnProperty.call(cloud.checked, k))
    .sort();
  const cloudOnlyKeys = Object.keys(cloud.checked)
    .filter((k) => !Object.prototype.hasOwnProperty.call(local.checked, k))
    .sort();
  const allNoteKeys = new Set([...Object.keys(local.notes), ...Object.keys(cloud.notes)]);
  const differingNoteKeys = Array.from(allNoteKeys)
    .filter((k) => {
      const lv = Object.prototype.hasOwnProperty.call(local.notes, k) ? local.notes[k]! : '';
      const cv = Object.prototype.hasOwnProperty.call(cloud.notes, k) ? cloud.notes[k]! : '';
      return lv !== cv;
    })
    .sort();

  return {
    local,
    cloud,
    merged: mergeStates(local, cloud, base),
    base,
    reason,
    localOnlyKeys,
    cloudOnlyKeys,
    differingNoteKeys,
  };
}

export function serializeBackupJson(
  state: GuidePersistedState,
  guideSlug: string,
): string {
  const json = JSON.stringify({
    format: EXPORT_FORMAT_ID,
    guideSlug,
    schemaVersion: 2,
    exportedAt: new Date().toISOString(),
    checked: Object.keys(state.checked).sort(),
    notes: sanitizeNotesMap(state.notes),
    preferences: sanitizePreferences(state.preferences),
  });
  if (new TextEncoder().encode(json).byteLength > MAX_IMPORT_BYTES) {
    throw new Error('This save exceeds the 1 MB backup limit. Shorten notes before exporting.');
  }
  return json;
}

export function parseAndValidateBackupJson(
  rawText: string,
  expectedGuideSlug: string,
): GuidePersistedState {
  if (typeof rawText !== 'string' || rawText.trim().length === 0) {
    throw new Error('Backup file is empty.');
  }
  if (rawText.length > MAX_IMPORT_BYTES) {
    throw new Error('Backup file exceeds maximum allowed size (1 MB).');
  }
  const byteLength = new TextEncoder().encode(rawText).byteLength;
  if (byteLength > MAX_IMPORT_BYTES) {
    throw new Error('Backup file exceeds maximum allowed size (1 MB).');
  }
  let parsed: unknown;
  try {
    parsed = JSON.parse(rawText);
  } catch {
    throw new Error('Backup file is not valid JSON.');
  }
  if (!isPlainRecord(parsed)) {
    throw new Error('Backup root must be a JSON object.');
  }
  const badRootKey = findDisallowedKey(parsed);
  if (badRootKey) {
    throw new Error(`Backup contains disallowed property "${badRootKey}".`);
  }
  if (parsed.format !== EXPORT_FORMAT_ID) {
    throw new Error(`Unsupported backup format. Expected "${EXPORT_FORMAT_ID}".`);
  }
  if (parsed.guideSlug !== expectedGuideSlug) {
    throw new Error(
      `Backup belongs to guide "${String(parsed.guideSlug).slice(0, 64)}", expected "${expectedGuideSlug}".`,
    );
  }
  if (parsed.schemaVersion !== 2) {
    throw new Error('Unsupported backup schema version.');
  }
  if (!Array.isArray(parsed.checked) && !isPlainRecord(parsed.checked)) {
    throw new Error('Backup "checked" field must be an array or object.');
  }
  if (Array.isArray(parsed.checked)) {
    if (parsed.checked.length > MAX_CHECKED_KEYS) {
      throw new Error(`Backup exceeds maximum ${MAX_CHECKED_KEYS} checked items.`);
    }
    if (parsed.checked.some((entry) => typeof entry !== 'string' || !isSafeStorageKey(entry))) {
      throw new Error('Backup "checked" array contains invalid item keys.');
    }
  } else {
    const badCheckedKey = findDisallowedKey(parsed.checked);
    if (badCheckedKey) {
      throw new Error('Backup "checked" object contains invalid item keys or values.');
    }
    const entries = Object.entries(parsed.checked);
    if (entries.length > MAX_CHECKED_KEYS) {
      throw new Error(`Backup exceeds maximum ${MAX_CHECKED_KEYS} checked items.`);
    }
    for (const [k, v] of entries) {
      if (!isSafeStorageKey(k) || typeof v !== 'boolean') {
        throw new Error('Backup "checked" object contains invalid item keys or values.');
      }
    }
  }
  if (parsed.notes !== undefined) {
    if (!isPlainRecord(parsed.notes)) {
      throw new Error('Backup "notes" field must be an object.');
    }
    const badNoteKey = findDisallowedKey(parsed.notes);
    if (badNoteKey) {
      throw new Error('Backup "notes" contains invalid keys or values.');
    }
    const noteKeys = Object.keys(parsed.notes);
    if (noteKeys.length > MAX_NOTE_KEYS) {
      throw new Error(`Backup exceeds maximum ${MAX_NOTE_KEYS} notes.`);
    }
    for (const k of noteKeys) {
      if (!isSafeStorageKey(k) || typeof parsed.notes[k] !== 'string') {
        throw new Error('Backup "notes" contains invalid keys or values.');
      }
      if ((parsed.notes[k] as string).length > MAX_NOTE_LENGTH) {
        throw new Error(
          `Backup contains a note exceeding the maximum allowed length (${MAX_NOTE_LENGTH} chars).`,
        );
      }
    }
  }

  if (parsed.preferences !== undefined) {
    if (!isPlainRecord(parsed.preferences)) {
      throw new Error('Backup "preferences" field must be an object.');
    }
    const badPrefKey = findDisallowedKey(parsed.preferences);
    if (badPrefKey) {
      throw new Error(`Backup "preferences" contains disallowed property "${badPrefKey}".`);
    }
  }

  return {
    checked: sanitizeCheckedMap(parsed.checked),
    notes: sanitizeNotesMap(parsed.notes ?? {}),
    preferences: sanitizePreferences(parsed.preferences),
  };
}
