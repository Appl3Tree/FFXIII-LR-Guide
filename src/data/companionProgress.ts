import type { PlaystyleMode } from '../lib/companionStorage';
import type { GuidePlatform } from '../types/guide';
import {
  ALL_ACHIEVEMENT_IDS,
  ALL_CANVAS_IDS,
  ALL_GARB_IDS,
  ALL_LAST_ONE_IDS,
  ALL_SCHEDULE_IDS,
  ALL_SIDE_QUEST_IDS,
  PC_GARB_IDS,
  SHARED_ACHIEVEMENT_IDS,
  UNIQUE_SPAWN_IDS,
} from './progressIds';
import { NON_GARB_ROUTE_CHECK_IDS } from './routeChecks';

const STORY_SCHEDULE_IDS = [
  'day00-01', 'day00-02', 'day01-01', 'day01-03', 'day02-01', 'day02-02', 'day02-04',
  'day03-03', 'day04-02', 'day04-03', 'day04-04', 'day05-02', 'day05-03', 'day06-01',
  'day06-02', 'day06-03', 'day07-01', 'day07-02', 'day07-03', 'day09-03', 'day10-01',
  'day14-03', 'day14-04',
];
const STORY_SCHEDULE_SET = new Set(STORY_SCHEDULE_IDS);
const STORY_QUEST_IDS = ['sq-01'];
const PLATINUM_LAST_ONES = ['lo-16'];
const PLATINUM_UNIQUES = ['uq-aeronite', 'uq-ereshkigal'];
const WORLD_QUEST_IDS = ALL_SIDE_QUEST_IDS.filter((id) => id !== 'sq-59');
const NONE: readonly string[] = [];

export const EXTRA_DAY_QUEST_TARGET = 50;

export function isScheduleTarget(id: string, playstyle: PlaystyleMode): boolean {
  return playstyle !== 'story' || STORY_SCHEDULE_SET.has(id);
}

interface ProgressCount {
  done: number;
  total: number;
}

function count(checked: Record<string, true>, ids: readonly string[], total = ids.length): ProgressCount {
  let done = 0;
  for (const id of ids) {
    if (checked[id]) done++;
    if (done === total) break;
  }
  return { done, total };
}

export function countWorldSideQuests(checked: Record<string, true>): number {
  const done = count(checked, WORLD_QUEST_IDS).done;
  // The two journal outcomes cannot both count toward a single run’s Eradia.
  return done - (checked['sq-13'] && checked['sq-14'] ? 1 : 0);
}

export function getPlaystyleSummary(checked: Record<string, true>, playstyle: PlaystyleMode, platform: GuidePlatform) {
  const story = playstyle === 'story';
  const full = playstyle === '100%';
  const pc = platform === 'steam' || platform === 'win-store';
  const schedule = count(checked, story ? STORY_SCHEDULE_IDS : ALL_SCHEDULE_IDS);
  const sideQuests = playstyle === 'platinum'
    ? { done: Math.min(EXTRA_DAY_QUEST_TARGET, countWorldSideQuests(checked)), total: EXTRA_DAY_QUEST_TARGET }
    : count(checked, story ? STORY_QUEST_IDS : ALL_SIDE_QUEST_IDS);
  const canvas = count(checked, story ? NONE : ALL_CANVAS_IDS);
  const lastOnes = count(checked, story ? NONE : full ? ALL_LAST_ONE_IDS : PLATINUM_LAST_ONES);
  const uniques = count(checked, story ? NONE : full ? UNIQUE_SPAWN_IDS : PLATINUM_UNIQUES);
  const achievements = count(checked, story ? NONE : platform === 'ps3' ? ALL_ACHIEVEMENT_IDS : SHARED_ACHIEVEMENT_IDS);
  const garbs = count(checked, full ? pc ? PC_GARB_IDS : ALL_GARB_IDS : NONE);
  const route = count(checked, full ? NON_GARB_ROUTE_CHECK_IDS : NONE);

  const done = schedule.done + sideQuests.done + canvas.done + lastOnes.done + uniques.done + achievements.done + garbs.done + route.done;
  const total = schedule.total + sideQuests.total + canvas.total + lastOnes.total + uniques.total + achievements.total + garbs.total + route.total;
  return { done, total, percent: (done / total) * 100, schedule, sideQuests, canvas, lastOnes, uniques, achievements, garbs, route };
}
