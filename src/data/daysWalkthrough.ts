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
    regions: 'Yusnaan, then The Ark',
    summary:
      'Follow the battle tutorials in Yusnaan’s palace. The clock hasn’t started yet, so take your time with Zaltys and open the treasure cubes when you reach the Ark.',
    blocks: [
      {
        timeWindow: 'No Clock',
        region: 'Yusnaan',
        id: 'day00-01',
        title: 'Main Quest 0-1: A Different Snow',
        safeTitle: 'Main Quest 0-1: Yusnaan Ballroom and Zaltys',
        kind: 'main',
        details:
          'Fight the Anubys guards in the ballroom. On the balcony before the boss door, talk to the Black Market Dealer for six free Potions. Defeat the weakened Zaltys (reported as 24,000 HP on Normal and 19,200 HP on Easy — separate encounter; not confirmed across all guides) to earn The Savior’s Descent.',
        tactics: [
          'Schemata are the three battle setups you can switch between. Each has a garb (outfit), a weapon, a shield, and four ability slots; abilities spend that setup’s attack bar (ATB), which refills while you use another setup.',
          'Hit Zaltys with Blizzard or other Ice spells while it attacks. When the wave by its HP turns red, keep attacking to stagger it and leave it open to more damage.',
          'Energy Points (EP) power special abilities and come back as you win battles. The Zaltys fight teaches Overclock: spend EP to refill your attack bars and slow the enemy down, then land as many physical hits as you can while it’s staggered.',
        ],
        bossQuickCard: {
          weakness: 'Ice (Blizzard / Blizzara)',
          resistances: 'Fire does no damage. Physical attacks deal half damage.',
          reward: 'The Savior’s Descent (finish the prologue)',
          stagger: 'Cast Ice spells while it attacks or land physical hits on its head.',
          warning: 'Guard just as Fire Breath or the tail sweep hits to get a Perfect Guard.',
        },
        checkIds: ['ach-lr-02'],
        linkedEnemyId: 'enemy-zaltys',
      },
      {
        timeWindow: 'No Clock',
        region: 'The Ark',
        id: 'day00-02',
        title: 'Open the Ark treasure cubes and set up your gear',
        kind: 'prep',
        details:
          'Open every cube before leaving the Ark: take Mist Wizard, Devil’s Daughter, Prytwen, Blizzard Lv.1, Light Guard Lv.1, and the Escape ability. On PC or if you have console add-ons or save bonuses, finish the equipment tutorial and claim your outfits in the Rewards Barter Shop.',
        tactics: [
          'Swap a piece of gear or an ability to earn Novice Stylist. Change a garb’s color to earn Novice Artist.',
        ],
        routeGuides: [
          {
            title: 'What Hope sells at the start of the game',
            summary: 'From Day 1, talk to Hope in the Ark before you head out. He trades recovery items for EP instead of Gil.',
            sections: [{
              heading: 'Opening stock (1 EP each)',
              steps: [
                'Buy an X-Potion to restore HP or a Mega Remedy to clear harmful status effects. Both remain available through the Final Day.',
                'Phoenix Down is available on Days 1–5. Warrior’s Potion and Holy Water are available on Days 1–10.',
              ],
            }],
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
    safeTitle: 'Arrive in Luxerion and meet the first deadlines',
    realTitle: 'Luxerion: Main Quests 1-1 and 1-2',
    regions: 'Luxerion (optional stop at Dead Dunes Station)',
    summary:
      'You arrive at 21:00 with only nine in-game hours until morning. Finish Whither Faith first, bring Holmes back to the station, and follow the robed group at midnight.',
    cutoffWarning: 'Finish Whither Faith before 23:45 and Where Are You, Holmes? before 06:00. You can’t finish either quest later in this playthrough.',
    blocks: [
      {
        timeWindow: '21:00–23:45',
        region: 'Luxerion',
        id: 'day01-01',
        title: 'Main Quest 1-1: An Evil Savior and Whither Faith',
        safeTitle: 'Main Quest 1-1: Investigate North Station',
        kind: 'cutoff',
        details:
          'Talk to the Inquisitor in North Station Plaza. Gather at least seven of the 13 clues, then return to him before 23:45. Don’t leave the station area until you’ve turned in Whither Faith.',
        tactics: [
          'Start with the papers on the ground in the plaza, the innkeeper, and the Outfitter. Check inside the station, up the east scaffolding, and by the gate northwest of the inn for more witnesses and clues.',
          'While you’re on the east scaffolding, jump north onto the ledge for Fighter’s Emblem (+15% Strength).',
          'Side quests give permanent boosts to stats like HP, Strength, and Magic. They’re how Lightning grows stronger, so turn them in as you go instead of fighting just to level up.',
          'Quest stars show how much Eradia you earn by helping people. The game uses it to grow the tree in the Ark.',
          'After Whither Faith, you learn Chronostasis. Spend 1 Energy Point (EP) to stop the clock for 30 in-game minutes while you keep moving; let time run again when you need a gate or event to open.',
        ],
        routeGuides: [
          {
            title: 'Shops that open after Whither Faith',
            summary: 'The Outfitters, Old Town Sorcery Shop, and trains to the Dead Dunes and Yusnaan open after the investigation. Finish Holmes and the midnight story stop before taking any optional train trips.',
            sections: [{
              steps: [
                'Buy Nocturne for 1,250 Gil at Divine Protection Outfitters in North Station. It comes with Attack Lv.2, +15% HP, +40 Strength, and a full attack bar at the start of battle.',
                'The North Station, South Station, and Clock Tower Outfitters also sell Providence, L’Ange Noir, and Cold Rebellion for 1,250 Gil each.',
                'The Sorcery Shop in Old Town combines matching abilities to make them stronger instead of selling new ones. Try it with spare Lv.1 copies of Deprotect, Deshell, Imperil, or Guard.',
              ],
            }],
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
          'After Whither Faith, talk to Thornton outside North Station, just north of the papers by the ramp. Find Holmes by the gate northwest of the inn. Walk him back slowly so he can keep up, and speak to Thornton before 06:00.',
        tactics: [
          'Talk to Chocolina by a station board to open the Canvas of Prayers. These requests trade items you find for Gil, better stats, and sometimes gear; check the board for Revenge Is Sweet, Gift of Gratitude, and Inventive Seamstress.',
        ],
        checkIds: ['sq-02'],
        missable: true,
        linkedQuestId: 'sq-02',
      },
      {
        timeWindow: '00:00–00:30',
        region: 'Luxerion',
        id: 'day01-03',
        title: 'Main Quest 1-2: In the Shadow of the Heretics',
        safeTitle: 'Main Quest 1-2: Follow the robed group to the graveyard',
        kind: 'main',
        details:
          'At 00:00, go to the North Station monument. Follow the robed group at a distance until they reach the Forsaken Graveyard gate. If they spot you, fight them and keep going. Getting to the gate opens more quests in town.',
        tactics: [
          'If midnight is getting close and Holmes is still following you, use Chronostasis to finish the escort. Let the clock reach 00:00 before looking for the group.',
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
          'Buy Nocturne at North Station for 1,250 Gil if you haven’t already. For The Things She’s Lost, climb the crates across from the Old Town Forge and Sorcery Shop, then take the green Carbuncle doll back to Dolce at North Station. Don’t give her the red doll. While in Old Town, smash the boxes in the stall beside the Sorcery Shop and keep the Quill Pen. In the Arcade, talk to Baird about Soul Seeds and accept Born from Chaos from Solandra. Leave the Zomok fight for later.',
        tactics: [
          'Dark patches called Chaos Infusions make the enemies inside stronger. Look for glowing Soul Seeds in those patches and sell them to Baird for Gil; hold on to your progress toward collecting 50 and selling 100 in this playthrough.',
          'Keep two Niblet Hairballs set aside for Stuck in a Gem on Day 2. Save extra Hairballs and Tattered Leather for requests on the board.',
        ],
        routeGuides: [{
          title: 'Optional train trips for more outfits',
          sections: [{
            steps: [
              'If you’re done with the deadlines and have time to spare, buy Passion Rouge for 1,250 Gil at Dead Dunes Station. Its Deprotect and Deshell spells weaken physical and magic defenses, and both start at Lv.2.',
              'Buy Quiet Guardian for 1,250 Gil in Yusnaan’s Armor Alley. It cuts physical and magic damage by 15%. It’s fine to wait until the Day 4 visit.',
            ],
          }],
        }],
        checkIds: ['sq-03', 'sq-08'],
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
    realTitle: 'Wildlands Main Quests 3-1 and 3-2, Luxerion Main Quests 1-3 and 1-4',
    regions: 'The Ark, then the Wildlands by day and Luxerion at night',
    summary:
      'Open the Ark cubes, rescue the white chocobo, and plant your first Gysahl Greens. Return to Luxerion for the first of four visits to Luka. Find the last code digit and enter the graveyard after midnight.',
    blocks: [
      {
        timeWindow: '06:00',
        region: 'The Ark',
        id: 'day02-01',
        title: 'Day 2 Ark Cubes & Wildlands Departure',
        safeTitle: 'Day 2 Ark Cubes & Wildlands Departure',
        kind: 'prep',
        details:
          'Back in the Ark at 06:00, your EP refills. Take Red Mage, Liberator, and Juno Sospita from the cubes before leaving. If you need recovery items, talk to Hope to buy them with EP. From Luxerion, take the monorail to the Wildlands.',
      },
      {
        timeWindow: '06:30–15:30',
        region: 'Wildlands',
        id: 'day02-02',
        title: 'Main Quests 3-1 and 3-2: Rescue the white chocobo',
        kind: 'main',
        details:
          'From Canopus Farms, go northeast to the City of Ruins and beat the weakened Chocobo Eater. Back at the farm, use the free food and the Mystical Meal from The Right Stuff to heal the white chocobo enough to ride. Start A Father’s Request with Sarala and plant Gysahl Greens; they take six in-game hours. Help Dr. Sheep with Fuzzy Search between 06:00 and 18:00, then come back at least three hours later for Round ’Em Up. While mounted, talk to Nadia in Jagd Village between 06:00 and 22:00 to start Chocobo Cheer.',
        tactics: [
          'Hop over the north fence of Canopus Farms to open the Imp’s Crest (+15% MAG) sphere before heading northeast to the City of Ruins.',
          'Pick up Dayring Blossoms and Chocoborels during the day for Wildlands board requests.',
          'Use Chronostasis when herding sheep or crossing between villages. If you want to travel straight back to a station you’ve unlocked, use Teleport once it becomes available after leaving Luxerion (2 EP on Easy or 3 EP on Normal).',
        ],
        routeGuides: [
          {
            title: 'How to heal the white chocobo',
            summary:
              'Each meal gives healing points. Start Chocobo Cheer to find four wild Yeul’s Flowers, worth 50 points each; they grow back every 24 in-game hours.',
            sections: [
              {
                heading: 'Healing Stage Thresholds',
                ordered: true,
                steps: [
                  'At 120 points, you can ride the chocobo and it helps you in Wildlands battles. This finishes Saving an Angel.',
                  'At 250 points, it can glide. You’ll need this to reach Eremite Plains, the flower in the hills, and Poltae beyond Rocky Crag.',
                  'At 400 points, it glides farther and fights at full strength. You earn The Chocobo’s Savior and meet the healing requirement for To Live in Chaos.',
                ],
              },
              {
                heading: 'All 8 Healing Foods & Sources (plus Yeul’s Flower)',
                steps: [
                  'Gysahl Greens (+25 pts): 1 free from Sarala in Canopus Farms; grow more after A Father’s Request (6-hour grow time).',
                  'Fuzzy Sheep Milk (+30 pts): 1 free from the Canopus Farms innkeeper; also rewarded by Fuzzy Search (Aryas Village, 06:00–18:00).',
                  'Tantal Greens (+40 pts): Grow at Research Camp after The Old Man and the Field (12-hour grow time).',
                  'Sylkis Greens (+40 pts): Grow in Moogle Village after Peace and Quiet, Kupo (19:00–07:00).',
                  'Creamy Sheep Milk (+40 pts): Rewarded by Round ’Em Up (Aryas Village, 06:00–18:00).',
                  'Mystical Meal (+40 pts): 2 total from The Right Stuff and A Taste of the Past; Chef Aryas crafts more from 3 Vibrant Ooze and 6 Moonsoul Blooms.',
                  'Chocobull (+40 pts): 1 free from the Canopus Farms Hunter Chief; Cardesia in Jagd Village crafts more from 8 Chocoborels (06:00–18:00) and 6 Slug Sweets.',
                  'Animal Potion (+50 pts): Rewarded by Dog, Doctor, and Assistant; Tilda in Research Camp crafts more from 4 Dayring Blossoms, 2 Moonsoul Blooms, and 5 Goopy Goo.',
                  'Yeul’s Flower (+50 pts): Unlocks after starting Chocobo Cheer in Jagd Village; 4 wild flowers regrow every 24 hours.',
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
              'Wildlands shops sell potions that add an element to your attacks for five minutes. If you want every weapon and shield, check which shops stop carrying early gear.',
            sections: [
              {
                heading: 'Recommended Buys',
                steps: [
                  'Dawson and the Mom-and-Pop Stores sell Enfire, Enfrost, Enthunder, and Enaero Potions for 640 Gil each. Use the one that matches your next boss’s weakness.',
                  'At Canopus Farms, Expert Outfitters sells Ignition, Watery Chorus, Electronica, and Woodland Walker for 1,250 Gil each. In Aryas, look for Rhapsody in Rose and Dragon’s Blood (5,000 Gil each). In Jagd, look for Vengeance and Hunter of the Wild (5,000 Gil each).',
                ],
              },
              {
                heading: 'Collector Warning — Day 5 & Day 7–9 Forge Stock Rotations',
                steps: [
                  'Before Day 6, check Research Camp for Juno Sospita (2,600 Gil, also free in the Day 2 Ark cube) and Hesperides (36,000 Gil); Jagd for Devil’s Daughter (900 Gil, also free in the prologue), Double Cross, Infidel, and Renegade; and Luxerion for Prytwen.',
                  'Look for Liberator (4,900 Gil or free in the Day 2 Ark cube), Salvation (72,000 Gil), Wyvern Lance, and Pendragon before their shop listings change on Days 7–9. None of these purchases are required for trophies.',
                ],
              },
            ],
          },
        ],
        bossQuickCard: {
          weakness: 'No known weakness. Use physical attacks or magic other than Fire or Ice.',
          resistances: 'Fire and Ice deal half damage.',
          reward: 'Rescue the white chocobo and collect Green Monster Moss.',
          stagger: 'Hit it right after the bite, then attack again when it tries to swallow.',
          warning: 'Guard just as the bite lands to open a chance to strike.',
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
          'From 16:00 to 21:00, buy Luka’s first bottle for 10 Gil at the top of the South Station stairs. Read the three wall digits you can reach before midnight and grab Guard Glove and Runic Ring on the way. Talk to Gem in the alley east of South Station (15:00–03:00) to start Stuck in a Gem, and bring two Niblet Hairballs to the midnight stop.',
        routeGuides: [
          {
            title: 'Main Quest 1-3: Where to find the four code digits',
            summary:
              'The code changes each playthrough. Start checking after 06:00 on Day 2; the game writes down each digit as you find it. There is no digit at North Station.',
            sections: [
              {
                heading: '3 Daytime Walls + Midnight 4th Wall & Turn-In',
                ordered: true,
                steps: [
                  'Commercial District (Wharf of the Faithful / Warehouse District entry): Walk under the lower green gate marker into a dead end shaped like a reversed "L" and inspect the glowing digit on the wall.',
                  'Back Alleys (The Centrum): From the first digit, go southwest into the Avenue. Turn left through the arcade into the Back Alleys, go up the stairs, and turn right between the houses. Check the stairs at the far end for the second digit.',
                  'South Station: Inspect the west wall right beside the Canvas of Prayers notice board and public phone booth.',
                  'The Warren — Wall of Wealth (00:00–06:00): Enter through the Rusted Gate on the east side of Old Town’s Marketplace at midnight. Inspect the wall near Lumina and the Oracle Drive.',
                  'Turn-In (00:00–06:00): Answer the phone booth at the Forsaken Graveyard gate and enter the four digits to open the route to Sinner’s Corner (Main Quest 1-4).',
                ],
              },
            ],
          },
          {
            title: 'Luxerion field spheres before the graveyard',
            summary: 'These spheres are accessible after Main Quest 1-2. Pick them up on Day 2 while the Warren gate is still closed.',
            sections: [{
              steps: [
                'Gallery Steps: Jump onto the low platform near the steps for Magician’s Token (+15% MAG).',
                '2nd Avenue: Check the dead end behind the restaurant near South Station for Guard Lv.2.',
                'Pilgrim’s Passage: From the Clock Tower, go east, then south, and loop west toward South Station. Take the little south spur where Gem waits (15:00–03:00) and open the Guard Glove sphere (+10% physical resistance).',
                'Old Theater: From the hotel, go northeast and jump up to the elevated sphere for Runic Ring (+10% magic resistance).',
                'Old Town Marketplace: Check behind the counter of an empty stall for Sparkstrike Lv.2. If you missed the Quill Pen on Day 1, smash the boxes in the stall beside the Sorcery Shop now.',
              ],
            }],
          },
        ],
        missable: true,
        linkedQuestId: 'sq-11',
      },
      {
        timeWindow: '00:00–06:00',
        region: 'Luxerion',
        id: 'day02-04',
        title: 'Find the Code and Rites for a Goddess (Main Quests 1-3 and 1-4)',
        safeTitle: 'Enter the code and search the graveyard',
        kind: 'main',
        details:
          'Enter The Warren at 00:00 for the last wall digit. While you’re there, trade the two Hairballs to Rubrio for Starlit Spice, then bring it to Ronan in the Old Town Marketplace. Use all four digits at the graveyard phone booth before 06:00. Cross Sinner’s Corner to the ceremony and pick up the Crest of Etro by the monument.',
        routeGuides: [
          {
            title: 'From the Rusted Gate to the graveyard monument',
            sections: [{
              ordered: true,
              steps: [
                'From Old Town Marketplace, enter the Rusted Gate at 00:00–06:00. Turn left immediately in Mangled Hill for Thundara Lv.2, then continue down the ramps and into the east alley at the Wall of Wealth to read the final digit.',
                'Return to the phone booth outside Forsaken Graveyard. Answer the call and enter all four digits. Take the open gate into Sinner’s Corner.',
                'Follow the path through Sinner’s Corner. Open the Stormbane Choker sphere (+50% Wind resistance), then the Zirconia Brooch sphere (+10% HP) further along. Avoid the Dreadnought and Zomok if you need to conserve items for the boss.',
                'Continue northwest to the ritual monument. After the scene, check to Lightning’s right at the base of the monument for the Crest of Etro. Exit back through the graveyard. Keep the crest for the locked gate in The Warren on Day 3.',
              ],
            }],
          },
          {
            title: 'Stuck in a Gem — midnight exchange and delivery',
            summary: 'Start with Gem in Pilgrim’s Passage before 03:00. Keep two Niblet Hairballs on hand.',
            sections: [{
              ordered: true,
              steps: [
                'In The Warren (00:00–06:00), head to the bottom of the zigzag ramps at the Wall of Joy. Give the seated man in the straw hat, Rubrio, 2× Niblet Hairball to receive Starlit Spice. No gil is needed.',
                'Save outside the gate, then find Ronan, the cat-eared boy at the Old Town Marketplace stalls. Approach from North Station, draw the cats away up the slope to the higher part of Old Town, then drop down next to Ronan and hand him the spice. Do not return to Gem.',
                'If a cat steals the spice, reload or go back to Rubrio for a replacement. A theft does not fail the quest.',
              ],
            }],
          },
        ],
        checkIds: ['sq-17'],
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
    realTitle: 'Wildlands Quests and Main Quest 1-5: Noel Kreiss',
    regions: 'The Ark, then the Wildlands by day and Luxerion after midnight',
    summary:
      'Take Arise from the Ark and help the Wildlands villages. The Moogles reward you with a Moogle Fragment and room to carry one extra recovery item. Return to Luxerion at midnight to take on the story boss.',
    cutoffWarning: 'Finish Main Quest 1-5 by the end of Day 6. The boss has 320,000 HP on Normal before Day 7 and 860,000 HP from Day 7 on.',
    blocks: [
      {
        timeWindow: '06:00–18:30',
        region: 'Wildlands',
        id: 'day03-01',
        title: 'Harvest Greens, A Final Cure & Research Camp Side Quests',
        safeTitle: 'Harvest Greens, A Final Cure & Research Camp Side Quests',
        kind: 'side',
        details:
          'Open the Ark cube to learn Arise. It spends EP to fully heal you and remove harmful effects in battle. Harvest and replant your Gysahl Greens at Canopus Farms. Collect four Chocoborels before 18:00, and have Cardesia in Jagd Village make a Chocobull between 08:00 and 22:00 to start A Final Cure. Work on Dog, Doctor, and Assistant at Research Camp and return to Canopus between 07:00 and 20:00. Report to Brella outside Wildlands Station for Mother and Daughter by 22:00. Start A Taste of the Past with Chef Aryas (09:00–22:00); you can finish it once the chocobo can glide.',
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
          'Enter Moogle Village deep in Jagd Woods when it opens at 19:00. Finish Peace and Quiet, Kupo, keep the Moogle Fragment, and pick up the Crimm Mushroom and Moogle Dust. Gather four Luminous Mushrooms and bring them, the Crimm Mushroom, and the four Chocoborels to Cardesia before 22:00. If the shop closes first, return another day between 08:00 and 22:00. Rescue the three lost moogles for Moggel and talk to the Hunter Chief in Jagd Village between 20:00 and 08:00 to start The Hunter’s Challenge.',
        tactics: [
          'Use Fire spells on all three waves of Dryads in Moogle Village.',
          'For The Hunter’s Challenge, bring three Monster Mince from Vali or Hanuman and an AMP Chip from the Aster Protoflorian in Rocky Crag. The Hunter Chief gives you Soldier of Peace when you finish.',
        ],
        checkIds: ['sq-43', 'sq-52', 'sq-38', 'cop-72'],
        linkedQuestId: 'sq-43',
      },
      {
        timeWindow: '00:00–06:00',
        region: 'Luxerion',
        id: 'day03-03',
        title: 'Main Quest 1-5: Hunter in Light and Shadow (Noel Kreiss)',
        safeTitle: 'Main Quest 1-5: Hunter in Light and Shadow (Luxerion Hunter Boss)',
        kind: 'boss',
        details:
          'Between 00:00 and 06:00, show the Crest of Etro at the gate in The Warren and cross the Trench rooftops to Noel Kreiss (320,000 HP on Normal on Days 1–6). Pick up Shadow Hunter from the red glow on the floor after the fight. Winning adds 1 to your maximum EP and opens Treasured Ball. Answer the North Station phone on the next day to start the phone quest.',
        tactics: [
          'Use Thunder or Thundara (150% damage). Wind only deals half damage. Deprotect weakens his physical defense; Imperil makes elemental attacks hit harder.',
          'Guard right as his combos hit, or strike back immediately after an attack to stagger him. Use Overclock and physical attacks while he’s staggered.',
          'Below 50% HP, watch for Blessing of Shadows and then Meteor Javelin. Time your Guard as the javelin hits; if it launches you, you can’t guard the follow-up.',
        ],
        bossQuickCard: {
          weakness: 'Lightning (150%) · Deprotect & Imperil',
          resistances: 'Halves Wind (50%)',
          reward: 'Shadow Hunter weapon (Endless Paradox on Day 7+ Noel+) + 1 Max EP',
          stagger: 'Perfect Guard combos or counter-hit immediately after his attacks',
          warning: 'Meteor Javelin (<50% HP after Blessing of Shadows) — launches & locks out guarding if missed!',
        },
        routeGuides: [
          {
            title: 'Main Quest 1-5 — Wall of Joy gate and the Trench rooftops',
            sections: [{
              ordered: true,
              steps: [
                'Enter The Warren from 00:00–06:00. Walk to the hooded guard and locked gate at the north end of the Wall of Joy. Show the Crest of Etro to get into the Trench. If you missed the crest, return to the monument or fight the guard to recover one.',
                'After the scene, follow the rooftops and jump over the gaps. At the second ledge marked by a blinking red light, drop to the street; the west dead end by the bus contains Thorn of Protection.',
                'Climb back to the rooftops, cross the next gap, and drop by the truck to check the dead end behind it for Battleaxe of the Believer. The Fanatics here can also drop Sickle of the Faithful and Deprotect/Deshell; fight them before you finish the chapter if collecting their weapon.',
                'Climb back up and follow the last stretch to the boss marker. Save before approaching. After the fight, pick up the weapon from the red sparkle on the floor (Shadow Hunter, or Endless Paradox on Day 7+).',
              ],
            }],
          },
          {
            title: 'Three gear setups for Noel',
            summary: 'Open with Deprotect and Imperil, switch to Lightning spells, then use physical attacks to get the second stagger. Save the guard setup’s attack bar for Meteor Javelin.',
            sections: [
              { heading: 'Stagger with Lightning: Electronica', steps: ['Equip Devil’s Daughter, Prytwen, Imp’s Crest (Canopus Farms), and Runic Ring.', 'Add Thundara, Imperil, and Light Guard beside the built-in Thunder+.'] },
              { heading: 'Guard and weaken defenses: Passion Rouge', steps: ['Equip Crimson Blitz, Night Lotus, Stormbane Choker, and Guard Glove.', 'Add Guard Lv.2 and Blizzard beside the built-in Deprotect and Deshell.'] },
              { heading: 'Attack after a stagger: Nocturne', steps: ['Equip Liberator, Juno Sospita, Fighter’s Emblem, and Thorn of Protection.', 'Add Sparkstrike, Light Slash, and Blitz (or Beat Down if you have it) beside the built-in Attack. An Enthunder Potion from Canopus Farms helps your physical attacks deal Lightning damage.'] },
            ],
          },
        ],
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
    safeTitle: 'Luxerion’s ringing phone and a night in Yusnaan',
    realTitle: 'Luxerion Missables and Yusnaan Main Quests 2-1 to 2-3',
    regions: 'Luxerion by day, Yusnaan by night, with a midnight stop in Luxerion',
    summary:
      'Open the Ark cubes for White Mage and Black Mage. Start the ringing-phone quest and visit Luka, then take the 18:00 tour in Yusnaan. Gather fireworks, put on the show, and beat the palace boss.',
    cutoffWarning: 'Answer the North Station phone today. Finish Fireworks in a Bottle before 23:00 and Fireworks for a Steal before delivering at least 10 fireworks by 00:30. The Yusnaan boss gets stronger on Day 6.',
    blocks: [
      {
        timeWindow: '06:00–17:00',
        region: 'Luxerion',
        id: 'day04-01',
        title: 'Daytime Luxerion Sweep, 24h Phone Chase & Multi-Day Visits',
        safeTitle: 'Daytime Luxerion Sweep, 24h Phone Chase & Multi-Day Visits',
        kind: 'side',
        details:
          'Take White Mage and Black Mage from the Ark. Start The Girl Who Cried Wolf at the ringing booth in North Station Plaza the day after beating the Luxerion boss. Follow the first four stops below before leaving for Yusnaan. Buy Luka’s second bottle for 50 Gil once she arrives at 16:00; she stays until 21:00, but leave for Yusnaan by 17:00 to make the tour.',
        tactics: [
          'Between 08:00 and 17:00, help Virgil with Suspicious Spheres. Visit Armena for Like Clockwork between 08:00 and 18:00.',
          'Between 10:00 and 15:00, save before racing Lamont for Faster Than Lightning. Visit Armand for the first of three Buried Passion visits between 10:00 and 19:00.',
          'For Treasured Ball (10:00–20:00), talk to Talbot on 1st Avenue. Go up the steps north of him, jump the low railing, and take the glowing Rubber Ball back to him.',
          'For Dying Wish, visit the Chocobo Emporium to mix the elixir between 11:00 and 17:00. Start The Avid Reader with Ranulph, then speak to Mitka (05:00–01:00). Talk to the daytime witnesses for Voices from the Grave between 06:00 and 18:00; you’ll visit the ghosts on Day 8.',
        ],
        routeGuides: [
          {
            title: 'The Girl Who Cried Wolf — Exact 5-Stop Phone Booth Order',
            badge: '24h / Step',
            summary:
              'You have from 06:00 to 06:00 on the day after Main Quest 1-5 to answer the first call. After that, each stop must happen within 24 in-game hours of the last call.',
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
        checkIds: ['sq-16', 'sq-06', 'sq-04', 'sq-09', 'sq-10', 'sq-05'],
        missable: true,
        linkedQuestId: 'sq-16',
      },
      {
        timeWindow: '17:30–19:00',
        region: 'Yusnaan',
        id: 'day04-02',
        title: 'Start Free Will and Main Quest 2-1: The Great Break-In (18:00 Tour)',
        safeTitle: 'Start Free Will and Main Quest 2-1: The Great Break-In (18:00 Tour)',
        kind: 'main',
        details:
          'In Yusnaan, talk to Diviner I in Fountain Square to start Free Will. You must come back to Diviner II tomorrow between 06:00 and 17:59. Check the Augur’s Quarter gate, then buy the 2,000 Gil tour ticket and show it at the Industrial Area’s north gate between 18:00 and 19:00. Follow the route below for the ID Card and the way into Augur’s Quarter.',
        routeGuides: [
          {
            title: 'Main Quest 2-1: The Great Break-In — ID Card & Tour Route',
            badge: '18:00–19:00',
            sections: [
              {
                heading: 'Step-by-Step Route (and Backup Option)',
                ordered: true,
                steps: [
                  'Augur’s Quarter Main Gate (south end): Inspect the gate console (denied entry) and speak with the Knowledgeable Tourist nearby.',
                  'Tour Guide (Pleasure Alley / Reveler’s Quarter): Head down and right to find the man in a pink/purple party suit playing a drum; buy the Sneaking-In Ticket for 2,000 Gil.',
                  'Industrial Area North Gate (18:00–19:00): Show the ticket to the gatekeeper between 18:00 and 19:00 (arriving early gives a wait prompt straight to 18:00).',
                  'Follow the Supply Line catwalks to the Cyclops. Guard its club swings as they land and attack when it uses Rage. Then drop into the Warehouse District.',
                  'Follow the blue marker past two Skeletons and pick up the glowing ID Card. Grab the Jade Hair Comb and Bronze Pocket Watch for Revenge & Reconciliation. Use the card at the Underground Route gates, then come out in Pleasure Alley and open Augur’s Quarter.',
                  'If the day ends after you beat the Cyclops but before you take the ID Card, buy a replacement from the Tour Guide for 15,000 Gil.',
                ],
              },
            ],
          },
          {
            title: 'Where to buy Quiet Guardian in Yusnaan',
            summary:
              'If there’s time before the tour, stop at Hero’s Song Outfitters in Armor Alley. Otherwise come back after the palace.',
            sections: [
              {
                heading: 'Quiet Guardian (1,250 Gil)',
                steps: [
                  'Buy Quiet Guardian for Heavy Guard Lv.2, a full attack bar at the start of battle, and 15% resistance to both physical and magic damage.',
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
        title: 'Main Quest 2-2: Fireworks Deadlines (00:30 Cutoff) & Fighting Actress',
        safeTitle: 'Main Quest 2-2: Fireworks Deadlines (00:30 Cutoff) & Fighting Actress',
        kind: 'cutoff',
        details:
          'Start gathering fireworks at 19:00. Finish Fireworks in a Bottle before 23:00, and return the stolen fireworks to Funicula for Fireworks for a Steal. Together these quests give you 11 fireworks. Hand at least 10 to the Pyrotechnician Boss before 00:30, then use the steps below to get Midnight Mauve and start the show.',
        tactics: [
          'Use Chronostasis to give yourself more time before the 23:00 and 00:30 deadlines. Save 4 EP on Easy or 6 EP on Normal to Teleport both ways if you plan to finish the phone quest tonight.',
          'After delivering the fireworks and earning Midnight Mauve, Teleport to Luxerion. Enter The Warren at 00:00 or later and meet Louise at the Wall of Wealth. Teleport back to Yusnaan before the 02:45–03:00 stage cue. Don’t accept the director’s offer to skip to 03:00 until you’ve done the midnight errand.',
        ],
        routeGuides: [
          {
            title: 'Main Quest 2-2: Fastest 10+ Fireworks Route, Miqo’te Dress & Stage Cue',
            badge: '00:30 / 03:00',
            summary:
              'Do the two fireworks quests first so you don’t miss them when the story moves on. The other fireworks sources are optional.',
            sections: [
              {
                heading: 'Recommended 2-Quest Route (11 Fireworks Total)',
                ordered: true,
                steps: [
                  'Speak with Director Sarzhak (after 19:00) and the Pyrotechnician Boss under the Statue of God for Boss’s Note (10+ Fireworks due before 00:30).',
                  'Fireworks in a Bottle (19:00–23:00): Talk to the Drunk Pyrotechnician on Central Avenue, buy Bacchus’s Brew (1,000 Gil) from a waiter at Banquet of the Lord in east Glutton’s Quarter, and return before 23:00 for 4 Fireworks.',
                  'Fireworks for a Steal (19:00–03:00, during Main Quest 2-2 only): Talk to Funicula in west Glutton’s Quarter near Road to War, defeat the Skata’ne on Road of War for 5 stolen Fireworks, return them to Funicula (keeping them fails the quest), then follow him to his shop in Hawker’s Row and talk again for 7 Fireworks.',
                  'Return 10+ Fireworks to the Pyrotechnician Boss before 00:30, then talk to Director Sarzhak upstairs.',
                ],
              },
              {
                heading: 'Alternative Fireworks & Bonus Miqo’te Dress',
                steps: [
                  'The Boss’s Note marks four technicians. Collect three fireworks at the Cactuar Statue before 22:30, four on Central Avenue through Fireworks in a Bottle before 23:00, three near the Slaughterhouse before 23:30, or two up by the Monorail Station before 00:00.',
                  'Chocobo Girls Password & Miqo’te Dress (17:00–03:00): Inspect the wall poster behind the Blitz Lv.2 chest south of the station (and the back alley poster for Chocobo Girl’s Phone No. / cop-18) for password "meow-meow, choco-chow". Talk to all 4 girls (2 in Glutton’s Quarter, 1 in Champion’s Quarter, 1 in Reveler’s Quarter) for 1× Firework each + the Miqo’te Dress garb.',
                  'Slaughterhouse Arena Fireworks (19:00–03:00): Two bouts 19:00–23:00 pay 4× each; 23:00–01:00 pays 2×; 01:00–03:00 pays 3× (too late for same night’s 00:30 deadline).',
                ],
              },
              {
                heading: 'Slaughterhouse Stage Sequence & 02:45–03:00 Cue',
                ordered: true,
                steps: [
                  'Talk to Zoe at the Slaughterhouse in Champion’s Quarter between 19:00 and 03:00. Win all three fights for Midnight Mauve: five Gremlins, one Anubys, then Zaltys Brimstone. Ice works well in all three fights.',
                  'Set Midnight Mauve as your default battle setup so Lightning wears it outside combat. Talk to Director Sarzhak between 02:45 and 03:00. If you’re done with every other errand, you can speak to him from 19:00 to 02:45 and accept his offer to skip to 03:00 instead. The show awards Femme Fatale and starts Main Quest 2-3.',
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
        title: 'Main Quest 2-3: A Solitary Patron (Snow Villiers)',
        safeTitle: 'Main Quest 2-3: A Solitary Patron (Yusnaan Patron Boss)',
        kind: 'boss',
        details:
          'Speak to Director Sarzhak in Midnight Mauve at 02:45–03:00 (or use his offer to skip to 03:00). After the show, follow the palace route below to Snow Villiers. On Days 1–5 he has 320,000 HP on Easy or 400,000 HP on Normal. He gets stronger on Days 6 and 10. After the fight, take Ghostly Hood from the red glow on the chamber floor before you leave. All three versions drop it.',
        tactics: [
          'Bring Fire spells or Flamestrike for 150% damage; Ice deals only 10%. Use Black Mage or Midnight Mauve and equip Frostbane Choker from the third switch room to reduce Ice damage.',
          'Attack during Chaos Charge for twice the stagger power. When he uses Recast, only use physical attacks. When he uses Riposte, only use spells.',
          'Before entering the palace, turn around in Hero’s Garden and pick up the two Statue Fragments for Rebuilding.',
          'After the fight, combine Ghostly Hood (75%) with Quiet Guardian (15%) and Guard Glove (10%) to block ordinary physical damage. Keep this setup for defense: the basic hood cuts Strength and Magic by 100%.',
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
            title: 'Main Quest 2-3: Snow’s Palace Switch Rooms & Ice-Corridor Route',
            badge: 'Palace Route',
            summary:
              'Win fights in the palace’s dark Chaos patches if you need EP for more uses of Chronostasis.',
            sections: [
              {
                heading: 'Hero’s Garden, the three switch rooms, and the Ice Door',
                ordered: true,
                steps: [
                  'Hero’s Garden to Passageway: Check behind you for 2 Statue Fragments (for Rebuilding) and the southwest corner for Thorn of Courage, enter the palace, retrace the Prologue Ballroom route upstairs, and unlock the locked door with your ID Card.',
                  'Switch Room #1: Hit the switch, pass south, climb the left ladder in the next room for Flamestrike Lv.2, drop down, and exit east.',
                  'Switch Room #2: Climb the stacked crates and loop the upper perimeter to press the switch; drop through the opened door and turn right for Heavy Guard Lv.2 before taking the left path.',
                  'Switch Room #3: Climb the stacked crates straight ahead (ignore the first ladder), loop around to the second ladder, hit the switch, and loot Frostbane Choker (equip now for Snow’s Ice attacks!).',
                  'Friendly Guard & Ice Door: Hop over the crates past the guard shop (restock Potions/Phoenix Downs if needed), climb upstairs to hit the sealed Ice Door, and grab Prophecy of Aspiration to the east.',
                  'For Serah’s Pendant, go west past the Ice Door, then north up the ladder past the cage. In the switch room, climb the middle ladder and follow the upper walkway to the switch. Drop back down, beat both Anubys guards, and take the pendant from the cell. Drop down the nearby shaft to return to the main route.',
                  'Boss Door: Head east/south over the crates and back up the ladder past the guard shop to the Ice Door — save, equip Fire + Frostbane Choker, and open the door for Snow Villiers.',
                  'After the fight, pick up Ghostly Hood from the red glow before leaving the chamber.',
                ],
              },
            ],
          },
          {
            title: 'Three gear setups for Snow',
            summary: 'Use Fire during Chaos Charge and Riposte, physical strikes during Recast, and switch to Quiet Guardian to guard the attacks between openings.',
            sections: [
              { heading: 'Stagger with Fire: Black Mage', steps: ['Equip Devil’s Daughter, Prytwen, Magician’s Token, and Runic Ring.', 'Add Fira (or Fire) and Deshell beside the built-in Rapid Fire and Quick Freeze. Don’t use Quick Freeze in this fight.'] },
              { heading: 'Physical attacks: Vengeance', steps: ['Equip Shadow Hunter, Juno Sospita, Fighter’s Emblem, and Thorn of Protection.', 'Add Flamestrike Lv.2 from the palace, Light Slash, and Blitz beside the built-in Beat Down. Use the Beat Down finisher on the ground to trigger the spear’s Jump.'] },
              { heading: 'Block attacks: Quiet Guardian', steps: ['Equip Liberator, Night Lotus, Frostbane Choker, and Guard Glove.', 'Add Deprotect, Imperil, and Defaith beside the built-in Heavy Guard. You won’t have Ghostly Hood until after this fight.'] },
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
    realTitle: 'Free Will Deadline and Dead Dunes Main Quests 4-1 to 4-3',
    regions: 'The Ark, then Yusnaan by day and the Dead Dunes at night',
    summary:
      'Get Esunada in the Ark and visit Diviner II before leaving Yusnaan. Turn on the Cactuar travel statues as you explore the Dead Dunes, then find a new ally and reach the Sacred Gate.',
    cutoffWarning: 'If you started Free Will yesterday, visit Diviner II between 06:00 and 17:59 today. Missing this visit fails the quest for this playthrough.',
    blocks: [
      {
        timeWindow: '06:00–16:00',
        region: 'Yusnaan',
        id: 'day05-01',
        title: 'Free Will Check-In (06:00–17:59) & Daytime Yusnaan Side Quests',
        safeTitle: 'Free Will Check-In (06:00–17:59) & Daytime Yusnaan Side Quests',
        kind: 'cutoff',
        details:
          'Open the Ark cube for Esunada, which spends EP to remove harmful status effects. Go to Diviner II in Yusnaan first, between 06:00 and 17:59. Bring him three Desert Flames and don’t sell them to the merchant in Augur’s Quarter. Stop after handing them in: finish the Trapped request in Luxerion before you fight the special Niblet he asks for.',
        tactics: [
          'Work on Family Food while waiting for the 11:00 quests. Morris and Olga are available from 11:00 to 19:00 for Play It for Me and Songless Diva. Primrose is there from 11:00 to 03:00 for Friends Forever, and Gregory is there from 12:00 to 03:00 for Stolen Things. Leave for the Dead Dunes at 16:00 if you’re following this schedule.',
          'Start A Testing Proposition with Velno and pick up Unfired Firework and Rebuilding at the Canvas of Prayers before leaving.',
          'Optional: Spend 6 EP on the Locket Pendant sphere up the stairs to the Banquet of the Lord balcony. It adds a finishing hit to physical combos, which helps with Beat Down and Jump, but cuts maximum HP by 66%.',
        ],
        checkIds: ['sq-30', 'sq-32', 'sq-23', 'sq-29', 'sq-24', 'cop-19', 'cop-20'],
        missable: true,
        linkedQuestId: 'sq-28',
      },
      {
        timeWindow: '16:00–22:00',
        region: 'Dead Dunes',
        id: 'day05-02',
        title: 'Main Quests 4-1 and 4-2: Bandits of the Desert, Waystones & Ruffian',
        safeTitle: 'Main Quests 4-1 and 4-2: Bandits of the Desert, Waystones & Ruffian',
        kind: 'main',
        details:
          'Take the train to the Dead Dunes and go through Grave of the Colossi to Ruffian. Touch each Cactuar statue to open it as a fast-travel stop. Talk to Adonis, fight the Gurangatch near God’s Wrath, and use the Pilgrim’s Crux to clear the sandstorm so Fang can join you. In Ruffian, check in with Elmer for Tool of the Trade and Tobias for Old Rivals; find Ramon at the North Ruins Gate for His Wife’s Dream.',
        tactics: [
          'Slash desert lizards whenever you run across the dunes to work toward Lizard Lariat (30+ slashes) and Dead Dunes Canvas quests.',
          'Debuff Gurangatch with Poison/Deprotect/Deshell to stagger it rapidly.',
        ],
        bossQuickCard: {
          weakness: 'Debuffs (Poison / Deprotect / Deshell); all affinities turn Weak once staggered',
          resistances: 'Resistant Physical & Magic · Halves Fire, Ice & Lightning until staggered',
          reward: 'Clears Main Quest 4-2 and Adonis’s Audition (Fang joins you) plus Organic Carapace or Mediguard',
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
        title: 'Main Quest 4-3: Where the Clavis Lies (Temple Ruins Timed Doors)',
        safeTitle: 'Main Quest 4-3: Where the Clavis Lies (Temple Ruins Timed Doors)',
        kind: 'main',
        details:
          'Enter the Temple Ruins at Giant’s Hand with Fang. Follow the directions below to pick up White Strap and turn on the Sacred Gate travel statue. Examine the sealed gate to finish Main Quest 4-3. The timed doors switch on the hour: blue means open, red means shut. Let the clock move until a door opens, then use Chronostasis if you need more time.',
        tactics: [
          'For some monsters, defeating enough of one kind brings out a tougher, pink enemy called a Last One (Ω). Beating it makes that kind of monster disappear for the rest of this playthrough, so collect any drops you still need before fighting it.',
          'Slash the Skeleton statues for 28 Yellowed Skulls for Pride and Greed I–III. Collect 25 Dead Man’s Teeth from the fights for Climbing the Ranks I and II before taking on Skeleton Ω.',
        ],
        routeGuides: [{
          title: 'Main Quest 4-3 — Giant’s Hand to Sacred Gate, including timed-door loot',
          sections: [
            {
              heading: 'Through the Chamber of Dusk to the Path of Ruin',
              ordered: true,
              steps: [
                'From the east side of Giant’s Sandbox, descend to the beach and enter the ruins at Giant’s Hand. Speak to the bandit by the bars, follow Path of Ashes, and activate the Chamber of Dusk Cactuar waystone.',
                'Go south for Guard’s Cravat (+20% physical resistance) before descending the ladder or floor opening. On the lower level read the stone markers to add timed gates to the map. Take either the open south door or the east door that loops south; both meet at the east corridor to Path of Ruin.',
              ],
            },
            {
              heading: 'Plenilune — the clock affects side rooms, not the route to the switch',
              ordered: true,
              steps: [
                'Upper Level: At an even hour, enter the southwest side rooms for Deprotect Lv.2 and Slow Lv.2. Check the northwest room next to the down shaft for Nacre Cameo. If one side gate is red, use the opposite-hour opening rather than holding Chronostasis. Return to the northern shaft and drop or climb down.',
                'Lower Level: From the shaft take the central hallway south. On an odd hour, take the east timed door and turn north for White Strap (100% Fog resistance); the south end of this side passage has Warding Talisman beyond Earth Eater. On an even hour you can approach Warding Talisman from the other end without fighting Earth Eater, and the west timed side rooms lead back north to Deshell Lv.2.',
                'Earth Eater is optional. If fighting it for the detour, block its bites, work on the first Stagger before casting Imperil or Poison, then use physical hits to extend the opening.',
              ],
            },
            {
              heading: 'Through the Chamber of Flame to Sentry Row',
              ordered: true,
              steps: [
                'Continue south in the main hall and turn west at the end. Examine the upright device marked with red glyphs to open the matching door. This is a switch, not an hourly gate.',
                'Pass through Path of Vicissitude into Chamber of Flame and follow Fang through Sentry Row. Go north and then east into Chamber of Floods, activate the Cactuar waystone, and examine the Sacred Gate on the north side. No Pilgrim’s Crux is needed on this first route. The Crux shortcuts and Golden Chamber treasures come during Main Quest 4-4.',
              ],
            },
          ],
        }],
      },
    ],
  },

  // =========================================================================
  // DAY 6 — DEAD DUNES BOSS (MQ 4-5) & WILDLANDS GLIDE / SAZH START
  // =========================================================================
  {
    day: 6,
    dayCode: 'Day 6',
    safeTitle: 'Dead Dunes shrine boss and chocobo glide',
    realTitle: 'Main Quest 4-5: Grendel, then Main Quest 5 in the Wildlands',
    regions: 'The Ark, then the Dead Dunes by day and the Wildlands at night',
    summary:
      'Finish the Temple Ruins today. The shrine boss gets stronger on Day 7 (480,000 HP on Normal through Day 9, then 600,000 HP through Day 12). Afterward, get your chocobo ready to glide and start Main Quest 5 in the Wildlands.',
    cutoffWarning: 'Beat the shrine boss today before the stronger version replaces it on Day 7. Your guest leaves after the fight; if you want her help hunting Skeleton Ω, do it before opening the Sacred Gate.',
    blocks: [
      {
        timeWindow: '06:00–14:00',
        region: 'Dead Dunes',
        id: 'day06-01',
        title: 'Main Quest 4-4: Murals of the Gods, Bhakti & Pre-Gate Prep',
        safeTitle: 'Main Quest 4-4: Murals of the Gods, Bhakti & Pre-Gate Prep',
        kind: 'main',
        details:
          'Take five Bronze Malistones from the Ark. Visit the three tablet shrines at Grave of the Colossi, Atomos’s Sands, and Dry Floodlands. Bring those tablets to the three murals and combine the Crux Body, Tip, and Base into the Saint’s Crux. Give Bhakti three oils in Sacred Grove, and start the hunting quests with Nolan (Scorched Earth), Jamus (Ruffian), and Zanford (Oasis Lighthouse near the Dry Floodlands shrine) when you pass them.',
        tactics: [
          'Read the stone slabs beside timed doors to add them to your map. Use Chronostasis only once the door you need turns blue.',
          'If you want to hunt Skeleton Ω with Fang, collect 25 Dead Man’s Teeth and 28 Yellowed Skulls before finishing the hunt. If you’re short of either, keep the Skeletons alive and finish the story first.',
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
                  'Dead Dunes Ruffian Forge: Femme Fatale (4,000 Gil — free from Main Quest 2-2; this rapier line upgrades to Delilah’s Temptation for 45,000 Gil on Day 8 and Carmen’s Dance for 88,000 Gil on Day 10). Luxerion adds Hyperion (4,000 Gil) and Asterion (45,000 Gil).',
                ],
              },
              {
                heading: 'General Stores, Hope’s Ark EP Shop & Rare Merchant (Day 6+)',
                steps: [
                  'General Stores: Hi-Potion (480 Gil, replaces Potion) & Mega Remedy (980 Gil).',
                  'Hope’s Ark EP Shop: Adds Phoenix Wing (2 EP), Regen Potion (2 EP), and Reraise Potion (3 EP); Phoenix Down (1 EP) rotates out after Day 5.',
                  'Rare Merchant (Red Dragon Outfitters): Day 6 adds Vigilance (15,000 Gil) alongside Shadow Trooper (10,000–15,000 Gil reported; most guides list 15,000). Try resting one hour at a time at Poltae Inn; the full list of search spots is at Day 9’s Roadworks stop.',
                  'Collector cutoff: Ruffian’s Liberator and Femme Fatale rotate out after Day 7; pick up the free Ark Liberator and the Main Quest 2-2 Femme Fatale instead. Research Camp’s Liberator / Salvation and the Wyvern Lance / Pendragon listings rotate out after Day 9. Other shops can carry different stock windows.',
                ],
              },
            ],
          },
          {
            title: 'Dead Dunes 3 Tablet Shrines, Sacred Grove Mural Order & Skeleton Ω Tip',
            badge: 'Main Quest 4-4',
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
                heading: 'Find the three murals and assemble the Saint’s Crux',
                ordered: true,
                steps: [
                  'Twilight Gallery (Crux Body): Bhakti is on the north side of Sacred Grove. If you accept The Life of a Machine, finish it within 3 days. Bring 3 Bhakti’s Oil with you to refuel him immediately. For the mural, head south down the hall, grab the side-room Pilgrim’s Cruxes, and use the red switch to unlock the door you passed. Go north to Twilight Gallery and insert Tablet #1.',
                  'Return south to Sacred Grove and take the door the red device opened. Defeat the Gurangatch on the west side of the Walk of Peace. Pick up Collector Catalog just inside the upper Golden Chamber, then drop down. Take the east ladder and follow the upper walkway behind the bars. Climb down to the side room for the Demon Claw arm accessory. From the dead-tree room, go south, east, then north to the travel statue. Thorn of Speed is in the room east of it.',
                  'Use the switch with red symbols east of the Golden Chamber to reach Scorched Earth. At an odd hour, take the lower north timed door to open the Dawn Gauntlets sphere for 6 EP. The gauntlets reduce EP costs by 20%. On the upper level, talk to Nolan and collect the Golden Scarab and Sparrow Comb. Use a Pilgrim’s Crux at the South Gate and activate its travel statue. Follow Path of the Dead east, then take the right branch into the Gallery of Creation and insert the second Tablet for Crux Tip.',
                  'Use the travel statue to return to the Sacred Gate. Enter the Gallery of Forgetfulness through the unlocked side door beside the sealed gate. Insert the third Tablet to get the Crux Base and combine the three pieces into the Saint’s Crux.',
                ],
              },
              {
                heading: 'Skeleton Extinction Room Tip',
                steps: [
                  'Accept Skeletons in the Closet from Jamus at the south bar in Ruffian after activating at least one mural (Crux Body).',
                  'Defeat 60 regular Skeletons to bring out Skeleton Ω. Strike the statues blocking the halls around Sacred Grove and the Golden Chamber to get fights and Yellowed Skulls. The ambush on the way out of the Grave of the Colossi shrine also counts. Fang can help if you haven’t opened the Sacred Gate yet.',
                  'Before fighting Skeleton Ω, collect 25 Dead Man’s Teeth for Climbing the Ranks I and II and 28 Yellowed Skulls for Pride and Greed I–III.',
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
        title: 'Main Quest 4-5: The Holy Clavis (Grendel — Beat Before Day 7)',
        safeTitle: 'Main Quest 4-5: The Holy Clavis (Dead Dunes Shrine Boss)',
        kind: 'boss',
        details:
          'Use the Saint’s Crux to open the Sacred Gate and fight Grendel (304,000 HP on Easy or 380,000 HP on Normal on Days 1–6). From Day 7 onward, you fight Parandus instead. Winning adds one recovery item slot and earns The Mystery of the Holy Clavis. Pick up Preta Hood from the floor.',
        tactics: [
          'Use Aero, Aerora, or Galestrike for 150% damage. Lightning only deals half damage.',
          'Attack during Séance to build stagger and break Protective Circle. Once the barrier is gone, keep attacking to stagger the boss again.',
          'Guard right as Breath of Rancor and Shadow Clan hit so Pain doesn’t disable physical abilities and Fog doesn’t disable spells.',
          'After the fight, Preta Hood (75%), Quiet Guardian (15%), and Runic Ring (10%) add up to 100% resistance to ordinary magic damage.',
        ],
        bossQuickCard: {
          weakness: 'Wind (150%) · Aero / Aerora / Galestrike',
          resistances: 'Halves Lightning (50%) · Protective Circle cuts Phys/Mag to 40% + status immune',
          reward: 'Preta Hood (+75% Magic Resist!) + 1 Recovery Item Slot (Day 7+ replaces with Parandus)',
          stagger: 'Attack aggressively during Séance to shatter Protective Circle, then stagger again',
          warning: 'Perfect Guard Breath of Rancor and Shadow Clan after Séance. Pain stops physical attacks and Fog stops spells.',
        },
        routeGuides: [{
          title: 'Three gear setups for Grendel or Parandus',
          summary: 'Use Wind during Séance to break the barrier. Then weaken its defenses and hit it with physical attacks. Use Runic Ring and Guard now; you won’t have Preta Hood until after the fight.',
          sections: [
            { heading: 'Wind stagger · Woodland Walker', steps: ['Magician’s Wand + Ghostly Bloom (Day 6 Forges); Magician’s Token + White Strap from Plenilune.', 'Aero+ (locked), Aerora, Galestrike, Imperil. Use Imperil after the circle falls.'] },
            { heading: 'Burst · Vengeance', steps: ['Shadow Hunter + Juno Sospita; Fighter’s Emblem + Thorn of Protection.', 'Beat Down (locked), Attack, Light Slash, Deprotect. Beat Down’s Jump finale is strongest once the barrier drops.'] },
            { heading: 'Guard · Quiet Guardian', steps: ['Femme Fatale + Night Lotus; Spiritual Veil + Runic Ring.', 'Heavy Guard (locked), Defaith, Deshell, Mediguard. Guard Breath of Rancor and Shadow Clan through the full sequence.'] },
          ],
        }],
        checkIds: ['ach-lr-05'],
        linkedEnemyId: 'enemy-grendel',
      },
      {
        timeWindow: '18:00–06:00',
        region: 'Wildlands',
        id: 'day06-03',
        title: 'Unlock Chocobo Glide, Start Main Quest 5 & Night Wildlands Quests',
        safeTitle: 'Unlock Chocobo Glide, Start Main Quest 5 & Night Wildlands Quests',
        kind: 'main',
        details:
          'Feed the white chocobo until it reaches 250 healing points. Now you can glide across gaps; keep feeding it to 400 points for a longer glide and The Chocobo’s Savior. Go west from Research Camp, then north across Eremite Plains to Sazh’s Wrecked Airship. Follow the chick outside for Fragment of Mischief. Take your Moogle Fragment and a Soul Seed to a Seedhunter for Fragment of Radiance. Back at Research Camp, plant Tantal Greens (12 hours), talk to Tilda for Matchmaker, and see Cornelia south of Aryas Village between 18:00 and 05:59 for The Secret Lives of Sheep.',
        routeGuides: [
          {
            title: 'Main Quests 5-1 to 5-6: Where to Find All 5 Soul Fragments',
            badge: '5 Fragments',
            summary:
              'Go west from Research Camp and north across Eremite Plains to the Wrecked Airship. Take the Broken Gyroscope behind the ship, then speak to Sazh inside. Bring him the five Soul Fragments in any order to gain 1 Max EP and one recovery item slot.',
            sections: [
              {
                heading: 'All 5 Soul Fragment Locations & Triggers',
                ordered: true,
                steps: [
                  'Main Quest 5-2 — Fragment of Mischief (Wrecked Airship): Right after talking to Sazh inside the airship, follow the chocobo chick outside and open the treasure sphere beside the hull.',
                  'Main Quest 5-3 — Fragment of Smiles (Key to Her Heart): Talk to Chocolina at any Canvas of Prayers board to post Key to Her Heart, pick up Beloved’s Gift from the treasure sphere at the far southwest end of the Wildlands (past Aryas Village where the road meets the Dead Dunes), and turn it in to Chocolina.',
                  'Main Quest 5-4 — Fragment of Radiance (Moogle Village and Seedhunters): Join the Seedhunters through Baird’s Soul Seeds quest in Luxerion’s Arcade and finish Peace and Quiet, Kupo in Moogle Village (19:00–07:00) for the Moogle Fragment. Sell a Soul Seed and trade the Moogle Fragment to any Seedhunter.',
                  'Main Quest 5-5 — Fragment of Courage (Yusnaan Slaughterhouse): Enter the Slaughterhouse in Champion’s Quarter between 19:00 and 03:00 (after Main Quest 2-2) and defeat Zaltys Brimstone in the special match using Ice.',
                  'Main Quest 5-6 — Fragment of Kindness (Dead Dunes Oasis Lighthouse): Warp to Dry Floodlands Shrine, head northeast toward Oasis Lighthouse, spend a Pilgrim’s Crux at the monument to clear the sandstorm, and beat Cactair (200 HP, takes 1 damage per hit, healed by Ice — use rapid multi-hit attacks like Blitz or Light Attack; the first two 1,000 Needles casts fail, so guard the third).',
                ],
              },
            ],
          },
          {
            title: 'Four flowers to help the chocobo heal from 250 to 400 points',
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
    safeTitle: 'Wildlands temple boss and the sandstorm hunt',
    realTitle: 'Wildlands Main Quest 3-3: Caius, and Main Quest 5-6: Cactair',
    regions: 'The Ark, then the Wildlands by day and the Dead Dunes at night',
    summary:
      'Regular enemies now have 1.6 times their early HP and can drop Lv.2 abilities. Cross the Temple of the Goddess, whose boss doesn’t get stronger with the day. Then finish Wildlands errands and head to the Dead Dunes to fight Cactair.',
    blocks: [
      {
        timeWindow: '06:00–12:00',
        region: 'Wildlands',
        id: 'day07-01',
        title: 'Poltae Arrival and Main Quest 3-3: Where Chaos Sleeps (Caius Ballad)',
        safeTitle: 'Poltae Arrival and Main Quest 3-3: Where Chaos Sleeps (Wildlands Temple Boss)',
        kind: 'boss',
        details:
          'Take Amazon Warrior from the Ark. Glide from Jagd Village across Rocky Crag to Poltae. Start Killing Time and The Grail of Valhalla before gliding across the chasm into the Temple of the Goddess. Your HP drains inside, so watch your health while climbing the platforms to Caius Ballad (230,000 HP on Normal regardless of the day). After winning, pick up Chaos’s Revenge from the red glow on the floor.',
        tactics: [
          'In Commando mode, guard just as the opening Megaflare hits. Then use physical attacks to build stagger.',
          'In Ravager mode, use elemental spells to stagger him. When “Readying…” and “Gathering energy…” turn into “Ready!”, get ready to guard three or four powerful spells.',
          'Veil makes it hard to land harmful effects. Use Overclock and attack right after each stagger, especially before Body and Soul heals him around 33% HP.',
        ],
        bossQuickCard: {
          weakness: 'Neutral (fixed 230,000 HP — never day-scales!)',
          resistances: 'Veil blocks most status ailments',
          reward: 'Chaos’s Revenge (Quick Stagger at 75%) and one extra recovery item slot.',
          stagger: 'Commando Mode: Physical hits · Ravager Mode: Elemental Magic',
          warning: 'Opening Megaflare (Perfect Guard!) & 33% HP Body and Soul — burst in Overclock',
        },
        routeGuides: [
          {
            title: 'Main Quest 3-3 — Poltae and Temple of the Goddess floor route',
            summary: 'Glide across the chasm once your chocobo has 250 healing points. Save before long jumps and cross the summoned platforms quickly: they disappear even when you stop the world clock. Bring healing or Mediguard for the HP drain. If you fight the Ectopuddings in the halls, use Ice and wear fire-resistant gear.',
            sections: [
              {
                heading: 'From Poltae to the Lower Level of War’s Cage',
                ordered: true,
                steps: [
                  'Speak to Professor Lathom for the Grail quest, then climb to the Waiting Man by the inn. Glide across the broken rooftops to complete Killing Time. Before climbing the ladder on the far side, check the dead end to its right for Beggar’s Beads. Climb up and cross the Bridge of Faith into the temple.',
                  'Go up the stairs in the Closed Hall to trigger the fall. At the bottom, look behind the rubble in the northeast corner for Ruinga Lv.2, then climb the southwest rubble into the Hall of Avarice.',
                  'Cross the first summoned platforms. Drop left to examine the north-wall plaque for the Goddess Glyphs, then climb back up to the Seeress. Ask her to summon the next platforms, cross west, and turn left for Firaga Lv.2 before taking the north passage.',
                ],
              },
              {
                heading: 'From the Middle Level to the Hall of Rebirth',
                ordered: true,
                steps: [
                  'Climb the southwest rubble and speak to the Seeress. Cross three platforms, climb into the small room ahead, and speak to her again. Drop between the second and third platforms of this set to reach Blizzaga Lv.2. Use the gold pole and climb back to the same Seeress to resummon them, then cross all the way to the corridor.',
                  'Open Prophecy of Rebirth along the corridor. Fight or bypass the Aster Protoflorian in the next hall, climb the rubble behind it, and speak to the Seeress by the stone. Cross the short platform set to the west corridor and trigger the next scene. On the four-platform crossing, detour right for Thundaga Lv.2, then make for the east corridor.',
                ],
              },
              {
                heading: 'From the Highest Level to the altar',
                ordered: true,
                steps: [
                  'Examine the northeast plaque for Chaos Glyphs. Climb the rubble toward the next Seeress. Before talking to her, drop down the nearby pole to the upper alcoves for Elementa Lv.2 and Tri-Point Coronet. Do not drop farther back down the tower.',
                  'Backtrack to the Seeress and summon the platforms. Open Aeroga Lv.2 on the way to the west passage. This loops back into the Highest Level; speak to the next Seeress and cross three platforms to the pole and west corridor.',
                  'In the Hall of Memory, deal with or bypass the Reaver. Speak to the Seeress on the rubble, jump to the southeast passage, then speak to the last one and cross to the north corridor. At the final junction, detour southwest for Element Lv.2; take the northeast path to the boss at the altar.',
                  'Save and switch to your defensive setup before entering. After the fight, collect Chaos’s Revenge from the floor and retrace to Poltae; return both glyphs to Lathom for The Grail of Valhalla.',
                ],
              },
            ],
          },
          {
            title: 'Three gear setups for Caius',
            summary: 'Start in Quiet Guardian for Megaflare. Use physical attacks in Commando, elemental magic in Ravager, and Overclock as soon as you stagger him. Do not spend the opening trying to land debuffs through Veil.',
            sections: [
              { heading: 'Magic stagger · Black Mage', steps: ['Magician’s Wand + Ghostly Bloom; Imp’s Crest + White Strap.', 'Rapid Fire and Quick Freeze (locked), Thundara, Aerora. Alternate elements for the Ravager stagger.'] },
              { heading: 'Physical burst · Soldier of Peace', steps: ['Shadow Hunter + Prytwen; Fighter’s Emblem + Thorn of Protection.', 'Shadowbind (locked), Heavy Slash (becomes Artemis’s Arrows), Light Slash, Galestrike. Vengeance with Beat Down also works if you have not finished The Hunter’s Challenge.'] },
              { heading: 'Guard · Quiet Guardian', steps: ['Femme Fatale + Night Lotus; Preta Hood + Runic Ring for 100% ordinary magic resistance.', 'Heavy Guard (locked), Light Guard for timed blocks, Defaith, and Deprotect. Switch to Ghostly Hood + Guard Glove if the physical combos are your main problem.'] },
            ],
          },
        ],
        checkIds: ['sq-56', 'ach-lr-06'],
        linkedEnemyId: 'enemy-caius',
      },
      {
        timeWindow: '12:00–18:00',
        region: 'Wildlands',
        id: 'day07-02',
        title: 'Grail of Valhalla, Mercy of a Goddess, Chaos Eater & Main Quest 5-3',
        safeTitle: 'Grail of Valhalla, Mercy of a Goddess, Chaos Eater & Main Quest 5-3',
        kind: 'side',
        details:
          'Return to Lathom for Sacred Knight. For Mercy of a Goddess, pick up Cardesia’s Cure in Jagd and use Chronostasis and Chocobo Glide to reach Taleb in Poltae within 45 in-game minutes. Harvest your Tantal Greens at Research Camp, then visit Cole (09:00–22:00) for Land of Our Forebears. Glide around Rocky Crag for Chef Aryas’s ingredients and talk to the Research Leader about Omega Point while mounted. If your chocobo is fully healed, beat the Chocobo Eater in the dark patch at Canopus Farms for Gagnrad. Finally, take Beloved’s Gift from the sphere past Aryas Village and give it to Chocolina to get Fragment of Smiles.',
        checkIds: ['sq-54', 'sq-53', 'sq-55', 'sq-46', 'sq-47', 'sq-48', 'sq-45', 'cop-75'],
        linkedQuestId: 'sq-54',
      },
      {
        timeWindow: '18:00–06:00',
        region: 'Dead Dunes',
        id: 'day07-03',
        title: 'Main Quest 5-6: Beyond the Sandstorm (Cactair) & Aeronite Patrol Note',
        safeTitle: 'Main Quest 5-6: Beyond the Sandstorm (Cactair) & Flying Superboss Patrol Note',
        kind: 'side',
        details:
          'Use a Pilgrim’s Crux at the Oasis Lighthouse to clear the sandstorm. Cactair has 200 HP and only takes 1 damage per hit, so use quick attacks that hit several times, such as Blitz or Elementa. Don’t use Ice; it heals Cactair. The first two uses of 1,000 Needles fail, but guard or heal up before the third. Win to get Fragment of Kindness. Aeronite starts flying around Giant’s Sandbox today; save that fight for Day 12 when you have stronger gear and Lv.3 abilities.',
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
    safeTitle: 'New outfits, Trapped, and the Warren at midnight',
    realTitle: 'Day 8 shops and Luxerion quests',
    regions: 'The Ark, then Luxerion, including The Warren after midnight',
    summary:
      'Learn Army of One in the Ark and check the new outfits. Visit Armand and Luka, fight the Zomok in the Arcade, and finish Trapped before you hunt Niblet Ω tomorrow.',
    cutoffWarning: 'Turn in Trapped before beating Niblet Ω for Free Will. Bring 60 Niblet Hairballs and 60–80 Tattered Leather (some guides list 60 and others 80 — aim for 80 to be safe).',
    blocks: [
      {
        timeWindow: '06:00–16:00',
        region: 'Luxerion',
        id: 'day08-01',
        title: 'Army of One, Day 8 Outfitters, Buried Passion 2/3 & Born from Chaos',
        safeTitle: 'Army of One, Day 8 Outfitters, Buried Passion 2/3 & Born from Chaos',
        kind: 'side',
        details:
          'Open the Ark cube for Army of One. It costs 1 extra EP and hits 11 times while Overclock is active. Check the new garbs below and visit Armand between 10:00 and 19:00 for his second story. For Born from Chaos, enter the dark patch south of Solandra in the Arcade. Beat the Zomok, then bring her the Cursed Dragon Claw for the Pendragon shield.',
        tactics: [
          'Cast Lightning spells when the Zomok attacks and strike its head to stagger it. Use Army of One during Overclock once it’s staggered.',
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
                  'Innocence (5,000 Gil, Luxerion North Station) grants Transform Protect to guard against damage when you switch to it.',
                  'These also cost 5,000 Gil each: Loyal Servant in Luxerion; Candy Raver and Intruder in Yusnaan; Urban Outlaw and L’Automne in the Wildlands; Divergence and Sand Fox in the Dead Dunes. Déjà Vu costs 5,000–8,000 Gil at Dead Dunes Station (reported; most guides list 8,000).',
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
          'Buy Luka’s third bottle for 300 Gil between 16:00 and 21:00. Turn in 60 Niblet Hairballs and 60–80 Tattered Leather (some guides list 60 and others 80 — aim for 80) to Chocolina for Trapped and its Ether. Do this before fighting Niblet Ω. After 22:00, speak to Aremiah at the Cathedral Plaza gate for The Saint’s Stone. Bring back the stolen Crystal Shard for Paladin and the Service Entrance Key. You can use the key on the side door to see an extra scene.',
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
          'At 00:00, pick up Proof of Courage in Cathedral Plaza. See all three ghosts between 00:00 and 04:00 (some guides list 05:00 — not confirmed; finish by 04:00 to be safe) to finish Voices from the Grave and get the Phantom Rose. Before 06:00, go into The Warren and talk to Lackley for Get the Girl. Find Reddick for The Avid Reader after speaking to Mitka in the Commercial District (05:00–01:00). Give the rose to Alrick for Purple Lightning.',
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
    safeTitle: 'Open the roads and finish Yusnaan’s evening quests',
    realTitle: 'Roadworks I–III, Ranulph’s Journal, and the Yusnaan arena',
    regions: 'The Ark, the roads between regions, and Yusnaan',
    summary:
      'Open the three roads for Final Fantasy XIV gear and the Globetrotter achievement. Decide whether to read Ranulph’s Journal, finish Free Will, then meet Lennet for Last Date and fight in the Slaughterhouse.',
    cutoffWarning: 'Read Ranulph’s Journal for To Save the Sinless and Dark Knight, or leave it unread for The Avid Reader. You can’t finish both in one playthrough. Meet Lennet the same evening you accept Last Date (19:00–23:00), wearing Midnight Mauve.',
    blocks: [
      {
        timeWindow: '06:00–12:00',
        region: 'Global',
        id: 'day09-01',
        title: 'Heartstealer, Carnaval Crusher & Roadworks I–III (FFXIV Gear)',
        safeTitle: 'Heartstealer, Carnaval Crusher & Roadworks I–III (FFXIV Gear)',
        kind: 'side',
        details:
          'Take Heartstealer from the Ark. Talk to Chocolina to start Roadworks I, II, and III. Check Aryas Hill and Oasis Lighthouse for the gate keys, the Yusnaan Underground Route for the Oath of Merchant’s Guild, and Grave of the Colossi for the Bandit’s Bloodseal. Turn those in and open the three roads to earn Globetrotter and the Ul’dahn, Gridanian, and Lominsan weapon and shield sets. The new roads also put Witching Hour, Hidden Justice, and Danse Macabre in shops. If you find the Rare Merchant, Carnaval Crusher costs 15,000 Gil and comes with NulAll Guard Lv.3.',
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
                  'Look for a merchant with a checkered hat and backpack, labeled Forge (Rare). From Day 3 onward, after you visit an Outfitter, the hourly chance of a visit rises from 25% to 50%, 75%, and then 100%. Save, stop the clock, and walk or Teleport between nearby spots rather than taking the train. You can also wait one hour at a time at Poltae Inn.',
                  'The merchant sells Hidden Justice and Witching Hour (8,000 Gil each), Danse Macabre (10,000 Gil), Shadow Trooper (10,000–15,000 Gil reported; most guides list 15,000), Vigilance (15,000 Gil, Day 6 on), Carnaval Crusher (15,000 Gil, Day 9 on), and Lightning’s Shades (3,200 Gil).',
                ],
              },
              {
                heading: '19 mapped stops, plus the Moogle Village entrance',
                steps: [
                  'Luxerion (5): North Station Plaza statue; Arcade’s six pillars near Baird; south end of Pilgrim’s Causeway; Marketplace west of the Old Town Forge; Warren’s Wall of Wealth by the Oracle Drive (check the gate hours).',
                  'Yusnaan (5): Hawker’s Row restaurant cluster; Cactuar Plaza statue; east end of Side Alley in the Reveler’s Quarter; Pleasure Alley near Adventuring Essentials; Augur’s Quarter by the palace entrance.',
                  'Wildlands (4): southern Grasslands wreckage; northwest of the ruin at Aryas Hill near the Dead Dunes highroad; western Eremite Plains; Poltae Inn. Also check the Moogle Village entrance during its 19:00–07:00 access window.',
                  'Dead Dunes (5): Giant’s Head lookout; northwest Dry Floodlands near the General Store; southern Dry Floodlands below the Pilgrim’s Crux ledge; southeast of the Holy Sanctuary arch in Grave of the Colossi; the pass from Grave of the Colossi toward Ruffian.',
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
          'Speak to the Banquet of the Lord waiter for Get the Girl. On the terrace, choose “Yes” to read Ranulph’s Journal if you want Dark Knight. This fails The Avid Reader and gives up the Dull Grudge Knife adornment for this run. Hold the read journal until the day after Buried Passion. Help the Industrial Area gatekeeper collect 30 Niblet emblems for Death Safari before beating Niblet Ω for Blue Mage in Free Will. Buy Gift Glasses in Reveler’s Quarter for 4,000 Gil between 15:00 and 16:59, and accept Lennet’s invitation by 18:58.',
        checkIds: ['sq-35', 'sq-28'],
        missable: true,
        linkedQuestId: 'sq-13',
      },
      {
        timeWindow: '19:00–03:00',
        region: 'Yusnaan',
        id: 'day09-03',
        title: "Last Date, Adoring Candice, Main Quest 5-5 Arena & Tanbam's Taboo",
        safeTitle: "Last Date, Adoring Candice, Main Quest 5-5 Arena & Tanbam's Taboo",
        kind: 'side',
        details:
          'Make Midnight Mauve your default setup and meet Lennet at Banquet of the Lord between 19:00 and 23:00 tonight. Show Candice all 50 adornments, then bring Tomesso the Gift Glasses. At the Slaughterhouse (19:00–03:00), fight Zaltys Brimstone for Fragment of Courage, fight Desmond for Tanbam’s Taboo, and finish Velno’s final test. Ten arena wins earn Queen of the Arena. Look for Lapis Lazuli before 04:00.',
        tactics: [
          'Use Ice against Zaltys Brimstone. Against Desmond, use Ice or Wind for damage, and strike with Lightning or physical attacks right after it attacks to stagger it. Status effects don’t work on Desmond.',
          'Death Game opens after Death Safari. Wait until Day 10 if you want Lv.3 Heavy Slash drops from the fights.',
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
    safeTitle: 'Finish the main quests and gather Soul Seeds',
    realTitle: 'Main Quest 5, new Forge stock, and Death Game',
    regions: 'The Ark, Wildlands, Yusnaan, and Dead Dunes',
    summary:
      'Regular enemies now have twice their early HP and can drop Lv.3 abilities. Bring back the five Soul Fragments to finish the last main quest, shop for stronger gear, and use Death Game to collect Heavy Slash Lv.3 and Soul Seeds for an Elixir.',
    blocks: [
      {
        timeWindow: '06:00–10:00',
        region: 'Wildlands',
        id: 'day10-01',
        title: 'Decoy, Top Forge Gear & Main Quest 5-1: Father and Son Complete',
        safeTitle: 'Decoy, Top Forge Gear & Main Quest 5-1: Father and Son Complete',
        kind: 'main',
        details:
          'Open the Ark cube for Decoy, which draws enemy attacks away from you for a short time. Bring all five Soul Fragments to Sazh at the Wrecked Airship. This finishes Main Quest 5, adds 1 Max EP and one recovery item slot, and earns A Father, a Son, and a Chocobo. Check the shops below for stronger weapons and shields.',
        routeGuides: [
          {
            title: 'New Shop Stock & Recommended Buys — Day 10 Top Normal Forges',
            badge: 'Day 10 Forges',
            summary:
              'From Day 10, these five Forges sell some of the strongest gear you can buy on a first playthrough. Choose what you need for your next tough fight.',
            sections: [
              {
                heading: 'Premier Must-Buys by Regional Forge',
                steps: [
                  'Wildlands Research Camp Forge: Noblesse Veronique (180,000 Gil — premier Normal ATB-speed shield; budget option: Il Nome Della Rosa 42k) & Vulture (126,000 Gil).',
                  'Yusnaan Champion’s Quarter Forge: Demon Knife (220,000 Gil, +1,050 STR) & Blasphemy (165,000 Gil).',
                  'Wildlands Jagd Forge: Necromancer’s Cane (220,000 Gil, +1,050 MAG), Hades’ Pride (360,000 Gil), and Kore Soteira (155,000 Gil).',
                  'Dead Dunes Ruffian Forge: Carmen’s Dance (88,000 Gil; +100% status ailment damage, +25% duration) for endgame superbosses, and Demon Claw spear (88,000 Gil) for Beat Down into Jump. The Golden Chamber’s Demon Claw is a separate Arm Accessory.',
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
        title: 'Death Game: Soul Seeds, Heavy Slash Lv.3, and Dragoon',
        kind: 'side',
        details:
          'Talk to Biggs at the north Warehouse District entrance (06:00–02:00). Search the Chaos zone for Soul Seeds and fight Anubys and Gorgonopsids for Heavy Slash Lv.3. Leave or let the four-hour timer run out before you get 30 points if you want to enter again. Collect 50 seeds to earn Seed Collector and sell 100 for an Elixir and Unearthly Apothecary.',
        tactics: [
          'Only go for 30 points when you have all the seeds and ability drops you want. Finishing awards Dragoon and closes the area for the rest of this playthrough.',
        ],
        routeGuides: [
          {
            title: 'Soul Seed Trader Milestones & Death Game Cutoff Warning',
            badge: '100 Seeds',
            summary:
              'Look for a Seedhunter in town to sell the seeds. Finish Death Game only after you’ve collected enough.',
            sections: [
              {
                heading: 'Exact Seedhunter Rewards',
                steps: [
                  'Sell 40 Soul Seeds for your first Ether.',
                  'Collect 50 Soul Seeds to earn Seed Collector.',
                  'Sell 60 Soul Seeds for your second Ether.',
                  'Sell 100 Soul Seeds on your first playthrough for an Elixir and Unearthly Apothecary.',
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
          'Visit Chocolina to turn in monster drops, especially for Ultimate Craving, What’s in a Brew, and Desert Cleanup. Each awards an Ether. Finish Pride and Greed III and hand in any other drops before hunting the monsters’ Last Ones. If Staying Sharp is still open, get its item during 11:00–16:00 before this night stop or come back tomorrow during those hours.',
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
    safeTitle: 'Finish Armand’s, Luka’s, and Lackley’s quests',
    realTitle: 'Buried Passion, The Angel’s Tears, and Get the Girl',
    regions: 'The Ark, Luxerion, and any regions you still need to visit',
    summary:
      'Pick up Martial Monk and restock X-Potions. Finish Armand’s, Luka’s, and Lackley’s quests, then check off any remaining rides or lizard slashes for Perfect Passenger and Lizard Lariat.',
    blocks: [
      {
        timeWindow: '06:00–21:00',
        region: 'Luxerion',
        id: 'day11-01',
        title: "Martial Monk, Buried Passion 3/3 & The Angel's Tears 4/4",
        safeTitle: "Martial Monk, Buried Passion 3/3 & The Angel's Tears 4/4",
        kind: 'side',
        details:
          'Take Martial Monk from the Ark. Hope now sells Hero’s Potion and Crusader’s Potion for 2 EP each; General Stores sell X-Potions for 640 Gil. Speak to Armand between 10:00 and 19:00 for his final story. Bring the Quill Pen from the breakable boxes in the stall beside the Old Town Sorcery Shop. Finish Buried Passion today if you want to start To Save the Sinless tomorrow. Visit Luka between 16:00 and 21:00. Pay 1,200 Gil for her last bottle, and she pays back all 1,560 Gil you spent plus 2,400 Gil.',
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
          'For Perfect Passenger, ride each of the four monorail links both ways (eight trips). In the Dead Dunes, slash more than 30 lizards for Lizard Lariat and bring Unappraised Items to Elmer (10 for an Ether, 50 for a Turbo Ether). Combine matching abilities at a Sorcery Shop to reach Lv.3 or higher; 30 combinations earn Expert Synthesist. Check the Canvas of Prayers boards for any of the 83 requests you still need.',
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
          'Examine Philiana’s monument in the Forsaken Graveyard, then go to The Warren and report to Lackley before 06:00. For full completion, keep any head accessories you find and aim to collect at least 30 different ones before you finish the game.',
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
    safeTitle: 'Finish To Save the Sinless and prepare for the 06:00 check',
    realTitle: 'To Save the Sinless, Aeronite, and the Extra Day check',
    regions: 'The Ark, Luxerion, the Dead Dunes, then Luxerion after midnight',
    summary:
      'Learn Quake in the Ark. Finish To Save the Sinless for Dark Knight and fight the flying boss for What Rough Beast Slouches. At 06:00 Hope checks your quests to see whether you earn an Extra Day.',
    cutoffWarning: 'Complete all five main quests before 06:00 or the game ends. For an Extra Day and Beyond Thirteen, aim for 45–50 or more side quests, including plenty with two or three stars. Canvas of Prayers requests don’t count toward this check.',
    blocks: [
      {
        timeWindow: '06:00–13:00',
        region: 'Luxerion',
        id: 'day12-01',
        title: 'Quake & Start To Save the Sinless (Armand Step)',
        safeTitle: 'Quake & Start To Save the Sinless (Armand Step)',
        kind: 'side',
        details:
          'Open the Day 12 Ark cube for Quake, which damages and helps stagger nearby enemies. If you read Ranulph’s Journal and finished Buried Passion yesterday, return the journal to Ranulph near the Clock Tower (05:00–23:00) to start To Save the Sinless. You also need Born from Chaos or Fuzzy Search done. Visit Armand in The Residences between 10:00 and 19:00 before leaving for the Dead Dunes. You’ll return to The Warren at midnight.',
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
          'Check the patrol times below to find Aeronite in Giant’s Sandbox (8,800,000 HP on Easy or 11,000,000 on Normal). Defeating it earns Desert Dragonslayer and Falcon Charm. Bring its Monster Flesh to Nolan for 8,200 Gil and Pro’s Beret.',
        tactics: [
          'Work toward four staggers in a row, each costing 1,600 stagger points. You have 178 seconds per stage before Fed Up makes it flee and restore its HP. The stages weaken physical defense, then magic defense, then break its defenses, and finally make it take five times normal damage.',
          'Start the fight with a GOOD field strike if you can; this boss can’t give a GREAT start. Debrave, Defaith, Deprotect, Deshell, and Imperil take two casts to stick (resistance drops from 67% to 60%). Slow, Poison, Curse, Daze, Dispel, and Quake don’t work.',
          'Guard the first slam and the four Quake hits of Megaton Break. After the second and third staggers, guard right as Hellflare breath fires for a Perfect Guard. It ignores ordinary damage resistance.',
          'Quiet Guardian (15%), Preta Hood (75%), and Runic Ring (10%) block ordinary magic damage. Swap to Ghostly Hood and Guard Glove for 100% resistance to ordinary physical damage instead.',
          'After the fourth stagger, use Deprotect and Imperil. Add Bravery and an elemental boost, or drink Hero’s Potion for Bravery. Then use Overclock and hit with Artemis’s Arrows while it takes five times normal damage.',
        ],
        bossQuickCard: {
          weakness: 'Neutral; 500% vulnerability on Stagger 4',
          resistances: 'Resists physical damage and magic until you stagger it. Slow, Poison, Curse, Daze, Dispel, and Quake don’t work.',
          reward: 'Falcon Charm (ATB Recovery +70), Monster Flesh, and Desert Dragonslayer.',
          stagger: 'Get four staggers in a row (1,600 stagger points and 178 seconds per stage). Use Lightning and Wind spells from a distance.',
          warning: 'It flees if you miss a stagger timer. Guard both parts of Megaton Break and Perfect Guard Hellflare as the breath hits.',
        },
        routeGuides: [
          {
            title: 'Giant’s Sandbox — 6-spot counter-clockwise patrol clock (Day 7+)',
            badge: '4h Rotation',
            summary: 'On your very first Day 7+ visit to Giant’s Sandbox, check Spawn Zero near Tobias’s East Branch Store. After spawning, Aeronite rotates counter-clockwise every 4 hours (if you Escape, it respawns ~2 hours later at a clock spot; 22:00–23:59 is reliable).',
            sections: [
              {
                ordered: true,
                steps: [
                  'Spawn Zero (first entry): East Giant’s Sandbox right beside Tobias’s Branch Store.',
                  '00:00–03:59: Southeast Giant’s Sandbox (south of the East Branch Store).',
                  '04:00–07:59: Northeast Giant’s Sandbox (directly west of Temple Ruins East Gate).',
                  '08:00–11:59: North Giant’s Sandbox.',
                  '12:00–15:59: Northwest Giant’s Sandbox (near the ruins wall).',
                  '16:00–19:59: Southwest Giant’s Sandbox (directly in front of Dead Dunes Station).',
                  '20:00–23:59: South Giant’s Sandbox.',
                ],
              },
            ],
          },
          {
            title: 'Three gear setups for Aeronite',
            summary: 'Build stagger at range with Thunder and Aero. Use Ruin or Light Slash to keep the wave from fading. Switch to the tank for dangerous spells, then debuff and use Artemis’s Arrows after the fourth stagger.',
            sections: [
              { heading: 'Magic tank & debuffer · Quiet Guardian', steps: ['Femme Fatale + Pendragon (or Juno Sospita); Preta Hood + Runic Ring.', 'Heavy Guard (locked), Defaith, Deprotect, Imperil. Switch here for -ga spells and equip Runic Ring rather than White Strap on this setup.'] },
              { heading: 'Ranged stagger · Woodland Walker', steps: ['Chaos’s Revenge + Il Nome Della Rosa (or Ghostly Bloom); Magician’s Token + White Strap from Plenilune.', 'Aero+ (locked), Thundara, Aerora, Ruin. White Strap protects against Fogga while this setup is active.'] },
              { heading: 'Stagger 4 burst · Soldier of Peace', steps: ['Demon Knife (or Gagnrad) + Prytwen; Fighter’s Emblem + Thorn of Speed.', 'Shadowbind (locked), Heavy Slash (Artemis’s Arrows), Light Slash, Thunder. Use this setup’s low-cost attacks while the caster recharges.'] },
            ],
          },
        ],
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
          'Go to The Warren between 00:00 and 06:00 to confront Reddick. Return to Ranulph by the Clock Tower between 05:00 and 06:00 for Dark Knight. This route can finish 64 of the 66 side quests in one playthrough. Refill your recovery items before 06:00. Back in the Ark, the seventh flower on Yggdrasil means you earned the Extra Day. If all main quests are done but the Extra Day doesn’t open, go straight to the Final Day steps: those steps happen on Day 13 in your game.',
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
    safeTitle: 'Extra Day: Ultimate Lair and the last chance to explore',
    realTitle: 'Extra Day: Ultimate Lair and Ereshkigal',
    regions: 'The Ark, the Ultimate Lair in the Dead Dunes, and final errands',
    summary:
      'If you earned the Extra Day, the 33-floor Ultimate Lair opens in the Dead Dunes. It holds Last Ones, supplies, and one final fight; the clock runs even in battle and you can’t use Chronostasis inside.',
    cutoffWarning: 'Point of No Return: At 06:00, all four regions, unfinished side quests, the Canvas of Prayers, and the Ultimate Lair close for this playthrough.',
    blocks: [
      {
        timeWindow: '06:00–07:00',
        region: 'The Ark',
        id: 'day13-01',
        title: 'Day 13 Ark Upgrades & Ultimate Lair Loadout Prep',
        safeTitle: 'Day 13 Ark Upgrades & Ultimate Lair Loadout Prep',
        kind: 'prep',
        details:
          'Open the Ark cubes for Equilibrium+, Dark Muse+, and Mist Wizard+. For full completion, check all 83 Canvas of Prayers requests. Turn in any drops you still need before beating Last Ones in the Lair, since these kills extinguish those species everywhere. Bring X-Potions, Phoenix Downs, Ethers, Poison, Defaith, Deprotect, and Imperil. Go to the red Cactuar statue in northeast Giant’s Sandbox to enter.',
        tactics: [
          'The Ultimate Lair is a 33-floor bonus dungeon that only opens on the Extra Day. Chronostasis is disabled inside and the world clock keeps ticking during combat, so keep moving and collect each floor’s red drop before warping.',
        ],
      },
      {
        timeWindow: '07:00–18:00',
        region: 'Dead Dunes',
        id: 'day13-02',
        title: 'Ultimate Lair Floors 1–32 (28 Last Ones + 4 Treasure Floors)',
        safeTitle: 'Ultimate Lair Floors 1–32 (28 Last Ones + 4 Treasure Floors)',
        kind: 'lair',
        details:
          'Fight the Last Ones on Floors 1–28. Your battle score determines whether the Cactuar statue can take you one, two, or three floors ahead. Take the red drop from the floor before you warp. Don’t skip Floor 16 for full completion: Meonekton Ω would take 65,535 regular kills to appear in the field. Open the four supply spheres on Floors 29–32 for an X-Potion, Refresher, Phoenix Down, and Ether.',
        tactics: [
          'If you already defeated a Last One in the field, its floor will be empty and you can use the statue right away. For Last One Standing, defeat any of the 28 you haven’t already beaten.',
          'If you only want to reach the boss, you can skip harder fights like Dreadnought Ω (Floor 6), Aster Protoflorian Ω (Floor 12), Earth Eater Ω (Floor 22), and Chocobo Eater Ω (Floor 28).',
          'Skeleton Ω on Floor 20 counts for Skeletons in the Closet, so you don’t need to fight 60 regular Skeletons if you waited until now.',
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
          'On Floor 33, circle the wall and strike Ereshkigal from behind. A GREAT! start cuts its HP by 25%. It has 6,000,000 HP on Easy or 7,500,000 on Normal before that cut. Winning gives you Ultimatus, the Diamond Matinee Necklace (+10,000 HP), +10 Max ATB, and the Monster Bane and Holy Garb of Destruction achievements.',
        tactics: [
          'Walled Heart and Spirit Barrier protect it at the start. Dispel doesn’t work. Its resistance to Poison rises from 80% to 90%, then 95%; resistance to other harmful effects rises from 60% to 70%, then 80%.',
          'The first stagger shuts off its spells, so expect repeated Grand Impulse attacks. Stay off the floor with Thundara, Aerora, and Light Slash. The second stagger lets it cast again but weakens its magic defense. The third breaks both barriers for 60 seconds. Apply Poison (about 0.5% max HP per second), Deprotect, and Imperil, then use Overclock. Carmen’s Dance doubles Poison damage and adds 25% to its duration.',
          'Below 50% HP, Awakening stops the barriers, doubles its Strength and Magic, and gives it three-hit Final Judgment, six-orb Hexine, and Super Nova.',
          'When you see “Meteor unleashed,” refresh Defaith. Meteor, Mega Meteor, Giga Meteor, Tera Meteor, and Exa Meteor hit 1, 2, 4, 8, and 16 times, respectively, for 3,000 damage per hit before reductions. Meteor and Super Nova ignore ordinary damage resistance.',
        ],
        bossQuickCard: {
          weakness: 'Start from behind to cut 25% HP. Use Poison, Deprotect, and Imperil after the third stagger.',
          resistances: 'Two barriers until the third stagger. Immune to Dispel; increasingly resists harmful effects.',
          reward: 'Ultimatus, Diamond Matinee Necklace (+10,000 HP), and +10 Max ATB.',
          stagger: 'Stay airborne after the first stagger. The third stagger breaks both barriers for 60 seconds.',
          warning: 'Watch for Awakening below 50% HP. Keep Defaith on for Meteor and Super Nova.',
        },
        routeGuides: [
          {
            title: 'Three gear setups for Ereshkigal',
            summary: 'Start from behind and cast Slow and Defaith. After the first two staggers, switch between Thundara and Aerora before the combo finishers to stay in the air. After the third, cast Poison until it lands, then use Overclock. Carmen’s Dance makes Poison stronger and last longer, not easier to apply.',
            sections: [
              { heading: 'Tank & Poison · Quiet Guardian', steps: ['Carmen’s Dance (88,000 Gil, Ruffian) + Ghostly Bloom; Preta Hood + Runic Ring (or Ghostly Hood + Guard Glove for Grand Impulse).', 'Heavy Guard (locked), Poison, Defaith, Slow.'] },
              { heading: 'Airborne stagger · Equilibrium+', steps: ['Chaos’s Revenge + Noblesse Veronique; Sparrow Comb (or Silk Scarf) + Thorn of Speed.', 'Attack (locked), Thundara, Aerora, Imperil. Switch after one or two casts to stay airborne without finales.'] },
              { heading: 'Stagger 3 burst · Miqo’te Dress', steps: ['Demon Knife (or Gagnrad) + Juno Sospita; Fighter’s Emblem + Enlister’s Gloves (or Thorn of Protection).', 'Mediguard+ and Magic Slash (locked), Fira, Deprotect. Switch here to cast Fira while the other caster recharges. After Stagger 3, apply Deprotect and use Magic Slash in Overclock alongside Poison.'] },
            ],
          },
        ],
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
          'Return to Jamus if you beat Skeleton Ω on Floor 20. Collect your remaining garbs and head accessories before the shops close; 30 different garbs earn Expert Stylist. Combine your strongest abilities and refill your recovery items before 06:00.',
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
    regions: 'The Ark, Cathedral Plaza, and the Final Day Sanctuary',
    summary:
      'The clock stops on the Final Day, so Escape no longer costs time. Shop in the plaza, empty the treasure spheres, and finish the four trials for Ultima Weapon and Ultima Shield. If you’re doing Last One Standing, hunt the three remaining Last Ones before the final fight.',
    cutoffWarning: 'Finish the temple treasures, the four trials, and the three Last One hunts before entering the Door of Creation. You can’t return to those rooms once you go through.',
    blocks: [
      {
        timeWindow: 'No Clock',
        region: 'Final Day',
        id: 'day14-01',
        title: 'Final Ark Cube, Mog’s EP Shop & Cathedral Plaza',
        safeTitle: 'Final Ark Cube, Mog’s EP Shop & Cathedral Plaza',
        kind: 'prep',
        details:
          'Open the Ark cube for five Silver Malistones. Talk to Mog, who now sells recovery items for EP. Head down to Cathedral Plaza and visit any of its five shops you need before fighting the four guards. Mog later appears by the Door of Creation to combine abilities and sell basic recovery items, but he doesn’t carry the plaza’s outfits or gear.',
        routeGuides: [
          {
            title: 'Cathedral Plaza — All 5 Final Day Shops (Before the 4 Sentries)',
            badge: 'Final Day',
            summary:
              'These 5 vendors are in Luxerion — Cathedral Plaza immediately after beaming down from the Ark and permanently lock once you defeat the 4 Sentries and enter the Cathedral!',
            sections: [
              {
                heading: 'Plod’s Potent Potions, Fine Outfitters & The Forge and Smelt',
                steps: [
                  'Fine Outfitters sells Champagne Gold (100,000 Gil), Nightmare (200,000 Gil), and Innocence, Candy Raver, Sand Fox, and Urban Outlaw (5,000 Gil each).',
                  'The Forge and Smelt sells Masamune (+1,700 Strength) and Asteria’s Staff (+1,700 Magic) for 450,000 Gil each. Stigma, Morgenstern, and Hades’ Pride are 360,000 Gil each; Guard of Avalon, Megalesia, and Blasphemy are 165,000 Gil each.',
                  'Plod’s Potent Potions (General Store): Hi-Potion, X-Potion (640), Phoenix Down (1,280), Warrior’s Potion & Holy Water (840).',
                  'Sorcery Shop: Synthesize last-minute ability upgrades before entering the Cathedral.',
                  'Climb the ladder past the General Store to A to Zed Resources. It sells notes on Set, Arcangeli, Chimera, Neela, Wendigo, and Sugriva.',
                ],
              },
              {
                heading: 'Leave the Plaza once you are stocked',
                steps: [
                  'Defeat the four Cathedral Sentries at the gate. Staggering one confuses it into shooting its allies. Continue through the Hall of Devotion to the Temple of Light.',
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
        title: 'Temple of Light Loot & Fang’s Last One Prep',
        safeTitle: 'Temple of Light Loot & Last One Prep',
        kind: 'side',
        details:
          'Follow the paths below for Warrior’s Plume, Holy Revelations, and Samurai’s Comb before fighting the first Chimera. With Fang beside you, you can beat regular Arcangeli, Neela, Wendigo, and Sugriva, but their Last Ones won’t come out yet. Finish the four trials before looking for the Last Ones or more Chimeras.',
        routeGuides: [
          {
            title: 'Temple of Light — three spheres, Chimera, and Fang’s departure',
            sections: [
              {
                heading: '3 Temple of Light Spheres (Ordered Path)',
                ordered: true,
                steps: [
                  'At the first junction, take the north branch to Warrior’s Plume (+15% physical and magic resistance). Return to the junction.',
                  'Follow the south passage to its end for Holy Revelations, passing the east turn. Backtrack to that turn and go east.',
                  'Follow the winding passage to the next east turn. Continue south past it for Samurai’s Comb (+10% STR and MAG), then double back and go east to the story marker.',
                ],
              },
              {
                heading: 'The first Chimera and optional monster hunts',
                ordered: true,
                steps: [
                  'At the east marker, help Fang fight the first scripted Chimera (900,000 HP on Normal Day 14). Use Imperil and Ice or physical attacks to stagger while it attacks. Do not cast Lightning or Wind against an intact head of that element; it absorbs them. Guard Storm of Steel and Helldriver.',
                  'Fang stays after the fight. Before examining the far door, use her help to bring Arcangeli (30 kills) and Neela/Wendigo/Sugriva (30 combined kills) down to Rare in the Bestiary. This is optional prep; both Last Ones are blocked while she is with you.',
                  'Examine the door when ready and defeat the two Set. Fang leaves after the event. Descend the stairs into God’s Sanctum and speak with Mog by the Door of Creation for synthesis and recovery items. Do not go through the door yet.',
                ],
              },
            ],
          },
        ],
        missable: true,
      },
      {
        timeWindow: 'No Clock',
        region: 'Final Day',
        id: 'day14-03',
        title: 'The Four Trials of God’s Sanctum & Final Day Last Ones',
        safeTitle: 'The Four Trials of the Sanctuary & Final Day Last Ones',
        kind: 'main',
        details:
          'Finish all four altar paths in any order. Take the spell sphere at the end of each path, then check the central pedestal for Ultima Weapon, Ultima Shield, and Crimson Rebirth. After finishing all four trials, look for the three Last Ones before the Door of Creation. Count the Chimera in the Temple of Light and the one in Salvation as your first two kills.',
        tactics: [
          'Only one trial can be active at a time. Take the exit past each reward sphere back to the Sanctum. Mog can synthesize abilities and restock recovery items, and Set never goes extinct if you need to refill EP.',
          'An extinct species can leave its fixed room empty. An Ω will not replace a fixed trial wave; look for it as a roaming encounter instead.',
        ],
        routeGuides: [
          {
            title: 'God’s Sanctum — All 4 Altars, Scripted Waves & Spell Rewards',
            badge: '4 Altars',
            summary:
              'Enter each marked door from the Sanctum. Fight the fixed encounters at three successive doors, open the fourth room’s sphere, then take the door behind it to return to the hub. The altars can be cleared in any order.',
            sections: [
              {
                heading: '1. NW Door — Altar of Salvation (Hanging Edge · Flare Lv.1)',
                ordered: true,
                steps: [
                  'Wave 1: 2× Meonekton (weak to all elements; stagger during Eerie Shockwave).',
                  'Wave 2: 8× Gremlin (AoE/Elementa clears rapidly).',
                  'Wave 3: Fight a Chimera (900,000 HP on Normal Day 14). Use Imperil, Curse, and Blizzaga. Its heads absorb their matching elements, Lightning or Wind. Guard Storm of Steel and Helldriver, then take Flare Lv.1 from the sphere.',
                ],
              },
              {
                heading: '2. NE Door — Altar of Judgment (Oerba · Chill Lv.1)',
                ordered: true,
                steps: [
                  'Wave 1: 2× Arcangeli (100k HP D14 each — hardest Trial wave! Equip Preta Hood + Runic Ring on Quiet Guardian, strip Faith via Brave Thief or Defaith, and guard Wings of Judgment + Elementa spam once one falls).',
                  'Wave 2: 5× Goblin. Use area attacks to control the group, or focus one down at a time.',
                  'Wave 3: Cast Lightning spells while the Zomok attacks to stagger it. If you want to cut off its tail, strike it right after Tail Swipe. Pick up Chill Lv.1 when you’re done.',
                ],
              },
              {
                heading: '3. SW Door — Altar of Atonement (Eden · Surge Lv.1)',
                ordered: true,
                steps: [
                  'Wave 1: 1× Sugriva + 3× Wendigo + 3× Neela (focus Sugriva first; Fire hits Wendigo, Ice hits Neela; Aeroga interrupts the pack).',
                  'Wave 2: 2× Ectopudding (bring Ice + Preta Hood against Fira spam).',
                  'Wave 3: 1× Earth Eater. Guard the bite and counter with physical attacks; use Imperil and Beat Down / Jump after the first stagger. Loot Surge Lv.1 beyond the door.',
                ],
              },
              {
                heading: '4. SE Door — Altar of Birth (Valhalla · Tornado Lv.1)',
                ordered: true,
                steps: [
                  'Wave 1: 2× Set (180k HP D14 each; strip Bravery with Brave Thief/Debrave, stagger with physical during attacks).',
                  'Wave 2: 10× Niblet. Use Fire or a wide spell such as Elementa, especially during Glutton.',
                  'Wave 3: 1× Cyclops. Perfect Guard club swings and burst during Rage, when all affinities turn weak. Pick up Tornado Lv.1.',
                ],
              },
            ],
          },
          {
            title: 'After the Trials — Ultima gear and the three Last Ones',
            summary: 'The HP below is Normal difficulty. Day 14 is ×5.0 with the Extra Day; when Day 13 is the Final Day, use ×3.0. The unscaled base is not a live Final Day value.',
            sections: [{
              ordered: true,
              steps: [
                'After the fourth altar, drop into the central room with the statues and climb the steps to the pedestal. Interact there to turn Crimson Blitz and Night Lotus into Ultima Weapon and Ultima Shield.',
                'Arcangeli (30 kills): After Fang leaves and Judgment is complete, return to Judgment’s first encounter room. Hunt the Ω and claim Forsaken Tie. Regular / Ω HP: Day 14 100,000 / 225,000; Day 13 60,000 / 135,000; base 20,000 / 45,000.',
                'Sugriva (30 shared kills with Neela and Wendigo): After Fang leaves and Atonement is complete, return to Atonement’s first encounter room. Hunt the Ω and claim Coldflame Droplet. Regular / Ω HP: Day 14 175,000 / 525,000; Day 13 105,000 / 315,000; base 35,000 / 105,000.',
                'Chimera (15 kills): After all four trials, return to the last large room of Salvation for roaming Chimeras. Kill them until Chimera Ω appears and take Thunderstorm Droplet. Regular / Ω HP: Day 14 900,000 / 4,500,000; Day 13 540,000 / 2,700,000; base 180,000 / 900,000.',
                'Revisit Mog, restore EP and items as needed, and save outside the Door of Creation. Check your three red drops before leaving.',
              ],
            }],
          },
        ],
        checkIds: ['ach-lr-14', 'lo-29', 'lo-30', 'lo-31'],
        missable: true,
      },
      {
        timeWindow: 'No Clock',
        region: 'Final Day',
        id: 'day14-04',
        title: 'Door of Creation and the final boss: Bhunivelze',
        safeTitle: 'Door of Creation and the final boss',
        kind: 'boss',
        details:
          'Save outside the Door of Creation. Once you’ve finished all your errands, step through to fight Bhunivelze. On Normal, the four forms have 600,000, 700,000, 900,000, and 1,050,000 HP. Winning earns A Legend from Times Past. If you earned the Extra Day, watch through the credits for the extra scene. Keep your Game Clear save when prompted.',
        tactics: [
          'Form 1 starts with Doom: you lose if the timer runs out. Use physical attacks and spells right after his attacks to stagger him, then cast Deprotect and Imperil and hit hard.',
          'Form 2: Destroy the three Monad mines before Wings of Destruction sets them off. Use the opposite element from the active Spirit; it absorbs its own element. During Genethliac Hymn, switch to airborne spells and stagger him to force the weaker Falling Star instead of Dancing Mad.',
          'Form 3: Guard the long scythe combos and heal before Hypernova, which briefly blocks the item menu. Once he’s staggered and Dazed, use Overclock and Heavy Slash.',
          'Form 4: Guard when he covers his eyes for Divine Efflux (up to three beams). Block the first Damnatio Memoriae beams so you don’t get launched into the homing Ruin shots. Use Overclock during Heartless Angel’s roughly 15-second cast to push for the 2,000-point stagger. Guard when the camera zooms in on Lightning, and save Deprotect and your strongest attacks until he staggers.',
        ],
        bossQuickCard: {
          weakness: 'Use Deprotect and Imperil in Forms 1–3. Form 4 takes five times normal damage once staggered.',
          resistances: 'Form 2 absorbs the active Spirit’s element. Form 4 reduces damage by 99% until staggered.',
          reward: 'A Game Clear save and a 5% chance of Double Deity (same 5% on New Game+ Bhunivelze+; Beggar’s Beads raise the drop chance).',
          stagger: 'In Form 2, destroy the Monads and attack during Genethliac Hymn. In Form 4, aim for 2,000 stagger points during Heartless Angel.',
          warning: 'Watch for Doom, Dancing Mad, Hypernova, and Elementaga. Heartless Angel leaves Lightning at 1 HP if not blocked.',
        },
        routeGuides: [
          {
            title: 'Three gear setups for Bhunivelze',
            summary: 'Refill EP by fighting Set or bring an Ether. Wear Beggar’s Beads to improve the chance of Double Deity. Use Beat Down to trigger Jump against bosses on the ground. During Genethliac Hymn and Form 4, use Light Slash to get airborne, then switch between spells like Thundara and Aerora. Use the original Equilibrium if you didn’t earn Equilibrium+.',
            sections: [
              { heading: 'Guard / debuff & stagger · Splendid Admiral', steps: ['Chaos’s Revenge + Ultima Shield; Falcon Charm (or Silk Scarf) + Dawn Gauntlets (or Beggar’s Beads for Double Deity).', 'Guard (locked), Blizzara (or Thundara), Deprotect, Imperil.'] },
              { heading: 'Jump stagger / burst · Dragoon', steps: ['Demon Claw spear (88k Ruffian) + Noblesse Veronique; Locket Pendant (or Warrior Hunter’s Mask — avoid -66% HP if still learning blocks) + Enlister’s Gloves.', 'Lancet (locked), Aerora, Beat Down (triggers Jump on ground!), Deshell.'] },
              { heading: 'Finisher & airborne stagger · Equilibrium+', steps: ['Ultima Weapon + Il Nome Della Rosa; Samurai’s Comb + Firewyrm Bracelet.', 'Attack (locked), Light Slash, Heavy Slash, Fira. Launch yourself with Light Slash, then switch between casters before their finales to stay above ground.'] },
            ],
          },
        ],
        checkIds: ['ach-lr-07'],
        linkedEnemyId: 'enemy-bhunivelze',
      },
      {
        timeWindow: 'After beating the game',
        region: 'The Ark',
        id: 'day14-05',
        title: 'New Game+: upgrade gear, finish achievements, or try Hard Mode',
        kind: 'prep',
        details:
          'Load the Game Clear save to start New Game+ (NG+). You go back to Day 1 with your stats, most gear, and Last One records, and can now pay a Forge to improve or downgrade your weapons and shields. Hard Mode also opens, but choose Easy if you only want the six remaining upgrade achievements.',
        tactics: [
          'On your first visit to the Ark, open the cube for Proof of Overcoming Limits. It lets you raise the stat caps from 50,000 HP and 5,000 Strength and Magic to 99,999 HP and 9,999 Strength and Magic.',
          'Visit Zanford at the Oasis Lighthouse. If you beat all 31 Last Ones and Cactair, you can turn in Last One Standing for Bladed Lance. You don’t need Aeronite for this quest.',
          'Upgrade weapons 30 times and shields 30 times at Forges for the four Swordsmith and Shieldsmith achievements. For the two Craftsman achievements, pick up head accessories you already own from their spheres or drops to upgrade them 30 times. Arm accessories don’t count.',
          'Soul Seeds and your sold count start over. Sell 80 seeds for an Elixir or 100 for a Turbo Ether. Finish all 43 PS3 trophies or all 42 Steam, Xbox, or Windows Store achievements to claim Pallas Athena from the Rewards Barter Shop.',
        ],
        routeGuides: [
          {
            title: 'Hard Mode shops and gear',
            summary: 'Hard Mode has 13 shop-only garbs, including Astral Lord (500,000 Gil at the Rare Forge) and Lilitu (200,000 Gil in Cathedral Plaza). The NG+ & Achievements tab lists every shop and price.',
            sections: [{
              steps: [
                'Before the four guards on the Final Day, The Forge and Smelt adds Heaven’s Cloud, Philosopher’s Rod, Immortal Order, Szczerbiec, and Izanami on Hard Mode. A to Zed Resources sells Forge materials on any difficulty in New Game+.',
              ],
            }],
          },
          {
            title: 'New Game+ final boss: Bhunivelze+',
            summary: 'Earn the Extra Day again on a run started from a Game Clear save to face this two-phase boss on Day 14, on any difficulty. You don’t need to enter the Ultimate Lair. If your Final Day is Day 13, you face the original four-form fight. Both fights have a 5% chance of Double Deity before bonuses from Beggar’s Beads.',
            sections: [
              {
                heading: 'How to handle the two phases',
                ordered: true,
                steps: [
                  'Phase 1 has 4,000,000 HP on Normal or 14,000,000 on Hard. In Hymn form, clear the 45,000-HP Monad mines with Blitz before Wings of Destruction and aim for 750 stagger points during Genethliac Hymn. In Blade form, watch for Hypernova and keep your HP high as Holy Blade adds Vigilance, Faith, and Bravery.',
                  'Phase 2 has 5,000,000 HP on Normal or 17,500,000 on Hard. Doom starts at 300 seconds and resets to 150 seconds when recast. Build 2,000 stagger points to clear Doom and open 124.5 seconds to deal damage and land status effects. Spend EP on Overclock during Heartless Angel, then guard when the camera zooms in.',
                ],
              },
              { heading: 'Guard and weaken defenses: Quiet Guardian', steps: ['Equip Femme Fatale, Ultima Shield, Preta Hood, and Runic Ring to block ordinary magic damage. Put Imperil, Deprotect, and Deshell beside the built-in Heavy Guard. Guard the physical parts of mixed attacks.'] },
              { heading: 'Stagger from the air: Equilibrium+', steps: ['Equip Chaos’s Revenge, Noblesse Veronique, Falcon Charm or Silk Scarf, and Dawn Gauntlets. Add Aerora, Thundara, and Light Slash beside the built-in Attack. Save EP for Heartless Angel.'] },
              { heading: 'Clear mines and finish the fight: Soldier of Peace', steps: ['Equip Ultima Weapon, Il Nome Della Rosa, Samurai’s Comb, and Enlister’s Gloves or Beggar’s Beads. Equip Heavy Slash (which becomes Artemis’s Arrows), Blitz, and Fira beside Shadowbind. Use Blitz on Monads and save Artemis’s Arrows for the stagger.'] },
            ],
          },
        ],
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
