import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it, vi } from 'vitest';
import { BeforeYouLeaveGate } from '../src/components/ui/BeforeYouLeaveGate';
import { BossQuickCard } from '../src/components/ui/BossQuickCard';
import { ScheduleWalkthroughView } from '../src/components/views/ScheduleWalkthroughView';
import { getPlaystyleSummary } from '../src/data/companionProgress';
import { getDayCutoffGates, getNextMissableCutoff, type EvaluatedCutoffGate } from '../src/data/cutoffGates';
import { DAYS_WALKTHROUGH } from '../src/data/daysWalkthrough';
import { ALL_SIDE_QUEST_IDS, PS3_PLATINUM_ID } from '../src/data/progressIds';
import { GuideProgressProvider } from '../src/hooks/useGuideProgress';
import { createCompanionStore } from '../src/lib/companionStorage';
import { createDefaultState, getLocalStorageKey, hashPersistedState, parsePersistedState } from '../src/lib/storage';
import { GuideSyncEngine, type CloudSyncAdapter } from '../src/lib/syncEngine';
import type { GuidePersistedState } from '../src/types/guide';

function browserTab() {
  const keys = new Map<string, string>();
  const events = new EventTarget();
  const localStorage: Storage = {
    get length() { return keys.size; },
    key: (index) => [...keys.keys()][index] ?? null,
    clear: () => keys.clear(),
    getItem: (key) => keys.get(key) ?? null,
    setItem: (key, value) => { keys.set(key, value); },
    removeItem: (key) => { keys.delete(key); },
  };
  return Object.assign(events, { localStorage });
}

function renderGate(gate: EvaluatedCutoffGate) {
  return renderToStaticMarkup(createElement(BeforeYouLeaveGate, {
    gate,
    playstyle: '100%',
    spoilerSafe: true,
    isChecked: () => false,
    onToggleChecked: () => {},
  }));
}

describe('device-local companion', () => {
  it('preserves focus and playstyle on a signed-in cloud adoption and reload without syncing either', async () => {
    const tab = browserTab();
    const companion = createCompanionStore(() => tab);
    companion.update({ playstyle: 'platinum', focusMode: true, currentLabel: 'The Ark' });
    const key = 'ff-guides:companion:ff13-lr';
    const beforeSignIn = tab.localStorage.getItem(key);
    expect(JSON.parse(beforeSignIn ?? '{}')).toMatchObject({ playstyle: 'platinum', focusMode: true });

    const cloud = parsePersistedState({ checked: { 'sq-01': true }, preferences: { activeDay: 4, platform: 'ps3' } });
    const writes: GuidePersistedState[] = [];
    let adopted = createDefaultState();
    const adapter: CloudSyncAdapter = {
      readCloud: async () => cloud,
      writeCloudConditional: async (_uid, next) => {
        writes.push(next);
        return { status: 'saved', hash: hashPersistedState(next) };
      },
      readLocal(uid) {
        const raw = tab.localStorage.getItem(getLocalStorageKey(uid));
        return raw ? parsePersistedState(JSON.parse(raw)) : createDefaultState();
      },
      hasLocalRecord: (uid) => tab.localStorage.getItem(getLocalStorageKey(uid)) !== null,
      writeLocal(uid, state) {
        tab.localStorage.setItem(getLocalStorageKey(uid), JSON.stringify(state));
        return true;
      },
    };
    const engine = new GuideSyncEngine(adopted, adapter, {
      onStateChange: (state) => { adopted = state; },
      onStatusChange: () => {},
      onErrorChange: () => {},
      onConflictChange: () => {},
    });
    await engine.handleAuthChange('signed-in');
    expect(adopted.checked['sq-01']).toBe(true);
    expect(adopted.preferences.activeDay).toBe(4);
    engine.setLocalState({ ...adopted, checked: { ...adopted.checked, 'sq-02': true } }, true);
    await engine.drainCloudWrites();
    expect(writes[0].preferences).not.toHaveProperty('playstyle');
    expect(writes[0].preferences).not.toHaveProperty('focusMode');
    expect(tab.localStorage.getItem(key)).toBe(beforeSignIn);
    expect(createCompanionStore(() => tab).getSnapshot()).toMatchObject({ playstyle: 'platinum', focusMode: true, currentLabel: 'The Ark' });
    engine.dispose();
  });

  it('updates open adapters from the other tab and does not change on cloud progress events', () => {
    const tab = browserTab();
    const first = createCompanionStore(() => tab);
    const second = createCompanionStore(() => tab);
    let visible = first.getSnapshot();
    expect(visible.playstyle).toBe('100%');
    const unsubscribe = first.subscribe(() => { visible = first.getSnapshot(); });

    second.update({ playstyle: 'story', focusMode: true });
    tab.dispatchEvent(Object.assign(new Event('storage'), {
      key: getLocalStorageKey('signed-in'), storageArea: tab.localStorage,
    }));
    expect(visible.playstyle).toBe('100%');
    tab.dispatchEvent(Object.assign(new Event('storage'), {
      key: 'ff-guides:companion:ff13-lr', storageArea: tab.localStorage,
    }));
    expect(visible).toMatchObject({ playstyle: 'story', focusMode: true });
    unsubscribe();
  });
});

describe('playstyle targets and cutoff gates', () => {
  it('counts only the chosen route, edition and collection targets', () => {
    const checked = { 'sq-01': true, 'day01-01': true, 'garb-01': true, [PS3_PLATINUM_ID]: true } as const;
    const story = getPlaystyleSummary(checked, 'story', 'steam');
    const trophy = getPlaystyleSummary(checked, 'platinum', 'ps3');
    const full = getPlaystyleSummary(checked, '100%', 'steam');
    expect(story.done).toBe(2);
    expect(trophy.achievements).toEqual({ done: 1, total: 43 });
    expect(full.achievements).toEqual({ done: 0, total: 42 });
    expect(full.garbs).toEqual({ done: 1, total: 90 });
    expect(full.percent).toBeLessThan(trophy.percent);
    expect(trophy.percent).toBeLessThan(story.percent);
  });

  it('keeps timed quests and the Final Day point of no return visible in Story mode', () => {
    expect(getNextMissableCutoff(1, {}, 'story')?.uncheckedIds).toContain('sq-01');
    expect(getNextMissableCutoff(1, { 'sq-01': true }, 'story')?.uncheckedIds).toContain('sq-02');
    const [door] = getDayCutoffGates(14, {}, 'story');
    expect(door.uncheckedIds).toContain('ach-lr-14');
    expect(door.uncheckedIds).toContain('lo-31');
    expect(door.safeToAdvance).toBe(false);
  });

  it('clears the 00:30 fireworks deadline before the stage quests and Femme Fatale are obtainable', () => {
    const atDelivery = {
      'garb-05': true,
      'garb-06': true,
      'acc-guard-glove': true,
      'acc-runic-ring': true,
      'pick-industrial-id-card': true,
      'acc-soldiers-tie': true,
      'acc-fencers-earrings': true,
      'pick-jade-comb': true,
      'pick-bronze-watch': true,
      'sq-21': true,
      'sq-25': true,
      'route-fireworks-delivered': true,
    } as const;
    const [emptyFireworks, emptyHandoff] = getDayCutoffGates(4, {}, '100%');
    expect(emptyFireworks.uncheckedIds).not.toContain('wpn-femme-fatale');
    expect(emptyHandoff.uncheckedIds).not.toContain('wpn-femme-fatale');

    const [fireworks, handoff, dayEnd] = getDayCutoffGates(4, atDelivery, '100%');
    expect(fireworks.deadlineLabel).toContain('00:30');
    expect(fireworks.safeToAdvance).toBe(true);
    expect(handoff.uncheckedIds).toContain('sq-22');
    expect(handoff.uncheckedIds).not.toContain('wpn-femme-fatale');
    expect(getNextMissableCutoff(4, atDelivery, '100%')?.deadlineLabel).toContain('02:45');
    expect(dayEnd.uncheckedIds).toContain('wpn-femme-fatale');
    expect(dayEnd.safeToAdvance).toBe(false);
  });

  it('keeps the Door of Creation gate open when a single known treasure sphere was skipped', () => {
    const checked = {
      'ach-lr-14': true,
      'lo-29': true,
      'lo-30': true,
      'lo-31': true,
      'pick-ark-silver-malistones': true,
      'pick-holy-revelations': true,
      'acc-samurais-comb': true,
    } as const;
    const [blocked] = getDayCutoffGates(14, checked, '100%');
    expect(blocked.uncheckedIds).toEqual(['acc-warriors-plume']);
    const blockedHtml = renderGate(blocked);
    expect(blockedHtml).toContain('Warrior’s Plume sphere');
    expect(blockedHtml).not.toContain('Safe to Advance');
    expect(blockedHtml).not.toMatch(/\sstyle=/);

    const [released] = getDayCutoffGates(14, { ...checked, 'acc-warriors-plume': true }, '100%');
    expect(renderGate(released)).toContain('Safe to Advance');
    expect(released.remainingCount).toBe(0);
  });

  it('does not need the trophy earned after the Day 12 Eradia check to release that gate', () => {
    const mustComplete = {
      'day03-03': true, 'day04-04': true, 'day06-02': true, 'day07-01': true, 'day10-01': true, 'sq-65': true,
      'uq-aeronite': true,
    } as const;
    const fifty = ALL_SIDE_QUEST_IDS.filter((id) => id !== 'sq-13' && id !== 'sq-59').slice(0, 50);
    const questChecks: Record<string, true> = Object.fromEntries(fifty.map((id) => [id, true]));
    const [released] = getDayCutoffGates(12, { ...mustComplete, ...questChecks }, 'platinum');
    expect(released.safeToAdvance).toBe(true);
    delete questChecks['sq-01'];
    const [blocked] = getDayCutoffGates(12, { ...mustComplete, ...questChecks }, 'platinum');
    // sq-65 is also checked in both cases; drop another quest to fall below 50.
    expect(blocked.extraRemaining).toEqual([]);
    delete questChecks['sq-02'];
    const [belowQuota] = getDayCutoffGates(12, { ...mustComplete, ...questChecks }, 'platinum');
    expect(belowQuota.safeToAdvance).toBe(false);
    expect(belowQuota.extraRemaining[0]).toContain('49/50');
  });

  it('keeps later Ark stock and Lair rules out of early walkthrough days', () => {
    const tab = browserTab();
    function renderDay(activeDay: number) {
      tab.localStorage.setItem(getLocalStorageKey(null), JSON.stringify({ preferences: { activeDay } }));
      return renderToStaticMarkup(createElement(GuideProgressProvider, {
        children: createElement(ScheduleWalkthroughView, { jumpRequest: null }),
      }));
    }

    vi.stubGlobal('window', tab);
    try {
      const opening = renderDay(1);
      expect(opening).toContain('stop the clock for 30 in-game minutes');
      expect(opening).not.toMatch(/Phoenix Wing|Proof of Overcoming Limits|Chronostasis is disabled inside/);
      const restock = renderDay(6);
      expect(restock).toContain('Phoenix Wing');
      expect(restock).not.toContain('Ultimate Lair');
      expect(renderDay(13)).toContain('world clock keeps ticking during combat');
    } finally {
      vi.unstubAllGlobals();
    }
  });

  it('shows useful boss tactics without revealing the identity in spoiler-safe markup', () => {
    const card = DAYS_WALKTHROUGH[14].blocks.find((block) => block.id === 'day14-04')!.bossQuickCard!;
    const safe = renderToStaticMarkup(createElement(BossQuickCard, { card, spoilerSafe: true }));
    expect(safe).toContain('Heartless Angel');
    expect(safe).not.toContain('Bhunivelze');
    expect(safe).not.toMatch(/\sstyle=/);
    expect(renderToStaticMarkup(createElement(BossQuickCard, { card, spoilerSafe: false }))).toContain('Bhunivelze+');
  });
});
