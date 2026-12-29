function numberedIds(prefix: string, total: number, width: number): string[] {
  return Array.from({ length: total }, (_, i) => `${prefix}-${String(i + 1).padStart(width, '0')}`);
}

export const ALL_SCHEDULE_IDS: string[] = [
  'day00-01',
  'day00-02',
  'day01-01',
  'day01-02',
  'day01-03',
  'day01-04',
  'day02-01',
  'day02-02',
  'day02-03',
  'day02-04',
  'day03-01',
  'day03-02',
  'day03-03',
  'day04-01',
  'day04-02',
  'day04-03',
  'day04-04',
  'day05-01',
  'day05-02',
  'day05-03',
  'day06-01',
  'day06-02',
  'day06-03',
  'day07-01',
  'day07-02',
  'day07-03',
  'day08-01',
  'day08-02',
  'day08-03',
  'day09-01',
  'day09-02',
  'day09-03',
  'day10-01',
  'day10-02',
  'day10-03',
  'day11-01',
  'day11-02',
  'day11-03',
  'day12-01',
  'day12-02',
  'day12-03',
  'day13-01',
  'day13-02',
  'day13-03',
  'day13-04',
  'day14-01',
  'day14-02',
  'day14-03',
  'day14-04',
  'day14-05',
];

export const ALL_SIDE_QUEST_IDS: string[] = numberedIds('sq', 66, 2);
export const ALL_CANVAS_IDS: string[] = numberedIds('cop', 83, 2);
export const ALL_LAST_ONE_IDS: string[] = numberedIds('lo', 31, 2);
export const ALL_GARB_IDS: string[] = numberedIds('garb', 92, 2);
export const PC_GARB_IDS: string[] = ALL_GARB_IDS.slice(0, 90);
export const UNIQUE_SPAWN_IDS: string[] = [
  'uq-cactair',
  'uq-aeronite',
  'uq-ereshkigal',
  'uq-desmond',
];

export const PS3_PLATINUM_ID = 'ach-lr-01';
export const ALL_ACHIEVEMENT_IDS: string[] = numberedIds('ach-lr', 43, 2);
export const SHARED_ACHIEVEMENT_IDS: string[] = ALL_ACHIEVEMENT_IDS.filter(
  (id) => id !== PS3_PLATINUM_ID,
);

export const ALL_TRACKABLE_IDS: string[] = [
  ...ALL_SCHEDULE_IDS,
  ...ALL_SIDE_QUEST_IDS,
  ...ALL_CANVAS_IDS,
  ...ALL_LAST_ONE_IDS,
  ...UNIQUE_SPAWN_IDS,
  ...ALL_ACHIEVEMENT_IDS,
];

