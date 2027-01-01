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
    `ff13lr-audit-search-${Date.now()}-${Math.random().toString(36).slice(2)}.mjs`,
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
  { buildSearchIndex, runSearch },
  walkthrough,
  sideQuests,
  canvas,
  lastOnes,
  bestiary,
  gear,
  spheres,
  achievements,
] = await Promise.all([
  loadModule('lib/search'),
  loadModule('data/daysWalkthrough'),
  loadModule('data/sideQuests'),
  loadModule('data/canvasOfPrayers'),
  loadModule('data/lastOnesAndLair'),
  loadModule('data/bestiary'),
  loadModule('data/gearAndShops'),
  loadModule('data/treasureSpheres'),
  loadModule('data/achievements'),
]);

const safe = buildSearchIndex(true);
const full = buildSearchIndex(false);

const errors = [];
function check(condition, message) {
  if (!condition) errors.push(message);
}

// 1. Index structure & unique IDs in both safe and full modes
for (const [mode, index] of [
  ['safe', safe],
  ['full', full],
]) {
  check(index.length >= 500, `${mode} search index unexpectedly small (${index.length})`);
  const seen = new Set();
  for (const item of index) {
    check(!seen.has(item.id), `${mode} search index contains duplicate ID "${item.id}"`);
    seen.add(item.id);
  }
}

// 2. ZERO protected spoiler leaks in buildSearchIndex(true)
const normalize = (text) =>
  String(text ?? '')
    .normalize('NFC')
    .replace(/[‘’]/g, "'")
    .replace(/[‐‑–—]/g, '-');
const escapeRe = (text) => normalize(text).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const protectedTerms = [
  'Bhunivelze',
  'Lumina',
  'Caius',
  'Noel',
  'Snow',
  'Grendel',
  'Parandus',
  'Sazh',
  'Vanille',
  'Ereshkigal',
  'Aeronite',
  "God's Sanctum",
  'Luxerion Cathedral',
  'Cathedral of Luxerion',
  'Yeul',
  'Yeuls',
  'Etro',
];
const spoilerRegex = new RegExp(`\\b(?:${protectedTerms.map(escapeRe).join('|')})\\b`, 'i');
const guardedFangRegex = /(?<!Chipped |Sinister |Gale |Hades['’]\s*)\bFang\b/i;

for (const item of safe) {
  for (const field of ['title', 'titleLower', 'subtitle', 'keywords']) {
    const normalized = normalize(item[field]);
    const match = spoilerRegex.exec(normalized);
    check(
      !match,
      `Spoiler leak in safe index ${item.id}.${field}: matched ${JSON.stringify(match?.[0])} in ${JSON.stringify(String(item[field]).slice(0, 140))}`,
    );
    const fangMatch = guardedFangRegex.exec(normalized);
    check(
      !fangMatch,
      `Character spoiler leak ("Fang") in safe index ${item.id}.${field}: in ${JSON.stringify(String(item[field]).slice(0, 140))}`,
    );
  }
}

// Verify guarded item/move names containing "Fang" are NEVER mangled in safe mode
for (const safeFangPhrase of ['Chipped Fang', 'Sinister Fang', 'Gale Fang', "Hades' Fang"]) {
  const re = new RegExp(escapeRe(safeFangPhrase), 'i');
  check(
    safe.some((item) => re.test(normalize(`${item.title} ${item.subtitle} ${item.keywords}`))),
    `Safe search index must preserve item/move phrase "${safeFangPhrase}"`,
  );
}

// Verify full mode DOES retain unredacted boss/spoiler names so full search works!
for (const expectedFullTerm of [
  'Bhunivelze',
  'Ereshkigal',
  'Aeronite',
  'Caius',
  'Noel',
  'Snow',
  'Grendel',
  'Parandus',
]) {
  const re = new RegExp(`\\b${escapeRe(expectedFullTerm)}\\b`, 'i');
  check(
    full.some((item) => re.test(normalize(item.title))),
    `Full search index must retain real term "${expectedFullTerm}"`,
  );
}

// 2b. Verify every targetAnchorId exists in its targetView catalog
const validAnchorsByView = {
  schedule: new Set([
    ...walkthrough.DAYS_WALKTHROUGH.map((d) => `day-${d.day}`),
    ...walkthrough.DAYS_WALKTHROUGH.flatMap((d) => d.blocks.map((b) => b.id)),
  ]),
  sidequests: new Set(sideQuests.SIDE_QUESTS.map((sq) => sq.id)),
  canvas: new Set(canvas.CANVAS_OF_PRAYERS.map((cop) => cop.id)),
  lastones: new Set([
    ...lastOnes.LAST_ONES.map((lo) => lo.id),
    ...lastOnes.ULTIMATE_LAIR_FLOORS.map((f) => `lair-floor-${f.floor}`),
    ...lastOnes.UNIQUE_ONE_SPAWNS.map((uq) => uq.id),
  ]),
  bestiary: new Set(bestiary.LR_BESTIARY.map((e) => e.id)),
  gear: new Set([
    ...gear.LR_GARBS.map((g) => g.id),
    ...gear.LR_WEAPONS.map((w) => w.id),
    ...gear.LR_SHIELDS.map((s) => s.id),
    ...gear.LR_ACCESSORIES.map((a) => a.id),
    ...gear.LR_ITEMS.map((i) => i.id),
    ...gear.LR_SHOPS.map((sh) => sh.id),
    ...(gear.LR_ABILITIES_GUIDE ?? []).map((ab) => ab.id),
    ...(spheres.TREASURE_SPHERES ?? []).map((sp) => sp.id),
  ]),
  trophies: new Set(achievements.LR_ACHIEVEMENTS.map((a) => a.id)),
};

for (const [mode, index] of [
  ['safe', safe],
  ['full', full],
]) {
  for (const item of index) {
    const validSet = validAnchorsByView[item.targetView];
    check(Boolean(validSet), `${mode} index ${item.id}: unknown targetView "${item.targetView}"`);
    if (validSet && item.targetAnchorId) {
      check(
        validSet.has(item.targetAnchorId),
        `${mode} index ${item.id}: targetAnchorId "${item.targetAnchorId}" not found in "${item.targetView}" catalog`,
      );
    }
  }
}

// 3. 20 relevance queries (Garbs, Superbosses, Main Bosses, Side Quests, Canvas, Last Ones, Forge, Gear, Achievements)
const relevanceCases = [
  // Side Quests (missables & NG+)
  ['Whither Faith', 'sq-sq-01', { targetView: 'sidequests', targetAnchorId: 'sq-01' }, safe],
  ['Where Are You, Holmes', 'sq-sq-02', { targetView: 'sidequests', targetAnchorId: 'sq-02' }, safe],
  ['To Save the Sinless', 'sq-sq-14', { targetView: 'sidequests', targetAnchorId: 'sq-14' }, safe],
  ['Last One Standing', 'sq-sq-59', { targetView: 'sidequests', targetAnchorId: 'sq-59' }, safe],
  // Canvas of Prayers
  ['Trapped', 'cop-cop-04', { targetView: 'canvas', targetAnchorId: 'cop-04' }, safe],
  ['Roadworks III', 'cop-cop-83', { targetView: 'canvas', targetAnchorId: 'cop-83' }, safe],
  // Last Ones & Lair
  ['Meonekton Omega', 'lo-lo-16', { targetView: 'lastones', targetAnchorId: 'lo-16' }, safe],
  ['Chimera Omega', 'lo-lo-30', { targetView: 'lastones', targetAnchorId: 'lo-30' }, safe],
  // Garbs (base, quest, PC-included DLC, omitted)
  ['Quiet Guardian', 'grb-garb-33', { targetView: 'gear', targetAnchorId: 'garb-33' }, safe],
  ['Soldier of Peace', 'grb-garb-71', { targetView: 'gear', targetAnchorId: 'garb-71' }, safe],
  ['Tomb Raider', 'grb-garb-77', { targetView: 'gear', targetAnchorId: 'garb-77' }, safe],
  ['Deja Vu', 'grb-garb-53', { targetView: 'gear', targetAnchorId: 'garb-53' }, safe],
  ['Ultimatus', 'grb-garb-73', { targetView: 'gear', targetAnchorId: 'garb-73' }, safe],
  // Weapons, Shields, Accessories & Forge / Shops
  ['Ultima Weapon', 'wpn-wpn-ultima-weapon', { targetView: 'gear', targetAnchorId: 'wpn-ultima-weapon' }, safe],
  ['Noblesse Veronique', 'shd-shd-noblesse-veronique', { targetView: 'gear', targetAnchorId: 'shd-noblesse-veronique' }, safe],
  ['Ghostly Hood', 'acc-acc-ghostly-hood', { targetView: 'gear', targetAnchorId: 'acc-ghostly-hood' }, safe],
  ['Regional Forges', 'shp-shop-regional-forges', { targetView: 'gear', targetAnchorId: 'shop-regional-forges' }, safe],
  ['Holy Forgefire', 'itm-item-holy-forgefire', { targetView: 'gear', targetAnchorId: 'item-holy-forgefire' }, safe],
  ['Organic Carapace', 'itm-item-organic-carapace', { targetView: 'gear', targetAnchorId: 'item-organic-carapace' }, safe],
  // Abilities & Sorcery Synthesis Guide
  ['Heavy Slash', 'abl-heavy-slash', { targetView: 'gear', targetAnchorId: 'abl-heavy-slash' }, safe],
  ['Elementa', 'abl-elementa', { targetView: 'gear', targetAnchorId: 'abl-elementa' }, safe],
  // Bestiary & Superbosses (safe & full mode)
  ['Dead Dunes Flying Superboss', 'bst-enemy-aeronite', { targetView: 'bestiary', targetAnchorId: 'enemy-aeronite' }, safe],
  ['Ultimate Lair Floor 33 Superboss', 'bst-enemy-ereshkigal', { targetView: 'bestiary', targetAnchorId: 'enemy-ereshkigal' }, safe],
  ['Dead Dunes Shrine Boss+', 'bst-enemy-parandus', { targetView: 'bestiary', targetAnchorId: 'enemy-parandus' }, safe],
  ['Aeronite', 'bst-enemy-aeronite', { targetView: 'bestiary', targetAnchorId: 'enemy-aeronite' }, full],
  ['Ereshkigal', 'bst-enemy-ereshkigal', { targetView: 'bestiary', targetAnchorId: 'enemy-ereshkigal' }, full],
  ['Bhunivelze+', 'bst-enemy-bhunivelze-plus', { targetView: 'bestiary', targetAnchorId: 'enemy-bhunivelze-plus' }, full],
  ['Parandus', 'bst-enemy-parandus', { targetView: 'bestiary', targetAnchorId: 'enemy-parandus' }, full],
  // Bestiary Arena/Story aliases & Monad summons
  ['Zaltys Brimstone', 'bst-enemy-zaltys', { targetView: 'bestiary', targetAnchorId: 'enemy-zaltys' }, safe],
  ['Infernal Fanatic', 'bst-enemy-fanatic', { targetView: 'bestiary', targetAnchorId: 'enemy-fanatic' }, safe],
  ['Final Boss Summon Mine', 'bst-enemy-monad', { targetView: 'bestiary', targetAnchorId: 'enemy-monad' }, safe],
  ['Monad', 'bst-enemy-monad', { targetView: 'bestiary', targetAnchorId: 'enemy-monad' }, full],
  // Regional Treasure Spheres (Luxerion, Yusnaan, Wildlands, Dead Dunes)
  ['Fighter\'s Emblem Treasure Sphere', 'sph-sph-lux-01', { targetView: 'gear', targetAnchorId: 'sph-lux-01' }, safe],
  ['Locket Pendant Treasure Sphere', 'sph-sph-yus-04', { targetView: 'gear', targetAnchorId: 'sph-yus-04' }, safe],
  ['Beggar\'s Beads Treasure Sphere', 'sph-sph-wld-16', { targetView: 'gear', targetAnchorId: 'sph-wld-16' }, safe],
  ['White Strap Treasure Sphere', 'sph-sph-ddn-25', { targetView: 'gear', targetAnchorId: 'sph-ddn-25' }, safe],
  // Achievements
  ['Beyond Thirteen', 'ach-ach-lr-08', { targetView: 'trophies', targetAnchorId: 'ach-lr-08' }, safe],
  ['Expert Swordsmith', 'ach-ach-lr-26', { targetView: 'trophies', targetAnchorId: 'ach-lr-26' }, safe],
];

for (const [query, expectedId, expectedTarget, index] of relevanceCases) {
  const results = runSearch(query, index, 5);
  const hit = results.find((item) => item.id === expectedId);
  check(
    Boolean(hit),
    `Query ${JSON.stringify(query)}: expected "${expectedId}" in top 5, got [${results.map((r) => r.id).join(', ')}]`,
  );
  if (hit) {
    for (const [field, expectedVal] of Object.entries(expectedTarget)) {
      check(
        hit[field] === expectedVal,
        `Query ${JSON.stringify(query)} (${expectedId}): expected ${field}=${expectedVal}, got ${hit[field]}`,
      );
    }
  }
}

if (errors.length) {
  console.error(`AUDIT:SEARCH FAILED (${errors.length} issue${errors.length === 1 ? '' : 's'})\n${errors.map((m) => `- ${m}`).join('\n')}`);
  process.exit(1);
}

console.log(
  `AUDIT:SEARCH PASSED — ${safe.length} indexed entries, ${relevanceCases.length} top-5 relevance & target queries verified, ZERO protected spoiler leaks across buildSearchIndex(true).`,
);
