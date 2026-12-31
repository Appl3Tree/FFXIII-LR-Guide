import { build } from 'esbuild';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

async function loadModule(relPath) {
  const entryPath = path.join(ROOT, 'src', `${relPath}.ts`);
  const tmpFile = path.join(
    os.tmpdir(),
    `ff13lr-audit-miss-${Date.now()}-${Math.random().toString(36).slice(2)}.mjs`,
  );
  await build({
    entryPoints: [entryPath],
    bundle: true,
    platform: 'node',
    format: 'esm',
    outfile: tmpFile,
  });
  try {
    return await import(pathToFileURL(tmpFile).href);
  } finally {
    await fs.unlink(tmpFile).catch(() => {});
  }
}

const [walkthrough, sideQuests, canvas, lastOnes, bestiary, gear, achievements] = await Promise.all([
  loadModule('data/daysWalkthrough'),
  loadModule('data/sideQuests'),
  loadModule('data/canvasOfPrayers'),
  loadModule('data/lastOnesAndLair'),
  loadModule('data/bestiary'),
  loadModule('data/gearAndShops'),
  loadModule('data/achievements'),
]);

const errors = [];
function check(condition, message) {
  if (!condition) errors.push(message);
}

const normalize = (value) => String(value ?? '').replace(/[’‘]/g, "'").replace(/[–—]/g, '-');
function cues(label, text, ...patterns) {
  const norm = normalize(text);
  for (const pattern of patterns) {
    check(pattern.test(norm), `${label}: missing required warning/rule (${pattern})`);
  }
}

const sqById = new Map(sideQuests.SIDE_QUESTS.map((q) => [q.id, q]));
const copByName = new Map(canvas.CANVAS_OF_PRAYERS.map((c) => [c.name, c]));
const dayByNum = new Map(walkthrough.DAYS_WALKTHROUGH.map((d) => [d.day, d]));
const dayText = (num) => {
  const d = dayByNum.get(num);
  if (!d) return '';
  return [
    d.safeTitle,
    d.realTitle,
    d.summary,
    d.cutoffWarning,
    ...d.blocks.flatMap((b) => [b.title, b.safeTitle, b.details, ...(b.tactics ?? [])]),
  ].join(' ');
};

// 1. Whither Faith (sq-01): Day 1 23:45 hard cutoff warning
const whither = sqById.get('sq-01');
check(Boolean(whither && whither.name === 'Whither Faith'), 'Missing Side Quest sq-01 (Whither Faith)');
check(whither?.tags.includes('missable'), 'Whither Faith must be tagged missable');
cues(
  'Whither Faith catalog',
  `${whither?.timeWindow} ${whither?.availableDays} ${whither?.missableNote}`,
  /23:45/,
  /Day 1/i,
  /fail/i,
);
const day1WhitherBlock = dayByNum.get(1)?.blocks.find((b) => b.linkedQuestId === 'sq-01');
check(Boolean(day1WhitherBlock && day1WhitherBlock.missable), 'Day 1 must contain missable Whither Faith block');
cues('Day 1 Whither Faith schedule', `${dayByNum.get(1)?.cutoffWarning} ${day1WhitherBlock?.details}`, /23:45/, /Whither Faith/i);

// 2. Where Are You, Holmes? (sq-02): Day 1 exclusive 06:00 cutoff
const holmes = sqById.get('sq-02');
check(Boolean(holmes && holmes.name === 'Where Are You, Holmes?'), 'Missing Side Quest sq-02 (Where Are You, Holmes?)');
check(holmes?.tags.includes('missable'), 'Where Are You, Holmes? must be tagged missable');
cues(
  'Where Are You, Holmes? catalog',
  `${holmes?.timeWindow} ${holmes?.availableDays} ${holmes?.missableNote}`,
  /Day 1/i,
  /06:00/,
  /fail/i,
);
const day1HolmesBlock = dayByNum.get(1)?.blocks.find((b) => b.linkedQuestId === 'sq-02');
check(Boolean(day1HolmesBlock && day1HolmesBlock.missable), 'Day 1 must contain missable Holmes cutoff block');
cues('Day 1 Holmes schedule', `${dayByNum.get(1)?.cutoffWarning} ${day1HolmesBlock?.details}`, /Holmes/i, /06:00/);

// 3. The Avid Reader (sq-13) <-> To Save the Sinless (sq-14) mutual exclusion
const avid = sqById.get('sq-13');
const sinless = sqById.get('sq-14');
check(avid?.name === 'The Avid Reader', 'sq-13 must be The Avid Reader');
check(sinless?.name === 'To Save the Sinless', 'sq-14 must be To Save the Sinless');
cues('Avid Reader mutual exclusion', `${avid?.mutuallyExclusiveWith} ${avid?.missableNote} ${avid?.summary}`, /To Save the Sinless/i, /Dark Knight/i, /fail/i);
cues('To Save the Sinless mutual exclusion', `${sinless?.mutuallyExclusiveWith} ${sinless?.missableNote} ${sinless?.summary}`, /The Avid Reader/i, /Dark Knight/i);
const darkKnightGarb = gear.LR_GARBS.find((g) => g.name === 'Dark Knight');
check(darkKnightGarb?.tags.includes('missable'), 'Dark Knight garb must be tagged missable');

// 4. Last One Standing (sq-59): NG+ turn-in + 3 Final Day Last Ones + Cactair (NOT Aeronite)
const lastOneStanding = sqById.get('sq-59');
check(lastOneStanding?.name === 'Last One Standing', 'sq-59 must be Last One Standing');
check(lastOneStanding?.ngPlusOnly === true, 'Last One Standing must set ngPlusOnly: true');
check(lastOneStanding?.tags.includes('ng-plus'), 'Last One Standing must include ng-plus tag');
cues(
  'Last One Standing catalog',
  `${lastOneStanding?.availableDays} ${lastOneStanding?.summary} ${lastOneStanding?.missableNote}`,
  /NG\+/i,
  /31/,
  /Cactair/i,
  /Arcangeli/i,
  /Chimera/i,
  /Sugriva/i,
  /Bladed Lance/i,
);
const day14NgPlusBlock = dayByNum.get(14)?.blocks.find((b) => b.linkedQuestId === 'sq-59');
check(Boolean(day14NgPlusBlock && day14NgPlusBlock.isNgPlus), 'Day 14 must include NG+ Last One Standing turn-in block');

// 5. Canvas of Prayers extinction warnings (Trapped, Niblet/Gremlin/Hoplite/Zaltys/Gaunt/Meonekton)
const canvasWithExtinction = canvas.CANVAS_OF_PRAYERS.filter((c) => Boolean(c.extinctionWarning));
check(
  canvasWithExtinction.length >= 15,
  `Expected 15+ Canvas quests with extinction warnings, got ${canvasWithExtinction.length}`,
);
const trapped = copByName.get('Trapped');
check(Boolean(trapped), 'Missing Canvas quest "Trapped"');
cues('Canvas "Trapped" extinction warning', `${trapped?.requirements} ${trapped?.extinctionWarning}`, /Niblet/i, /Gremlin/i, /Free Will|Ultimate Lair/i);
cues('Day 13 pre-Lair Canvas warning', dayText(13), /83 Canvas/i, /extinguish/i, /Meonekton/i, /65,535/);

// 6. Extra Day (Day 13) Eradia unlock rule
const bonusRule = walkthrough.CHRONOSTASIS_AND_DIFFICULTY_GUIDE.bonusDayThreshold;
check(bonusRule.canvasCounts === false, 'bonusDayThreshold.canvasCounts MUST be false');
cues('Extra Day mandatory Main Quests', bonusRule.mandatoryRequirement, /5 Main Quests/i, /Day 12/i);
cues('Extra Day Side Quest target', `${bonusRule.safeSideQuestTarget} ${bonusRule.hiddenWeightNotes}`, /45|50/, /Side Quests/i, /Eradia/i);
cues('Extra Day trigger timing', bonusRule.triggerTiming, /06:00/, /Day 12/i, /Ark/i);
const beyondThirteen = achievements.LR_ACHIEVEMENTS.find((a) => a.name === 'Beyond Thirteen');
cues('Beyond Thirteen achievement guideTip', beyondThirteen?.guideTip ?? '', /5 Main Quests/i, /Canvas.*NOT/i, /Day 12/i);

// 7. Day 13 & Day 14 Cathedral / Door of Creation Point of No Return
const ponrText = walkthrough.CHRONOSTASIS_AND_DIFFICULTY_GUIDE.pointOfNoReturn.join(' ');
cues('PONR Guide', ponrText, /06:00/, /Door of Creation/i, /Four Trials/i, /Ultima Weapon/i, /Arcangeli/i, /Chimera/i, /Sugriva/i);
cues('Day 13 cutoffWarning', dayByNum.get(13)?.cutoffWarning ?? '', /06:00/, /POINT OF NO RETURN/i);
cues('Day 14 cutoffWarning & blocks', dayText(14), /Door of Creation/i, /Four Trials/i, /Ultima Weapon/i, /Ultima Shield/i, /Arcangeli/i, /Chimera/i, /Sugriva/i);
const finalBlocks = dayByNum.get(14)?.blocks ?? [];
const trialsIndex = finalBlocks.findIndex((block) => block.checkIds?.includes('ach-lr-14'));
const finaleIndex = finalBlocks.findIndex((block) => block.checkIds?.includes('ach-lr-07'));
for (const lastOne of lastOnes.LAST_ONES.filter((lo) => lo.finalDayOnly)) {
  const huntIndex = finalBlocks.findIndex((block) => block.checkIds?.includes(lastOne.id));
  check(trialsIndex >= 0 && huntIndex >= trialsIndex && huntIndex < finaleIndex,
    `${lastOne.omegaName} must be scheduled with or after the trials and before the finale`);
}
const luxerionClearIndex = walkthrough.DAYS_WALKTHROUGH.findIndex((day) =>
  day.blocks.some((block) => block.checkIds?.includes('ach-lr-03')),
);
const treasuredBallIndex = walkthrough.DAYS_WALKTHROUGH.findIndex((day) =>
  day.blocks.some((block) => block.checkIds?.includes('sq-10')),
);
check(luxerionClearIndex >= 0 && treasuredBallIndex > luxerionClearIndex,
  'Treasured Ball must be scheduled in a daytime stop after the overnight MQ 1-5 clear');

// 8. Additional critical missable/mechanical guards:
//    - Day-scaled bosses cutoffs (Snow+ Day 6, Noel+ Day 7, Parandus Day 7 480k)
//    - 0 Hard Mode achievements; exactly 6 NG+ achievements
const snowPlus = bestiary.LR_BESTIARY.find((e) => e.id === 'enemy-snow-plus');
const noelPlus = bestiary.LR_BESTIARY.find((e) => e.id === 'enemy-noel-plus');
cues('Snow+ starts Day 6', `${snowPlus?.baseHp} ${snowPlus?.dayScalingNote}`, /Day 6|Days 6/, /700,000/);
cues('Noel+ starts Day 7', `${noelPlus?.baseHp} ${noelPlus?.dayScalingNote}`, /Day 7|Days 7/, /860,000/);
check(
  achievements.LR_ACHIEVEMENT_OVERVIEW.hardModeRequiredCount === 0 &&
    achievements.LR_ACHIEVEMENT_OVERVIEW.ngPlusRequiredCount === 6,
  'Achievement overview must verify 0 Hard Mode required and 6 NG+ required',
);
const meonektonFloor = lastOnes.ULTIMATE_LAIR_FLOORS.find((f) => f.floor === 16);
cues('Lair Floor 16 Meonekton Ω warning', `${meonektonFloor?.encounterName} ${meonektonFloor?.skipNote}`, /Meonekton/i, /NOT SKIP/i, /65,535/);

if (errors.length) {
  console.error(`AUDIT:MISSABLES FAILED (${errors.length} issue${errors.length === 1 ? '' : 's'})\n${errors.map((m) => `- ${m}`).join('\n')}`);
  process.exit(1);
}

console.log(
  `AUDIT:MISSABLES PASSED — Day 1 23:45 Whither Faith & 06:00 Holmes cutoffs, Avid Reader <-> To Save the Sinless mutual exclusion, NG+ Last One Standing turn-in, ${canvasWithExtinction.length} Canvas extinction warnings, Extra Day Eradia rules, Day 13/14 Door of Creation PONR, and Floor 16 Meonekton Ω guard verified.`,
);
