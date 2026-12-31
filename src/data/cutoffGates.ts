import type { PlaystyleMode } from '../lib/companionStorage';
import { CANVAS_OF_PRAYERS } from './canvasOfPrayers';
import { countWorldSideQuests, EXTRA_DAY_QUEST_TARGET, isScheduleTarget } from './companionProgress';
import { DAYS_WALKTHROUGH } from './daysWalkthrough';
import { ALL_CANVAS_IDS, ALL_LAST_ONE_IDS, ALL_SIDE_QUEST_IDS, UNIQUE_SPAWN_IDS } from './progressIds';
import { getRouteChecks } from './routeChecks';

interface CutoffGateSpec {
  id: string;
  day: number;
  beforeBlockId?: string;
  title: string;
  deadlineLabel: string;
  note?: string;
  cutoff?: 'timed' | 'action';
  required?: readonly string[];
  extended?: readonly string[];
}

export interface EvaluatedCutoffGate extends CutoffGateSpec {
  uncheckedIds: string[];
  extraRemaining: string[];
  remainingCount: number;
  safeToAdvance: boolean;
}

const EXTINCTION_CANVAS_IDS = CANVAS_OF_PRAYERS.filter((cop) => cop.extinctionWarning).map((cop) => cop.id);
const WORLD_SIDE_QUEST_IDS = ALL_SIDE_QUEST_IDS.filter((id) => id !== 'sq-13' && id !== 'sq-14' && id !== 'sq-59');

const DAY_END_CUTOFFS: Readonly<Partial<Record<number, Omit<CutoffGateSpec, 'id' | 'day'>>>> = {
  0: {
    title: 'Before deploying to Luxerion',
    deadlineLabel: 'Prologue deployment',
    cutoff: 'action',
    note: 'Open the starter cubes before first leaving the Ark.',
  },
  1: {
    title: 'Before Day 1 ends',
    deadlineLabel: 'Day 1 · 06:00 — Holmes expires',
    cutoff: 'timed',
    required: ['sq-01', 'sq-02', 'sq-03'],
  },
  3: {
    title: 'Before Day 3 ends',
    deadlineLabel: 'Day 3 · 06:00 — post-boss transition',
    cutoff: 'timed',
    note: 'Pick up the weapon from the arena floor. Tomorrow, answer the North Station phone to start The Girl Who Cried Wolf.',
  },
  4: {
    title: 'Before Day 4 ends',
    deadlineLabel: 'Day 4 · 06:00 — Luxerion and Yusnaan deadlines',
    cutoff: 'timed',
    required: ['sq-16', 'sq-21', 'sq-25', 'route-fireworks-delivered'],
    note: 'Finish the midnight phone chase and the fireworks route. If you started Free Will, report to Diviner II tomorrow between 06:00 and 17:59.',
  },
  5: {
    title: 'Before Day 5 ends',
    deadlineLabel: 'Day 5 · 17:59 — Diviner II; 06:00 — Forge restock',
    cutoff: 'timed',
    required: ['route-free-will-check-in'],
    note: 'Do not sell the Desert Flames. Day 1–5 Forge stock rotates out when Day 6 begins.',
  },
  6: {
    title: 'Before Day 6 ends',
    deadlineLabel: 'Day 6 · 06:00 — last day for the base shrine boss',
    cutoff: 'timed',
    required: ['day06-02'],
    note: 'The Dead Dunes shrine boss scales on Day 7.',
  },
  8: {
    title: 'Before Day 8 ends',
    deadlineLabel: 'Day 8 · Trapped before Niblet Ω',
    cutoff: 'action',
    required: ['cop-04'],
    note: 'Turn in Trapped before killing Niblet Ω during Free Will.',
  },
  9: {
    title: 'Before Day 9 ends',
    deadlineLabel: 'Day 9 · 23:00 — Last Date; 06:00 — Forge restock',
    cutoff: 'timed',
    required: ['route-journal-choice', 'sq-27', 'sq-28', 'cop-04'],
    note: 'Attend Last Date in Midnight Mauve the same evening you accept it. Check the last Day 1–9 Forge stock before the next restock.',
  },
  10: {
    title: 'Before Day 10 ends',
    deadlineLabel: 'Day 10 · 06:00 Return to the Ark',
    extended: ['route-seed-elixir'],
  },
  11: {
    title: 'Before Day 11 ends',
    deadlineLabel: 'Day 11 · Buried Passion prerequisite',
    required: ['sq-15'],
    note: 'Finish Buried Passion today so To Save the Sinless can start the next day.',
  },
  12: {
    title: 'Before Day 12 ends — Extra Day check',
    deadlineLabel: 'Day 12 · 06:00 — all five Main Quests',
    cutoff: 'timed',
    required: ['day03-03', 'day04-04', 'day06-02', 'day07-01', 'day10-01', 'sq-14'],
    note: 'All five Main Quests are mandatory to avoid Game Over. Side Quest Eradia determines whether the Extra Day opens; Canvas of Prayers does not count.',
  },
  13: {
    title: 'Before Day 13 ends — World Point of No Return',
    deadlineLabel: 'Day 13 · 06:00 — world closes',
    cutoff: 'timed',
    required: ['sq-14', ...EXTINCTION_CANVAS_IDS],
    extended: ['lo-16', 'uq-aeronite', 'uq-ereshkigal', ...ALL_CANVAS_IDS],
    note: 'At 06:00 all four continents and the Ultimate Lair close. The journal quests are mutually exclusive on one run; True 100% tracks both across runs.',
  },
};

const BEFORE_BLOCK: readonly CutoffGateSpec[] = [
  {
    id: 'gate-day01-2345',
    day: 1,
    beforeBlockId: 'day01-02',
    title: 'Before the 23:45 hard cutoff',
    deadlineLabel: 'Day 1 · 23:45 — Whither Faith',
    cutoff: 'timed',
    required: ['sq-01'],
    note: 'Report at least seven North Station clues to the Inquisitor before 23:45.',
  },
  {
    id: 'gate-day04-0030',
    day: 4,
    beforeBlockId: 'day04-03',
    title: 'Before 00:30 — deliver the fireworks',
    deadlineLabel: 'Day 4 · 23:00 / 00:30 — fireworks',
    cutoff: 'timed',
    required: ['sq-21', 'sq-25', 'route-fireworks-delivered'],
    note: 'Finish Fireworks in a Bottle before 23:00, return Funicula’s fireworks to him, and deliver at least ten Fireworks by 00:30. The stage cue comes later.',
  },
  {
    id: 'gate-day04-stage-cue',
    day: 4,
    beforeBlockId: 'day04-04',
    title: 'Before the show — Main Quest 2-3 handoff',
    deadlineLabel: 'Day 4 · 02:45–03:00 — stage cue',
    cutoff: 'timed',
    required: ['sq-22', 'route-fireworks-delivered'],
    note: 'Finish The Fighting Actress and set Midnight Mauve as your default outfit before speaking to Sarzhak. Femme Fatale is awarded when the show starts, not before.',
  },
  {
    id: 'gate-day05-diviner',
    day: 5,
    beforeBlockId: 'day05-02',
    title: 'Before leaving Yusnaan — Diviner II',
    deadlineLabel: 'Day 5 · 17:59 — Free Will check-in',
    cutoff: 'timed',
    required: ['route-free-will-check-in'],
  },
  {
    id: 'gate-day06-sacred',
    day: 6,
    beforeBlockId: 'day06-02',
    title: 'Before opening the Sacred Gate',
    deadlineLabel: 'Day 6 · Sacred Gate — guest departs',
    cutoff: 'action',
    required: ['day06-01'],
    extended: ['sq-60'],
    note: 'Fang leaves after the shrine boss. If you want her help hunting Skeleton Ω, collect 25 Dead Man’s Teeth and 28 Yellowed Skulls before you finish the hunt. You can also leave it for later.',
  },
  {
    id: 'gate-day09-journal',
    day: 9,
    beforeBlockId: 'day09-02',
    title: 'Before Niblet Ω and the journal choice',
    deadlineLabel: 'Day 9 · Niblet extinction and journal fork',
    cutoff: 'action',
    required: ['cop-04'],
    note: 'Turn in Trapped first. Read Ranulph’s Journal to unlock Dark Knight, or leave it unread for The Avid Reader’s adornment on the alternate run.',
  },
  {
    id: 'gate-day10-death-game',
    day: 10,
    beforeBlockId: 'day10-02',
    title: 'Before scoring 30 Death Game points',
    deadlineLabel: 'Day 10 · Death Game farm closes at 30 points',
    cutoff: 'action',
    extended: ['route-seed-elixir'],
    note: 'If you want the Elixir or Heavy Slash drops, farm them before reaching 30 points. Completing Death Game closes this Chaos zone for the run.',
  },
  {
    id: 'gate-day13-lair',
    day: 13,
    beforeBlockId: 'day13-02',
    title: 'Before entering the Ultimate Lair — extinction check',
    deadlineLabel: 'Day 13 · Ultimate Lair — Canvas drops',
    cutoff: 'action',
    required: EXTINCTION_CANVAS_IDS,
    note: 'Turn in Canvas quests that rely on extinct species before killing Last Ones on Floors 1–28.',
  },
  {
    id: 'gate-day14-door',
    day: 14,
    beforeBlockId: 'day14-04',
    title: 'Before the Door of Creation — Final Point of No Return',
    deadlineLabel: 'Day 14 · Door of Creation',
    cutoff: 'action',
    required: ['ach-lr-14', 'lo-29', 'lo-30', 'lo-31'],
    note: 'Loot the Temple of Light and clear all four trials for the Ultima gear. After the trials, finish the three Last One hunts, including the roaming Chimeras in Salvation, before entering the Door of Creation.',
  },
];

export const CUTOFF_GATES: readonly CutoffGateSpec[] = DAYS_WALKTHROUGH.flatMap(({ day, dayCode }): CutoffGateSpec[] => {
  const gates = BEFORE_BLOCK.filter((gate) => gate.day === day);
  if (day === 14) return gates;
  const end = DAY_END_CUTOFFS[day] ?? {
    title: `Before ${dayCode} ends`,
    deadlineLabel: `${dayCode} · 06:00 Return to the Ark`,
  };
  return [...gates, { id: `gate-day${String(day).padStart(2, '0')}-end`, day, ...end }];
});

// There is no need to rebuild the route inventory each time a checkbox changes.
const GATE_CHECKS = new Map(CUTOFF_GATES.map((gate) => {
  const day = DAYS_WALKTHROUGH[gate.day];
  const end = gate.beforeBlockId ? day.blocks.findIndex((block) => block.id === gate.beforeBlockId) : day.blocks.length;
  const blocks = day.blocks.slice(0, end);
  const story = new Set(gate.required);
  const extended = new Set(gate.extended);
  const pickups = new Set<string>();

  for (const block of blocks) {
    if (!gate.beforeBlockId) {
      if ((block.kind === 'main' || block.kind === 'boss') && isScheduleTarget(block.id, 'story')) story.add(block.id);
      for (const id of block.checkIds ?? []) {
        if (!id.startsWith('ach-')) extended.add(id);
      }
    }
    for (const id of Object.keys(getRouteChecks(block.id))) pickups.add(id);
  }
  if (gate.id === 'gate-day13-end') {
    for (const id of WORLD_SIDE_QUEST_IDS) pickups.add(id);
    for (const id of ALL_LAST_ONE_IDS.slice(0, 28)) pickups.add(id);
    for (const id of UNIQUE_SPAWN_IDS) pickups.add(id);
    for (const earlier of DAYS_WALKTHROUGH.slice(0, 13)) {
      for (const block of earlier.blocks) {
        for (const id of Object.keys(getRouteChecks(block.id))) pickups.add(id);
      }
    }
  }
  return [gate.id, {
    story: [...story],
    platinum: [...new Set([...story, ...extended])],
    '100%': [...new Set([...story, ...extended, ...pickups])],
  }];
}));

export function evaluateCutoffGate(
  gate: CutoffGateSpec,
  checked: Record<string, true>,
  playstyle: PlaystyleMode,
): EvaluatedCutoffGate {
  const uncheckedIds = GATE_CHECKS.get(gate.id)![playstyle].filter((id) => {
    if (id === 'sq-14' && checked['sq-13']) return false;
    if (id === 'route-journal-choice' && (checked['sq-13'] || checked['sq-14'])) return false;
    return !checked[id];
  });
  const extraRemaining: string[] = [];
  if (gate.id === 'gate-day12-end' && playstyle !== 'story') {
    const done = countWorldSideQuests(checked);
    if (done < EXTRA_DAY_QUEST_TARGET) {
      extraRemaining.push(`Extra Day: ${done}/${EXTRA_DAY_QUEST_TARGET} Side Quests toward the recommended Eradia target (${EXTRA_DAY_QUEST_TARGET - done} more).`);
    }
  }
  const remainingCount = uncheckedIds.length + extraRemaining.length;
  return { ...gate, uncheckedIds, extraRemaining, remainingCount, safeToAdvance: remainingCount === 0 };
}

export function getDayCutoffGates(day: number, checked: Record<string, true>, playstyle: PlaystyleMode): EvaluatedCutoffGate[] {
  return CUTOFF_GATES.filter((gate) => gate.day === day).map((gate) => evaluateCutoffGate(gate, checked, playstyle));
}

export function getNextMissableCutoff(day: number, checked: Record<string, true>, playstyle: PlaystyleMode): EvaluatedCutoffGate | undefined {
  for (const gate of CUTOFF_GATES) {
    if (!gate.cutoff || gate.day < day) continue;
    const result = evaluateCutoffGate(gate, checked, playstyle);
    if (!result.safeToAdvance) return result;
  }
  return undefined;
}
