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
    'EP recovery items: Ethers (40 and 60 Soul Seeds, 10 Elmer appraisals, and 4 Canvas of Prayers quests: Trapped, Ultimate Craving, What’s in a Brew, and Desert Cleanup), Turbo Ethers (50 appraisals or 100 Soul Seeds on New Game+), and Elixirs (100 Soul Seeds on Playthrough 1 or 80 on New Game+).',
  ],
  epAbilityCosts: [
    { ability: 'Chronostasis', easyCost: '1 EP', normalHardCost: '1 EP', unlockSource: 'After Main Quest 1-1', effect: 'Freezes the world clock for 30 in-game minutes.' },
    { ability: 'Overclock', easyCost: '1 EP', normalHardCost: '2 EP', unlockSource: 'Default', effect: 'Slows combat time and refills attack bars immediately.' },
    { ability: 'Army of One', easyCost: '1 EP (+1 Overclock)', normalHardCost: '1 EP (+2 Overclock)', unlockSource: 'Ark — Day 8', effect: 'Rapid 11-hit burst while Overclock is active.' },
    { ability: 'Curaga', easyCost: '1 EP', normalHardCost: '2 EP', unlockSource: 'Default', effect: 'Restores a large chunk of HP in battle.' },
    { ability: 'Arise', easyCost: '2 EP', normalHardCost: '3 EP', unlockSource: 'Ark — Day 3', effect: 'Fully restores HP and removes status ailments in battle.' },
    { ability: 'Esunada', easyCost: '1 EP', normalHardCost: '1 EP', unlockSource: 'Ark — Day 5', effect: 'Cures all negative status ailments.' },
    { ability: 'Decoy', easyCost: '1 EP', normalHardCost: '1 EP', unlockSource: 'Ark — Day 10', effect: 'Draws enemy attacks away from you briefly.' },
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
      battleGilMultiplier: '×0.5–×1.0 (often half of Normal)',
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
      unlockRequirement: 'New Game+ Clear-Save only (defeat the Final Day Boss once)',
      enemyHpMultiplier: '×3.5',
      enemyAtkMultiplier: '×2.5',
      battleEpMultiplier: '×0.5 (Large = 1 EP)',
      battleGilMultiplier: '×1.5–×3.0 (higher battle Gil by enemy tier)',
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
      'Max EP raises to 9 (Main Quest 3-3 on New Game+) and Recovery Item Capacity raises up to 12 (Main Quest 5-1 and Peace and Quiet, Kupo on New Game+).',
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
    regions: 'Yusnaan, then The Ark',
    summary:
      'Follow the battle tutorials in Yusnaan’s palace. The clock hasn’t started yet, so take your time with Zaltys and open the treasure cubes when you reach the Ark.',
    blockCount: 2,
    blockIds: ['day00-01', 'day00-02'],
    hasCutoff: false,
  },
  {
    day: 1,
    dayCode: 'Day 1',
    safeTitle: 'Arrive in Luxerion and meet the first deadlines',
    realTitle: 'Luxerion: Main Quests 1-1 and 1-2',
    regions: 'Luxerion (optional stop at Dead Dunes Station)',
    summary:
      'You arrive at 21:00 with only nine in-game hours until morning. Finish Whither Faith first, bring Holmes back to the station, and follow the robed group at midnight.',
    cutoffWarning:
      'Finish Whither Faith before 23:45 and Where Are You, Holmes? before 06:00. You can’t finish either quest later in this playthrough.',
    blockCount: 4,
    blockIds: ['day01-01', 'day01-02', 'day01-03', 'day01-04'],
    hasCutoff: true,
  },
  {
    day: 2,
    dayCode: 'Day 2',
    safeTitle: 'Wildlands Chocobo Rescue & Luxerion Code Hunt',
    realTitle: 'Wildlands Main Quests 3-1 and 3-2, Luxerion Main Quests 1-3 and 1-4',
    regions: 'The Ark, then the Wildlands by day and Luxerion at night',
    summary:
      'Open the Ark cubes, rescue the white chocobo, and plant your first Gysahl Greens. Return to Luxerion for the first of four visits to Luka. Find the last code digit and enter the graveyard after midnight.',
    blockCount: 4,
    blockIds: ['day02-01', 'day02-02', 'day02-03', 'day02-04'],
    hasCutoff: false,
  },
  {
    day: 3,
    dayCode: 'Day 3',
    safeTitle: 'Wildlands Mushrooms, Moogle Village & Luxerion Main Boss',
    realTitle: 'Wildlands Quests and Main Quest 1-5: Noel Kreiss',
    regions: 'The Ark, then the Wildlands by day and Luxerion after midnight',
    summary:
      'Take Arise from the Ark and help the Wildlands villages. The Moogles reward you with a Moogle Fragment and room to carry one extra recovery item. Return to Luxerion at midnight to take on the story boss.',
    cutoffWarning:
      'Finish Main Quest 1-5 by the end of Day 6. The boss has 320,000 HP on Normal before Day 7 and 860,000 HP from Day 7 on.',
    blockCount: 3,
    blockIds: ['day03-01', 'day03-02', 'day03-03'],
    hasCutoff: true,
  },
  {
    day: 4,
    dayCode: 'Day 4',
    safeTitle: 'Luxerion’s ringing phone and a night in Yusnaan',
    realTitle: 'Luxerion Missables and Yusnaan Main Quests 2-1 to 2-3',
    regions: 'Luxerion by day, Yusnaan by night, with a midnight stop in Luxerion',
    summary:
      'Open the Ark cubes for White Mage and Black Mage. Start the ringing-phone quest and visit Luka, then take the 18:00 tour in Yusnaan. Gather fireworks, put on the show, and beat the palace boss.',
    cutoffWarning:
      'Answer the North Station phone today. Finish Fireworks in a Bottle before 23:00 and Fireworks for a Steal before delivering at least 10 fireworks by 00:30. The Yusnaan boss gets stronger on Day 6.',
    blockCount: 4,
    blockIds: ['day04-01', 'day04-02', 'day04-03', 'day04-04'],
    hasCutoff: true,
  },
  {
    day: 5,
    dayCode: 'Day 5',
    safeTitle: 'Yusnaan Next-Day Turn-In & Dead Dunes Ruins Entry',
    realTitle: 'Free Will Deadline and Dead Dunes Main Quests 4-1 to 4-3',
    regions: 'The Ark, then Yusnaan by day and the Dead Dunes at night',
    summary:
      'Get Esunada in the Ark and visit Diviner II before leaving Yusnaan. Turn on the Cactuar travel statues as you explore the Dead Dunes, then find a new ally and reach the Sacred Gate.',
    cutoffWarning:
      'If you started Free Will yesterday, visit Diviner II between 06:00 and 17:59 today. Missing this visit fails the quest for this playthrough.',
    blockCount: 3,
    blockIds: ['day05-01', 'day05-02', 'day05-03'],
    hasCutoff: true,
  },
  {
    day: 6,
    dayCode: 'Day 6',
    safeTitle: 'Dead Dunes shrine boss and chocobo glide',
    realTitle: 'Main Quest 4-5: Grendel, then Main Quest 5 in the Wildlands',
    regions: 'The Ark, then the Dead Dunes by day and the Wildlands at night',
    summary:
      'Finish the Temple Ruins today. The shrine boss gets stronger on Day 7 (480,000 HP on Normal through Day 9, then 600,000 HP through Day 12). Afterward, get your chocobo ready to glide and start Main Quest 5 in the Wildlands.',
    cutoffWarning:
      'Beat the shrine boss today before the stronger version replaces it on Day 7. Your guest leaves after the fight; if you want her help hunting Skeleton Ω, do it before opening the Sacred Gate.',
    blockCount: 3,
    blockIds: ['day06-01', 'day06-02', 'day06-03'],
    hasCutoff: true,
  },
  {
    day: 7,
    dayCode: 'Day 7',
    safeTitle: 'Wildlands temple boss and the sandstorm hunt',
    realTitle: 'Wildlands Main Quest 3-3: Caius, and Main Quest 5-6: Cactair',
    regions: 'The Ark, then the Wildlands by day and the Dead Dunes at night',
    summary:
      'Regular enemies now have 1.6 times their early HP and can drop Lv.2 abilities. Cross the Temple of the Goddess, whose boss doesn’t get stronger with the day. Then finish Wildlands errands and head to the Dead Dunes to fight Cactair.',
    blockCount: 3,
    blockIds: ['day07-01', 'day07-02', 'day07-03'],
    hasCutoff: false,
  },
  {
    day: 8,
    dayCode: 'Day 8',
    safeTitle: 'New outfits, Trapped, and the Warren at midnight',
    realTitle: 'Day 8 shops and Luxerion quests',
    regions: 'The Ark, then Luxerion, including The Warren after midnight',
    summary:
      'Learn Army of One in the Ark and check the new outfits. Visit Armand and Luka, fight the Zomok in the Arcade, and finish Trapped before you hunt Niblet Ω tomorrow.',
    cutoffWarning:
      'Turn in Trapped before beating Niblet Ω for Free Will. Bring 60 Niblet Hairballs and carry 80 Tattered Leather to be safe.',
    blockCount: 3,
    blockIds: ['day08-01', 'day08-02', 'day08-03'],
    hasCutoff: true,
  },
  {
    day: 9,
    dayCode: 'Day 9',
    safeTitle: 'Open the roads and finish Yusnaan’s evening quests',
    realTitle: 'Roadworks I–III, Ranulph’s Journal, and the Yusnaan arena',
    regions: 'The Ark, the roads between regions, and Yusnaan',
    summary:
      'Open the three roads for Final Fantasy XIV gear and the Globetrotter achievement. Decide whether to read Ranulph’s Journal, finish Free Will, then meet Lennet for Last Date and fight in the Slaughterhouse.',
    cutoffWarning:
      'Read Ranulph’s Journal for To Save the Sinless and Dark Knight, or leave it unread for The Avid Reader. You can’t finish both in one playthrough. Meet Lennet the same evening you accept Last Date (19:00–23:00), wearing Midnight Mauve.',
    blockCount: 3,
    blockIds: ['day09-01', 'day09-02', 'day09-03'],
    hasCutoff: true,
  },
  {
    day: 10,
    dayCode: 'Day 10',
    safeTitle: 'Finish the main quests and gather Soul Seeds',
    realTitle: 'Main Quest 5, new Forge stock, and Death Game',
    regions: 'The Ark, Wildlands, Yusnaan, and Dead Dunes',
    summary:
      'Regular enemies now have twice their early HP and can drop Lv.3 abilities. Bring back the five Soul Fragments to finish the last main quest, shop for stronger gear, and use Death Game to collect Heavy Slash Lv.3 and Soul Seeds for an Elixir.',
    blockCount: 3,
    blockIds: ['day10-01', 'day10-02', 'day10-03'],
    hasCutoff: false,
  },
  {
    day: 11,
    dayCode: 'Day 11',
    safeTitle: 'Finish Armand’s, Luka’s, and Lackley’s quests',
    realTitle: 'Buried Passion, The Angel’s Tears, and Get the Girl',
    regions: 'The Ark, Luxerion, and any regions you still need to visit',
    summary:
      'Pick up Martial Monk and restock X-Potions. Finish Armand’s, Luka’s, and Lackley’s quests, then check off any remaining rides or lizard slashes for Perfect Passenger and Lizard Lariat.',
    blockCount: 3,
    blockIds: ['day11-01', 'day11-02', 'day11-03'],
    hasCutoff: false,
  },
  {
    day: 12,
    dayCode: 'Day 12',
    safeTitle: 'Finish To Save the Sinless and prepare for the 06:00 check',
    realTitle: 'To Save the Sinless, Aeronite, and the Extra Day check',
    regions: 'The Ark, Luxerion, the Dead Dunes, then Luxerion after midnight',
    summary:
      'Learn Quake in the Ark. Finish To Save the Sinless for Dark Knight and fight the flying boss for What Rough Beast Slouches. At 06:00 Hope checks your quests to see whether you earn an Extra Day.',
    cutoffWarning:
      'Complete all five main quests before 06:00 or the game ends. For an Extra Day and Beyond Thirteen, aim for 45–50 or more side quests, including plenty with two or three stars. Canvas of Prayers requests don’t count toward this check.',
    blockCount: 3,
    blockIds: ['day12-01', 'day12-02', 'day12-03'],
    hasCutoff: true,
  },
  {
    day: 13,
    dayCode: 'Day 13',
    safeTitle: 'Extra Day: Ultimate Lair and the last chance to explore',
    realTitle: 'Extra Day: Ultimate Lair and Ereshkigal',
    regions: 'The Ark, the Ultimate Lair in the Dead Dunes, and final errands',
    summary:
      'If you earned the Extra Day, the 33-floor Ultimate Lair opens in the Dead Dunes. It holds Last Ones, supplies, and one final fight; the clock runs even in battle and you can’t use Chronostasis inside.',
    cutoffWarning:
      'Point of No Return: At 06:00, all four regions, unfinished side quests, the Canvas of Prayers, and the Ultimate Lair close for this playthrough.',
    blockCount: 4,
    blockIds: ['day13-01', 'day13-02', 'day13-03', 'day13-04'],
    hasCutoff: true,
  },
  {
    day: 14,
    dayCode: 'Day 14',
    safeTitle: 'Final Day: Sanctuary, Four Trials & Final Boss',
    realTitle: 'Day 14 Final Day: Luxerion Cathedral, God’s Sanctum & Bhunivelze',
    regions: 'The Ark, Cathedral Plaza, and the Final Day Sanctuary',
    summary:
      'The clock stops on the Final Day, so Escape no longer costs time. Shop in the plaza, empty the treasure spheres, and finish the four trials for Ultima Weapon and Ultima Shield. If you’re doing Last One Standing, hunt the three remaining Last Ones before the final fight.',
    cutoffWarning:
      'Finish the temple treasures, the four trials, and the three Last One hunts before entering the Door of Creation. You can’t return to those rooms once you go through.',
    blockCount: 5,
    blockIds: ['day14-01', 'day14-02', 'day14-03', 'day14-04', 'day14-05'],
    hasCutoff: true,
  },
];
