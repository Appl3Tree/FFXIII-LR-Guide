export interface DayMetaEntry {
  day: number;
  dayCode: string;
  safeTitle: string;
  realTitle: string;
  regions: string;
  summary: string;
  cutoffWarning?: string;
  blockCount: number;
  blockIds: string[];
  hasCutoff: boolean;
}

export interface DifficultyTierRule {
  difficulty: 'Easy' | 'Normal' | 'Hard';
  unlockRequirement: string;
  enemyHpMultiplier: string;
  enemyAtkMultiplier: string;
  battleEpMultiplier: string;
  battleGilMultiplier: string;
  itemDropRateAndRank: string;
  staggerDecay: string;
  fieldHpRecovery: string;
  escapePenalty: string;
  poorStartPenalty: string;
  exclusiveContent: string;
  trophiesUnlockable: string;
}

export interface EpAbilityCostRule {
  ability: string;
  easyCost: string;
  normalHardCost: string;
  unlockSource: string;
  effect: string;
}

export interface DayScalingTier {
  days: string;
  hpMultiplier: string;
  atkMultiplier: string;
  gilMultiplier: string;
  abilityDropLevel: string;
  notes: string;
}

export interface NgPlusCarryOverRules {
  triggers: string[];
  carriesOver: string[];
  resets: string[];
  clearSaveExclusives: string[];
}

export interface BonusDayThresholdRule {
  mandatoryRequirement: string;
  canvasCounts: boolean;
  safeSideQuestTarget: string;
  hiddenWeightNotes: string;
  triggerTiming: string;
  rewardsAndEffects: string[];
}

export interface ChronostasisDifficultyGuide {
  clockSummary: string;
  chronostasisRules: string[];
  epRechargeLoop: string[];
  epAbilityCosts: EpAbilityCostRule[];
  difficultyModes: DifficultyTierRule[];
  dayScalingTiers: DayScalingTier[];
  bonusDayThreshold: BonusDayThresholdRule;
  pointOfNoReturn: string[];
  ngPlusRules: NgPlusCarryOverRules;
}

export const BESTIARY_TOTAL_COUNT = 56;

export const CHRONOSTASIS_AND_DIFFICULTY_GUIDE: ChronostasisDifficultyGuide = {
  clockSummary:
    'Each day runs 06:00–06:00 (24 in-game hours = ~60 real minutes at 2.5 real seconds per in-game minute). You begin with 6 days (+ Prologue Day 0), extend up to 13 days via Main Quest Eradia, and can unlock a 14th Day (Day 13 Extra Day + Day 14 Final Day) by completing all 5 Main Quests and enough Side Quests.',
  chronostasisRules: [
    'Unlocks after Main Quest 1-1 (Whither Faith) and costs 1 EP on Easy, Normal, and Hard.',
    'Freezes the in-game clock for 30 in-game minutes (75 real seconds) while NPCs, monsters, and disappearing platforms continue normally.',
    'Prematurely cancelled by boarding a monorail, resting at an inn, or starting a Slaughterhouse Arena fight.',
    'Disabled inside the Ultimate Lair (where the clock even ticks during combat) and irrelevant on the Final Day (clock permanently stopped).',
  ],
  epRechargeLoop: [
    'Max EP starts at 5, rises to 8 on Playthrough 1 (+1 each from Main Quests 1-5, 2-3, and 5-1), and reaches 9 on NG+ (+1 from Main Quest 3-3). Refills automatically at 06:00 in the Ark.',
    'Small foes return ~0.25 EP (Easy) / ~0.12 EP (Normal) / ~0.06 EP (Hard); Medium foes return ~1.0 / ~0.5 / ~0.25 EP.',
    'Large foes (Zomok, Gurangatch, Reaver, Cyclops, Earth Eater, Chocobo Eater) return 4.0 EP (Easy) / 2.0 EP (Normal) / 1.0 EP (Hard) — one Large kill funds 2–4 Chronostasis casts for near-infinite time!',
    'Chaos Infusions add a flat +1.0 EP bonus recovery on top of ×2.0 drops and ×3.0 Gil (enemies inside gain ×1.5 HP/STR/MAG).',
    'EP recovery items: Ethers (40/60 Soul Seeds, 10 Elmer appraisals, and 4 Canvas quests: Trapped, Ultimate Craving, What’s in a Brew, Desert Cleanup), Turbo Ethers (50 appraisals / 100 Soul Seeds NG+), and Elixirs (100 Soul Seeds NG1 / 80 NG+). Outerworld online trading is retired.',
  ],
  epAbilityCosts: [
    { ability: 'Chronostasis', easyCost: '1 EP', normalHardCost: '1 EP', unlockSource: 'After MQ 1-1', effect: 'Freezes world clock for 30 in-game minutes.' },
    { ability: 'Overclock', easyCost: '1 EP', normalHardCost: '2 EP', unlockSource: 'Default', effect: 'Slows combat time and refills ATB immediately.' },
    { ability: 'Army of One', easyCost: '1 EP (+1 Overclock)', normalHardCost: '1 EP (+2 Overclock)', unlockSource: 'Ark — Day 8', effect: 'Rapid 11-hit burst while Overclock is active.' },
    { ability: 'Curaga', easyCost: '1 EP', normalHardCost: '2 EP', unlockSource: 'Default', effect: 'Restores a large chunk of HP in battle.' },
    { ability: 'Arise', easyCost: '2 EP', normalHardCost: '3 EP', unlockSource: 'Ark — Day 3', effect: 'Fully restores HP and removes ailments in battle.' },
    { ability: 'Esunada', easyCost: '1 EP', normalHardCost: '1 EP', unlockSource: 'Ark — Day 5', effect: 'Cures all negative status ailments.' },
    { ability: 'Decoy', easyCost: '1 EP', normalHardCost: '1 EP', unlockSource: 'Ark — Day 10', effect: 'Redirects enemy aggro to a decoy briefly.' },
    { ability: 'Quake', easyCost: '1 EP', normalHardCost: '2 EP', unlockSource: 'Ark — Day 12', effect: 'Area earth damage and high stagger disruption.' },
    { ability: 'Teleport', easyCost: '2 EP', normalHardCost: '3 EP', unlockSource: 'Leave Luxerion', effect: 'Instant travel between unlocked Teleport Stations.' },
    { ability: 'Escape', easyCost: '0 EP (no clock penalty)', normalHardCost: '0 EP (+1 hour clock penalty)', unlockSource: 'Ark — Day 1', effect: 'Flee from combat immediately.' },
  ],
  difficultyModes: [
    {
      difficulty: 'Easy',
      unlockRequirement: 'Available from Playthrough 1',
      enemyHpMultiplier: '×0.8',
      enemyAtkMultiplier: '×0.6',
      battleEpMultiplier: '×2.0 (Large = 4 EP)',
      battleGilMultiplier: '×0.5–×1.0 (community tests often report half battle Gil vs Normal)',
      itemDropRateAndRank: '×1.0; Ability Ranks 0–2 (Days 1–12)',
      staggerDecay: '×0.5 (slower decay)',
      fieldHpRecovery: 'Gradual automatic HP regen between battles',
      escapePenalty: 'None (0 clock loss)',
      poorStartPenalty: 'None',
      exclusiveContent: 'Standard shop stock',
      trophiesUnlockable: '100% — ALL 43 PS3 Trophies / 42 Steam-Xbox Achievements unlock on Easy!',
    },
    {
      difficulty: 'Normal',
      unlockRequirement: 'Available from Playthrough 1',
      enemyHpMultiplier: '×1.0',
      enemyAtkMultiplier: '×1.0',
      battleEpMultiplier: '×1.0 (Large = 2 EP)',
      battleGilMultiplier: '×1.0',
      itemDropRateAndRank: '×1.0; Ability Ranks 0–2 (Days 1–12)',
      staggerDecay: '×1.0',
      fieldHpRecovery: 'None (use Recovery Items, Inns, or Restaurants)',
      escapePenalty: '+1 in-game hour lost',
      poorStartPenalty: '-5% Max HP on Poor Start',
      exclusiveContent: 'Standard shop stock',
      trophiesUnlockable: '100% unlockable',
    },
    {
      difficulty: 'Hard',
      unlockRequirement: 'NG+ Clear-Save only (defeat the Final Day Boss once)',
      enemyHpMultiplier: '×3.5',
      enemyAtkMultiplier: '×2.5',
      battleEpMultiplier: '×0.5 (Large = 1 EP)',
      battleGilMultiplier: '×1.5–×3.0 (higher battle Gil; varies by encounter tier)',
      itemDropRateAndRank: '×1.5 drop rate; Ability Ranks 3–5 + Scarletite Malistones & Smeltwaters',
      staggerDecay: '×1.0',
      fieldHpRecovery: 'None',
      escapePenalty: '+1 in-game hour lost',
      poorStartPenalty: '-5% Max HP on Poor Start',
      exclusiveContent: '13 exclusive shop Garbs (incl. Astral Lord & Final Day Lilitu) + top-tier Hard Weapons/Shields',
      trophiesUnlockable: '100% unlockable (NOT required for any trophy/achievement)',
    },
  ],
  dayScalingTiers: [
    { days: 'Days 1–6', hpMultiplier: '×1.0', atkMultiplier: '×1.0', gilMultiplier: '×1.0', abilityDropLevel: 'Lv.1 (Hard: Lv.4)', notes: 'Baseline strength. Clear Luxerion, Yusnaan, and Dead Dunes main bosses in this window to avoid +/++ upgrades!' },
    { days: 'Days 7–9', hpMultiplier: '×1.6', atkMultiplier: '×1.3', gilMultiplier: '×1.5', abilityDropLevel: 'Lv.2 (Hard: Lv.5)', notes: 'Tier 2 scaling; Dead Dunes Flying Superboss spawns Day 7+; Day 8 Outfitters restock; Day 9 Roadworks I–III open.' },
    { days: 'Days 10–12', hpMultiplier: '×2.0', atkMultiplier: '×1.6', gilMultiplier: '×2.0', abilityDropLevel: 'Lv.3 (Last Ones Lv.4)', notes: 'Tier 3 scaling; Forges stock top Normal Mode weapons/shields; Day 11 General Stores add X-Potions.' },
    { days: 'Day 13 (Extra Day)', hpMultiplier: '×3.0', atkMultiplier: '×2.0', gilMultiplier: '×3.0', abilityDropLevel: 'Lv.3–4', notes: 'Tier 4 scaling; Ultimate Lair opens in Dead Dunes. Stacks additively with difficulty.' },
    { days: 'Day 14 (Final Day)', hpMultiplier: '×5.0', atkMultiplier: '×3.5', gilMultiplier: '×5.0', abilityDropLevel: 'Lv.3–4', notes: 'Tier 5 scaling inside the Final Day Sanctuary. Clock permanently stopped.' },
  ],
  bonusDayThreshold: {
    mandatoryRequirement: 'Complete ALL 5 Main Quests before 06:00 at the end of Day 12 (failing to finish all 5 triggers Game Over / forced NG+ restart).',
    canvasCounts: false,
    safeSideQuestTarget: 'Complete 45–50+ Side Quests (with plenty of ★★ and ★★★ quests) alongside all 5 Main Quests.',
    hiddenWeightNotes:
      'Side Quests carry hidden Eradia weights (★ = 0.02, ★★ = 0.04, ★★★ = 0.08 toward a 1.00 target), but internal ordering quirks have caused <42-quest runs to miss even above 1.00. Aiming for 45–50+ Side Quests guarantees the 7th Yggdrasil bloom.',
    triggerTiming: 'Only triggers upon returning to the Ark at 06:00 after Day 12 — do not worry if Yggdrasil shows 6 blooms beforehand.',
    rewardsAndEffects: [
      'Unlocks the Beyond Thirteen trophy/achievement.',
      'Turns Day 13 into the Extra Day (opening the 33-floor Ultimate Lair in Dead Dunes) and shifts the Final Day to Day 14.',
      'Unlocks the post-credits secret epilogue after clearing the Final Day.',
      'On Clear-Save NG+ (any difficulty — Easy, Normal, or Hard), unlocking the Extra Day so the Final Day occurs on Day 14 automatically upgrades the Final Boss to 2-phase Bhunivelze+ regardless of whether you enter the Ultimate Lair; reaching the Final Day on Day 13 keeps standard 4-form Bhunivelze.',
    ],
  },
  pointOfNoReturn: [
    '06:00 after Day 12 (without Extra Day) or 06:00 after Day 13 (with Extra Day): Permanently locks you into the Final Day. All 4 continents, unfinished Side Quests, Canvas of Prayers, and the Ultimate Lair close for the playthrough.',
    'Door of Creation (Final Day Sanctuary): Permanently locks the Temple halls, treasures (Warrior’s Plume, Holy Revelations [Key Item / Notes], Samurai’s Comb), Four Trials (Ultima Weapon & Ultima Shield), and the 3 Final Day Last Ones (Arcangeli Ω, Chimera Ω, Sugriva Ω). Escaping or losing to the Final Boss lets you return to Mog or use the Crystal of Atonement to start NG+.',
  ],
  ngPlusRules: {
    triggers: [
      'Defeat the Final Day Boss and load the Game Clear save (required for Hard Mode, Forge upgrading, and Clear-Save exclusives).',
      'Run out of days (Game Over) and carry stats/gear into a fresh Day 1 restart (no Clear-Save unlocks).',
      'Use the Crystal of Atonement in the Ark (Day 2+ on NG+, or outside the Door of Creation) to restart immediately.',
    ],
    carriesOver: [
      'All accumulated stat bonuses (Max HP, STR, MAG, Max ATB, Max EP, Recovery Item Capacity).',
      'All Gil, Recovery Items, Materials, Abilities, Garbs, Adornments, Accessories, and EP Abilities.',
      'All Weapons & Shields EXCEPT Ultima Weapon and Ultima Shield (which revert to Crimson Blitz and Night Lotus).',
      'Bestiary, Datalog, Enemy Notes, Battle Scores, Map reveal, and Killed Last Ones record (for Last One Standing).',
      'Unlocked Teleport Stations (reactivate automatically upon revisiting each region).',
    ],
    resets: [
      'All Main Quests, Side Quests, and Canvas of Prayers reset (repeatable for ~50% stats, +50% Gil, and no duplicate garbs/weapons/adornments).',
      'All Key/Quest Items except Enemy Notes & Proof of Overcoming Limits: Soul Seeds & sold count, Fireworks, Pilgrim’s Cruxes, Bhakti’s Oil, Forest Fertilizer, Niblet Emblems, and planted Wildlands crops.',
      'Monster extinction populations reset (all extinct species respawn cleanly).',
    ],
    clearSaveExclusives: [
      'Hard Mode difficulty selectable at playthrough start.',
      'Weapon & Shield Upgrading/Downgrading at Forges (required for the 4 Swordsmith/Shieldsmith achievements).',
      'Head Accessory upgrading by re-acquiring duplicates (Base → + → Tier 3; required for Novice & Expert Craftsman; armbands give 1,500 Gil instead).',
      'Proof of Overcoming Limits (Day 1 Ark cube): toggles Limit Break (caps raised from 50,000 HP / 5,000 STR & MAG → 99,999 HP / 9,999 STR & MAG).',
      'Max EP raises to 9 (MQ 3-3 on NG+) and Recovery Item Capacity raises up to 12 (MQ 5-1 & Peace and Quiet, Kupo on NG+).',
      'Crystal of Atonement appears in the Ark from Day 2 onward; unlocking the Extra Day on Clear-Save NG+ (any difficulty — Easy, Normal, or Hard) so the Final Day occurs on Day 14 automatically upgrades the Final Boss to 2-phase Bhunivelze+ regardless of whether you enter the Ultimate Lair (reaching the Final Day on Day 13 keeps standard 4-form Bhunivelze).',
    ],
  },
};

export const DAY_META: DayMetaEntry[] = [
  {
    day: 0,
    dayCode: 'Day 0',
    safeTitle: 'Prologue: Yusnaan Ballroom & The Ark',
    realTitle: 'Prologue: A Different Snow & The Ark',
    regions: 'Yusnaan (Prologue) → The Ark',
    summary:
      'Learn Schemata switching, Stagger, and Overclock in a clock-free tutorial through Yusnaan’s palace ballroom, defeat the tutorial Zaltys, then open every Ark cube before deploying to Luxerion.',
    blockCount: 2,
    blockIds: ['day00-01', 'day00-02'],
    hasCutoff: false,
  },
  {
    day: 1,
    dayCode: 'Day 1',
    safeTitle: 'Luxerion Arrival & Day 1 Hard Cutoffs',
    realTitle: 'Luxerion Arrival: MQ 1-1, 1-2 & Day 1 Missables',
    regions: 'Luxerion (optional quick Dead Dunes Station stop)',
    summary:
      'Day 1 starts at 21:00 and lasts only 9 in-game hours. Immediately clear both Day 1 hard-fail Side Quests (Whither Faith before 23:45 and Where Are You, Holmes? before 06:00), unlock Chronostasis, and complete MQ 1-2 at midnight.',
    cutoffWarning:
      'HARD FAIL: Whither Faith expires at 23:45 tonight, and Where Are You, Holmes? permanently expires at 06:00 when Day 1 ends!',
    blockCount: 4,
    blockIds: ['day01-01', 'day01-02', 'day01-03', 'day01-04'],
    hasCutoff: true,
  },
  {
    day: 2,
    dayCode: 'Day 2',
    safeTitle: 'Wildlands Chocobo Rescue & Luxerion Code Hunt',
    realTitle: 'Wildlands MQ 3-1/3-2 & Luxerion MQ 1-3/1-4',
    regions: 'The Ark → Wildlands (Day) → Luxerion (Evening/Night)',
    summary:
      'Collect Day 2 Ark gear (Red Mage, Liberator, Juno Sospita), spend daylight in the Wildlands rescuing and riding the Angel of Valhalla while planting Gysahl Greens, then return to Luxerion for Luka Visit 1/4 and the midnight graveyard infiltration.',
    blockCount: 4,
    blockIds: ['day02-01', 'day02-02', 'day02-03', 'day02-04'],
    hasCutoff: false,
  },
  {
    day: 3,
    dayCode: 'Day 3',
    safeTitle: 'Wildlands Mushrooms, Moogle Village & Luxerion Main Boss',
    realTitle: 'Wildlands Quests & MQ 1-5: Noel Kreiss Boss Clear',
    regions: 'The Ark → Wildlands (Day/Evening) → Luxerion (Midnight)',
    summary:
      'Claim Arise in the Ark, knock out Wildlands village quests and Moogle Village (for +1 Recovery Item Slot and Moogle Fragment), then defeat the Luxerion main boss after midnight well before Day 7 scaling.',
    cutoffWarning:
      'Clear MQ 1-5 before Day 7 (when the boss upgrades from 320,000 HP to 860,000 HP).',
    blockCount: 3,
    blockIds: ['day03-01', 'day03-02', 'day03-03'],
    hasCutoff: true,
  },
  {
    day: 4,
    dayCode: 'Day 4',
    safeTitle: 'Luxerion Phone Chase & Yusnaan Night Infiltration',
    realTitle: 'Luxerion Missables & Yusnaan MQ 2-1..2-3 (Snow Villiers)',
    regions: 'The Ark → Luxerion (Day) → Yusnaan (Evening/Night) → Luxerion (00:00) → Yusnaan',
    summary:
      'Claim White Mage & Black Mage in the Ark, sweep daytime Luxerion Side Quests (including 24h phone chase and Luka Visit 2/4), then complete the entire Yusnaan Main Quest chain and defeat the Patron Boss before Day 6 scaling.',
    cutoffWarning:
      'CRITICAL WINDOWS: Answer the ringing phone early (24h fail timer), finish Fireworks in a Bottle (19:00–23:00) & Fireworks for a Steal during MQ 2-2, hand in 10+ Fireworks by 00:30, and beat the Yusnaan Patron Boss before Day 6!',
    blockCount: 4,
    blockIds: ['day04-01', 'day04-02', 'day04-03', 'day04-04'],
    hasCutoff: true,
  },
  {
    day: 5,
    dayCode: 'Day 5',
    safeTitle: 'Yusnaan Next-Day Turn-In & Dead Dunes Ruins Entry',
    realTitle: 'Yusnaan Free Will Cutoff & Dead Dunes MQ 4-1..4-3',
    regions: 'The Ark → Yusnaan (Day) → Dead Dunes (Afternoon/Night)',
    summary:
      'Claim Esunada in the Ark, hit the strict next-day 06:00–17:59 Free Will check-in in Yusnaan while clearing daytime city Side Quests, then head to the Dead Dunes to unlock every Cactuar waystone, recruit Fang, and reach the Sacred Gate.',
    cutoffWarning:
      'HARD FAIL: You MUST report to Diviner II in Yusnaan between 06:00 and 17:59 today or Free Will fails permanently!',
    blockCount: 3,
    blockIds: ['day05-01', 'day05-02', 'day05-03'],
    hasCutoff: true,
  },
  {
    day: 6,
    dayCode: 'Day 6',
    safeTitle: 'Dead Dunes Clavis Boss (Day 6 Cutoff) & Wildlands Glide',
    realTitle: 'Dead Dunes MQ 4-4/4-5 (Grendel) & Wildlands MQ 5-1/5-2/5-4',
    regions: 'The Ark → Dead Dunes (Day) → Wildlands (Evening/Night)',
    summary:
      'Beat the Dead Dunes Temple Ruins boss today before Day 7 scaling turns it into Parandus (480,000 HP on Days 7–9; 600,000 HP on Days 10–12) and before Fang departs. Then return to the Wildlands to unlock Chocobo Glide and start Main Quest 5.',
    cutoffWarning:
      'BOSS SCALING & PARTY CUTOFF: Clear MQ 4-5 by Day 6 (before Parandus replaces Grendel strictly on Day 7). Fang leaves permanently once you finish 4-5 — decide now whether to hunt Skeleton Ω with her help!',
    blockCount: 3,
    blockIds: ['day06-01', 'day06-02', 'day06-03'],
    hasCutoff: true,
  },
  {
    day: 7,
    dayCode: 'Day 7',
    safeTitle: 'Enemy Tier 2, Wildlands Temple Boss & Sandstorm Bounty',
    realTitle: 'Day 7 Tier 2, Aeronite Spawn, MQ 3-3 (Caius) & MQ 5-6 (Cactair)',
    regions: 'The Ark → Wildlands (Day) → Dead Dunes (Evening)',
    summary:
      'Enemy Tier 2 begins (HP ×1.6, Ability Drops Lv.2) and the Dead Dunes Flying Superboss starts patrolling Giant’s Sandbox. Conquer the Temple of the Goddess (whose boss never scales by day), clear remaining Wildlands Side Quests, and defeat Cactair for MQ 5-6.',
    blockCount: 3,
    blockIds: ['day07-01', 'day07-02', 'day07-03'],
    hasCutoff: false,
  },
  {
    day: 8,
    dayCode: 'Day 8',
    safeTitle: 'Day 8 Garb Restock, Trapped Canvas & Warren Quests',
    realTitle: 'Day 8 Garb Restock, Trapped Canvas & Luxerion Warren Cleanup',
    regions: 'The Ark → Luxerion (Full Day + Midnight Warren)',
    summary:
      'Claim Army of One in the Ark and shop the major Day 8 Outfitter restocks. Clear Trapped before touching Niblet Ω tomorrow, complete multi-day visits, defeat the Arcade Zomok, and finish all midnight Warren quests.',
    cutoffWarning:
      'EXTINCTION TRAP: Turn in Luxerion’s Trapped Canvas quest (60 Niblet Hairballs + 80 Tattered Leather) BEFORE killing Niblet Ω during Free Will tomorrow!',
    blockCount: 3,
    blockIds: ['day08-01', 'day08-02', 'day08-03'],
    hasCutoff: true,
  },
  {
    day: 9,
    dayCode: 'Day 9',
    safeTitle: 'Roadworks I–III, Yusnaan Missable Date & Arena Quests',
    realTitle: 'Day 9 Roadworks I–III, Avid Reader Fail & Yusnaan Full Cleanup',
    regions: 'The Ark → Global Routes → Yusnaan (Full Day & Night)',
    summary:
      'Unlock all three Major Routes via Roadworks I–III for FFXIV weapons/shields and Globetrotter, deliberately read Ranulph’s Journal to unlock To Save the Sinless, finish Free Will and Last Date, and clear Slaughterhouse battles.',
    cutoffWarning:
      'TWO IRREVERSIBLE CHOICES: (1) Choose "Yes" to READ Ranulph’s Journal at Banquet of the Lord to fail The Avid Reader and unlock To Save the Sinless + Dark Knight garb! (2) Attend Last Date (19:00–23:00) wearing Midnight Mauve the same evening!',
    blockCount: 3,
    blockIds: ['day09-01', 'day09-02', 'day09-03'],
    hasCutoff: true,
  },
  {
    day: 10,
    dayCode: 'Day 10',
    safeTitle: 'All 5 Main Quests Complete, Tier 3 Forges & Soul Seed Farm',
    realTitle: 'Day 10: MQ 5-1 Complete, Tier 3 Gear & Death Game Farming',
    regions: 'The Ark → Wildlands → Yusnaan → Dead Dunes',
    summary:
      'Enemy Tier 3 (HP ×2.0, Lv.3 Ability drops) and top Normal Mode Forge stock unlock. Deliver all 5 Soul Fragments to Sazh to complete all 5 Main Quests, then exploit Death Game to farm Heavy Slash Lv.3 and 100 Soul Seeds for an Elixir.',
    blockCount: 3,
    blockIds: ['day10-01', 'day10-02', 'day10-03'],
    hasCutoff: false,
  },
  {
    day: 11,
    dayCode: 'Day 11',
    safeTitle: 'Luxerion Multi-Day Finales, X-Potions & Misc Achievements',
    realTitle: 'Day 11: Buried Passion 3/3, Luka 4/4 & World Cleanup',
    regions: 'The Ark → Luxerion → Global',
    summary:
      'Claim Martial Monk in the Ark, stock X-Potions at General Stores, finish Luxerion’s multi-day quests (Buried Passion 3/3, Luka 4/4, Get the Girl), and polish off miscellaneous achievements like Perfect Passenger and Lizard Lariat.',
    blockCount: 3,
    blockIds: ['day11-01', 'day11-02', 'day11-03'],
    hasCutoff: false,
  },
  {
    day: 12,
    dayCode: 'Day 12',
    safeTitle: 'To Save the Sinless, Dead Dunes Flying Superboss & Day 12 Check',
    realTitle: 'Day 12: To Save the Sinless, Aeronite Superboss & Beyond Thirteen Check',
    regions: 'The Ark → Luxerion → Dead Dunes → Luxerion (00:00–06:00)',
    summary:
      'Claim Quake in the Ark, complete To Save the Sinless for the Dark Knight garb, slay the Dead Dunes Flying Superboss (What Rough Beast Slouches), and return to the Ark at 06:00 to trigger the 7th Yggdrasil bloom and unlock Day 13 Extra Day!',
    cutoffWarning:
      'HARD CHECK AT 06:00: Returning to the Ark at the end of Day 12 verifies all 5 Main Quests (otherwise Game Over) and checks Side Quest Eradia (45–50+ Side Quests safely unlocks Day 13 Extra Day & Beyond Thirteen!).',
    blockCount: 3,
    blockIds: ['day12-01', 'day12-02', 'day12-03'],
    hasCutoff: true,
  },
  {
    day: 13,
    dayCode: 'Day 13',
    safeTitle: 'Extra Day: Ultimate Lair Descent & World Point of No Return',
    realTitle: 'Day 13 Extra Day: Ultimate Lair (33 Floors) & Ereshkigal',
    regions: 'The Ark → Dead Dunes (Ultimate Lair) → Final World Cleanup',
    summary:
      'Collect the upgraded + starter garbs in the Ark, conquer the 33-floor Ultimate Lair in Dead Dunes (do NOT skip Floor 16 Meonekton Ω!), defeat the Floor 33 Superboss for Ultimatus, and complete any last world errands before the permanent 06:00 Point of No Return.',
    cutoffWarning:
      'FINAL POINT OF NO RETURN AT 06:00: All 4 continents, Side Quests, Canvas of Prayers, and the Ultimate Lair close permanently when Day 13 ends!',
    blockCount: 4,
    blockIds: ['day13-01', 'day13-02', 'day13-03', 'day13-04'],
    hasCutoff: true,
  },
  {
    day: 14,
    dayCode: 'Day 14',
    safeTitle: 'Final Day: Sanctuary, Four Trials & Final Boss',
    realTitle: 'Day 14 Final Day: Luxerion Cathedral, God’s Sanctum & Bhunivelze',
    regions: 'The Ark → Final Day Sanctuary',
    summary:
      'The clock stops and Escape has no time penalty. Shop in Cathedral Plaza, loot the Temple of Light, and complete the Four Trials for Ultima Weapon and Ultima Shield. Defeat the three Final Day Last Ones for NG+ Last One Standing before crossing the Door of Creation.',
    cutoffWarning:
      'FINAL CUTOFF: Stepping through the Door of Creation locks the Temple treasures, the Four Trials (Crimson Rebirth), and the 3 Final Day Last Ones!',
    blockCount: 5,
    blockIds: ['day14-01', 'day14-02', 'day14-03', 'day14-04', 'day14-05'],
    hasCutoff: true,
  },
];
