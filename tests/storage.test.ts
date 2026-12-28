import { describe, expect, it } from 'vitest';
import { firebaseAuthOrigin } from '../src/lib/firebaseAuthDomain';
import { cleanSpoilerText, redactSpoilers } from '../src/lib/spoiler';
import {
  buildSyncConflict,
  createDefaultState,
  EXPORT_FORMAT_ID,
  getLocalStorageKey,
  hashPersistedState,
  hasMeaningfulProgress,
  isSafeStorageKey,
  isSameProgress,
  LOCAL_STORAGE_KEY,
  MAX_IMPORT_BYTES,
  MAX_NOTE_LENGTH,
  mergeStates,
  parseAndValidateBackupJson,
  parsePersistedState,
  parseRouteBookmark,
  sanitizePreferences,
  serializeBackupJson,
} from '../src/lib/storage';

describe('FFXIII-LR storage, sync conflict merge, backup validation, and helpers', () => {
  it('uses ff13-lr storage keys and defaults to Spoiler-Safe Mode ON, dark theme, and Day 1', () => {
    expect(LOCAL_STORAGE_KEY).toBe('ff13-lrGuide.state.v2');
    expect(EXPORT_FORMAT_ID).toBe('ff-perfect-guide-backup-v2');
    expect(getLocalStorageKey(null)).toBe('ff13-lrGuide.state.v2:guest');
    expect(getLocalStorageKey('abc')).toBe('ff13-lrGuide.state.v2:uid:abc');

    const s = createDefaultState();
    expect(s.preferences.spoilerSafe).toBe(true);
    expect(s.preferences.theme).toBe('dark');
    expect(s.preferences.activeDay).toBe(1);
    expect(s.preferences.hideCompleted).toBe(false);
    expect(s.preferences.activeScopes).toEqual([
      'base',
      'missable',
      'postgame',
      'dlc',
      'ng-plus',
      'platform-specific',
    ]);
  });

  it('sanitizes activeDay (0..14, default 1) and routeBookmark regex strictly', () => {
    expect(sanitizePreferences({ activeDay: 0 }).activeDay).toBe(0);
    expect(sanitizePreferences({ activeDay: 14 }).activeDay).toBe(14);
    for (const invalidDay of [-1, 15, 1.5, Number.NaN, '3', null]) {
      expect(sanitizePreferences({ activeDay: invalidDay }).activeDay).toBe(1);
    }

    for (const valid of [
      'day-0:prologue-yusnaan',
      'day-1:whither-faith-cutoff',
      'day-9:wildlands-sweep-1',
      'day-14:final-sanctuary-ponr',
    ]) {
      const parsed = parsePersistedState({ preferences: { routeBookmark: valid } });
      expect(parsed.preferences.routeBookmark).toBe(valid);
      expect(parseRouteBookmark(valid)).toBeDefined();
    }

    expect(parseRouteBookmark('day-0:prologue-yusnaan')).toEqual({
      day: 0,
      blockId: 'prologue-yusnaan',
    });
    expect(parseRouteBookmark('day-14:final-day-boss')).toEqual({
      day: 14,
      blockId: 'final-day-boss',
    });

    for (const invalid of [
      'day-15:invalid-day',
      'day--1:neg',
      'day-01:leading-zero',
      'day-1:../traversal',
      'day-1:UPPERCASE',
      `day-1:${'a'.repeat(81)}`,
      'ep-01:legacy-format',
    ]) {
      expect(parsePersistedState({ preferences: { routeBookmark: invalid } }).preferences).not.toHaveProperty(
        'routeBookmark',
      );
      expect(parseRouteBookmark(invalid)).toBeUndefined();
    }
  });

  it('hashes deterministically and merges sync conflicts without dropping notes', () => {
    const local = parsePersistedState({
      checked: { 'sq-lux-01': true, 'canvas-lux-01': true },
      notes: { 'day-1': 'Finished Whither Faith before 23:45' },
    });
    const cloud = parsePersistedState({
      checked: { 'sq-lux-01': true, 'lo-01-niblet': true },
      notes: { 'day-1': 'Grabbed Soul Seeds in North Station', 'day-13': 'Ultimate Lair ready' },
    });
    expect(isSameProgress(local, cloud)).toBe(false);
    expect(hashPersistedState(local)).not.toBe(hashPersistedState(cloud));

    const conflict = buildSyncConflict(local, cloud);
    expect(conflict.localOnlyKeys).toEqual(['canvas-lux-01']);
    expect(conflict.cloudOnlyKeys).toEqual(['lo-01-niblet']);
    expect(conflict.differingNoteKeys).toEqual(['day-1', 'day-13']);

    const merged = mergeStates(local, cloud);
    expect(Object.keys(merged.checked).sort()).toEqual([
      'canvas-lux-01',
      'lo-01-niblet',
      'sq-lux-01',
    ]);
    expect(merged.notes['day-1']).toContain('Whither Faith');
    expect(merged.notes['day-1']).toContain('[Cloud]: Grabbed Soul Seeds');
    expect(merged.notes['day-13']).toBe('Ultimate Lair ready');
  });

  it('preserves both long conflicting notes proportionally and avoids splitting surrogate pairs', () => {
    const merged = mergeStates(
      parsePersistedState({ notes: { 'day-1': 'A'.repeat(MAX_NOTE_LENGTH) } }),
      parsePersistedState({ notes: { 'day-1': 'B'.repeat(MAX_NOTE_LENGTH) } }),
    );
    expect(merged.notes['day-1']!.length).toBeLessThanOrEqual(MAX_NOTE_LENGTH);
    expect(merged.notes['day-1']).toContain('AAA');
    expect(merged.notes['day-1']).toContain('[Cloud]: BBB');

    const emojiMerged = mergeStates(
      parsePersistedState({ notes: { 'day-2': '⚔️'.repeat(1500) } }),
      parsePersistedState({ notes: { 'day-2': '🛡️'.repeat(1500) } }),
    );
    const val = emojiMerged.notes['day-2']!;
    expect(val.length).toBeLessThanOrEqual(MAX_NOTE_LENGTH);
    // No dangling high surrogate at the end of either slice
    for (let i = 0; i < val.length; i += 1) {
      const code = val.charCodeAt(i);
      if (code >= 0xd800 && code <= 0xdbff) {
        const next = val.charCodeAt(i + 1);
        expect(next >= 0xdc00 && next <= 0xdfff).toBe(true);
      }
    }
  });

  it('round-trips valid backups and refuses oversize exports/imports, wrong slug, and bad formats', () => {
    const state = parsePersistedState({
      checked: { 'sq-lux-01': true, 'lo-31-sugriva': true },
      notes: { global: 'Keep 80 Tattered Leather for Trapped' },
      preferences: {
        spoilerSafe: false,
        theme: 'light',
        platform: 'steam',
        reviewedCutoffs: ['cutoff-day1-whither-faith'],
        activeDay: 13,
        routeBookmark: 'day-13:ultimate-lair-floor-33',
      },
    });
    const json = serializeBackupJson(state, 'ff13-lr');
    expect(parseAndValidateBackupJson(json, 'ff13-lr')).toEqual(state);

    const hugeNotes = Object.fromEntries(
      Array.from({ length: 400 }, (_, index) => [`note-${index}`, '界'.repeat(1000)]),
    );
    expect(() => serializeBackupJson(parsePersistedState({ notes: hugeNotes }), 'ff13-lr')).toThrow(
      /1 MB backup limit/i,
    );

    expect(() =>
      parseAndValidateBackupJson(
        JSON.stringify({
          format: EXPORT_FORMAT_ID,
          guideSlug: 'ff13-2',
          schemaVersion: 2,
          checked: [],
        }),
        'ff13-lr',
      ),
    ).toThrow(/expected "ff13-lr"/i);

    expect(() =>
      parseAndValidateBackupJson(
        JSON.stringify({
          format: 'unknown-format',
          guideSlug: 'ff13-lr',
          schemaVersion: 2,
          checked: [],
        }),
        'ff13-lr',
      ),
    ).toThrow(/Unsupported backup format/i);

    // Fast-path character-length check (> MAX_IMPORT_BYTES) and UTF-8 multi-byte byteLength check
    expect(() => parseAndValidateBackupJson('x'.repeat(MAX_IMPORT_BYTES + 1), 'ff13-lr')).toThrow(
      /maximum allowed size/i,
    );
    expect(() => parseAndValidateBackupJson('界'.repeat(400_000), 'ff13-lr')).toThrow(
      /maximum allowed size/i,
    );

    // Oversize note error must NOT echo untrusted raw key names
    expect(() =>
      parseAndValidateBackupJson(
        JSON.stringify({
          format: EXPORT_FORMAT_ID,
          guideSlug: 'ff13-lr',
          schemaVersion: 2,
          checked: [],
          notes: { 'secret-note-key-xyz': 'a'.repeat(MAX_NOTE_LENGTH + 1) },
        }),
        'ff13-lr',
      ),
    ).toThrow(
      `Backup contains a note exceeding the maximum allowed length (${MAX_NOTE_LENGTH} chars).`,
    );
  });

  it('rejects case-folded prototype keys and invalid or polluted preferences objects on backup import', () => {
    expect(isSafeStorageKey('Constructor')).toBe(false);
    expect(isSafeStorageKey('PROTOTYPE')).toBe(false);
    expect(isSafeStorageKey('__PROTO__')).toBe(false);
    expect(isSafeStorageKey('__proto__')).toBe(false);
    expect(isSafeStorageKey('toString')).toBe(false);
    expect(isSafeStorageKey('TOSTRING')).toBe(false);
    expect(isSafeStorageKey('hasOwnProperty')).toBe(false);
    expect(isSafeStorageKey('__custom__')).toBe(false);
    expect(isSafeStorageKey('sq-lux-01')).toBe(true);
    expect(isSafeStorageKey('day_14_note')).toBe(true);

    // Reject BiDi overrides, ASCII control chars, whitespace, path/punctuation chars, leading dash/underscore, and >160 chars
    for (const unsafeKey of [
      'sq-\u202E01',
      'note\u2066bad',
      'day-1\u200E',
      'sq-01\x00',
      'sq-01\nline2',
      'sq-01\tbad',
      'sq 01',
      '../traversal',
      'sq.01',
      '-leading-dash',
      '_leading_underscore',
      'a'.repeat(161),
    ]) {
      expect(isSafeStorageKey(unsafeKey)).toBe(false);
    }

    expect(() =>
      parseAndValidateBackupJson(
        JSON.stringify({
          format: EXPORT_FORMAT_ID,
          guideSlug: 'ff13-lr',
          schemaVersion: 2,
          checked: ['sq-\u202E01'],
        }),
        'ff13-lr',
      ),
    ).toThrow(/invalid item keys/i);

    expect(() =>
      parseAndValidateBackupJson(
        JSON.stringify({
          format: EXPORT_FORMAT_ID,
          guideSlug: 'ff13-lr',
          schemaVersion: 2,
          checked: [],
          notes: { 'day-1\x07': 'control-char key' },
        }),
        'ff13-lr',
      ),
    ).toThrow(/notes.*invalid keys/i);

    expect(() =>
      parseAndValidateBackupJson(
        `{"__proto__":{"polluted":1},"format":"${EXPORT_FORMAT_ID}","guideSlug":"ff13-lr","schemaVersion":2,"checked":[]}`,
        'ff13-lr',
      ),
    ).toThrow(/disallowed/i);

    expect(() =>
      parseAndValidateBackupJson(
        `{"Constructor":{},"format":"${EXPORT_FORMAT_ID}","guideSlug":"ff13-lr","schemaVersion":2,"checked":[]}`,
        'ff13-lr',
      ),
    ).toThrow(/disallowed/i);

    expect(() =>
      parseAndValidateBackupJson(
        `{"__PROTO__":{},"format":"${EXPORT_FORMAT_ID}","guideSlug":"ff13-lr","schemaVersion":2,"checked":[]}`,
        'ff13-lr',
      ),
    ).toThrow(/disallowed/i);

    expect(() =>
      parseAndValidateBackupJson(
        JSON.stringify({
          format: EXPORT_FORMAT_ID,
          guideSlug: 'ff13-lr',
          schemaVersion: 2,
          checked: ['Constructor'],
        }),
        'ff13-lr',
      ),
    ).toThrow(/invalid item keys/i);

    expect(() =>
      parseAndValidateBackupJson(
        JSON.stringify({
          format: EXPORT_FORMAT_ID,
          guideSlug: 'ff13-lr',
          schemaVersion: 2,
          checked: ['toString'],
        }),
        'ff13-lr',
      ),
    ).toThrow(/invalid item keys/i);

    expect(() =>
      parseAndValidateBackupJson(
        JSON.stringify({
          format: EXPORT_FORMAT_ID,
          guideSlug: 'ff13-lr',
          schemaVersion: 2,
          checked: [],
          notes: { PROTOTYPE: 'bad' },
        }),
        'ff13-lr',
      ),
    ).toThrow(/notes.*invalid keys/i);

    expect(() =>
      parseAndValidateBackupJson(
        JSON.stringify({
          format: EXPORT_FORMAT_ID,
          guideSlug: 'ff13-lr',
          schemaVersion: 2,
          checked: [],
          preferences: ['not', 'a', 'record'],
        }),
        'ff13-lr',
      ),
    ).toThrow(/preferences.*must be an object/i);

    expect(() =>
      parseAndValidateBackupJson(
        `{"format":"${EXPORT_FORMAT_ID}","guideSlug":"ff13-lr","schemaVersion":2,"checked":[],"preferences":{"__proto__":{"polluted":true}}}`,
        'ff13-lr',
      ),
    ).toThrow(/preferences.*disallowed/i);

    expect(() =>
      parseAndValidateBackupJson(
        `{"format":"${EXPORT_FORMAT_ID}","guideSlug":"ff13-lr","schemaVersion":2,"checked":[],"preferences":{"Constructor":{}}}`,
        'ff13-lr',
      ),
    ).toThrow(/preferences.*disallowed/i);

    expect(() =>
      parseAndValidateBackupJson(
        `{"format":"${EXPORT_FORMAT_ID}","guideSlug":"ff13-lr","schemaVersion":2,"checked":[],"preferences":{"__PROTO__":{}}}`,
        'ff13-lr',
      ),
    ).toThrow(/preferences.*disallowed/i);
  });

  it('caps reviewedCutoffs at 60 (evicting oldest) and performs 3-way merge of checked, notes, reviewedCutoffs, and platform', () => {
    const cutoffs = Array.from({ length: 62 }, (_, idx) => `cutoff-${idx + 1}`);
    const trimmed = sanitizePreferences({ reviewedCutoffs: cutoffs });
    expect(trimmed.reviewedCutoffs?.length).toBe(60);
    expect(trimmed.reviewedCutoffs?.[0]).toBe('cutoff-3');
    expect(trimmed.reviewedCutoffs?.[59]).toBe('cutoff-62');

    const reviewedOnly = parsePersistedState({
      preferences: {
        platform: 'win-store',
        reviewedCutoffs: ['cutoff-day6-snow', 'cutoff-day1-whither-faith', 'cutoff-day1-whither-faith'],
      },
    });
    expect(reviewedOnly.preferences.platform).toBe('win-store');
    expect(reviewedOnly.preferences.reviewedCutoffs).toEqual([
      'cutoff-day6-snow',
      'cutoff-day1-whither-faith',
    ]);
    expect(hasMeaningfulProgress(reviewedOnly)).toBe(true);
    expect(hasMeaningfulProgress(createDefaultState())).toBe(false);

    const sanitized = parsePersistedState({
      preferences: {
        platform: 'switch',
        reviewedCutoffs: ['__proto__', 'Constructor', 'toString', 'k'.repeat(81)],
      },
    });
    expect(sanitized.preferences).not.toHaveProperty('platform');
    expect(sanitized.preferences).not.toHaveProperty('reviewedCutoffs');

    const base = parsePersistedState({
      checked: { 'sq-01': true, 'sq-02': true },
      notes: { 'day-1': 'Base note', 'day-2': 'Keep or delete' },
      preferences: {
        platform: 'steam',
        reviewedCutoffs: ['cutoff-d1', 'cutoff-d2', 'cutoff-d3'],
      },
    });
    const deviceA = parsePersistedState({
      checked: { 'sq-01': true, 'sq-03': true },
      notes: { 'day-1': 'Base note' },
      preferences: {
        platform: 'steam',
        reviewedCutoffs: ['cutoff-d1', 'cutoff-d3', 'cutoff-d4'],
      },
    });
    const deviceB = parsePersistedState({
      checked: { 'sq-01': true, 'sq-02': true, 'sq-04': true },
      notes: { 'day-1': 'Updated on B', 'day-2': 'Keep or delete' },
      preferences: {
        platform: 'ps3',
        reviewedCutoffs: ['cutoff-d1', 'cutoff-d2', 'cutoff-d5'],
      },
    });

    const merged3Way = mergeStates(deviceA, deviceB, base);
    expect(Object.keys(merged3Way.checked).sort()).toEqual(['sq-01', 'sq-03', 'sq-04']);
    expect(merged3Way.notes).toEqual({ 'day-1': 'Updated on B' });
    expect(merged3Way.preferences.platform).toBe('ps3');
    expect(merged3Way.preferences.reviewedCutoffs).toEqual([
      'cutoff-d1',
      'cutoff-d4',
      'cutoff-d5',
    ]);

    // Initial merge (no base) falls back to cloud platform when local unset, keeps explicit local platform
    const guestLocal = parsePersistedState({ preferences: { reviewedCutoffs: ['cutoff-d1'] } });
    const cloudSave = parsePersistedState({
      preferences: { platform: 'xbox', reviewedCutoffs: ['cutoff-d6'] },
    });
    expect(mergeStates(guestLocal, cloudSave, null).preferences.platform).toBe('xbox');
    expect(
      mergeStates(
        parsePersistedState({ preferences: { platform: 'win-store' } }),
        cloudSave,
        null,
      ).preferences.platform,
    ).toBe('win-store');
  });

  it('validates non-numeric DNS TLDs in firebaseAuthOrigin', () => {
    expect(firebaseAuthOrigin('ff-guides.firebaseapp.com')).toBe(
      'https://ff-guides.firebaseapp.com',
    );
    expect(firebaseAuthOrigin('  Auth.Example.XN--P1AI  ')).toBe(
      'https://auth.example.xn--p1ai',
    );
    for (const bad of [
      '',
      'localhost',
      '127.0.0.1',
      'evil.123',
      'https://ff-guides.firebaseapp.com',
      'ff-guides.firebaseapp.com/path',
      'ff-guides.firebaseapp.com:443',
      '-bad.firebaseapp.com',
      `${'a'.repeat(250)}.com`,
    ]) {
      expect(firebaseAuthOrigin(bad)).toBe('');
    }
  });

  it('redacts Lightning Returns late-game spoilers accurately when spoilerSafe is enabled', () => {
    const sample =
      "Bhunivelze+ and Bhunivelze wait in God's Sanctum inside Luxerion Cathedral while Lumina hides Serah's soul; Noel Kreiss, Noel+, Noel's, Snow Villiers, Snow++, Snow+, Snow's, Caius Ballad, Caius, Grendel, Parandus, Sazh Katzroy, Sazh's, Oerba Dia Vanille, Vanille's, Oerba Yun Fang, Fang's, Fang, Aeronite, Ereshkigal, Yeul, and Etro appear alongside a fake Serah. Safe items: Chipped Fang, Sinister Fang, Gale Fang, Hades' Fang, Hades’ Fang.";
    const redacted = redactSpoilers(sample, true);
    expect(cleanSpoilerText(sample, true)).toBe(redacted);

    expect(redacted).toContain('NG+ Day 14 Final Superboss');
    expect(redacted).toContain('Final Boss');
    expect(redacted).toContain('Final Day Sanctuary');
    expect(redacted).toContain('Mysterious Girl');
    expect(redacted).toContain('the sealed soul');
    expect(redacted).toContain('phantom doppelganger');
    expect(redacted).toContain('Luxerion Hunter Boss+');
    expect(redacted).toContain('Luxerion Hunter Boss’s');
    expect(redacted).toContain('Yusnaan Patron Boss++');
    expect(redacted).toContain('Yusnaan Patron Boss+');
    expect(redacted).toContain('Yusnaan Patron Boss’s');
    expect(redacted).toContain('Wildlands Temple Boss');
    expect(redacted).toContain('Dead Dunes Shrine Boss');
    expect(redacted).toContain('Dead Dunes Shrine Boss+');
    expect(redacted).toContain('Stranded Father’s');
    expect(redacted).toContain('Cathedral Saint’s');
    expect(redacted).toContain('Desert Bandit Leader’s');
    expect(redacted).toContain('Desert Bandit Leader');
    expect(redacted).toContain('Dead Dunes Flying Superboss');
    expect(redacted).toContain('Ultimate Lair Floor 33 Superboss');
    expect(redacted).toContain('the Seeress');
    expect(redacted).toContain('the Goddess');

    // Item & move names containing "Fang" MUST NEVER be altered
    expect(redacted).toContain('Chipped Fang');
    expect(redacted).toContain('Sinister Fang');
    expect(redacted).toContain('Gale Fang');
    expect(redacted).toContain("Hades' Fang");
    expect(redacted).toContain('Hades’ Fang');

    expect(redacted).not.toMatch(
      /\b(?:Bhunivelze|Lumina|Caius|Noel|Snow|Grendel|Parandus|Sazh|Vanille|Ereshkigal|Aeronite|God's Sanctum|Luxerion Cathedral|Yeul|Etro)\b/i,
    );
    expect(redacted).not.toMatch(/(?<!Chipped |Sinister |Gale |Hades['’]\s*)\bFang\b/i);
    expect(redactSpoilers(sample, false)).toBe(sample);
    expect(cleanSpoilerText(sample, false)).toBe(sample);
  });
});
