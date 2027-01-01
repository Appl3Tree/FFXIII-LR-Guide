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
    `ff13lr-audit-data-${Date.now()}-${Math.random().toString(36).slice(2)}.mjs`,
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

const [
  walkthrough,
  dayMeta,
  forgeRules,
  sideQuests,
  canvas,
  lastOnes,
  bestiary,
  gear,
  spheres,
  achievements,
  progress,
  companionProgress,
  routeChecks,
  cutoffGates,
  progressLabels,
] = await Promise.all([
  loadModule('data/daysWalkthrough'),
  loadModule('data/dayMeta'),
  loadModule('data/forgeRules'),
  loadModule('data/sideQuests'),
  loadModule('data/canvasOfPrayers'),
  loadModule('data/lastOnesAndLair'),
  loadModule('data/bestiary'),
  loadModule('data/gearAndShops'),
  loadModule('data/treasureSpheres'),
  loadModule('data/achievements'),
  loadModule('data/progressIds'),
  loadModule('data/companionProgress'),
  loadModule('data/routeChecks'),
  loadModule('data/cutoffGates'),
  loadModule('data/progressLabels'),
]);

const errors = [];
function check(condition, message) {
  if (!condition) errors.push(message);
}

function checkUniqueIds(label, entries) {
  const seen = new Set();
  for (const entry of entries) {
    check(typeof entry.id === 'string' && entry.id.trim().length > 0, `${label}: empty ID`);
    check(!seen.has(entry.id), `${label}: duplicate ID ${entry.id}`);
    seen.add(entry.id);
  }
  return seen;
}

function checkIdParity(label, expected, actual) {
  const expSet = new Set(expected);
  const actSet = new Set(actual);
  const missing = expected.filter((id) => !actSet.has(id));
  const extra = actual.filter((id) => !expSet.has(id));
  check(expSet.size === expected.length, `${label}: duplicate expected IDs`);
  check(actSet.size === actual.length, `${label}: duplicate actual IDs`);
  check(!missing.length, `${label}: missing ${missing.join(', ')}`);
  check(!extra.length, `${label}: unexpected ${extra.join(', ')}`);
}

// 1. 15 Days (0..14) & Schedule Blocks
const days = walkthrough.DAYS_WALKTHROUGH;
check(days.length === 15, `Expected 15 days (0..14), got ${days.length}`);
for (let d = 0; d <= 14; d += 1) {
  check(days[d]?.day === d, `Day index ${d}: expected day=${d}, got ${days[d]?.day}`);
  check(days[d]?.blocks?.length > 0, `Day ${d}: must have at least one schedule block`);
}
const allBlocks = days.flatMap((d) => d.blocks);
const blockIds = checkUniqueIds('Schedule blocks', allBlocks);
checkIdParity('Schedule progressIds parity', allBlocks.map((b) => b.id), progress.ALL_SCHEDULE_IDS);

// 1b. DAY_META parity with DAYS_WALKTHROUGH + bundle-split module guards
const metaList = dayMeta.DAY_META;
check(metaList.length === days.length, `DAY_META length mismatch: expected ${days.length}, got ${metaList.length}`);
for (let d = 0; d < days.length; d += 1) {
  const day = days[d];
  const meta = metaList[d];
  const expectedBlockIds = day.blocks.map((b) => b.id);
  check(meta?.day === day.day, `DAY_META[${d}]: day mismatch`);
  check(meta?.dayCode === day.dayCode, `DAY_META[${d}]: dayCode mismatch`);
  check(meta?.safeTitle === day.safeTitle, `DAY_META[${d}]: safeTitle mismatch`);
  check(meta?.realTitle === day.realTitle, `DAY_META[${d}]: realTitle mismatch`);
  check(meta?.regions === day.regions, `DAY_META[${d}]: regions mismatch`);
  check(meta?.summary === day.summary, `DAY_META[${d}]: summary mismatch`);
  check(meta?.cutoffWarning === day.cutoffWarning, `DAY_META[${d}]: cutoffWarning mismatch`);
  check(meta?.blockCount === day.blocks.length, `DAY_META[${d}]: blockCount mismatch`);
  check(
    JSON.stringify(meta?.blockIds) === JSON.stringify(expectedBlockIds),
    `DAY_META[${d}]: blockIds mismatch`,
  );
  check(meta?.hasCutoff === Boolean(day.cutoffWarning), `DAY_META[${d}]: hasCutoff mismatch`);
}
check(
  JSON.stringify(walkthrough.CHRONOSTASIS_AND_DIFFICULTY_GUIDE) ===
    JSON.stringify(dayMeta.CHRONOSTASIS_AND_DIFFICULTY_GUIDE),
  'daysWalkthrough.ts must re-export CHRONOSTASIS_AND_DIFFICULTY_GUIDE from dayMeta.ts',
);
check(
  JSON.stringify(gear.LR_FORGE_UPGRADE_RULES) === JSON.stringify(forgeRules.LR_FORGE_UPGRADE_RULES),
  'gearAndShops.ts must re-export LR_FORGE_UPGRADE_RULES from forgeRules.ts',
);
const progressIdsSource = await fs.readFile(path.join(ROOT, 'src', 'data', 'progressIds.ts'), 'utf8');
check(
  !/^\s*import\s+/m.test(progressIdsSource),
  'src/data/progressIds.ts must have ZERO dataset/module imports for bundle splitting',
);

// 2. 66 Side Quests (20 Luxerion / 16 Yusnaan / 22 Wildlands / 8 Dead Dunes)
const sqList = sideQuests.SIDE_QUESTS;
check(sqList.length === 66, `Expected 66 Side Quests, got ${sqList.length}`);
const sqIds = checkUniqueIds('Side Quests', sqList);
const expectedSqRegions = { Luxerion: 20, Yusnaan: 16, Wildlands: 22, 'Dead Dunes': 8 };
for (const [region, expected] of Object.entries(expectedSqRegions)) {
  const actual = sqList.filter((sq) => sq.region === region).length;
  check(actual === expected, `Side Quests (${region}): expected ${expected}, got ${actual}`);
}
checkIdParity('Side Quests progressIds parity', sqList.map((sq) => sq.id), progress.ALL_SIDE_QUEST_IDS);

// 3. 83 Canvas of Prayers (13 Luxerion / 14 Yusnaan / 25 Wildlands / 18 Dead Dunes / 13 Global)
const copList = canvas.CANVAS_OF_PRAYERS;
check(copList.length === 83, `Expected 83 Canvas of Prayers, got ${copList.length}`);
const copIds = checkUniqueIds('Canvas of Prayers', copList);
const expectedCopRegions = {
  Luxerion: 13,
  Yusnaan: 14,
  Wildlands: 25,
  'Dead Dunes': 18,
  Global: 13,
};
for (const [region, expected] of Object.entries(expectedCopRegions)) {
  const actual = copList.filter((c) => c.region === region).length;
  check(actual === expected, `Canvas (${region}): expected ${expected}, got ${actual}`);
}
checkIdParity('Canvas progressIds parity', copList.map((c) => c.id), progress.ALL_CANVAS_IDS);

// 4. 31 Last Ones + 33 Ultimate Lair Floors
const loList = lastOnes.LAST_ONES;
const lairFloors = lastOnes.ULTIMATE_LAIR_FLOORS;
const uniqueSpawns = lastOnes.UNIQUE_ONE_SPAWNS;
check(loList.length === 31, `Expected 31 Last Ones, got ${loList.length}`);
const loIds = checkUniqueIds('Last Ones', loList);
const uqIds = checkUniqueIds('Unique Spawns', uniqueSpawns);
checkIdParity('Last Ones progressIds parity', loList.map((lo) => lo.id), progress.ALL_LAST_ONE_IDS);
checkIdParity('Unique Spawns progressIds parity', uniqueSpawns.map((u) => u.id), progress.UNIQUE_SPAWN_IDS);

check(lairFloors.length === 33, `Expected 33 Ultimate Lair floors, got ${lairFloors.length}`);
for (let f = 1; f <= 33; f += 1) {
  const floor = lairFloors[f - 1];
  check(floor?.floor === f, `Lair floor index ${f}: expected floor ${f}, got ${floor?.floor}`);
  if (f <= 28) {
    check(floor?.kind === 'last-one', `Lair Floor ${f}: expected kind='last-one'`);
    check(loIds.has(floor?.linkedLastOneId), `Lair Floor ${f}: broken linkedLastOneId ${floor?.linkedLastOneId}`);
  } else if (f <= 32) {
    check(floor?.kind === 'treasure', `Lair Floor ${f}: expected kind='treasure'`);
  } else {
    check(floor?.kind === 'superboss', 'Lair Floor 33: expected kind="superboss"');
  }
}
const finalDayLastOnes = loList.filter((lo) => lo.finalDayOnly && lo.lairFloor === null);
check(finalDayLastOnes.length === 3, `Expected 3 Final Day exclusive Last Ones, got ${finalDayLastOnes.length}`);

// 5. 43 Achievements (1 PS3 Platinum + 42 shared totaling 1,000G; 0 Hard Mode required; 6 NG+)
const achList = achievements.LR_ACHIEVEMENTS;
check(achList.length === 43, `Expected 43 Achievements/Trophies, got ${achList.length}`);
const achIds = checkUniqueIds('Achievements', achList);
const sharedAch = achList.filter((a) => a.grade !== 'Platinum');
check(sharedAch.length === 42, `Expected 42 non-Platinum achievements, got ${sharedAch.length}`);
const gamerscore = sharedAch.reduce((sum, a) => sum + (a.xboxGamerscore ?? 0), 0);
check(gamerscore === 1000, `Expected 1,000G total Xbox Gamerscore, got ${gamerscore}G`);
const ngPlusAch = sharedAch.filter((a) => a.requiresNgPlus);
check(ngPlusAch.length === 6, `Expected 6 NG+-required non-Platinum achievements, got ${ngPlusAch.length}`);
checkIdParity('All Achievements progressIds parity', achList.map((a) => a.id), progress.ALL_ACHIEVEMENT_IDS);
checkIdParity('Shared Achievements progressIds parity', sharedAch.map((a) => a.id), progress.SHARED_ACHIEVEMENT_IDS);

// 6. 92 Garbs (90 stock PC; Tomb Raider included; ONLY Midgar's Flower Girl & Siegfried omitted)
const garbs = gear.LR_GARBS;
check(garbs.length === 92, `Expected 92 Garbs, got ${garbs.length}`);
const garbIds = checkUniqueIds('Garbs', garbs);
const pcGarbs = garbs.filter((g) => g.pcIncluded);
check(pcGarbs.length === 90, `Expected 90 stock PC Garbs, got ${pcGarbs.length}`);
const omittedOnPc = garbs.filter((g) => !g.pcIncluded).map((g) => g.name).sort();
const expectedOmitted = ["Midgar's Flower Girl", 'Siegfried'].sort();
check(
  JSON.stringify(omittedOnPc) === JSON.stringify(expectedOmitted),
  `PC-omitted garbs must be exactly ${JSON.stringify(expectedOmitted)}, got ${JSON.stringify(omittedOnPc)}`,
);
const tombRaider = garbs.find((g) => g.name === 'Tomb Raider');
check(
  Boolean(tombRaider && tombRaider.pcIncluded && tombRaider.availability === 'dlc-pc-included'),
  'Tomb Raider garb MUST be flagged as included on PC (dlc-pc-included)',
);

const hardModeGarbs = garbs.filter((g) => g.availability === 'hard-mode');
const hardModeChecklist = forgeRules.HARD_MODE_SHOP_GARBS;
check(hardModeChecklist.length === 13, 'Hard Mode shop checklist must contain 13 garbs');
checkIdParity('Hard Mode shop checklist', hardModeGarbs.map((g) => g.id), hardModeChecklist.map((row) => row.garbId));
for (const row of hardModeChecklist) {
  const garb = hardModeGarbs.find((g) => g.id === row.garbId);
  check(garb?.name === row.garb && garb.region === row.region && garb.price === row.price,
    `${row.garbId}: Hard Mode shop checklist does not match the Gear catalog`);
}
const trophyGarb = forgeRules.PALLAS_ATHENA_REWARD;
check(garbs.some((garb) => garb.id === trophyGarb.garbId && garb.name === trophyGarb.garb && garb.availability !== 'hard-mode'),
  'Pallas Athena must use the existing trophy reward garb ID, separate from Hard Mode shop garbs');

// 7. Weapons, Shields, Accessories, Items & Shops unique IDs + non-empty catalogs
const weaponIds = checkUniqueIds('Weapons', gear.LR_WEAPONS);
const shieldIds = checkUniqueIds('Shields', gear.LR_SHIELDS);
const accessoryIds = checkUniqueIds('Accessories', gear.LR_ACCESSORIES);
const itemIds = checkUniqueIds('Items', gear.LR_ITEMS);
const shopIds = checkUniqueIds('Shops', gear.LR_SHOPS);
const abilities = gear.LR_ABILITIES_GUIDE ?? [];
const abilityIds = checkUniqueIds('Abilities', abilities);
check(weaponIds.size >= 70, `Expected comprehensive Weapons catalog (70+), got ${weaponIds.size}`);
check(shieldIds.size >= 50, `Expected comprehensive Shields catalog (50+), got ${shieldIds.size}`);
check(accessoryIds.size >= 80, `Expected comprehensive Accessories catalog (80+), got ${accessoryIds.size}`);
check(itemIds.size >= 45, `Expected expanded Items catalog (45+ incl. 24+ Canvas drops & key items), got ${itemIds.size}`);
check(shopIds.size >= 10, `Expected comprehensive Shops catalog (10+), got ${shopIds.size}`);
check(abilityIds.size >= 20, `Expected comprehensive Abilities & Synthesis guide (20+), got ${abilityIds.size}`);
for (const ability of abilities) {
  check(ability.id.startsWith('abl-'), `Ability ${ability.id}: ID must use "abl-" prefix`);
}

// 8. Bestiary completeness & verified stats
const enemies = bestiary.LR_BESTIARY;
const enemyIds = checkUniqueIds('Bestiary', enemies);
const enemyById = new Map(enemies.map((e) => [e.id, e]));
const requiredEnemyIds = [
  'enemy-zaltys',
  'enemy-chocobo-eater',
  'enemy-noel',
  'enemy-noel-plus',
  'enemy-snow',
  'enemy-snow-plus',
  'enemy-snow-plusplus',
  'enemy-gurangatch',
  'enemy-grendel',
  'enemy-parandus',
  'enemy-caius',
  'enemy-cactair',
  'enemy-zomok',
  'enemy-desmond',
  'enemy-aeronite',
  'enemy-ereshkigal',
  'enemy-bhunivelze',
  'enemy-bhunivelze-plus',
  'enemy-monad',
  'enemy-monad-plus',
];
for (const reqId of requiredEnemyIds) {
  check(enemyIds.has(reqId), `Bestiary missing required enemy ID ${reqId}`);
}
const validElements = ['Fire', 'Ice', 'Lightning', 'Wind', 'Physical', 'Magic'];
const validAffinityLabels = new Set(['Weak', 'Halved', 'Resistant', 'Immune', 'Absorbs', 'Normal']);
for (const enemy of enemies) {
  check(Boolean(enemy.baseHp && enemy.staggerCondition && enemy.normalDrops), `${enemy.id}: missing baseHp/stagger/drops`);
  for (const el of validElements) {
    const val = enemy.affinities?.[el];
    check(validAffinityLabels.has(val), `${enemy.id}: invalid ${el} affinity "${val}"`);
  }
}
check(/480,000/.test(enemyById.get('enemy-parandus')?.baseHp ?? ''), 'Parandus must list 480,000 HP');
check(enemyById.get('enemy-chimera')?.extinctionCount === 15, 'Chimera extinction count must be 15');
check(enemyById.get('enemy-cyclops')?.extinctionCount === 30, 'Cyclops extinction count must be 30');
check(enemyById.get('enemy-meonekton')?.extinctionCount === 65535, 'Meonekton extinction count must be 65,535');
check(/120,000/.test(enemyById.get('enemy-gaunt')?.baseHp ?? ''), 'Gaunt Ω base HP must be 120,000');
check(/21,840/.test(enemyById.get('enemy-miniflan')?.baseHp ?? ''), 'Miniflan Ω base HP must be 21,840');
check(
  dayMeta.BESTIARY_TOTAL_COUNT === enemies.length,
  `BESTIARY_TOTAL_COUNT (${dayMeta.BESTIARY_TOTAL_COUNT}) must equal LR_BESTIARY.length (${enemies.length})`,
);
check(
  !/\bverified\b/i.test(
    JSON.stringify([
      bestiary.BESTIARY_SCALING_NOTES,
      enemies,
      bestiary.SLAUGHTERHOUSE_ARENA_VARIANTS,
      bestiary.STORY_SCRIPTED_VARIANTS,
      spheres.TREASURE_SPHERES,
      spheres.TREASURE_SPHERE_NG_PLUS_RULES,
      spheres.TREASURE_SPHERE_REGION_META,
    ]),
  ),
  'Bestiary and Treasure Sphere runtime data must contain ZERO internal "Verified" jargon',
);
for (const v of bestiary.SLAUGHTERHOUSE_ARENA_VARIANTS ?? []) {
  check(enemyIds.has(v.baseEnemyId), `Slaughterhouse variant ${v.id}: broken baseEnemyId "${v.baseEnemyId}"`);
}
for (const v of bestiary.STORY_SCRIPTED_VARIANTS ?? []) {
  check(enemyIds.has(v.baseEnemyId), `Story variant ${v.id}: broken baseEnemyId "${v.baseEnemyId}"`);
}
const sphereList = spheres.TREASURE_SPHERES ?? [];
const sphereIds = checkUniqueIds('Treasure Spheres', sphereList);
check(sphereList.length === 123, `Expected 123 Treasure Spheres, got ${sphereList.length}`);
const expectedSphereRegions = {
  Luxerion: 16,
  Yusnaan: 27,
  Wildlands: 31,
  'Dead Dunes': 38,
  'Ultimate Lair': 4,
  'Final Day': 7,
};
for (const [region, expected] of Object.entries(expectedSphereRegions)) {
  const actual = sphereList.filter((s) => s.region === region).length;
  check(actual === expected, `Treasure Spheres (${region}): expected ${expected}, got ${actual}`);
}
const normalizeAccName = (name) => String(name).replace(/[’‘]/g, "'").toLowerCase();
const accByName = new Map(gear.LR_ACCESSORIES.map((a) => [normalizeAccName(a.name), a]));
for (const s of sphereList) {
  if (s.kind === 'head-accessory' || s.kind === 'arm-accessory') {
    const match = accByName.get(normalizeAccName(s.itemName));
    const expectedSlot = s.kind === 'head-accessory' ? 'Head' : 'Arm';
    check(
      Boolean(match && match.slot === expectedSlot),
      `Treasure Sphere ${s.id} (${s.itemName}): expected ${expectedSlot} accessory in LR_ACCESSORIES`,
    );
  }
}

// 8b. Every LastOneEntry.bestiaryId and LR_ABILITIES_GUIDE.linkedBestiaryIds must resolve in LR_BESTIARY
for (const lo of loList) {
  check(
    typeof lo.bestiaryId === 'string' && enemyIds.has(lo.bestiaryId),
    `Last One ${lo.id} (${lo.species}): missing or broken bestiaryId "${lo.bestiaryId}"`,
  );
}
for (const ability of abilities) {
  for (const enemyId of ability.linkedBestiaryIds ?? []) {
    check(
      enemyIds.has(enemyId),
      `Ability ${ability.id}: broken linkedBestiaryIds entry "${enemyId}"`,
    );
  }
}

// 9. Cross-reference integrity & unique terminal checkIds across ALL datasets
const validCheckIds = new Set([...blockIds, ...sqIds, ...copIds, ...loIds, ...uqIds, ...achIds]);
const validQuestIds = new Set([...sqIds, ...copIds]);
const seenTerminalCheckIds = new Map();

for (const block of allBlocks) {
  if (block.linkedEnemyId) {
    check(
      enemyIds.has(block.linkedEnemyId),
      `Schedule ${block.id}: broken linkedEnemyId "${block.linkedEnemyId}"`,
    );
  }
  if (block.linkedQuestId) {
    check(
      validQuestIds.has(block.linkedQuestId),
      `Schedule ${block.id}: broken linkedQuestId "${block.linkedQuestId}"`,
    );
  }
  for (const cid of block.checkIds ?? []) {
    check(validCheckIds.has(cid), `Schedule ${block.id}: broken checkId "${cid}"`);
    check(
      !seenTerminalCheckIds.has(cid),
      `Schedule ${block.id}: duplicate checkId "${cid}" already assigned on ${seenTerminalCheckIds.get(cid)}`,
    );
    seenTerminalCheckIds.set(cid, block.id);
  }
}

let totalDropLinks = 0;
for (const [label, list] of [
  ['Weapon', gear.LR_WEAPONS],
  ['Shield', gear.LR_SHIELDS],
  ['Accessory', gear.LR_ACCESSORIES],
  ['Item', gear.LR_ITEMS],
]) {
  for (const entry of list) {
    for (const drop of entry.droppedBy ?? []) {
      totalDropLinks += 1;
      check(
        enemyIds.has(drop.enemyId),
        `${label} ${entry.id}: broken droppedBy.enemyId "${drop.enemyId}"`,
      );
    }
  }
}
check(totalDropLinks >= 50, `Expected 50+ verified droppedBy enemy links, got ${totalDropLinks}`);

// 10. Global ID uniqueness across disjoint catalogs + ProgressSummary 100% math + labels
const globalIds = new Set();
for (const [label, ids] of [
  ['Schedule', [...blockIds]],
  ['Side Quests', [...sqIds]],
  ['Canvas', [...copIds]],
  ['Last Ones', [...loIds]],
  ['Unique Spawns', [...uqIds]],
  ['Achievements', [...achIds]],
  ['Bestiary', [...enemyIds]],
  ['Garbs', [...garbIds]],
  ['Weapons', [...weaponIds]],
  ['Shields', [...shieldIds]],
  ['Accessories', [...accessoryIds]],
  ['Items', [...itemIds]],
  ['Shops', [...shopIds]],
  ['Abilities', [...abilityIds]],
  ['Treasure Spheres', [...sphereIds]],
]) {
  for (const id of ids) {
    check(!globalIds.has(id), `Cross-dataset ID collision on "${id}" (${label})`);
    globalIds.add(id);
  }
}

const all100Checked = Object.fromEntries(
  [
    ...progress.ALL_TRACKABLE_IDS,
    ...progress.ALL_GARB_IDS,
    ...routeChecks.NON_GARB_ROUTE_CHECK_IDS,
  ].map((id) => [id, true]),
);
const storySummary = companionProgress.getPlaystyleSummary(all100Checked, 'story', 'steam');
const platSteamSummary = companionProgress.getPlaystyleSummary(all100Checked, 'platinum', 'steam');
const platPs3Summary = companionProgress.getPlaystyleSummary(all100Checked, 'platinum', 'ps3');
const fullSteamSummary = companionProgress.getPlaystyleSummary(all100Checked, '100%', 'steam');
const fullPs3Summary = companionProgress.getPlaystyleSummary(all100Checked, '100%', 'ps3');
check(
  storySummary.percent === 100 &&
    storySummary.total < platSteamSummary.total &&
    platSteamSummary.percent === 100 &&
    platSteamSummary.achievements.total === 42 &&
    platPs3Summary.achievements.total === 43 &&
    fullSteamSummary.percent === 100 &&
    fullSteamSummary.garbs.total === 90 &&
    fullPs3Summary.garbs.total === 92 &&
    fullSteamSummary.total > platSteamSummary.total,
  `Playstyle summary mismatch: story=${JSON.stringify(storySummary)} platSteam=${JSON.stringify(platSteamSummary)} fullSteam=${JSON.stringify(fullSteamSummary)}`,
);
const platOnlySteam = companionProgress.getPlaystyleSummary({ [progress.PS3_PLATINUM_ID]: true }, 'platinum', 'steam');
const platOnlyPs3 = companionProgress.getPlaystyleSummary({ [progress.PS3_PLATINUM_ID]: true }, 'platinum', 'ps3');
check(
  platOnlySteam.done === 0 && platOnlyPs3.achievements.done === 1,
  'PS3-only Platinum must not inflate Steam/Xbox completion denominator',
);
for (const id of Object.keys(routeChecks.ROUTE_CHECK_LABELS)) {
  if (id.startsWith('garb-')) check(garbIds.has(id), `Route check broken garb ID "${id}"`);
  if (id.startsWith('wpn-')) check(weaponIds.has(id), `Route check broken weapon ID "${id}"`);
  if (id.startsWith('shd-')) check(shieldIds.has(id), `Route check broken shield ID "${id}"`);
  if (id.startsWith('acc-')) check(accessoryIds.has(id), `Route check broken accessory ID "${id}"`);
}
check(cutoffGates.CUTOFF_GATES.length >= 18, `Expected 18+ cutoff gates, got ${cutoffGates.CUTOFF_GATES.length}`);
const allLabelIds = new Set([
  ...progress.ALL_TRACKABLE_IDS,
  ...progress.ALL_GARB_IDS,
  ...Object.keys(routeChecks.ROUTE_CHECK_LABELS),
]);
for (const id of allLabelIds) {
  for (const safe of [true, false]) {
    const label = progressLabels.getProgressLabel(id, safe);
    check(label && label !== id, `Unresolved ${safe ? 'safe' : 'full'} progress label for ${id}`);
  }
}

// 11. Zero placeholder / TODO / TBD markers in any catalog
const serialized = JSON.stringify([
  days,
  metaList,
  dayMeta.CHRONOSTASIS_AND_DIFFICULTY_GUIDE,
  forgeRules.LR_FORGE_UPGRADE_RULES,
  sqList,
  copList,
  loList,
  enemies,
  garbs,
  gear.LR_WEAPONS,
  gear.LR_SHIELDS,
  gear.LR_ACCESSORIES,
  gear.LR_ITEMS,
  abilities,
  sphereList,
  spheres.TREASURE_SPHERE_NG_PLUS_RULES,
  spheres.TREASURE_SPHERE_REGION_META,
  achList,
]);
check(!/\b(?:TODO|TBD|FIXME|PLACEHOLDER)\b/.test(serialized), 'Forbidden placeholder text found in data');

if (errors.length) {
  console.error(`AUDIT:DATA FAILED (${errors.length} issue${errors.length === 1 ? '' : 's'})\n${errors.map((m) => `- ${m}`).join('\n')}`);
  process.exit(1);
}

console.log(
  `AUDIT:DATA PASSED — 15 days (${allBlocks.length} blocks, DAY_META synced), 66 Side Quests (20/16/22/8), 83 Canvas (13/14/25/18/13), 31 Last Ones (bestiaryId linked) + 33 Lair floors, ${enemies.length} Bestiary entries (zero "Verified" jargon), 92 Garbs (90 stock PC), ${weaponIds.size} Weapons, ${shieldIds.size} Shields, ${accessoryIds.size} Accessories, ${itemIds.size} Items, ${abilityIds.size} Abilities, ${totalDropLinks} enemy drop links, 43 Trophies (42 = 1,000G), unique terminal checkIds, zero broken references.`,
);
