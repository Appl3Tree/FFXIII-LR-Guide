import type { DayScheduleEntry } from '../types/guide';
export {
  CHRONOSTASIS_AND_DIFFICULTY_GUIDE,
  type BonusDayThresholdRule,
  type ChronostasisDifficultyGuide,
  type DayScalingTier,
  type DifficultyTierRule,
  type EpAbilityCostRule,
  type NgPlusCarryOverRules,
} from './dayMeta';

/**
 * Complete 15-day (Day 0 Prologue through Day 14 Final Day) optimal 100% schedule.
 * Clears all day-scaling Main Quest bosses before their Day 6/7 upgrades, completes
 * all 64 Playthrough 1 Side Quests and 83 Canvas of Prayers with zero extinction locks,
 * conquers the Ultimate Lair on Day 13, and clears the Final Day cleanly on Day 14.
 */
export const DAYS_WALKTHROUGH: DayScheduleEntry[] = [
  // =========================================================================
  // DAY 0 — PROLOGUE
  // =========================================================================
  {
    day: 0,
    dayCode: 'Day 0',
    safeTitle: 'Prologue: Yusnaan Ballroom & The Ark',
    realTitle: 'Prologue: A Different Snow & The Ark',
    regions: 'Yusnaan (Prologue) → The Ark',
    summary:
      'Learn Schemata switching, Stagger, and Overclock in a clock-free tutorial through Yusnaan’s palace ballroom, defeat the tutorial Zaltys, then open every Ark cube before deploying to Luxerion.',
    blocks: [
      {
        timeWindow: 'No Clock',
        region: 'Yusnaan',
        id: 'day00-01',
        title: 'MQ 0-1: A Different Snow (Zaltys Tutorial)',
        safeTitle: 'MQ 0-1: Yusnaan Ballroom Prologue (Zaltys Tutorial)',
        kind: 'main',
        details:
          'Battle through Anubys guards in the grand ballroom, claim 6 free Potions from the Black Market Dealer along the balcony corridor before the boss door, and defeat the tutorial Zaltys. Unlocks The Savior’s Descent.',
        tactics: [
          'Cycle all three starter Schemata continuously so standby ATB bars recharge rapidly.',
          'Hit Zaltys with Blizzard/Ice spells during its attacks to stagger, then unload physical strikes during Overclock.',
        ],
        bossQuickCard: {
          weakness: 'Ice (Blizzard / Blizzara)',
          resistances: 'Immune Fire · Halves Physical',
          reward: 'The Savior’s Descent + Prologue completion',
          stagger: 'Deal Ice/magic damage while it attacks, or land physical head strikes',
          warning: 'Fire Breath & tail sweep — Perfect Guard or switch Schemata so ATB never stalls',
        },
        checkIds: ['ach-lr-02'],
        linkedEnemyId: 'enemy-zaltys',
      },
      {
        timeWindow: 'No Clock',
        region: 'The Ark',
        id: 'day00-02',
        title: 'Ark Setup, Treasure Cubes & PC DLC Claims',
        safeTitle: 'Ark Setup, Treasure Cubes & PC DLC Claims',
        kind: 'prep',
        details:
          'Collect every Ark treasure cube (Mist Wizard garb, Devil’s Daughter weapon, Prytwen shield, Blizzard Lv.1, Light Guard Lv.1, Escape EP ability). On PC (or console with DLC/save bonuses), claim enabled Schemata from the Rewards Barter Shop once the Schemata tutorial finishes. On NG+, grab Proof of Overcoming Limits here. From Day 1 onward, Hope also runs an Ark EP Item Shop before every morning deployment.',
        tactics: [
          'Customize one Schema and recolor any Garb right away to knock out Novice Stylist and Novice Artist effortlessly.',
          'Reserve early Gil for Nocturne (1,250 Gil, Luxerion North Station), Passion Rouge (1,250 Gil, Dead Dunes Station), and Quiet Guardian (1,250 Gil, Yusnaan Armor Alley).',
        ],
        routeGuides: [
          {
            title: "New Shop Stock & Recommended Buys — Hope's Ark EP Item Shop (Days 1–14)",
            badge: 'EP Shop',
            summary:
              'Speak with Hope inside the Ark on Days 1–14 to trade spare EP for recovery items before beaming down. Prioritize saving EP for Chronostasis early, and spend surplus EP on Ark mornings only when capped or prepping for superbosses.',
            sections: [
              {
                heading: 'Days 1–5 Opening Stock (1 EP Each)',
                steps: [
                  'X-Potion (1 EP, Days 1–14) & Mega Remedy (1 EP, Days 1–14) — cheapest early full-heal/cleanse sources.',
                  'Phoenix Down (1 EP, Days 1–5 ONLY — replaced on Day 6 by Phoenix Wing).',
                  'Warrior’s Potion (1 EP, Days 1–10) & Holy Water (1 EP, Days 1–10).',
                ],
              },
              {
                heading: 'Day 6+ & Day 11+ Stock Upgrades',
                steps: [
                  'Day 6+: Phoenix Wing (2 EP), Regen Potion (2 EP), and Reraise Potion (3 EP — lifesaver for Hard/Superboss runs).',
                  'Day 11+: Hero’s Potion (2 EP — Bravery, Faith, Vigilance, Haste) & Crusader’s Potion (2 EP — Protect, Shell, Veil, Regen), replacing Warrior’s Potion & Holy Water.',
                ],
              },
            ],
          },
        ],
        checkIds: ['ach-lr-24', 'ach-lr-25'],
      },
    ],
  },

  // =========================================================================
  // DAY 1 — LUXERION OPENING & HARD CUTOFFS
  // =========================================================================
  {
    day: 1,
    dayCode: 'Day 1',
    safeTitle: 'Luxerion Arrival & Day 1 Hard Cutoffs',
    realTitle: 'Luxerion Arrival: MQ 1-1, 1-2 & Day 1 Missables',
    regions: 'Luxerion (optional quick Dead Dunes Station stop)',
    summary:
      'Day 1 starts at 21:00 and lasts only 9 in-game hours. Immediately clear both Day 1 hard-fail Side Quests (Whither Faith before 23:45 and Where Are You, Holmes? before 06:00), unlock Chronostasis, and complete MQ 1-2 at midnight.',
    cutoffWarning: 'HARD FAIL: Whither Faith expires at 23:45 tonight, and Where Are You, Holmes? permanently expires at 06:00 when Day 1 ends!',
    blocks: [
      {
        timeWindow: '21:00–23:45',
        region: 'Luxerion',
        id: 'day01-01',
        title: 'MQ 1-1: An Evil Savior & Whither Faith (23:45 Cutoff)',
        safeTitle: 'MQ 1-1: North Station Investigation & Whither Faith (23:45 Cutoff)',
        kind: 'cutoff',
        details:
          'Speak with the Inquisitor in North Station Plaza to auto-start Whither Faith (sq-01). Question witnesses and inspect papers across the plaza and station until you have 7+ clues, then report back before 23:45. Completing MQ 1-1 unlocks Luxerion shops and Chronostasis!',
        tactics: [
          'Do not leave North Station Plaza until Whither Faith is turned in.',
          'Check the Innkeeper, Outfitter, papers on the central plaza ground, scaffold guards, and Holmes on the NW side for fast clues.',
        ],
        routeGuides: [
          {
            title: 'New Shop Stock & Recommended Buys — Day 1 Luxerion Opening & Must-Buy Garbs',
            badge: 'Day 1 Shops',
            summary:
              'Finishing MQ 1-1 unlocks Luxerion’s Outfitters, Old Town Sorcery Shop, and monorail access to Dead Dunes & Yusnaan.',
            sections: [
              {
                heading: 'Must-Buy Day 1 Garbs (1,250 Gil Each)',
                steps: [
                  'Nocturne (1,250 Gil, North Station Divine Protection Outfitters) — premier Day 1 starter physical garb (HP +15%, STR +40, 100% Initial ATB, Attack Lv.2).',
                  'Passion Rouge (1,250 Gil, Dead Dunes Station Outfitter — optional quick monorail hop tonight) — locks Deprotect Lv.2 & Deshell Lv.2 for fast early staggers.',
                  'Quiet Guardian (1,250 Gil, Yusnaan Armor Alley / Champion’s Quarter Outfitter — grab via a quick monorail detour now or on Day 4!) — mandatory Physical & Magic Resistance +15% tank garb for 100% immunity builds against Aeronite, Ereshkigal, and Bhunivelze.',
                ],
              },
              {
                heading: 'Other Day 1 Luxerion Stock',
                steps: [
                  'North/South Station & Clock Tower Outfitters: Providence (1,250), L’Ange Noir (1,250), Cold Rebellion (1,250).',
                  'Old Town Sorcery Shop: Synthesize duplicate Lv.1 Deprotect, Deshell, Imperil, and Guard abilities here; the shop upgrades abilities rather than selling them. Skip Forge weapons until the Day 2 Ark cubes.',
                ],
              },
            ],
          },
        ],
        checkIds: ['sq-01'],
        missable: true,
        linkedQuestId: 'sq-01',
      },
      {
        timeWindow: '21:00–06:00',
        region: 'Luxerion',
        id: 'day01-02',
        title: 'Where Are You, Holmes? (Day 1 Exclusive)',
        safeTitle: 'Where Are You, Holmes? (Day 1 Exclusive)',
        kind: 'cutoff',
        details:
          'Approach Thornton inside North Station right after turning in Whither Faith, locate Holmes by the NW hotel gate in the plaza, and walk him back to Thornton before 06:00. Also check Luxerion’s Canvas of Prayers board (accept Revenge Is Sweet, Gift of Gratitude, Inventive Seamstress).',
        checkIds: ['sq-02'],
        missable: true,
        linkedQuestId: 'sq-02',
      },
      {
        timeWindow: '00:00–00:30',
        region: 'Luxerion',
        id: 'day01-03',
        title: 'MQ 1-2: In the Shadow of the Heretics (Midnight Tail)',
        safeTitle: 'MQ 1-2: Tail the Cultists to the Graveyard (Midnight)',
        kind: 'main',
        details:
          'At 00:00, follow the robed cultists from the North Station monument without getting spotted (or fight them if caught) all the way to the Forsaken Graveyard gate to advance Luxerion’s main quest and open early city Side Quests.',
        tactics: [
          'Cast Chronostasis as soon as you unlock it if the clock approaches 00:00 while finishing Holmes, or right after MQ 1-2 to maximize Day 1 errands.',
        ],
      },
      {
        timeWindow: '00:30–06:00',
        region: 'Luxerion',
        id: 'day01-04',
        title: "The Things She's Lost, Soul Seeds & Early Luxerion Errands",
        safeTitle: "The Things She's Lost, Soul Seeds & Early Luxerion Errands",
        kind: 'side',
        details:
          'Buy Nocturne (1,250 Gil, North Station Outfitter) once shops open, then grab the Green Carbuncle Doll atop Old Town boxes (NEVER give Dolce the Red Doll!) for The Things She’s Lost (sq-03). Speak with Baird in the Arcade for Soul Seeds (sq-08), buy Starlit Spice in the Warren for Stuck in a Gem (sq-17), and accept Born from Chaos (sq-07; save the Zomok fight for later). Optional Day 1 monorail hop: grab Passion Rouge (1,250 Gil, Dead Dunes Station — Deprotect/Deshell Lv.2) and Quiet Guardian (1,250 Gil, Yusnaan Armor Alley — mandatory 100% immunity tank garb, also scheduled on Day 4).',
        tactics: [
          'Collect Soul Seeds whenever you spot a Chaos Infusion — they count toward the 50/100 milestones and fund early Gil.',
          'Hold Niblet Hairballs and Tattered Leather for Luxerion Canvas quests.',
        ],
        routeGuides: [{
          title: 'Recommended Buys — Day 1 Outfitter Detours',
          sections: [{
            steps: [
              'Nocturne (1,250 Gil, North Station Outfitter): your first local buy. Clear Whither Faith and escort Holmes before leaving the station.',
              'Passion Rouge (1,250 Gil, Dead Dunes Station): optional detour for immediate Lv.2 Deprotect and Deshell.',
              'Quiet Guardian (1,250 Gil, Yusnaan Armor Alley): buy on an optional rail detour or at the Day 4 Yusnaan stop. It is the core of the 100% resistance setups later.',
            ],
          }],
        }],
        checkIds: ['sq-03', 'sq-08', 'sq-17'],
        missable: true,
        linkedQuestId: 'sq-03',
      },
    ],
  },

  // =========================================================================
  // DAY 2 — WILDLANDS INTRO & LUXERION CODE/GRAVEYARD
  // =========================================================================
  {
    day: 2,
    dayCode: 'Day 2',
    safeTitle: 'Wildlands Chocobo Rescue & Luxerion Code Hunt',
    realTitle: 'Wildlands MQ 3-1/3-2 & Luxerion MQ 1-3/1-4',
    regions: 'The Ark → Wildlands (Day) → Luxerion (Evening/Night)',
    summary:
      'Collect Day 2 Ark gear (Red Mage, Liberator, Juno Sospita), spend daylight in the Wildlands rescuing and riding the Angel of Valhalla while planting Gysahl Greens, then return to Luxerion for Luka Visit 1/4 and the midnight graveyard infiltration.',
    blocks: [
      {
        timeWindow: '06:00',
        region: 'The Ark',
        id: 'day02-01',
        title: 'Day 2 Ark Cubes & Wildlands Departure',
        safeTitle: 'Day 2 Ark Cubes & Wildlands Departure',
        kind: 'prep',
        details:
          'Claim Red Mage garb, Liberator weapon, and Juno Sospita shield in the Ark, then take the monorail from Luxerion to the Wildlands.',
      },
      {
        timeWindow: '06:30–15:30',
        region: 'Wildlands',
        id: 'day02-02',
        title: 'MQ 3-1 & 3-2: Rescue the White Chocobo & Daytime Wildlands Quests',
        safeTitle: 'MQ 3-1 & 3-2: Rescue the White Chocobo & Daytime Wildlands Quests',
        kind: 'main',
        details:
          'Visit Canopus Farms, defeat the weakened Chocobo Eater in the City of Ruins (MQ 3-1), and feed the Angel of Valhalla to 120 points to unlock Lv. 1 Riding (Saving an Angel, sq-44; free starter feeds in Canopus Farms + Mystical Meal from sq-50 clear it fast). Immediately start A Father’s Request (sq-37) and plant Gysahl Greens (6h grow time), clear The Right Stuff (sq-50), Fuzzy Search (sq-40, 06:00–18:00), Chocobo Cheer (sq-42 — unlocks wild Yeul’s Flowers), and Round ’Em Up (sq-41, 3h after Fuzzy Search).',
        tactics: [
          'Harvest Dayring Blossoms and Chocoborels while running daytime errands for Wildlands Canvas quests.',
          'Use Chronostasis when chasing sheep or running between Canopus, Jagd, and Aryas to keep plenty of daylight.',
        ],
        routeGuides: [
          {
            title: 'Angel of Valhalla Healing Thresholds, All 8 Foods & 4 Yeul’s Flower Spawns',
            badge: 'MQ 3-2',
            summary:
              'Feed the white chocobo in Canopus Farms to raise its level; once Chocobo Cheer (sq-42) starts, 4 wild Yeul’s Flowers (+50 pts each, 24h respawn) let you reach max strength effortlessly (8 flowers = full 400 pts).',
            sections: [
              {
                heading: 'Healing Stage Thresholds',
                ordered: true,
                steps: [
                  'Lv. 1 — 120 pts: Unlocks Chocobo Riding + guest ally in Wildlands battles (completes Saving an Angel, sq-44).',
                  'Lv. 2 — 250 pts: Unlocks Chocobo Glide (required for Eremite Plains / MQ 5-1, Rocky Crag / Poltae / MQ 3-3, and Eremite hills flower).',
                  'Lv. 3 — 400 pts: Unlocks Extended Glide + maximum battle strength (awards The Chocobo’s Savior and unlocks To Live in Chaos, sq-55).',
                ],
              },
              {
                heading: 'All 8 Healing Foods & Sources (plus Yeul’s Flower)',
                steps: [
                  'Gysahl Greens (+25 pts): 1 free from Sarala (Canopus Farms); grow more after A Father’s Request (sq-37, 6h grow time).',
                  'Fuzzy Sheep Milk (+30 pts): 1 free from Canopus Farms Innkeeper; reward for Fuzzy Search (sq-40, Aryas Village 06:00–18:00).',
                  'Tantal Greens (+40 pts): Grow at Research Camp after The Old Man and the Field (sq-46, 12h grow time).',
                  'Sylkis Greens (+40 pts): Grow in Moogle Village after Peace and Quiet, Kupo (sq-43, 19:00–07:00).',
                  'Creamy Sheep Milk (+40 pts): Reward for Round ’Em Up (sq-41, Aryas Village 06:00–18:00).',
                  'Mystical Meal (+40 pts): 2 total from The Right Stuff (sq-50) & A Taste of the Past (sq-48); craft more at Chef Aryas (3× Vibrant Ooze, 6× Moonsoul Bloom).',
                  'Chocobull (+40 pts): 1 free from Canopus Farms Hunter Chief; craft more at Cardesia in Jagd Village (8× Chocoborel [06:00–18:00], 6× Slug Sweet).',
                  'Animal Potion (+50 pts): Reward for Dog, Doctor, and Assistant (sq-49); craft more at Tilda in Research Camp (4× Dayring Blossom, 2× Moonsoul Bloom, 5× Goopy Goo).',
                  'Yeul’s Flower (+50 pts): Unlocked after starting Chocobo Cheer (sq-42, Jagd Village); 4 wild spawns respawn every 24h.',
                ],
              },
              {
                heading: 'All 4 Yeul’s Flower Spawn Locations (Respawn Every 24h)',
                ordered: true,
                steps: [
                  'City of Ruins — northeast corner.',
                  'Aryas Village — small ravine west of the village.',
                  'Jagd Woods — fifth forest clearing (north section).',
                  'Eremite Plains — up in the hills (requires Lv. 2 Chocobo Glide).',
                ],
              },
            ],
          },
          {
            title: 'New Shop Stock & Recommended Buys — Wildlands Outfitters, En-Potions & Early Forges',
            badge: 'Day 2 Shops',
            summary:
              'Wildlands villages sell cheap 5-minute elemental buff potions and early outfitters stock; note early Forge rotation cutoffs if collecting every weapon/shield.',
            sections: [
              {
                heading: 'Recommended Buys',
                steps: [
                  'Enfire / Enfrost / Enthunder / Enaero Potions (640 Gil at Canopus Dawson Vendor & Mom-and-Pop Stores) — last a full 5 minutes and dramatically boost early boss damage.',
                  'Canopus Farms Expert Outfitters: Ignition, Watery Chorus, Electronica, Woodland Walker (1,250 Gil each) · Aryas: Rhapsody in Rose, Dragon’s Blood (5,000 Gil) · Jagd: Vengeance, Hunter of the Wild (5,000 Gil).',
                ],
              },
              {
                heading: 'Collector Warning — Day 5 & Day 7–9 Forge Stock Rotations',
                steps: [
                  'Early Forge pieces rotate out on later days: Research Camp Juno Sospita (2,600, free in Day 2 Ark!) & Hesperides (36k), Jagd Devil’s Daughter (900, free Day 0) & Double Cross/Infidel/Renegade, and Luxerion Prytwen leave after Day 5.',
                  'Liberator (4,900, free Day 2 Ark), Salvation (72k), Wyvern Lance, and Pendragon rotate out after Days 7–9 (not required for trophies; NG+ resets all shops).',
                ],
              },
            ],
          },
        ],
        bossQuickCard: {
          weakness: 'Neutral (physical or magic counter-hits right after its bite)',
          resistances: 'Halves Fire & Ice',
          reward: 'MQ 3-1 clear (Angel of Valhalla rescue) + Green Monster Moss',
          stagger: 'Strike right after its bite to trigger Stagger 1, then hit again while it attempts to swallow',
          warning: 'Bite & swallow lunge — Perfect Guard the bite to open the stagger window cleanly',
        },
        checkIds: ['sq-44', 'sq-37', 'sq-50', 'sq-40', 'sq-42', 'sq-41'],
        linkedQuestId: 'sq-44',
        linkedEnemyId: 'enemy-chocobo-eater',
      },
      {
        timeWindow: '16:00–21:00',
        region: 'Luxerion',
        id: 'day02-03',
        title: "The Angel's Tears (Visit 1/4) & Daytime Code Clues",
        safeTitle: "The Angel's Tears (Visit 1/4) & Daytime Code Clues",
        kind: 'side',
        details:
          'Return to Luxerion between 16:00 and 21:00 to buy Luka’s first bottle (10 Gil) for The Angel’s Tears (sq-11 — Visit 1 of 4). Read all 3 daytime wall cipher numbers for MQ 1-3 (Commercial District reversed-L dead end, Back Alleys / The Centrum stairs — NOT North Station! — and South Station west wall beside the Canvas board/phone booth), then grab Talbot’s rooftop ball for Treasured Ball (sq-10, 10:00–20:00) once MQ 1-4 opens.',
        routeGuides: [
          {
            title: 'MQ 1-3: Find the Code — Exact 4-Digit Wall Cipher Locations',
            badge: '4 Walls',
            summary:
              'Digits are randomized every playthrough and auto-record in your log once inspected after 06:00 on Day 2 (there is NO digit at North Station).',
            sections: [
              {
                heading: '3 Daytime Walls + Midnight 4th Wall & Turn-In',
                ordered: true,
                steps: [
                  'Commercial District (Wharf of the Faithful / Warehouse District entry): Walk under the lower green gate marker into a dead end shaped like a reversed "L" and inspect the glowing digit on the wall.',
                  'Back Alleys (The Centrum): Go southwest from #1 into the Avenue, turn left through the arcade pass to the Back Alleys, climb the stairs, turn right between the houses, and inspect the glowing digit on the stairs at the end of the passage.',
                  'South Station: Inspect the west wall right beside the Canvas of Prayers notice board and public phone booth.',
                  'The Warren — Wall of Wealth (00:00–06:00): Enter behind the Rusted Gate northwest of Old Town after midnight and inspect the wall near Lumina and the Oracle Drive.',
                  'Turn-In (00:00–06:00): Answer the phone booth at the Forsaken Graveyard gate and speak the 4-digit code to enter Sinner’s Corner (MQ 1-4). (Refusing or failing triggers a cultist fight to bypass collecting digits.)',
                ],
              },
            ],
          },
        ],
        checkIds: ['sq-10'],
        missable: true,
        linkedQuestId: 'sq-11',
      },
      {
        timeWindow: '00:00–06:00',
        region: 'Luxerion',
        id: 'day02-04',
        title: 'MQ 1-3 Find the Code & MQ 1-4 Rites for a Goddess',
        safeTitle: 'MQ 1-3 Find the Code & MQ 1-4 Midnight Graveyard Rites',
        kind: 'main',
        details:
          'Enter The Warren through the Rusted Gate NW of Old Town at 00:00 to inspect the 4th cipher digit on the Wall of Wealth near Lumina and the Oracle Drive, answer the Forsaken Graveyard gate phone booth (00:00–06:00) to enter Sinner’s Corner, and push through the Graveyard to the northwest ritual site to complete MQ 1-4 and obtain the Crest of Etro.',
        tactics: [
          'Pick up the Graveyard treasure spheres while avoiding or staggering Dreadnoughts with Ice spells.',
        ],
      },
    ],
  },

  // =========================================================================
  // DAY 3 — WILDLANDS MOOGLES & LUXERION MAIN BOSS (MQ 1-5)
  // =========================================================================
  {
    day: 3,
    dayCode: 'Day 3',
    safeTitle: 'Wildlands Mushrooms, Moogle Village & Luxerion Main Boss',
    realTitle: 'Wildlands Quests & MQ 1-5: Noel Kreiss Boss Clear',
    regions: 'The Ark → Wildlands (Day/Evening) → Luxerion (Midnight)',
    summary:
      'Claim Arise in the Ark, knock out Wildlands village quests and Moogle Village (for +1 Recovery Item Slot and Moogle Fragment), then defeat the Luxerion main boss after midnight well before Day 7 scaling.',
    cutoffWarning: 'Clear MQ 1-5 before Day 7 (when the boss upgrades from 320,000 HP to 860,000 HP).',
    blocks: [
      {
        timeWindow: '06:00–18:30',
        region: 'Wildlands',
        id: 'day03-01',
        title: 'Harvest Greens, A Final Cure & Research Camp Side Quests',
        safeTitle: 'Harvest Greens, A Final Cure & Research Camp Side Quests',
        kind: 'side',
        details:
          'Grab Arise from the Day 3 Ark cube, then harvest your Gysahl Greens at Canopus Farms (replant for Canvas Chow/Sylkis). Progress A Final Cure (sq-39: craft 1 Chocobull at Cardesia 08:00–22:00, gather 4 daytime Chocoborels), Dog, Doctor, and Assistant (sq-49), Mother and Daughter (sq-58), and start A Taste of the Past (sq-48, 09:00–22:00).',
        checkIds: ['sq-39', 'sq-49', 'sq-58'],
        linkedQuestId: 'sq-39',
      },
      {
        timeWindow: '19:00–23:30',
        region: 'Wildlands',
        id: 'day03-02',
        title: 'Moogle Village (19:00–07:00): Peace and Quiet, Kupo & Hunter Chief',
        safeTitle: 'Moogle Village (19:00–07:00): Peace and Quiet, Kupo & Hunter Chief',
        kind: 'side',
        details:
          'Enter Moogle Village deep in Jagd Woods after 19:00. Clear Peace and Quiet, Kupo (sq-43) for +1 Recovery Item Slot and the Moogle Fragment (MQ 5-4), pick up the Crimm Mushroom (sq-39) and Moogle Dust (cop-72), and rescue the 3 lost moogles for Where Are You, Moogle? (sq-52). Grab 4 Luminous Mushrooms at night, turn in A Final Cure before 22:00, and start The Hunter’s Challenge (sq-38, 20:00–08:00) for Soldier of Peace.',
        tactics: [
          'Fire spells shred Dryads in Moogle Village rapidly — finish all 3 waves in seconds.',
          'Remember to turn in Soldier of Peace prerequisites (3 Monster Mince + 1 AMP Chip from Rocky Crag Aster Protoflorian).',
        ],
        checkIds: ['sq-43', 'sq-52', 'sq-38', 'cop-72'],
        linkedQuestId: 'sq-43',
      },
      {
        timeWindow: '00:00–06:00',
        region: 'Luxerion',
        id: 'day03-03',
        title: 'MQ 1-5: Hunter in Light and Shadow (Noel Kreiss)',
        safeTitle: 'MQ 1-5: Hunter in Light and Shadow (Luxerion Hunter Boss)',
        kind: 'boss',
        details:
          'Return to Luxerion’s Warren after midnight with the Crest of Etro, chase the Shadow Hunter across the rooftops, and defeat Noel Kreiss (320,000 HP Normal on Days 1–6). Grants +1 Max EP, Shadow Hunter weapon on the ground, and The Hope of a Promise.',
        tactics: [
          'Weak to Lightning (150%); resists Wind (50%). Bring Thunder/Thundara + Deprotect/Imperil.',
          'Perfect Guard his combos and especially Meteor Javelin (below 50% HP after Blessing of Shadows) — getting launched locks out guarding.',
          'Stagger via Perfect Guards or counter-hits right after his attacks, then unleash physical Overclock burst.',
        ],
        bossQuickCard: {
          weakness: 'Lightning (150%) · Deprotect & Imperil',
          resistances: 'Halves Wind (50%)',
          reward: 'Shadow Hunter weapon (Endless Paradox on Day 7+ Noel+) + 1 Max EP',
          stagger: 'Perfect Guard combos or counter-hit immediately after his attacks',
          warning: 'Meteor Javelin (<50% HP after Blessing of Shadows) — launches & locks out guarding if missed!',
        },
        checkIds: ['ach-lr-03'],
        linkedEnemyId: 'enemy-noel',
      },
    ],
  },

  // =========================================================================
  // DAY 4 — LUXERION ERRANDS & YUSNAAN MAIN QUEST (MQ 2-1..2-3)
  // =========================================================================
  {
    day: 4,
    dayCode: 'Day 4',
    safeTitle: 'Luxerion Phone Chase & Yusnaan Night Infiltration',
    realTitle: 'Luxerion Missables & Yusnaan MQ 2-1..2-3 (Snow Villiers)',
    regions: 'The Ark → Luxerion (Day) → Yusnaan (Evening/Night) → Luxerion (00:00) → Yusnaan',
    summary:
      'Claim White Mage & Black Mage in the Ark, sweep daytime Luxerion Side Quests (including 24h phone chase and Luka Visit 2/4), then complete the entire Yusnaan Main Quest chain and defeat the Patron Boss before Day 6 scaling.',
    cutoffWarning: 'CRITICAL WINDOWS: Answer the ringing phone early (24h fail timer), finish Fireworks in a Bottle (19:00–23:00) & Fireworks for a Steal during MQ 2-2, hand in 10+ Fireworks by 00:30, and beat the Yusnaan Patron Boss before Day 6!',
    blocks: [
      {
        timeWindow: '06:00–17:00',
        region: 'Luxerion',
        id: 'day04-01',
        title: 'Daytime Luxerion Sweep, 24h Phone Chase & Multi-Day Visits',
        safeTitle: 'Daytime Luxerion Sweep, 24h Phone Chase & Multi-Day Visits',
        kind: 'side',
        details:
          'Grab White Mage & Black Mage in the Ark. Answer the ringing North Station Plaza phone booth to start The Girl Who Cried Wolf (sq-16; available all day immediately after MQ 1-5 — you must answer each subsequent call within 24 in-game hours of the previous call) and complete Stops 1–4 before leaving for Yusnaan! Clear Suspicious Spheres (sq-06, 08:00–17:00), Like Clockwork (sq-04, 08:00–18:00), Faster Than Lightning (sq-09, 10:00–15:00 — save before racing!), Buried Passion Visit 1/3 (sq-15, 10:00–19:00), and Dying Wish (sq-05, Emporium 11:00–17:00). Start The Avid Reader (sq-13 — talk to Ranulph, then Mitka in the Commercial District 05:00–01:00) & Voices from the Grave (sq-20), and complete The Angel’s Tears Visit 2/4 (sq-11, 16:00–21:00, 50 Gil).',
        routeGuides: [
          {
            title: 'The Girl Who Cried Wolf (sq-16) — Exact 5-Stop Phone Booth Order',
            badge: '24h / Step',
            summary:
              'Opens for the entire day (06:00–06:00) immediately after clearing MQ 1-5. Failing to start today permanently fails the quest; once started, answer each next call within 24 in-game hours of the previous call.',
            sections: [
              {
                heading: '5-Stop Ringing Booth Sequence',
                ordered: true,
                steps: [
                  'North Station Plaza phone booth (SE side): Answer the ringing phone for Louise’s initial call.',
                  'Forsaken Graveyard Gate phone booth: Answer the second ringing booth right outside the graveyard entrance.',
                  '1st Ave phone booth: Answer the third call along 1st Avenue (NW of South Station Plaza).',
                  'Old Theater phone booth (near South Station): Answer the fourth call, then IMMEDIATELY speak with the man standing beside the booth (he claims it is a prank — mandatory to advance!).',
                  'The Warren — Wall of Wealth (00:00–06:00): Enter after midnight and catch up with Louise at the same Wall of Wealth where you inspected the 4th cipher digit to complete the quest.',
                ],
              },
            ],
          },
        ],
        checkIds: ['sq-16', 'sq-06', 'sq-04', 'sq-09', 'sq-05'],
        missable: true,
        linkedQuestId: 'sq-16',
      },
      {
        timeWindow: '17:30–19:00',
        region: 'Yusnaan',
        id: 'day04-02',
        title: 'Start Free Will & MQ 2-1: The Great Break-In (18:00 Tour)',
        safeTitle: 'Start Free Will & MQ 2-1: The Great Break-In (18:00 Tour)',
        kind: 'main',
        details:
          'Arrive in Yusnaan and talk to Diviner I in Fountain Square to start Free Will (sq-28 — mark your calendar to return tomorrow between 06:00–17:59!). Try the Augur’s Quarter main gate, buy the Sneaking-In Ticket (2,000 Gil) from the pink-suited drumming Tour Guide, and enter the Industrial Area north gate between 18:00 and 19:00. Beat the Cyclops, loot the ID Card past 2 Skeletons, grab Jade Hair Comb & Bronze Pocket Watch (cop-17), and open Augur’s Quarter.',
        routeGuides: [
          {
            title: 'MQ 2-1: The Great Break-In — Exact ID Card & Industrial Tour Route',
            badge: '18:00–19:00',
            sections: [
              {
                heading: 'Step-by-Step Infiltration & Fallback',
                ordered: true,
                steps: [
                  'Augur’s Quarter Main Gate (south end): Inspect the gate console (denied entry) and speak with the Knowledgeable Tourist nearby.',
                  'Tour Guide (Pleasure Alley / Reveler’s Quarter): Head down and right to find the man in a pink/purple party suit playing a drum; buy the Sneaking-In Ticket for 2,000 Gil.',
                  'Industrial Area North Gate (18:00–19:00): Show the ticket to the gatekeeper between 18:00 and 19:00 (arriving early gives a wait prompt straight to 18:00).',
                  'Supply Line → Warehouse District: Follow the linear catwalks, defeat the Cyclops event boss at the end, and drop into the Warehouse District.',
                  'ID Card & Exit: Follow the blue marker past 2 Skeletons to pick up the glowing ID Card, unlock the Underground Route console gates, emerge into Pleasure Alley, and unlock Augur’s Quarter.',
                  'Fallback (if missed): If you end the day after beating Cyclops without looting the ID Card, the Tour Guide sells a replacement ID Card for 15,000 Gil.',
                ],
              },
            ],
          },
          {
            title: 'New Shop Stock & Mandatory Buy — Yusnaan Outfitters & Quiet Guardian',
            badge: 'Mandatory Buy',
            summary:
              'Before starting the night infiltration, stop by Yusnaan Armor Alley (Hero’s Song Outfitters) to buy Quiet Guardian if you did not already pick it up on Day 1.',
            sections: [
              {
                heading: 'Mandatory 100% Immunity Tank Core',
                steps: [
                  'Quiet Guardian (1,250 Gil, Yusnaan Armor Alley Outfitter) — Physical & Magic Resistance +15%, 100% Initial ATB, Heavy Guard Lv.2.',
                  '100% Physical Immunity Build: Quiet Guardian (+15%) + Ghostly Hood (+75% Phys from Snow Villiers tonight!) + Guard Glove (+10% Phys, Luxerion Pilgrim’s Passage) = 100% Physical Immunity!',
                  '100% Magic Immunity Build: Quiet Guardian (+15%) + Preta Hood (+75% Mag from Day 6 Grendel!) + Runic Ring (+10% Mag, Luxerion Old Theater) = 100% Magic Immunity!',
                ],
              },
              {
                heading: 'Other Day 4 Yusnaan Outfitter Stock (1,250 Gil)',
                steps: [
                  'Hawker’s Row / Glutton’s Quarter / Augur’s Quarter: Velvet Bouncer, Primavera, and Cyber Jumpsuit (1,250 Gil each).',
                ],
              },
            ],
          },
        ],
        checkIds: ['cop-17'],
        missable: true,
        linkedQuestId: 'sq-28',
      },
      {
        timeWindow: '19:00–02:45 (fireworks due 00:30)',
        region: 'Yusnaan',
        id: 'day04-03',
        title: 'MQ 2-2: Fireworks Missables (00:30 Cutoff) & Fighting Actress',
        safeTitle: 'MQ 2-2: Fireworks Missables (00:30 Cutoff) & Fighting Actress',
        kind: 'cutoff',
        details:
          'During MQ 2-2 ONLY: immediately clear Fireworks in a Bottle (sq-21, 19:00–23:00 — fails if not delivered before 23:00!) and Fireworks for a Steal (sq-25, return to Funicula — keeping them fails!) for 11 total Fireworks. Turn in 10+ Fireworks to the Pyrotechnician Boss BEFORE 00:30, grab the Chocobo Girls password ("meow-meow, choco-chow") for Miqo’te Dress & poster phone no. (cop-18), and clear The Fighting Actress (sq-22, Slaughterhouse 19:00–03:00) for Midnight Mauve.',
        tactics: [
          'Use Chronostasis heavily between 19:00 and 00:30 so you never miss the 23:00 bottle or 00:30 fireworks cutoffs.',
          'At 00:00, Teleport to Luxerion Warren (Wall of Wealth) to finish Stop #5 of The Girl Who Cried Wolf (sq-16), then Teleport right back to Yusnaan before 03:00!',
        ],
        routeGuides: [
          {
            title: 'MQ 2-2: Fastest 10+ Fireworks Route, Miqo’te Dress & Slaughterhouse Stage Cue',
            badge: '00:30 / 03:00',
            summary:
              'Complete sq-21 + sq-25 first for 11 Fireworks (zero wasted time, and both quests vanish forever once MQ 2-2 finishes). All alternative firework sources and the exact 02:45–03:00 stage cue are below.',
            sections: [
              {
                heading: 'Recommended 2-Quest Route (11 Fireworks Total)',
                ordered: true,
                steps: [
                  'Speak with Director Sarzhak (after 19:00) and the Pyrotechnician Boss under the Statue of God for Boss’s Note (10+ Fireworks due before 00:30).',
                  'Fireworks in a Bottle (sq-21, 19:00–23:00): Talk to the Drunk Pyrotechnician on Central Avenue, buy Bacchus’s Brew (1,000 Gil) from a waiter at Banquet of the Lord (east Glutton’s Quarter), and return BEFORE 23:00 for 4× Fireworks.',
                  'Fireworks for a Steal (sq-25, 19:00–03:00, MQ 2-2 only): Talk to Funicula (west Glutton’s Quarter near Road to War), defeat the Skata’ne on Road of War for 5× stolen Fireworks, return them to Funicula (keeping them FAILS the quest!), then follow him to his shop in Hawker’s Row and talk again for 7× Fireworks.',
                  'Return 10+ Fireworks to the Pyrotechnician Boss before 00:30, then talk to Director Sarzhak upstairs.',
                ],
              },
              {
                heading: 'Alternative Fireworks & Bonus Miqo’te Dress',
                steps: [
                  '4 Pyrotechnician Map Markers (Boss’s Note): Cactuar Statue in Reveler’s Quarter before 22:30 (3×) · Central Avenue via sq-21 before 23:00 (4×) · near Slaughterhouse before 23:30 (3×) · north toward Monorail Station before 00:00 (2×).',
                  'Chocobo Girls Password & Miqo’te Dress (17:00–03:00): Inspect the wall poster behind the Blitz Lv.2 chest south of the station (and the back alley poster for Chocobo Girl’s Phone No. / cop-18) for password "meow-meow, choco-chow". Talk to all 4 girls (2 in Glutton’s Quarter, 1 in Champion’s Quarter, 1 in Reveler’s Quarter) for 1× Firework each + the Miqo’te Dress garb.',
                  'Slaughterhouse Arena Fireworks (19:00–03:00): Two bouts 19:00–23:00 pay 4× each; 23:00–01:00 pays 2×; 01:00–03:00 pays 3× (too late for same night’s 00:30 deadline).',
                ],
              },
              {
                heading: 'Slaughterhouse Stage Sequence (sq-22) & 02:45–03:00 Cue',
                ordered: true,
                steps: [
                  'Talk to Slaughterhouse Zoe (Champion’s Quarter, 19:00–03:00) for The Fighting Actress and win 3 sequential bouts (Ice excels on all 3): 5× Gremlin → 1× Anubys → 1× Zaltys Brimstone to claim Midnight Mauve.',
                  'Equip Midnight Mauve as your DEFAULT Schema (so Lightning wears it in the field) and speak with Director Sarzhak during the 02:45–03:00 cue window (arriving 19:00–02:45 prompts a time-skip straight to 03:00). Grants Femme Fatale and launches MQ 2-3.',
                ],
              },
            ],
          },
        ],
        checkIds: ['sq-21', 'sq-25', 'sq-22', 'cop-18'],
        missable: true,
        linkedQuestId: 'sq-21',
      },
      {
        timeWindow: '02:45–06:00',
        region: 'Yusnaan',
        id: 'day04-04',
        title: 'MQ 2-3: A Solitary Patron (Snow Villiers)',
        safeTitle: 'MQ 2-3: A Solitary Patron (Yusnaan Patron Boss)',
        kind: 'boss',
        details:
          'Speak to Director Sarzhak wearing Midnight Mauve as default Schema (02:45–03:00 cue or time-skip) to trigger the Song of the Savior show and receive Femme Fatale. Navigate Snow’s Palace switches and the Ice-Corridor detour for Serah’s Pendant, then defeat Snow Villiers (320k Easy / 400k Normal / 1.4M Hard on Days 1–5; scales to Snow+ 700k Normal on Day 6 and Snow++ 1.0M Normal on Day 10!). Grants +1 Max EP, Ghostly Hood, and Hope at the Edge of Despair.',
        tactics: [
          'Weak to Fire (150%); resists Ice (10%). Equip Fira / Flamestrike, Frostbane Choker (looted in Switch Room #3), and Black Mage or Midnight Mauve.',
          'READ HIS STANCES: Chaos Charge = attack aggressively for double stagger; Recast = counters magic (use PHYSICAL only); Riposte = counters physical (use MAGIC only).',
          'Grab 2× Statue Fragments (cop-20) right behind your drop-in spot in Hero’s Garden before entering the palace.',
          'Equip Snow’s guaranteed Ghostly Hood drop (+75% Phys Resist) with Quiet Guardian (+15%) + Guard Glove (+10%) whenever you want effortless 100% Physical Immunity!',
        ],
        bossQuickCard: {
          weakness: 'Fire (150%) · Deprotect & Deshell',
          resistances: 'Resists Ice (10% damage taken)',
          reward: 'Ghostly Hood (+75% Physical Resist!) + 1 Max EP',
          stagger: 'Unload hard during Chaos Charge (2× stagger); hit Physical into Recast and Magic into Riposte',
          warning: 'Counter stances (Recast counters Magic, Riposte counters Physical) & Chaos Geyser AoE',
        },
        routeGuides: [
          {
            title: 'MQ 2-3: Snow’s Palace Switch Rooms & Ice-Corridor Route',
            badge: 'Palace Route',
            summary:
              'Chain Chronostasis using the frequent Chaos Infusions inside the palace so this entire dungeon costs minimal clock time.',
            sections: [
              {
                heading: 'Hero’s Garden → 3 Switch Rooms → Ice Door & Serah’s Pendant',
                ordered: true,
                steps: [
                  'Hero’s Garden → Passageway: Check behind you for 2× Statue Fragment (cop-20) and SW corner for Thorn of Courage, enter the palace, retrace the Prologue Ballroom route upstairs, and unlock the Prologue locked door with your ID Card.',
                  'Switch Room #1: Hit the switch, pass south, climb the left ladder in the next room for Flamestrike Lv.2, drop down, and exit east.',
                  'Switch Room #2: Climb the stacked crates and loop the upper perimeter to press the switch; drop through the opened door and turn right for Heavy Guard Lv.2 before taking the left path.',
                  'Switch Room #3: Climb the stacked crates straight ahead (ignore the first ladder), loop around to the second ladder, hit the switch, and loot Frostbane Choker (equip now for Snow’s Ice attacks!).',
                  'Friendly Guard & Ice Door: Hop over the crates past the guard shop (restock Potions/Phoenix Downs if needed), climb upstairs to hit the sealed Ice Door, and grab Prophecy of Aspiration to the east.',
                  'Ice-Corridor Detour (Serah’s Pendant): Head west past the Ice Door and north up the ladder past the cage into the switch room → climb the center ladder and follow the upper perimeter to press the switch → drop down, defeat 2× Anubys guarding the door, claim Serah’s Pendant inside the cell, and drop down the nearby shaft.',
                  'Boss Door: Head east/south over the crates and back up the ladder past the guard shop to the Ice Door — save, equip Fire + Frostbane Choker, and open the door for Snow Villiers.',
                ],
              },
            ],
          },
        ],
        checkIds: ['ach-lr-04'],
        linkedEnemyId: 'enemy-snow',
      },
    ],
  },

  // =========================================================================
  // DAY 5 — YUSNAAN SIDE QUESTS & DEAD DUNES ARRIVAL (MQ 4-1..4-3)
  // =========================================================================
  {
    day: 5,
    dayCode: 'Day 5',
    safeTitle: 'Yusnaan Next-Day Turn-In & Dead Dunes Ruins Entry',
    realTitle: 'Yusnaan Free Will Cutoff & Dead Dunes MQ 4-1..4-3',
    regions: 'The Ark → Yusnaan (Day) → Dead Dunes (Afternoon/Night)',
    summary:
      'Claim Esunada in the Ark, hit the strict next-day 06:00–17:59 Free Will check-in in Yusnaan while clearing daytime city Side Quests, then head to the Dead Dunes to unlock every Cactuar waystone, recruit Fang, and reach the Sacred Gate.',
    cutoffWarning: 'HARD FAIL: You MUST report to Diviner II in Yusnaan between 06:00 and 17:59 today or Free Will fails permanently!',
    blocks: [
      {
        timeWindow: '06:00–16:00',
        region: 'Yusnaan',
        id: 'day05-01',
        title: 'Free Will Check-In (06:00–17:59) & Daytime Yusnaan Side Quests',
        safeTitle: 'Free Will Check-In (06:00–17:59) & Daytime Yusnaan Side Quests',
        kind: 'cutoff',
        details:
          'Grab Esunada from the Ark. Report to Diviner II in Yusnaan before 17:59 and turn in 3 Desert Flames (do NOT sell them to the Augur’s Quarter merchant; wait to kill Niblet Ω until after clearing Luxerion’s Trapped Canvas quest!). Clear Family Food (sq-30), Play It for Me (sq-32, 11:00–19:00), Songless Diva (sq-23, 11:00–19:00), Friends Forever (sq-29, 11:00–03:00), Stolen Things (sq-24, 12:00–03:00), and start A Testing Proposition (sq-26) plus grab Unfired Firework (cop-19) & Rebuilding (cop-20).',
        checkIds: ['sq-30', 'sq-32', 'sq-23', 'sq-29', 'sq-24', 'cop-19', 'cop-20'],
        missable: true,
        linkedQuestId: 'sq-28',
      },
      {
        timeWindow: '16:00–22:00',
        region: 'Dead Dunes',
        id: 'day05-02',
        title: 'MQ 4-1 & 4-2: Bandits of the Desert, Waystones & Ruffian Quests',
        safeTitle: 'MQ 4-1 & 4-2: Bandits of the Desert, Waystones & Ruffian Quests',
        kind: 'main',
        details:
          'Travel to Dead Dunes, circle through Grave of the Colossi to reach Ruffian (MQ 4-1), and activate every Cactuar fast-travel statue as you explore. Defeat the Gurangatch near God’s Wrath to dispel the sandstorm (MQ 4-2 / Adonis’s Audition, sq-64) so Fang joins as your guest partner. Clear Tool of the Trade (sq-63), Old Rivals (sq-61), and His Wife’s Dream (sq-62).',
        tactics: [
          'Slash desert lizards whenever you run across the dunes to work toward Lizard Lariat (30+ slashes) and Dead Dunes Canvas quests.',
          'Debuff Gurangatch with Poison/Deprotect/Deshell to stagger it rapidly.',
        ],
        bossQuickCard: {
          weakness: 'Debuffs (Poison / Deprotect / Deshell); all affinities turn Weak once staggered',
          resistances: 'Resistant Physical & Magic · Halves Fire, Ice & Lightning until staggered',
          reward: 'MQ 4-2 / Adonis’s Audition clear (Fang joins party!) + Organic Carapace / Mediguard',
          stagger: 'Inflict Poison/Deprotect/Deshell first, then chain physical/magic strikes',
          warning: 'Heavy shell ram while undebuffed — Guard the lunge before reapplying debuffs',
        },
        checkIds: ['sq-64', 'sq-63', 'sq-61', 'sq-62'],
        linkedQuestId: 'sq-64',
        linkedEnemyId: 'enemy-gurangatch',
      },
      {
        timeWindow: '22:00–06:00',
        region: 'Dead Dunes',
        id: 'day05-03',
        title: 'MQ 4-3: Where the Clavis Lies (Temple Ruins Timed Doors)',
        safeTitle: 'MQ 4-3: Where the Clavis Lies (Temple Ruins Timed Doors)',
        kind: 'main',
        details:
          'Enter the Temple Ruins near Giant’s Hand with Fang and navigate down to the Sacred Gate. Remember that Temple Ruins timed doors swap every in-game hour (Red doors open on ODD hours, Blue doors open on EVEN hours).',
        tactics: [
          'Slash Skeletons on the field to start stockpiling Yellowed Skulls (28 needed for Pride and Greed I–III) and collect 25 Dead Man’s Teeth.',
        ],
      },
    ],
  },

  // =========================================================================
  // DAY 6 — DEAD DUNES BOSS (MQ 4-5) & WILDLANDS GLIDE / SAZH START
  // =========================================================================
  {
    day: 6,
    dayCode: 'Day 6',
    safeTitle: 'Dead Dunes Clavis Boss (Day 6 Cutoff) & Wildlands Glide',
    realTitle: 'Dead Dunes MQ 4-4/4-5 (Grendel) & Wildlands MQ 5-1/5-2/5-4',
    regions: 'The Ark → Dead Dunes (Day) → Wildlands (Evening/Night)',
    summary:
      'Beat the Dead Dunes Temple Ruins boss today before Day 7 scaling turns it into Parandus (480,000 HP on Days 7–9; 600,000 HP on Days 10–12) and before Fang departs. Then return to the Wildlands to unlock Chocobo Glide and start Main Quest 5.',
    cutoffWarning: 'BOSS SCALING & PARTY CUTOFF: Clear MQ 4-5 by Day 6 (before Parandus replaces Grendel strictly on Day 7). Fang leaves permanently once you finish 4-5 — decide now whether to hunt Skeleton Ω with her help!',
    blocks: [
      {
        timeWindow: '06:00–14:00',
        region: 'Dead Dunes',
        id: 'day06-01',
        title: 'MQ 4-4 Murals of the Gods, Bhakti & Pre-Gate Prep',
        safeTitle: 'MQ 4-4 Murals of the Gods, Bhakti & Pre-Gate Prep',
        kind: 'main',
        details:
          'Grab Bronze Malistone ×5 in the Ark and browse the major Day 6 shop & Forge restock (Research Camp Ghostly Bloom, Yusnaan Kikuichimonji/Kusanagi, Jagd Magician’s Wand/Astromancer’s Scepter, Ruffian Femme Fatale, Hi-Potions, Sorcery Level Boost, Hope’s Ark Phoenix Wing & Reraise Potion, and Rare Merchant Vigilance). Collect the 3 Desert Shrine Tablets (Grave of the Colossi, Atomos’s Sands, Dry Floodlands), assemble Crux Body → Crux Tip → Crux Base into the Saint’s Crux across the 3 Temple Ruins Murals (MQ 4-4), and finish The Life of a Machine (sq-60; 3× Bhakti’s Oil). Accept What Rough Beast Slouches (sq-65), Skeletons in the Closet (sq-66), and Last One Standing (sq-59).',
        tactics: [
          'Timed Temple Ruins doors swap hourly: Red doors open on ODD hours, Blue doors open on EVEN hours.',
          'If doing Skeletons in the Closet (sq-66) with Fang before opening the Sacred Gate, make sure you ALREADY hold 25 Dead Man’s Teeth and 28 Yellowed Skulls (otherwise leave Skeleton Ω for Ultimate Lair Floor 20!).',
        ],
        routeGuides: [
          {
            title: 'New Shop Stock & Recommended Buys — Day 6 Forges, General Stores, Ark EP & Rare Merchant',
            badge: 'Day 6 Restock',
            summary:
              'Day 6 unlocks midgame Forge weapons/shields, Hi-Potions & Mega Remedies at General Stores, Sorcery Level Boost, and Hope’s Ark Day 6 EP stock.',
            sections: [
              {
                heading: 'Must-Buy Regional Forge Upgrades (Day 6+)',
                steps: [
                  'Wildlands Research Camp Forge: Ghostly Bloom (4,000 Gil — premier midgame ATB-speed Rose shield!), Il Nome Della Rosa (42,000 Gil), Brass Falcon (6,800 Gil), Callais Hawk (65,000 Gil).',
                  'Yusnaan Champion’s Quarter Forge: Kikuichimonji (9,200 Gil, +530 STR) & Kusanagi (85,000 Gil, +800 STR) — strong physical Katana line (evolves to Demon Knife on Day 10).',
                  'Wildlands Jagd Forge: Magician’s Wand (9,200 Gil, +530 MAG) & Astromancer’s Scepter (85,000 Gil, +800 MAG) — top Magic Staves (evolves to Necromancer’s Cane on Day 10); plus Deirdre’s Tears (5,200) & Iseult’s Lament (26k).',
                  'Dead Dunes Ruffian Forge: Femme Fatale (4,000 Gil — free from MQ 2-2; Cursed Rapier line upgrades to Delilah’s Temptation 45k on Day 8+ and Carmen’s Dance 88k on Day 10+); Luxerion adds Hyperion (4k) & Asterion (45k).',
                ],
              },
              {
                heading: 'General Stores, Hope’s Ark EP Shop & Rare Merchant (Day 6+)',
                steps: [
                  'General Stores: Hi-Potion (480 Gil, replaces Potion) & Mega Remedy (980 Gil).',
                  'Hope’s Ark EP Shop: Adds Phoenix Wing (2 EP), Regen Potion (2 EP), and Reraise Potion (3 EP); Phoenix Down (1 EP) rotates out after Day 5.',
                  'Rare Merchant (Red Dragon Outfitters): Starting Day 3 after your first Outfitter visit, spawns on an hourly 25% → 50% → 75% → 100% cycle across four regions with five spots each. Day 6 adds Vigilance (15,000 Gil) alongside Shadow Trooper (15,000 Gil). Try resting in one-hour increments at Poltae Inn, or use Chronostasis while searching nearby spots.',
                  'Collector cutoff: Ruffian’s Liberator and Femme Fatale rotate out after Day 7; pick up the free Ark Liberator and the MQ 2-2 Femme Fatale instead. Research Camp’s Liberator / Salvation and the Wyvern Lance / Pendragon listings rotate out after Day 9. Other shops can carry different stock windows.',
                ],
              },
            ],
          },
          {
            title: 'Dead Dunes 3 Tablet Shrines, Sacred Grove Mural Order & Skeleton Ω Tip',
            badge: 'MQ 4-4',
            summary:
              'Visit the 3 desert Shrines of the Tablet in any order (extra Pilgrim’s Cruxes are sold inside Ruffian’s main building), then run the 3 Temple Ruins Murals from Sacred Grove to fuse the Saint’s Crux.',
            sections: [
              {
                heading: 'All 3 Desert Shrines of the Tablet (Any Order)',
                ordered: true,
                steps: [
                  'Grave of the Colossi Shrine: North of Ruffian near the Cactuar waystone; pass the Bandit’s Bloodseal and spend 1× Pilgrim’s Crux to enter. (Skeletons ambush you on the way back out.)',
                  'Atomos’s Sands Shrine: North of Ruffian, built into the base of fal’Cie Atomos’s resting place (Cactuar waystone outside). Loot Bhakti’s Oil down the entrance to the left and Pretty Orb in the antechamber.',
                  'Dry Floodlands Shrine: Southwest of Oasis Lighthouse against the left of two rock clumps (Cactuar waystone beside it). Loot Bhakti’s Oil and the Pain Dampener sphere in the main chamber on the way out.',
                ],
              },
              {
                heading: 'Sacred Grove → 3 Murals → Saint’s Crux Synthesis Order',
                ordered: true,
                steps: [
                  'Twilight Gallery → Crux Body: From Sacred Grove (where Bhakti stands north for sq-60), head south down the long hall (grab side-room Pilgrim’s Cruxes), hit the red device at the end to unlock the door you passed, then go north into Twilight Gallery and insert Tablet #1.',
                  'Gallery of Creation → Crux Tip: Continue west through the red-marked door past the Gurangatch (Collector Catalog behind it), climb into the Golden Chamber (follow the upper west wall → drop for Demon Claw → dead-tree room south then east past the Earth Eater area → north to the Cactuar waystone → two rooms south to hit the eastern corridor switch → through the Pilgrim’s Crux door & teleport stone), then head east down Path of the Dead and take the RIGHT split to insert Tablet #2.',
                  'Gallery of Forgetfulness → Crux Base → Saint’s Crux: Warp back to Sacred Gate via the Cactuar waystone, enter the unlocked side door directly beside the sealed Sacred Gate, and insert Tablet #3 to automatically fuse Crux Body + Crux Tip + Crux Base into the Saint’s Crux.',
                ],
              },
              {
                heading: 'Skeleton Extinction Room Tip (sq-66)',
                steps: [
                  'Accept Skeletons in the Closet (sq-66) from Jamus at the south bar in Ruffian after activating at least one mural (Crux Body).',
                  '60 kills spawn Skeleton Ω: Slash Skeleton statues blocking Temple Ruins doorways (Sacred Grove / Golden Chamber hallways) for guaranteed spawns + Yellowed Skulls, and clear the Grave of the Colossi Shrine exit ambush — easiest while Fang fights alongside you before MQ 4-5! Alternatively, skip all field grinding and defeat Skeleton Ω on Ultimate Lair Floor 20 (Day 13).',
                  'HOLD 25× Dead Man’s Teeth (Climbing the Ranks I & II) and 28× Yellowed Skulls (Pride and Greed I–III) before killing Skeleton Ω!',
                ],
              },
            ],
          },
        ],
        checkIds: ['sq-60'],
        missable: true,
        linkedQuestId: 'sq-60',
      },
      {
        timeWindow: '14:00–18:00',
        region: 'Dead Dunes',
        id: 'day06-02',
        title: 'MQ 4-5: The Holy Clavis (Grendel — Pre-Day 7 Clear)',
        safeTitle: 'MQ 4-5: The Holy Clavis (Dead Dunes Shrine Boss)',
        kind: 'boss',
        details:
          'Open the Sacred Gate with the Saint’s Crux and defeat Grendel (304k Easy / 380k Normal / 1.33M Hard on Days 1–6; strictly replaced by Parandus on Day 7: 480,000 Normal on Days 7–9, scaling to 600,000 Normal on Days 10–12!). Grants +1 Recovery Item Slot, Preta Hood (2nd: Preta Hood+; 3rd: Preta Crown), and The Mystery of the Holy Clavis.',
        tactics: [
          'Weak to Wind (150%); resists Lightning (50%). Bring Aero / Aerora / Galestrike.',
          'Break Protective Circle by attacking aggressively during Séance, then stagger again once barriers shatter.',
          'Perfect Guard Breath of Rancor and Shadow Clan so Pain/Fog does not lock out your Schemata.',
          'Grendel’s guaranteed Preta Hood drop (+75% Magic Resist) pairs with Quiet Guardian (+15%) + Runic Ring (+10%) for effortless 100% Magic Immunity!',
        ],
        bossQuickCard: {
          weakness: 'Wind (150%) · Aero / Aerora / Galestrike',
          resistances: 'Halves Lightning (50%) · Protective Circle cuts Phys/Mag to 40% + status immune',
          reward: 'Preta Hood (+75% Magic Resist!) + 1 Recovery Item Slot (Day 7+ replaces with Parandus)',
          stagger: 'Attack aggressively during Séance to shatter Protective Circle, then stagger again',
          warning: 'Breath of Rancor & Séance → Shadow Clan (Pain/Fog lockout — Perfect Guard!)',
        },
        checkIds: ['ach-lr-05'],
        linkedEnemyId: 'enemy-grendel',
      },
      {
        timeWindow: '18:00–06:00',
        region: 'Wildlands',
        id: 'day06-03',
        title: 'Unlock Chocobo Glide, Start MQ 5 & Night Wildlands Quests',
        safeTitle: 'Unlock Chocobo Glide, Start MQ 5 & Night Wildlands Quests',
        kind: 'main',
        details:
          'Feed the Angel of Valhalla to 250 points for Lv. 2 Glide (and 400 points for Lv. 3 Max + The Chocobo’s Savior using the 4 respawning Yeul’s Flowers). Glide from Research Camp west and north across NW Eremite Plains to Sazh’s Wrecked Airship (MQ 5-1), follow the chocobo chick outside for Fragment of Mischief (MQ 5-2), and deliver the Moogle Fragment + Soul Seeds to any Seedhunter for Fragment of Radiance (MQ 5-4). Plant Tantal Greens (12h) for The Old Man and the Field (sq-46), and clear The Secret Lives of Sheep (sq-51, 18:00–05:59) and Matchmaker (sq-57).',
        routeGuides: [
          {
            title: 'MQ 5-1 to 5-6: Exact Sources for All 5 of Sazh’s Soul Fragments',
            badge: '5 Fragments',
            summary:
              'Reach Sazh’s Wrecked Airship in NW Eremite Plains (from Research Camp → west → north across the plateau; loot Broken Gyroscope behind the ship) to start MQ 5-1. Gather all 5 Soul Fragments in any order, then return to Sazh for +1 Max EP and +1 Recovery Item Slot.',
            sections: [
              {
                heading: 'All 5 Soul Fragment Locations & Triggers',
                ordered: true,
                steps: [
                  'MQ 5-2 — Fragment of Mischief (Wrecked Airship / Chocobo Chick): Immediately after speaking with Sazh inside the airship, follow the chocobo chick outside and open the treasure sphere right beside the hull.',
                  'MQ 5-3 — Fragment of Smiles (Canvas of Prayers — Key to Her Heart, cop-75): Speak to Chocolina at any Canvas board to post Key to Her Heart, pick up Beloved’s Gift from the treasure sphere at the extreme southwest corner of the Wildlands (past Aryas Village where the road meets the Dead Dunes), and turn it in to Chocolina.',
                  'MQ 5-4 — Fragment of Radiance (Moogle Village + Soul Seed Trader): Join Seedhunters via Soul Seeds (sq-08, Baird in Luxerion Arcade) and clear Peace and Quiet, Kupo (sq-43, Moogle Village 19:00–07:00) for the Moogle Fragment; sell a Soul Seed and trade the Moogle Fragment to any Soul Seed trader.',
                  'MQ 5-5 — Fragment of Courage (Yusnaan Slaughterhouse Special Match): Enter the Slaughterhouse in Yusnaan’s Champion’s Quarter (19:00–03:00, after MQ 2-2) and defeat Zaltys Brimstone in the special match (weak to Ice).',
                  'MQ 5-6 — Fragment of Kindness (Dead Dunes Oasis Lighthouse — Cactair): Warp to Dry Floodlands Shrine, head NE toward Oasis Lighthouse, spend 1× Pilgrim’s Crux on the monument to dispel the sandstorm, and defeat Cactair (200 HP, takes 1 dmg/hit, absorbs Ice — spam fast multi-hit Light Attack/Blitz; first two 1,000 Needles casts fail, third hits hard).',
                ],
              },
            ],
          },
          {
            title: 'Chocobo Lv. 2 (250 pts) → Lv. 3 (400 pts) — All 4 Yeul’s Flower Spots',
            badge: '+50 pts / 24h',
            sections: [
              {
                heading: '24-Hour Respawning Yeul’s Flower Circuit (Unlocked via Chocobo Cheer, sq-42)',
                ordered: true,
                steps: [
                  'City of Ruins — northeast corner.',
                  'Aryas Village — small ravine west of the village.',
                  'Jagd Woods — fifth forest clearing (north section).',
                  'Eremite Plains — up in the hills (accessible as soon as Lv. 2 Glide unlocks at 250 pts).',
                ],
              },
            ],
          },
        ],
        checkIds: ['sq-51', 'sq-57', 'ach-lr-12'],
        linkedQuestId: 'sq-51',
      },
    ],
  },

  // =========================================================================
  // DAY 7 — WILDLANDS TEMPLE BOSS (MQ 3-3) & CACTAIR (MQ 5-6)
  // =========================================================================
  {
    day: 7,
    dayCode: 'Day 7',
    safeTitle: 'Enemy Tier 2, Wildlands Temple Boss & Sandstorm Bounty',
    realTitle: 'Day 7 Tier 2, Aeronite Spawn, MQ 3-3 (Caius) & MQ 5-6 (Cactair)',
    regions: 'The Ark → Wildlands (Day) → Dead Dunes (Evening)',
    summary:
      'Enemy Tier 2 begins (HP ×1.6, Ability Drops Lv.2) and the Dead Dunes Flying Superboss starts patrolling Giant’s Sandbox. Conquer the Temple of the Goddess (whose boss never scales by day), clear remaining Wildlands Side Quests, and defeat Cactair for MQ 5-6.',
    blocks: [
      {
        timeWindow: '06:00–12:00',
        region: 'Wildlands',
        id: 'day07-01',
        title: 'Poltae Arrival & MQ 3-3: Where Chaos Sleeps (Caius Ballad)',
        safeTitle: 'Poltae Arrival & MQ 3-3: Where Chaos Sleeps (Wildlands Temple Boss)',
        kind: 'boss',
        details:
          'Grab Amazon Warrior in the Ark. Glide from Jagd Village across Rocky Crag to Poltae, speak with the Waiting Man (Killing Time, sq-56) and Professor Lathom (The Grail of Valhalla, sq-54), then enter the Temple of the Goddess (HP drains continuously inside; Chronostasis freezes disappearing platforms!). Defeat Caius Ballad (fixed 230,000 HP — never day-scales). Grants +1 Recovery Slot (+1 Max EP on NG+), Chaos’s Revenge weapon, and An Appetite for Chaos.',
        tactics: [
          'Commando Mode: Perfect Guard Megaflare opener and build stagger with PHYSICAL attacks.',
          'Ravager Mode: Build stagger with ELEMENTAL MAGIC. Watch for "Readying..." → "Gathering energy..." → "Ready!" before 3–4 top-tier spells.',
          'Ailments rarely stick through Veil; burst him during Overclock immediately after each stagger before he heals at 33% HP.',
        ],
        bossQuickCard: {
          weakness: 'Neutral (fixed 230,000 HP — never day-scales!)',
          resistances: 'Veil blocks most status ailments',
          reward: 'Chaos’s Revenge (Quick Stagger 75%!) + 1 Recovery Item Slot (+1 Max EP on NG+)',
          stagger: 'Commando Mode: Physical hits · Ravager Mode: Elemental Magic',
          warning: 'Opening Megaflare (Perfect Guard!) & 33% HP Body and Soul full recovery — burst in Overclock',
        },
        checkIds: ['sq-56', 'ach-lr-06'],
        linkedEnemyId: 'enemy-caius',
      },
      {
        timeWindow: '12:00–18:00',
        region: 'Wildlands',
        id: 'day07-02',
        title: 'Grail of Valhalla, Mercy of a Goddess, Chaos Eater & MQ 5-3',
        safeTitle: 'Grail of Valhalla, Mercy of a Goddess, Chaos Eater & MQ 5-3',
        kind: 'side',
        details:
          'Finish The Grail of Valhalla (sq-54, Sacred Knight garb) and Mercy of a Goddess (sq-53 — use Chronostasis + Chocobo Glide to deliver Cardesia’s Cure from Jagd to Poltae inside 45 in-game minutes). Harvest yesterday’s Tantal Greens for The Old Man and the Field (sq-46); glide around Rocky Crag for A Taste of the Past (sq-48). Clear To Live in Chaos (sq-55, Chaos Chocobo Eater → Gagnrad weapon), Land of Our Forebears (sq-47, 09:00–22:00), Omega Point (sq-45), and pick up Beloved’s Gift past Aryas Village to complete Key to Her Heart (cop-75 / MQ 5-3, Fragment of Smiles).',
        checkIds: ['sq-54', 'sq-53', 'sq-55', 'sq-46', 'sq-47', 'sq-48', 'sq-45', 'cop-75'],
        linkedQuestId: 'sq-54',
      },
      {
        timeWindow: '18:00–06:00',
        region: 'Dead Dunes',
        id: 'day07-03',
        title: 'MQ 5-6: Beyond the Sandstorm (Cactair) & Aeronite Patrol Note',
        safeTitle: 'MQ 5-6: Beyond the Sandstorm (Cactair) & Flying Superboss Patrol Note',
        kind: 'side',
        details:
          'Dispel the sandstorm beside the Oasis Lighthouse with a Pilgrim’s Crux and defeat the unique Cactair (200 HP, takes 1 damage per hit — use fast multi-hit attacks/Blitz/Elementa) for Fragment of Kindness. Note: Aeronite now roams Giant’s Sandbox from Day 7 onward; wait until Day 12 once your stats and Lv.3 abilities are maxed unless running a dedicated early-kill setup.',
        checkIds: ['uq-cactair'],
        linkedEnemyId: 'enemy-cactair',
      },
    ],
  },

  // =========================================================================
  // DAY 8 — LUXERION RESTOCK, TRAPPED CANVAS & WARREN CLEANUP
  // =========================================================================
  {
    day: 8,
    dayCode: 'Day 8',
    safeTitle: 'Day 8 Garb Restock, Trapped Canvas & Warren Quests',
    realTitle: 'Day 8 Garb Restock, Trapped Canvas & Luxerion Warren Cleanup',
    regions: 'The Ark → Luxerion (Full Day + Midnight Warren)',
    summary:
      'Claim Army of One in the Ark and shop the major Day 8 Outfitter restocks. Clear Trapped before touching Niblet Ω tomorrow, complete multi-day visits, defeat the Arcade Zomok, and finish all midnight Warren quests.',
    cutoffWarning: 'EXTINCTION TRAP: Turn in Luxerion’s Trapped Canvas quest (60 Niblet Hairballs + 80 Tattered Leather) BEFORE killing Niblet Ω during Free Will tomorrow!',
    blocks: [
      {
        timeWindow: '06:00–16:00',
        region: 'Luxerion',
        id: 'day08-01',
        title: 'Army of One, Day 8 Outfitters, Buried Passion 2/3 & Born from Chaos',
        safeTitle: 'Army of One, Day 8 Outfitters, Buried Passion 2/3 & Born from Chaos',
        kind: 'side',
        details:
          'Claim Army of One in the Ark and pick up key Day 8 Outfitters garbs across regions (Innocence, Loyal Servant, Intruder, Splendid Admiral, Urban Outlaw, L’Automne, Déjà Vu, Sand Fox). Visit Armand for Buried Passion Visit 2/3 (sq-15, 10:00–19:00), and slay the Chaos Infusion Zomok for Born from Chaos (sq-07 → Pendragon shield).',
        tactics: [
          'Zomok is weak to Lightning while attacking, then physical head strikes to stagger. Army of One shreds it during Overclock.',
        ],
        routeGuides: [
          {
            title: 'New Shop Stock & Recommended Buys — Day 8 Outfitters & Ruffian Forge',
            badge: 'Day 8 Restock',
            summary:
              'All four continents expand their Outfitter inventories on Day 8, and Dead Dunes Ruffian Forge unlocks its mid-to-late Cursed Rapier & Spear tier.',
            sections: [
              {
                heading: 'Recommended Day 8 Outfitter Buys',
                steps: [
                  'Splendid Admiral (5,000 Gil, Yusnaan Glutton’s / Champion’s Quarter) — locks Bravery Lv.2 for physical burst.',
                  'Innocence (5,000 Gil, Luxerion North Station) — Transform Protect for safer schema swaps.',
                  'Other Day 8 Garbs: Loyal Servant (Luxerion 5k), Candy Raver & Intruder (Yusnaan 5k), Urban Outlaw & L’Automne (Wildlands 5k), Divergence & Sand Fox (Dead Dunes 5k), and Déjà Vu (Dead Dunes Station, verified 8,000 Gil).',
                ],
              },
              {
                heading: 'Dead Dunes Ruffian Forge (Day 8+)',
                steps: [
                  'Delilah’s Temptation (45,000 Gil) — mid-tier Cursed Rapier (+50% Ailment Damage / +20% Duration; upgrades to Carmen’s Dance on Day 10).',
                  'Seagod’s Spear (45,000 Gil) & Aquamarine Waltz / Amethyst Anthem (4,000 Gil Elemental Guard shields).',
                ],
              },
            ],
          },
        ],
        checkIds: ['sq-07'],
        linkedQuestId: 'sq-07',
        linkedEnemyId: 'enemy-zomok',
      },
      {
        timeWindow: '16:00–23:30',
        region: 'Luxerion',
        id: 'day08-02',
        title: "The Angel's Tears (Visit 3/4), Trapped (Ether) & The Saint's Stone",
        safeTitle: "The Angel's Tears (Visit 3/4), Trapped (Ether) & The Saint's Stone",
        kind: 'cutoff',
        details:
          'Buy Luka’s third bottle (300 Gil, 16:00–21:00) for The Angel’s Tears (sq-11). Verify you have turned in Trapped (cop-04: 60 Niblet Hairballs, 80 Tattered Leather → Ether) before Niblets go extinct! After 22:00, complete The Saint’s Stone (sq-12) for the Paladin garb and Service Entrance Key (use the key on the side door for an optional scene).',
        checkIds: ['cop-04', 'sq-12'],
        missable: true,
        linkedQuestId: 'cop-04',
      },
      {
        timeWindow: '00:00–06:00',
        region: 'Luxerion',
        id: 'day08-03',
        title: 'Midnight Warren: Get the Girl, Avid Reader, Voices & Phantom Rose',
        safeTitle: 'Midnight Warren: Get the Girl, Avid Reader, Voices & Phantom Rose',
        kind: 'side',
        details:
          'At midnight, pick up Proof of Courage in Cathedral Plaza (cop-78), visit the 3 ghosts around Luxerion (00:00–04:00) to finish Voices from the Grave (sq-20) and claim the Phantom Rose, then enter the Warren to start Get the Girl (sq-18), question Reddick for The Avid Reader (sq-13; after speaking with Mitka in the Commercial District 05:00–01:00), and turn in the Phantom Rose to Alrick for A Rose by Any Other Name (sq-19 → Purple Lightning garb).',
        checkIds: ['cop-78', 'sq-20', 'sq-19'],
        linkedQuestId: 'sq-19',
      },
    ],
  },

  // =========================================================================
  // DAY 9 — ROADWORKS I–III, YUSNAAN CLEANUP & DEATH GAME SETUP
  // =========================================================================
  {
    day: 9,
    dayCode: 'Day 9',
    safeTitle: 'Roadworks I–III, Yusnaan Missable Date & Arena Quests',
    realTitle: 'Day 9 Roadworks I–III, Avid Reader Fail & Yusnaan Full Cleanup',
    regions: 'The Ark → Global Routes → Yusnaan (Full Day & Night)',
    summary:
      'Unlock all three Major Routes via Roadworks I–III for FFXIV weapons/shields and Globetrotter, deliberately read Ranulph’s Journal to unlock To Save the Sinless, finish Free Will and Last Date, and clear Slaughterhouse battles.',
    cutoffWarning: 'TWO IRREVERSIBLE CHOICES: (1) Choose "Yes" to READ Ranulph’s Journal at Banquet of the Lord to fail The Avid Reader and unlock To Save the Sinless + Dark Knight garb! (2) Attend Last Date (19:00–23:00) wearing Midnight Mauve the same evening!',
    blocks: [
      {
        timeWindow: '06:00–12:00',
        region: 'Global',
        id: 'day09-01',
        title: 'Heartstealer, Carnaval Crusher & Roadworks I–III (FFXIV Gear)',
        safeTitle: 'Heartstealer, Carnaval Crusher & Roadworks I–III (FFXIV Gear)',
        kind: 'side',
        details:
          'Claim Heartstealer in the Ark and hunt the Rare Merchant (Red Dragon Outfitters) for Carnaval Crusher (15,000 Gil, NulAll Guard Lv.3). Accept Roadworks I, II, and III (cop-81..83) at Chocolina, collect the route keys/seals across Aryas Hill, Oasis Lighthouse, Yusnaan Underground, and Grave of the Colossi, and unlock all 3 Major Routes for the Ul’dahn, Gridanian, and Lominsan FFXIV Weapon/Shield sets, the 3 Roadworks Outfitter garbs (Witching Hour, Hidden Justice, Danse Macabre), and Globetrotter.',
        routeGuides: [
          {
            title: 'New Shop Stock & Rare Merchant Mechanics — Roadworks I–III & Red Dragon Outfitters',
            badge: 'Day 9 Shops',
            summary:
              'Completing Roadworks I–III unlocks 3 regional Outfitter garbs permanently, while Day 9 also opens the final Normal-mode Rare Merchant garb.',
            sections: [
              {
                heading: 'Roadworks I–III Outfitter Unlocks',
                steps: [
                  'Witching Hour (8,000 Gil, Luxerion South Station / Clock Tower after Roadworks I) — top Normal Magic garb (MAG +250, Icestorm Lv.3)!',
                  'Hidden Justice (8,000 Gil, Wildlands Canopus Farms after Roadworks II).',
                  'Danse Macabre (10,000 Gil, Yusnaan Hawker’s Row / Glutton’s Quarter after Roadworks III).',
                ],
              },
              {
                heading: 'Rare Merchant (Red Dragon Outfitters) Hourly Spawn Rule & Full Stock',
                steps: [
                  'Spawn Rule (Day 3+, after visiting ≥1 Outfitter): Rolls every in-game hour on a 25% → 50% → 75% → 100% probability cycle (guaranteed every 4 hours) across 4 regions × 5 spots (5% per spot / 25% per region — e.g., Luxerion South Station/Seedhunter plaza, Yusnaan Hawker’s Row, Wildlands Poltae Inn, Dead Dunes Station). Fast trick: rest 1 hour at a time at Poltae Inn or freeze time with Chronostasis while checking plazas.',
                  'Stock: Shadow Trooper (15,000 Gil), Vigilance (Day 6+, 15,000 Gil), Carnaval Crusher (Day 9+, 15,000 Gil — NulAll Guard Lv.3!), Roadworks garbs (Witching Hour 8k, Hidden Justice 8k, Danse Macabre 10k), Lightning’s Shades (3,200 Gil), and Hard Mode Astral Lord (500,000 Gil).',
                ],
              },
            ],
          },
        ],
        checkIds: ['cop-81', 'cop-82', 'cop-83', 'ach-lr-18'],
        linkedQuestId: 'cop-83',
      },
      {
        timeWindow: '12:00–18:58',
        region: 'Yusnaan',
        id: 'day09-02',
        title: 'Banquet Journal Choice, Death Safari, Free Will Ω & Gift Glasses',
        safeTitle: 'Banquet Journal Choice, Death Safari, Free Will Ω & Gift Glasses',
        kind: 'cutoff',
        details:
          'At Banquet of the Lord: speak to the waiter for Get the Girl (sq-18) and inspect Ranulph’s Journal — CHOOSE "YES" TO READ IT so The Avid Reader fails (skipping its unread Dull Grudge Knife adornment so you can return the read journal to Ranulph on a day after Buried Passion to trigger To Save the Sinless!). Accept Last Date (sq-27) from Lennet before 18:58. Complete Death Safari (sq-35, 30 Niblet emblems) and finish Free Will (sq-28, defeat Niblet Ω → Blue Mage garb). Strictly between 15:00 and 16:59, buy Gift Glasses (4,000 Gil) in Reveler’s Quarter.',
        checkIds: ['sq-35', 'sq-28'],
        missable: true,
        linkedQuestId: 'sq-13',
      },
      {
        timeWindow: '19:00–03:00',
        region: 'Yusnaan',
        id: 'day09-03',
        title: "Last Date, Adoring Candice, MQ 5-5 Arena & Tanbam's Taboo",
        safeTitle: "Last Date, Adoring Candice, MQ 5-5 Arena & Tanbam's Taboo",
        kind: 'side',
        details:
          'Equip Midnight Mauve and meet Lennet at Banquet of the Lord (19:00–23:00) for Last Date (sq-27). Turn in Adoring Adornments (sq-33, 50 adornments) and Adoring Candice (sq-34, Gift Glasses). At the Slaughterhouse (19:00–03:00): win MQ 5-5 Battle’s Bounty (Zaltys → Fragment of Courage), slay Desmond for Tanbam’s Taboo (sq-31), finish the final Arena step of A Testing Proposition (sq-26), and reach 10 arena wins for Queen of the Arena. Also grab Lapis Lazuli (cop-74, 19:00–04:00).',
        tactics: [
          'Start Death Game (sq-36) after clearing Death Safari, or save your Death Game farming loops for Day 10 when Tier 3 Heavy Slash Lv.3 drops begin!',
        ],
        checkIds: ['sq-27', 'sq-33', 'sq-34', 'sq-31', 'sq-26', 'cop-74', 'ach-lr-15', 'uq-desmond'],
        missable: true,
        linkedQuestId: 'sq-27',
        linkedEnemyId: 'enemy-desmond',
      },
    ],
  },

  // =========================================================================
  // DAY 10 — ALL 5 MAIN QUESTS COMPLETE & TIER 3 ABILITY/SOUL SEED FARM
  // =========================================================================
  {
    day: 10,
    dayCode: 'Day 10',
    safeTitle: 'All 5 Main Quests Complete, Tier 3 Forges & Soul Seed Farm',
    realTitle: 'Day 10: MQ 5-1 Complete, Tier 3 Gear & Death Game Farming',
    regions: 'The Ark → Wildlands → Yusnaan → Dead Dunes',
    summary:
      'Enemy Tier 3 (HP ×2.0, Lv.3 Ability drops) and top Normal Mode Forge stock unlock. Deliver all 5 Soul Fragments to Sazh to complete all 5 Main Quests, then exploit Death Game to farm Heavy Slash Lv.3 and 100 Soul Seeds for an Elixir.',
    blocks: [
      {
        timeWindow: '06:00–10:00',
        region: 'Wildlands',
        id: 'day10-01',
        title: 'Decoy, Top Forge Gear & MQ 5-1: Father and Son Complete',
        safeTitle: 'Decoy, Top Forge Gear & MQ 5-1: Father and Son Complete',
        kind: 'main',
        details:
          'Claim Decoy in the Ark and shop the Day 10 top Normal Mode Forge tier (Research Camp Noblesse Veronique, Yusnaan Demon Knife, Jagd Necromancer’s Cane / Hades’ Pride, Ruffian Carmen’s Dance). Return to Sazh’s Crash Site with all 5 Soul Fragments to finish Main Quest 5-1 (+1 Max EP, +1 Recovery Item Slot, and A Father, a Son, and a Chocobo). All 5 Main Quests are now safely completed!',
        routeGuides: [
          {
            title: 'New Shop Stock & Recommended Buys — Day 10 Top Normal Forges',
            badge: 'Day 10 Forges',
            summary:
              'Day 10 opens the strongest Normal-mode pre-Cathedral weapons and shields across all five regional Forges — gear up here before Aeronite and the Ultimate Lair.',
            sections: [
              {
                heading: 'Premier Must-Buys by Regional Forge',
                steps: [
                  'Wildlands Research Camp Forge: Noblesse Veronique (180,000 Gil — premier Normal ATB-speed shield; budget option: Il Nome Della Rosa 42k) & Vulture (126,000 Gil).',
                  'Yusnaan Champion’s Quarter Forge: Demon Knife (220,000 Gil, +1,050 STR) & Blasphemy (165,000 Gil).',
                  'Wildlands Jagd Forge: Necromancer’s Cane (220,000 Gil, +1,050 MAG), Hades’ Pride (360,000 Gil), and Kore Soteira (155,000 Gil).',
                  'Dead Dunes Ruffian Forge: Carmen’s Dance (88,000 Gil — Status Ailment Damage +100% / Duration +25%, top Poison weapon for Ereshkigal!) & Demon Claw (88,000 Gil; also free in Temple Ruins Golden Chamber).',
                  'Luxerion Old Town Forge: Pygmalion (88,000 Gil), Stigma (360,000 Gil), Guard of Avalon (165,000 Gil), and Megalesia (165,000 Gil).',
                ],
              },
            ],
          },
        ],
        checkIds: ['ach-lr-09'],
      },
      {
        timeWindow: '10:00–22:00',
        region: 'Yusnaan',
        id: 'day10-02',
        title: 'Death Game (Soul Seed & Heavy Slash Lv.3 Farm) → Dragoon Garb',
        safeTitle: 'Death Game (Soul Seed & Heavy Slash Lv.3 Farm) → Dragoon Garb',
        kind: 'side',
        details:
          'Enter Biggs’s Death Game (sq-36) in the Warehouse District. Because the sealed zone is one giant Chaos Infusion full of Anubys/Gorgonopsids, you can farm Heavy Slash Lv.3 drops and up to 100 Soul Seeds (aborting/retrying freely before hitting 30 points) to earn an Elixir (Unearthly Apothecary & Seed Collector), then earn 30 points to finish Death Game for the Dragoon garb.',
        tactics: [
          'Remember: Soul Seeds and your sold count reset on NG+, so claim the 100-seed Elixir now in Playthrough 1!',
          'WARNING: Finishing Death Game (30 points) permanently closes this infinite Chaos Infusion farm for the rest of the playthrough!',
        ],
        routeGuides: [
          {
            title: 'Soul Seed Trader Milestones & Death Game Cutoff Warning',
            badge: '100 Seeds',
            summary:
              'Abort or let the timer expire before reaching 30 Death Game points to repeat the Chaos Infusion loop indefinitely until you hit 100 Soul Seeds and Lv.3 Heavy Slash copies.',
            sections: [
              {
                heading: 'Exact Seedhunter Rewards',
                steps: [
                  '40 Soul Seeds sold → Ether (1st bonus EP recovery item).',
                  '50 Soul Seeds collected → Seed Collector achievement (ach-lr-16).',
                  '60 Soul Seeds sold → Ether (2nd bonus EP recovery item).',
                  '100 Soul Seeds sold on NG1 (80 on NG+) → Elixir + Unearthly Apothecary achievement (ach-lr-31)! (100 on NG+ also awards Turbo Ether.)',
                  'Cutoff: Turning in 30 Death Game points completes sq-36 for the Dragoon garb and permanently seals the Warehouse Chaos zone for this run.',
                ],
              },
            ],
          },
        ],
        checkIds: ['sq-36', 'ach-lr-16', 'ach-lr-31'],
        linkedQuestId: 'sq-36',
      },
      {
        timeWindow: '22:00–06:00',
        region: 'Global',
        id: 'day10-03',
        title: 'High-Tier Canvas of Prayers Sweep (Ethers & Monster Drops)',
        safeTitle: 'High-Tier Canvas of Prayers Sweep (Ethers & Monster Drops)',
        kind: 'prep',
        details:
          'Knock out remaining high-tier Canvas quests — especially the three remaining Ether quests: Ultimate Craving (cop-27), What’s in a Brew (cop-50), and Desert Cleanup (cop-56), plus Pride and Greed III (cop-69) and Staying Sharp (cop-76, 11:00–16:00). Do NOT enter the Ultimate Lair on Day 13 until all Canvas monster drops are turned in!',
        checkIds: ['cop-27', 'cop-50', 'cop-56', 'cop-69', 'cop-76', 'ach-lr-19'],
      },
    ],
  },

  // =========================================================================
  // DAY 11 — MULTI-DAY FINALES & ACHIEVEMENT CLEANUP
  // =========================================================================
  {
    day: 11,
    dayCode: 'Day 11',
    safeTitle: 'Luxerion Multi-Day Finales, X-Potions & Misc Achievements',
    realTitle: 'Day 11: Buried Passion 3/3, Luka 4/4 & World Cleanup',
    regions: 'The Ark → Luxerion → Global',
    summary:
      'Claim Martial Monk in the Ark, stock X-Potions at General Stores, finish Luxerion’s multi-day quests (Buried Passion 3/3, Luka 4/4, Get the Girl), and polish off miscellaneous achievements like Perfect Passenger and Lizard Lariat.',
    blocks: [
      {
        timeWindow: '06:00–21:00',
        region: 'Luxerion',
        id: 'day11-01',
        title: "Martial Monk, Buried Passion 3/3 & The Angel's Tears 4/4",
        safeTitle: "Martial Monk, Buried Passion 3/3 & The Angel's Tears 4/4",
        kind: 'side',
        details:
          'Grab Martial Monk in the Ark, check Hope’s Ark EP Shop for Day 11+ Hero’s Potion & Crusader’s Potion (2 EP each), and replace Hi-Potions with X-Potions (640 Gil, new Day 11 General Store stock). Between 10:00 and 19:00, talk to Armand, climb the Warehouse District crates for the Quill Pen, and finish Buried Passion (sq-15 — unlocks To Save the Sinless tomorrow!). Between 16:00 and 21:00, pay Luka 1,200 Gil for Visit 4/4 to finish The Angel’s Tears (sq-11) and receive a full refund + 2,400 Gil.',
        routeGuides: [
          {
            title: "New Shop Stock & Recommended Buys — Day 11 X-Potions & Hope's Ark EP Tier 3",
            badge: 'Day 11 Stock',
            sections: [
              {
                heading: 'Superboss Recovery & Buff Restock',
                steps: [
                  'General Stores (all regions): Replace every Hi-Potion with X-Potions (640 Gil each).',
                  'Hope’s Ark EP Shop (Day 11+): Grab Hero’s Potion (2 EP — Bravery, Faith, Vigilance, Haste) or Crusader’s Potion (2 EP — Protect, Shell, Veil, Regen) for the superbosses; Warrior’s Potion and Holy Water rotate out.',
                ],
              },
            ],
          },
        ],
        checkIds: ['sq-15', 'sq-11'],
        linkedQuestId: 'sq-15',
      },
      {
        timeWindow: '21:00–00:00',
        region: 'Global',
        id: 'day11-02',
        title: 'Perfect Passenger, Lizard Lariat & Final Canvas Drop Check',
        safeTitle: 'Perfect Passenger, Lizard Lariat & Final Canvas Drop Check',
        kind: 'prep',
        details:
          'Ride every monorail route in BOTH directions (8 total rides across all 4 region links) for Perfect Passenger. Slash 30+ desert lizards in Dead Dunes for Lizard Lariat and turn in Unappraised Items to Elmer (10 = Ether, 50 = Turbo Ether). Synthesize abilities to Lv.3+ (30 total syntheses for Expert Synthesist) and verify all 83 Canvas of Prayers quests are completed.',
        checkIds: ['ach-lr-17', 'ach-lr-13', 'ach-lr-22', 'ach-lr-28'],
      },
      {
        timeWindow: '00:00–06:00',
        region: 'Luxerion',
        id: 'day11-03',
        title: 'Finish Get the Girl (Forsaken Graveyard & Warren)',
        safeTitle: 'Finish Get the Girl (Forsaken Graveyard & Warren)',
        kind: 'side',
        details:
          'Inspect Philiana’s monument in the Forsaken Graveyard and report back to Lackley in The Warren (00:00–06:00) to finish Get the Girl (sq-18). Collect any remaining Luxerion Head Accessories (aim for 30+ unique Head Accessories in Playthrough 1 to simplify NG+ Expert Craftsman!).',
        checkIds: ['sq-18'],
        linkedQuestId: 'sq-18',
      },
    ],
  },

  // =========================================================================
  // DAY 12 — TO SAVE THE SINLESS, DEAD DUNES SUPERBOSS & EXTRA DAY CHECK
  // =========================================================================
  {
    day: 12,
    dayCode: 'Day 12',
    safeTitle: 'To Save the Sinless, Dead Dunes Flying Superboss & Day 12 Check',
    realTitle: 'Day 12: To Save the Sinless, Aeronite Superboss & Beyond Thirteen Check',
    regions: 'The Ark → Luxerion → Dead Dunes → Luxerion (00:00–06:00)',
    summary:
      'Claim Quake in the Ark, complete To Save the Sinless for the Dark Knight garb, slay the Dead Dunes Flying Superboss (What Rough Beast Slouches), and return to the Ark at 06:00 to trigger the 7th Yggdrasil bloom and unlock Day 13 Extra Day!',
    cutoffWarning: 'HARD CHECK AT 06:00: Returning to the Ark at the end of Day 12 verifies all 5 Main Quests (otherwise Game Over) and checks Side Quest Eradia (45–50+ Side Quests safely unlocks Day 13 Extra Day & Beyond Thirteen!).',
    blocks: [
      {
        timeWindow: '06:00–13:00',
        region: 'Luxerion',
        id: 'day12-01',
        title: 'Quake & Start To Save the Sinless (Armand Step)',
        safeTitle: 'Quake & Start To Save the Sinless (Armand Step)',
        kind: 'side',
        details:
          'Claim Quake from the Day 12 Ark cube. Return the read journal to Ranulph near the Clock Tower (05:00–23:00) — now that you are on a day after completing Buried Passion — to trigger To Save the Sinless (sq-14; also requires Born from Chaos or Fuzzy Search), then visit Armand in The Residences (10:00–19:00). You will finish the midnight Warren step after hunting in Dead Dunes.',
        linkedQuestId: 'sq-14',
      },
      {
        timeWindow: '13:00–23:30',
        region: 'Dead Dunes',
        id: 'day12-02',
        title: 'What Rough Beast Slouches: Defeat Aeronite (Superboss)',
        safeTitle: 'What Rough Beast Slouches: Dead Dunes Flying Superboss',
        kind: 'boss',
        details:
          'Hunt down Aeronite patrolling Giant’s Sandbox (8.8M HP Easy / 11M HP Normal / 38.5M HP Hard). Turn in its Monster Flesh to Nolan (sq-65) for 8,200 Gil and Pro’s Beret. Unlocks Desert Dragonslayer and awards Falcon Charm.',
        tactics: [
          'MUST chain 4 consecutive Staggers (~3 minutes per stagger limit) or it casts Fed Up and flees at full HP.',
          'Bring a magic stagger Schema (Aero+/Thundara+/Ruin + White Strap vs Fogga), a debuffer (Debrave/Defaith/Deprotect/Imperil — needs 2 casts), and a physical burst Schema (Soldier of Peace Artemis’s Arrows or Heavy Slash + Bravery/En-element).',
          'Guard both hits of Megaton Break (physical impact + magical Quake). In Staggers 2–3, PERFECT GUARD Hellflare right as the breath fires (normal guard/resistances fail!).',
          'Tank Tip: Quiet Guardian (+15%) + Preta Hood (+75% Mag) + Runic Ring (+10%) gives 100% Magic Immunity against Tier-4 spells, or swap to Ghostly Hood (+75% Phys) + Guard Glove (+10%) for 100% Physical Immunity.',
          'At Stagger 4 (500% vulnerability), apply Deprotect + Imperil, pop Bravery + Overclock, and melt its entire HP bar.',
        ],
        bossQuickCard: {
          weakness: 'Neutral; 500% vulnerability on Stagger 4',
          resistances: 'Resistant Phys/Mag until Staggers 1–4 · Debuffs require 2 casts to stick',
          reward: 'Falcon Charm (ATB Recovery +70) + Monster Flesh (sq-65) + Desert Dragonslayer',
          stagger: 'Chain 4 consecutive Staggers (~3 min each) or it casts Fed Up and flees at full HP!',
          warning: 'Megaton Break (2 hits: Phys + Mag) & Staggers 2–3 Hellflare (MUST Perfect Guard — ignores resists!)',
        },
        checkIds: ['sq-65', 'ach-lr-34', 'ach-lr-38', 'uq-aeronite'],
        linkedQuestId: 'sq-65',
        linkedEnemyId: 'enemy-aeronite',
      },
      {
        timeWindow: '00:00–06:00',
        region: 'Luxerion',
        id: 'day12-03',
        title: 'Finish To Save the Sinless & 06:00 Extra Day Unlock Check',
        safeTitle: 'Finish To Save the Sinless & 06:00 Extra Day Unlock Check',
        kind: 'cutoff',
        details:
          'Confront Reddick inside The Warren (00:00–06:00), then turn in to Ranulph at the Clock Tower between 05:00 and 06:00 to complete To Save the Sinless (sq-14 → Dark Knight garb, bringing Playthrough 1 to 64/66 Side Quests!). Restock X-Potions, Phoenix Downs, and Ethers before 06:00 pulls you back to the Ark and blooms the 7th Yggdrasil flower (Beyond Thirteen).',
        checkIds: ['sq-14', 'ach-lr-08', 'ach-lr-10', 'ach-lr-11'],
        missable: true,
        linkedQuestId: 'sq-14',
      },
    ],
  },

  // =========================================================================
  // DAY 13 — EXTRA DAY: ULTIMATE LAIR (33 FLOORS) & FINAL WORLD PONR
  // =========================================================================
  {
    day: 13,
    dayCode: 'Day 13',
    safeTitle: 'Extra Day: Ultimate Lair Descent & World Point of No Return',
    realTitle: 'Day 13 Extra Day: Ultimate Lair (33 Floors) & Ereshkigal',
    regions: 'The Ark → Dead Dunes (Ultimate Lair) → Final World Cleanup',
    summary:
      'Collect the upgraded + starter garbs in the Ark, conquer the 33-floor Ultimate Lair in Dead Dunes (do NOT skip Floor 16 Meonekton Ω!), defeat the Floor 33 Superboss for Ultimatus, and complete any last world errands before the permanent 06:00 Point of No Return.',
    cutoffWarning: 'FINAL POINT OF NO RETURN AT 06:00: All 4 continents, Side Quests, Canvas of Prayers, and the Ultimate Lair close permanently when Day 13 ends!',
    blocks: [
      {
        timeWindow: '06:00–07:00',
        region: 'The Ark',
        id: 'day13-01',
        title: 'Day 13 Ark Upgrades & Ultimate Lair Loadout Prep',
        safeTitle: 'Day 13 Ark Upgrades & Ultimate Lair Loadout Prep',
        kind: 'prep',
        details:
          'Open the Ark cubes for Equilibrium+, Dark Muse+, and Mist Wizard+. Verify all 83 Canvas of Prayers quests are finished before descending (killing Last Ones in the Lair extinguishes them worldwide). Stock X-Potions, Phoenix Downs, Ethers, Poison, Defaith, Deprotect, and Imperil, then warp to the red Cactuar statue in NE Giant’s Sandbox.',
      },
      {
        timeWindow: '07:00–18:00',
        region: 'Dead Dunes',
        id: 'day13-02',
        title: 'Ultimate Lair Floors 1–32 (28 Last Ones + 4 Treasure Floors)',
        safeTitle: 'Ultimate Lair Floors 1–32 (28 Last Ones + 4 Treasure Floors)',
        kind: 'lair',
        details:
          'Descend Floors 1–28 (Last Ones) and loot Floors 29–32 (X-Potion, Refresher, Phoenix Down, Ether). Chronostasis is disabled and time ticks during battle! High Battle Scores let you warp 1, 2, or 3 floors forward — ALWAYS pick up the red-sparkling Last One drop before warping, and NEVER skip Floor 16 (Meonekton Ω), since field extinction requires 65,535 kills! Defeat every Lair Last One if working toward NG+ Last One Standing.',
        tactics: [
          'Already extinguished a species in the field? Its Lair floor will be empty for a free warp.',
          'Tough skip candidates if only rushing Floor 33: F6 Dreadnought Ω, F12 Aster Protoflorian Ω, F22 Earth Eater Ω, F28 Chocobo Eater Ω.',
          'Skeleton Ω on Floor 20 satisfies Skeletons in the Closet (sq-66) if you skipped farming 60 Skeletons earlier.',
        ],
        checkIds: ['lo-16', 'ach-lr-42', 'ach-lr-43'],
      },
      {
        timeWindow: '18:00–22:00',
        region: 'Dead Dunes',
        id: 'day13-03',
        title: 'Ultimate Lair Floor 33: Ereshkigal (Superboss)',
        safeTitle: 'Ultimate Lair Floor 33: Superboss Showdown',
        kind: 'boss',
        details:
          'Defeat Ereshkigal on Floor 33 (6.0M HP Easy / 7.5M HP Normal / 26.25M HP Hard). Awards the Ultimatus garb (Ultima Lv.★), Diamond Matinee Necklace (HP +10,000), +10 Max ATB, and both Monster Bane & Holy Garb of Destruction!',
        tactics: [
          'Starts with 2 barriers (Walled Heart + Spirit Barrier); debuffs need 2 casts until Stagger 3.',
          'Stagger 1 applies Foggy (disables its magic — it spams floor-wide Grand Impulse; stay airborne with spells/Light Slash to dodge while building massive stagger).',
          'Stagger 2 removes Fog (Unshelled); Stagger 3 breaks all barriers (Unprotected, 60s) — immediately apply POISON (~0.5% max HP/sec!), Deprotect, and Imperil, then burst in Overclock.',
          'Tank Tip: Quiet Guardian (+15%) + Preta Hood (+75% Mag) + Runic Ring (+10%) nullifies normal magic hits (or Ghostly Hood + Guard Glove for 100% Physical Immunity); pair Carmen’s Dance (88k Ruffian) with Poison on Stagger 3!',
          'ALWAYS keep Defaith active when Meteor countdown ("Meteor unleashed" → "Invoking Meteor...") or post-50% Awakening Super Nova fires — both ignore normal resistances!',
        ],
        bossQuickCard: {
          weakness: 'Poison on Stagger 3 (~0.5% max HP/sec!) · Deprotect & Imperil',
          resistances: '2 barriers (Walled Heart + Spirit Barrier) until Stagger 3 · Debuffs need 2 casts',
          reward: 'Ultimatus garb + Diamond Matinee Necklace (+10k HP) + 10 Max ATB',
          stagger: 'S1 Foggy (stay airborne vs Grand Impulse) → S2 Unshelled → S3 Unprotected (Poison + Overclock!)',
          warning: 'Meteor → Exa Meteor & <50% Awakening Super Nova (ignore resists — ALWAYS keep Defaith up!)',
        },
        checkIds: ['ach-lr-32', 'ach-lr-33', 'uq-ereshkigal'],
        linkedEnemyId: 'enemy-ereshkigal',
      },
      {
        timeWindow: '22:00–06:00',
        region: 'Global',
        id: 'day13-04',
        title: 'Final World Cleanup Before 06:00 Point of No Return',
        safeTitle: 'Final World Cleanup Before 06:00 Point of No Return',
        kind: 'cutoff',
        details:
          'Turn in Skeletons in the Closet (sq-66) if you cleared Skeleton Ω on Floor 20, buy any missing Normal Mode garbs (30+ Garbs for Expert Stylist) and Head Accessories (30+ unique for NG+ Expert Craftsman), synthesize final abilities, and top off recovery items before 06:00.',
        checkIds: ['sq-66', 'ach-lr-30'],
        missable: true,
      },
    ],
  },

  // =========================================================================
  // DAY 14 — FINAL DAY: SANCTUARY, FOUR TRIALS & FINAL BOSS
  // =========================================================================
  {
    day: 14,
    dayCode: 'Day 14',
    safeTitle: 'Final Day: Sanctuary, Four Trials & Final Boss',
    realTitle: 'Day 14 Final Day: Luxerion Cathedral, God’s Sanctum & Bhunivelze',
    regions: 'The Ark → Final Day Sanctuary',
    summary:
      'The clock is permanently stopped (0 Escape penalty). Buy Final Day garbs, extinguish the 3 Final Day exclusive Last Ones for NG+ Last One Standing, complete all Four Trials for Ultima Weapon & Ultima Shield, and cross the Door of Creation for the finale.',
    cutoffWarning: 'FINAL CUTOFF: Stepping through the Door of Creation locks the Temple treasures, the Four Trials (Crimson Rebirth), and the 3 Final Day Last Ones!',
    blocks: [
      {
        timeWindow: 'No Clock',
        region: 'Final Day',
        id: 'day14-01',
        title: 'Final Ark Cube, Mog’s Prep Room & Final Day Outfitter Stock',
        safeTitle: 'Final Ark Cube, Mog’s Prep Room & Final Day Outfitter Stock',
        kind: 'prep',
        details:
          'Open the Final Day Ark cube (Silver Malistone ×5) and speak with Mog. Browse the Final Day Outfitter and Final Day Forge stock before entering the halls: Champagne Gold (100,000 Gil), Nightmare (200,000 Gil), Hard-only Lilitu (200,000 Gil), and top Normal Forge weapons/shields including Masamune & Asteria’s Staff (450,000 Gil).',
        routeGuides: [
          {
            title: 'New Shop Stock & Recommended Buys — Final Day Outfitter & Forge',
            badge: 'Final Day',
            summary:
              'Available only in Mog’s sanctuary prep room before crossing the Door of Creation — stock up before attempting the Four Trials and Final Boss.',
            sections: [
              {
                heading: 'Final Day Outfitter & Forge Highlights',
                steps: [
                  'Outfitter: Champagne Gold (100,000 Gil), Nightmare (200,000 Gil), Hard-only Lilitu (200,000 Gil), plus catch-up Day 8 garbs (Innocence, Candy Raver, Sand Fox, Urban Outlaw).',
                  'Final Day Forge Weapons: Masamune (450,000 Gil, +1,700 STR) & Asteria’s Staff (450,000 Gil, +1,700 MAG) — top raw stats alongside the free Ultima Weapon; also stocks Stigma, Morgenstern & Hades’ Pride (360k).',
                  'Final Day Forge Shields: Guard of Avalon, Megalesia & Blasphemy (165,000 Gil each); Hard Mode adds Ultimate-tier Heaven’s Cloud, Philosopher’s Rod, Immortal Order, Szczerbiec & Izanami.',
                ],
              },
            ],
          },
        ],
      },
      {
        timeWindow: 'No Clock',
        region: 'Final Day',
        id: 'day14-02',
        title: 'Final Day Exclusive Last Ones (Arcangeli Ω, Chimera Ω, Sugriva Ω)',
        safeTitle: 'Final Day Exclusive Last Ones (Arcangeli Ω, Chimera Ω, Sugriva Ω)',
        kind: 'side',
        details:
          'Before crossing the Door of Creation, extinguish all three Final Day exclusive species so you can immediately complete Last One Standing (sq-59) on NG+: Arcangeli Ω (30 kills → Forsaken Tie), Sugriva Ω (30 shared kills across Neela/Wendigo/Sugriva → Coldflame Droplet), and Chimera Ω (15 kills inside the Four Trials chamber → Thunderstorm Droplet). Also loot Warrior’s Plume, Holy Revelations (Adornment), and Samurai’s Comb.',
        checkIds: ['lo-29', 'lo-30', 'lo-31'],
        missable: true,
      },
      {
        timeWindow: 'No Clock',
        region: 'Final Day',
        id: 'day14-03',
        title: 'The Four Trials of God’s Sanctum (Ultima Weapon & Ultima Shield)',
        safeTitle: 'The Four Trials of the Sanctuary (Ultima Weapon & Ultima Shield)',
        kind: 'main',
        details:
          'Clear all four elemental trial corridors (Chill, Flare, Surge, Tornado) inside the sanctuary chamber. Completing all four restores the Ultima Weapon and Ultima Shield and unlocks Crimson Rebirth (do not skip these — they dramatically simplify the final battle!).',
        tactics: [
          'Take advantage of the Four Trials room to reach 15 Chimera kills and spawn Chimera Ω while clearing the trials.',
        ],
        checkIds: ['ach-lr-14'],
        missable: true,
      },
      {
        timeWindow: 'No Clock',
        region: 'Final Day',
        id: 'day14-04',
        title: 'Door of Creation & Final Boss: Bhunivelze (4 Forms / NG+ Bhunivelze+)',
        safeTitle: 'Door of Creation Cutoff & Final Boss Showdown',
        kind: 'boss',
        details:
          'Save outside the Door of Creation (Crystal of Atonement stands nearby if you ever want to jump straight to NG+), then step through to face Bhunivelze (Normal HP: 600k / 700k / 900k / 1.05M across 4 forms). On Clear-Save NG+ (any difficulty — Easy, Normal, or Hard), unlocking the Extra Day so the Final Day occurs on Day 14 automatically upgrades the encounter to 2-phase Bhunivelze+ (4.0M + 5.0M Normal / 14M + 17.5M Hard) regardless of whether you enter the Ultimate Lair; reaching the Final Day on Day 13 keeps standard 4-form Bhunivelze. Victory unlocks A Legend from Times Past, the secret epilogue (with Day 13 cleared), and Clear-Save NG+ / Hard Mode / Forge Upgrading!',
        tactics: [
          'Form 1: Begins with Doom — stagger rapidly with physical + magic right after his attacks, apply Deprotect/Imperil, and burst.',
          'Form 2: Destroy Monad mines before Wings of Destruction detonates them; stagger aggressively during Genethliac Hymn to downgrade Dancing Mad into weaker Falling Star.',
          'Form 3: Guard long scythe strings and keep HP topped for Hypernova (locks menu briefly); exploit Dazed stagger with Heavy Slash/Overclock.',
          'Form 4 (and NG+ Phase 2): Takes 1% damage until staggered (2,000 stagger pts)! Use Heartless Angel’s long idle cast as a massive Overclock stagger window (guard once camera zooms to Lightning), then unleash Deprotect + Deshell + Imperil into 500% vulnerability!',
        ],
        bossQuickCard: {
          weakness: 'F1–3: Deprotect & Imperil · F4: 500% vulnerability once Staggered',
          resistances: 'F2: Spirit wheel absorbs active element · F4: 99% damage reduction until Staggered',
          reward: 'Double Deity (5%; 15% on NG+ Bhunivelze+) + Clear Save NG+ & Forge Upgrading',
          stagger: 'F2: Kill Monads + stagger during Genethliac Hymn · F4: 2,000-pt Stagger during Heartless Angel',
          warning: 'F1 Doom · F2 Dancing Mad (stagger → Falling Star) · F3 Hypernova (locks menu) · F4 Heartless Angel (1 HP) & Elementaga',
        },
        checkIds: ['ach-lr-07'],
        linkedEnemyId: 'enemy-bhunivelze',
      },
      {
        timeWindow: 'Post-Clear',
        region: 'The Ark',
        id: 'day14-05',
        title: 'NG+ Clear-Save Victory Lap (6 Forge/Craftsman Achievements & Last One Standing)',
        safeTitle: 'NG+ Clear-Save Victory Lap (6 Forge/Craftsman Achievements & Last One Standing)',
        kind: 'prep',
        details:
          'Load your Game Clear save into NG+ (Easy is fastest for cleanup; Hard for exclusive garbs/Rank 4–5 drops). Visit Dead Dunes Oasis Lighthouse to immediately turn in Last One Standing (sq-59 → Bladed Lance), perform 30 weapon & 30 shield Forge upgrades (4 Swordsmith/Shieldsmith achievements), and re-collect 30 duplicate Head Accessories for Novice & Expert Craftsman to complete all 43 PS3 Trophies / 42 Steam-Xbox Achievements!',
        checkIds: [
          'sq-59',
          'ach-lr-20',
          'ach-lr-21',
          'ach-lr-23',
          'ach-lr-26',
          'ach-lr-27',
          'ach-lr-29',
          'ach-lr-01',
        ],
        isNgPlus: true,
        linkedQuestId: 'sq-59',
      },
    ],
  },
];
