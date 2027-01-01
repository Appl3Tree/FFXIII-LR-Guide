import { LR_ACHIEVEMENTS } from '../data/achievements';
import {
  LR_BESTIARY,
  SLAUGHTERHOUSE_ARENA_VARIANTS,
  STORY_SCRIPTED_VARIANTS,
} from '../data/bestiary';
import { CANVAS_OF_PRAYERS } from '../data/canvasOfPrayers';
import { DAYS_WALKTHROUGH } from '../data/daysWalkthrough';
import {
  LR_ABILITIES_GUIDE,
  LR_ACCESSORIES,
  LR_GARBS,
  LR_ITEMS,
  LR_SHIELDS,
  LR_SHOPS,
  LR_WEAPONS,
} from '../data/gearAndShops';
import { LAST_ONES, ULTIMATE_LAIR_FLOORS } from '../data/lastOnesAndLair';
import { SIDE_QUESTS } from '../data/sideQuests';
import { TREASURE_SPHERES } from '../data/treasureSpheres';
import type { SearchResultItem, WalkthroughRouteGuide } from '../types/guide';
import { cleanSpoilerText } from './spoiler';

function flattenRouteGuides(guides?: WalkthroughRouteGuide[]): string {
  if (!guides || guides.length === 0) return '';
  return guides
    .map((g) => {
      const secText = g.sections
        .map((s) => `${s.heading ?? ''} ${s.steps.join(' ')}`)
        .join(' ');
      return `${g.title} ${g.badge ?? ''} ${g.summary ?? ''} ${secText}`;
    })
    .join(' ');
}

function foldSearch(value: string): string {
  return value
    .normalize('NFKD')
    .replace(/\p{M}/gu, '')
    .replace(/[‘’]/g, "'")
    .replace(/[‐‑–—]/g, '-')
    .replace(/Ω/g, 'omega')
    .toLowerCase();
}

export function buildSearchIndex(spoilerSafe: boolean): SearchResultItem[] {
  const items: SearchResultItem[] = [];

  function makeItem(base: Omit<SearchResultItem, 'titleLower'>): SearchResultItem {
    // Redact assembled text so every interpolated field is covered before display or indexing.
    const title = cleanSpoilerText(base.title, spoilerSafe);
    return {
      ...base,
      title,
      titleLower: foldSearch(title),
      subtitle: cleanSpoilerText(base.subtitle, spoilerSafe),
      keywords: foldSearch(cleanSpoilerText(base.keywords, spoilerSafe)),
    };
  }

  // 1. All 15 Days & 50 Schedule Blocks
  for (const day of DAYS_WALKTHROUGH) {
    const dayTitle = spoilerSafe ? day.safeTitle : day.realTitle;
    const { regions, summary, cutoffWarning } = day;

    items.push(
      makeItem({
        id: `day-${String(day.day).padStart(2, '0')}`,
        kind: 'day',
        title: `${day.dayCode}: ${dayTitle}`,
        subtitle: `${regions} — ${summary}`,
        isMissable: Boolean(day.cutoffWarning),
        targetView: 'schedule',
        targetDay: day.day,
        targetAnchorId: `day-${day.day}`,
        keywords: `schedule walkthrough ${day.dayCode} day ${day.day} ${dayTitle} ${regions} ${summary} ${cutoffWarning ?? ''}`,
      }),
    );

    for (const block of day.blocks) {
      const blockTitle = spoilerSafe ? block.safeTitle ?? block.title : block.title;
      const { details } = block;
      const tactics = block.tactics?.join(' ') ?? '';
      const guideText = flattenRouteGuides(block.routeGuides);
      const quickCardText = block.bossQuickCard
        ? `${block.bossQuickCard.weakness} ${block.bossQuickCard.resistances} ${block.bossQuickCard.reward} ${block.bossQuickCard.stagger} ${block.bossQuickCard.warning}`
        : '';

      items.push(
        makeItem({
          id: `blk-${block.id}`,
          kind: 'block',
          title: blockTitle,
          subtitle: `${day.dayCode} (${block.timeWindow}) · ${block.region} — ${details}`,
          region: block.region,
          isMissable: block.missable,
          isNgPlus: block.isNgPlus,
          targetView: 'schedule',
          targetDay: day.day,
          targetAnchorId: block.id,
          keywords: `schedule ${day.dayCode} ${block.timeWindow} ${block.region} ${block.kind} ${blockTitle} ${details} ${tactics} ${guideText} ${quickCardText}`,
        }),
      );
    }
  }

  // 2. All 66 Side Quests
  for (const sq of SIDE_QUESTS) {
    const { name, giver, summary, missableNote, mutuallyExclusiveWith } = sq;
    const guideText = flattenRouteGuides(sq.routeGuides);

    items.push(
      makeItem({
        id: `sq-${sq.id}`,
        kind: 'sidequest',
        title: `#${String(sq.number).padStart(2, '0')} ${name}`,
        subtitle: `${sq.region} · ${sq.timeWindow} · ${sq.eradiaReward} — ${summary}`,
        region: sq.region,
        isMissable: sq.tags.includes('missable') || Boolean(sq.missableNote),
        isNgPlus: sq.ngPlusOnly || sq.tags.includes('ng-plus'),
        targetView: 'sidequests',
        targetAnchorId: sq.id,
        keywords: `side quest sidequest ${sq.number} ${name} ${sq.region} ${giver} ${sq.timeWindow} ${sq.availableDays} ${sq.eradiaReward} ${sq.statReward} ${sq.gilReward} ${summary} ${missableNote ?? ''} ${mutuallyExclusiveWith ?? ''} ${guideText}`,
      }),
    );
  }

  // 3. All 83 Canvas of Prayers
  for (const cop of CANVAS_OF_PRAYERS) {
    const { name, requirements, specialReward, prerequisite, extinctionWarning } = cop;

    items.push(
      makeItem({
        id: `cop-${cop.id}`,
        kind: 'canvas',
        title: name,
        subtitle: `Canvas of Prayers (${cop.region}) · ${requirements}${specialReward ? ` · ${specialReward}` : ''}`,
        region: cop.region,
        isMissable: cop.tags.includes('missable') || Boolean(cop.extinctionWarning),
        targetView: 'canvas',
        targetAnchorId: cop.id,
        keywords: `canvas of prayers chocolina prayer ${name} ${cop.region} ${requirements} ${cop.statReward} ${cop.gilReward} ${specialReward ?? ''} ${prerequisite ?? ''} ${extinctionWarning ?? ''}`,
      }),
    );
  }

  // 4. All 31 Last Ones & 33 Ultimate Lair Floors
  for (const lo of LAST_ONES) {
    const displayName = spoilerSafe ? lo.spoilerSafeName ?? lo.omegaName : lo.omegaName;
    const { species, omegaDrop, notes } = lo;
    const loc = lo.lairFloor !== null ? `Ultimate Lair Floor ${lo.lairFloor}` : 'Final Day Exclusive';

    items.push(
      makeItem({
        id: `lo-${lo.id}`,
        kind: 'lastone',
        title: displayName,
        subtitle: `${loc} · Extinction: ${lo.extinctionCount} · Ω HP ${lo.omegaHp} · ${omegaDrop}`,
        region: lo.region,
        isMissable: Boolean(lo.finalDayOnly),
        targetView: 'lastones',
        targetAnchorId: lo.id,
        keywords: `last one omega extinction ${displayName} ${species} ${lo.region} ${loc} ${omegaDrop} ${notes}`,
      }),
    );
  }

  for (const floor of ULTIMATE_LAIR_FLOORS) {
    const encounter = spoilerSafe ? floor.spoilerSafeName ?? floor.encounterName : floor.encounterName;
    const { reward, skipNote } = floor;
    const floorTag = `Floor ${floor.floor}`;

    items.push(
      makeItem({
        id: `lair-floor-${String(floor.floor).padStart(2, '0')}`,
        kind: 'lastone',
        title: `Ultimate Lair ${floorTag}: ${encounter}`,
        subtitle: `${floor.kind === 'treasure' ? 'Treasure Room' : floor.kind === 'superboss' ? 'Superboss' : 'Last One'} · ${reward}`,
        region: 'Dead Dunes',
        targetView: 'lastones',
        targetAnchorId: floor.linkedLastOneId ?? `lair-floor-${floor.floor}`,
        keywords: `ultimate lair day 13 extra day ${floorTag} f${floor.floor} ${encounter} ${reward} ${skipNote ?? ''}`,
      }),
    );
  }

  // 5. Complete Bestiary (all 58 entries + Slaughterhouse/story variant keywords)
  const arenaAliasesByBase = new Map<string, string>();
  for (const v of SLAUGHTERHOUSE_ARENA_VARIANTS) {
    const prev = arenaAliasesByBase.get(v.baseEnemyId) ?? '';
    arenaAliasesByBase.set(
      v.baseEnemyId,
      `${prev} slaughterhouse arena ${v.arenaName} ${v.scheduleLabel ?? ''} ${v.scheduleAndQuests} ${v.reward}`,
    );
  }
  for (const s of STORY_SCRIPTED_VARIANTS) {
    const prev = arenaAliasesByBase.get(s.baseEnemyId) ?? '';
    arenaAliasesByBase.set(
      s.baseEnemyId,
      `${prev} ${s.name} ${s.encounter} ${s.differences}`,
    );
  }

  for (const enemy of LR_BESTIARY) {
    const displayName = spoilerSafe ? enemy.spoilerSafeName ?? enemy.name : enemy.name;
    const { staggerCondition, normalDrops, hardDrops, omegaDrop, dayScalingNote } = enemy;
    const telegraphs = enemy.bossTelegraphs?.join(' ') ?? '';
    const weakList = Object.entries(enemy.affinities)
      .filter(([, v]) => v === 'Weak')
      .map(([el]) => `${el} weak`)
      .join(' ');
    const aliasText = arenaAliasesByBase.get(enemy.id) ?? '';

    items.push(
      makeItem({
        id: `bst-${enemy.id}`,
        kind: 'enemy',
        title: displayName,
        subtitle: `${enemy.category} · ${enemy.region} · HP ${enemy.baseHp} — ${staggerCondition}`,
        region: enemy.region,
        isNgPlus: enemy.isNgPlusHard,
        targetView: 'bestiary',
        targetAnchorId: enemy.id,
        keywords: `bestiary enemy monster ${enemy.isSuperboss ? 'superboss ' : ''}${enemy.isBoss ? 'boss ' : ''}${displayName} ${enemy.category} ${enemy.region} ${enemy.baseHp} ${weakList} ${staggerCondition} ${normalDrops} ${hardDrops ?? ''} ${omegaDrop ?? ''} ${telegraphs} ${dayScalingNote ?? ''} ${aliasText}`,
      }),
    );
  }

  // 6. All 92 Garbs
  for (const garb of LR_GARBS) {
    const { name, source, notes } = garb;
    const locked = garb.lockedAbilities.join(', ');
    const autos = garb.autoAbilities.join(', ');
    const pcLabel = garb.pcIncluded ? 'PC included' : 'Console only omitted on PC';

    items.push(
      makeItem({
        id: `grb-${garb.id}`,
        kind: 'garb',
        title: name,
        subtitle: `Garb (+${garb.maxAtb} ATB / ${garb.initialAtbPct}%)${locked ? ` · ${locked}` : ''} · ${source}`,
        region: garb.region,
        isMissable: garb.tags.includes('missable'),
        isNgPlus: garb.ngPlusOrHard || garb.tags.includes('ng-plus'),
        targetView: 'gear',
        targetAnchorId: garb.id,
        keywords: `garb schema outfit costume ${name} ${locked} ${autos} ${source} ${garb.region ?? ''} ${garb.price ?? ''} ${garb.availability} ${pcLabel} ${notes ?? ''}`,
      }),
    );
  }

  // 7. All Weapons
  for (const wpn of LR_WEAPONS) {
    const { name, autoAbility: ability, source, notes } = wpn;
    const drops = wpn.droppedBy?.map((d) => `${d.enemyName} ${d.condition ?? ''}`).join(' ') ?? '';

    items.push(
      makeItem({
        id: `wpn-${wpn.id}`,
        kind: 'weapon',
        title: name,
        subtitle: `Weapon · STR ${wpn.strength} / MAG ${wpn.magic}${ability !== 'None' ? ` · ${ability}` : ''} · ${source}`,
        region: wpn.region,
        isMissable: wpn.tags.includes('missable'),
        isNgPlus: wpn.availability === 'hard-mode' || wpn.availability === 'ng-plus',
        targetView: 'gear',
        targetAnchorId: wpn.id,
        keywords: `weapon sword katana staff rapier spear dual blade forge ${name} ${ability} ${source} ${wpn.price ?? ''} ${wpn.ngPlusUpgradeCap ?? ''} ${drops} ${notes ?? ''}`,
      }),
    );
  }

  // 8. All Shields
  for (const shd of LR_SHIELDS) {
    const { name, autoAbility: ability, source, notes } = shd;

    items.push(
      makeItem({
        id: `shd-${shd.id}`,
        kind: 'shield',
        title: name,
        subtitle: `Shield · HP ${shd.maxHp} / ATB ${shd.atbSpeed} / Guard ${shd.guardDefense}${ability !== 'None' ? ` · ${ability}` : ''}`,
        region: shd.region,
        isMissable: shd.tags.includes('missable'),
        isNgPlus: shd.availability === 'hard-mode' || shd.availability === 'ng-plus',
        targetView: 'gear',
        targetAnchorId: shd.id,
        keywords: `shield gauntlet guard forge ${name} ${ability} ${source} ${shd.price ?? ''} ${shd.ngPlusUpgradeCap ?? ''} ${notes ?? ''}`,
      }),
    );
  }

  // 9. All Accessories (Head chains + Armbands)
  for (const acc of LR_ACCESSORIES) {
    const { name, effect, upgradedEffect, source, notes } = acc;
    const drops = acc.droppedBy?.map((d) => `${d.enemyName} ${d.condition ?? ''}`).join(' ') ?? '';

    items.push(
      makeItem({
        id: `acc-${acc.id}`,
        kind: 'accessory',
        title: name,
        subtitle: `${acc.slot} Accessory · ${effect}${upgradedEffect ? ` (${upgradedEffect})` : ''}`,
        region: acc.region,
        isMissable: acc.tags.includes('missable'),
        isNgPlus: Boolean(acc.isNgPlusTier),
        targetView: 'gear',
        targetAnchorId: acc.id,
        keywords: `accessory ${acc.slot.toLowerCase()} ${name} ${effect} ${upgradedEffect ?? ''} ${source} ${drops} ${notes ?? ''}`,
      }),
    );
  }

  // 10. All Items & Upgrade Materials
  for (const item of LR_ITEMS) {
    const { name, effect, source, notes } = item;
    const drops = item.droppedBy?.map((d) => `${d.enemyName} ${d.condition ?? ''}`).join(' ') ?? '';

    items.push(
      makeItem({
        id: `itm-${item.id}`,
        kind: 'item',
        title: name,
        subtitle: `${item.category} · ${effect}`,
        targetView: 'gear',
        targetAnchorId: item.id,
        keywords: `item ${item.category} forge upgrade material ${name} ${effect} ${source} ${item.price ?? ''} ${drops} ${notes ?? ''}`,
      }),
    );
  }

  // 11. All Shops & Forge Rules
  for (const shop of LR_SHOPS) {
    const { name, location, dayScalingNote, ngPlusNote } = shop;
    const stock = shop.notableStock.join(' ');

    items.push(
      makeItem({
        id: `shp-${shop.id}`,
        kind: 'shop',
        title: name,
        subtitle: `${shop.kind} (${shop.region}) · ${location} — ${dayScalingNote}`,
        region: shop.region,
        targetView: 'gear',
        targetAnchorId: shop.id,
        keywords: `shop store merchant ${shop.kind} ${name} ${shop.region} ${location} ${dayScalingNote} ${stock} ${ngPlusNote ?? ''}`,
      }),
    );
  }

  // 11b. Core Abilities & Sorcery Synthesis Guide
  for (const ability of LR_ABILITIES_GUIDE) {
    const { name, category, rankCapNote, dropSources, synthesisPassives, tacticalUse } = ability;
    const searchId = ability.id.startsWith('abl-') ? ability.id : `abl-${ability.id}`;

    items.push(
      makeItem({
        id: searchId,
        kind: 'item',
        title: name,
        subtitle: `Ability (${category}) · ${tacticalUse}`,
        targetView: 'gear',
        targetAnchorId: ability.id,
        keywords: `ability sorcery synthesis passive ${category} ${name} ${rankCapNote} ${dropSources} ${synthesisPassives} ${tacticalUse}`,
      }),
    );
  }

  // 11c. Regional Field Treasure Spheres & NG+ Upgrade Atlas (123 spheres)
  for (const sphere of TREASURE_SPHERES) {
    const mappedRegion =
      sphere.region === 'Ultimate Lair' ? 'Dead Dunes' : sphere.region;
    items.push(
      makeItem({
        id: `sph-${sphere.id}`,
        kind: 'sphere',
        title: `${sphere.itemName} (Treasure Sphere)`,
        subtitle: `${sphere.region} · ${sphere.subArea}${sphere.lockOrCost ? ` · ${sphere.lockOrCost}` : ''} — ${sphere.locationDetail}`,
        region: mappedRegion,
        isNgPlus: sphere.kind === 'head-accessory',
        targetView: 'gear',
        targetAnchorId: sphere.id,
        keywords: `treasure sphere chest field ${sphere.region} ${sphere.subArea} ${sphere.itemName} ${sphere.itemEffect ?? ''} ${sphere.locationDetail} ${sphere.ngPlusOutcome} ${sphere.lockOrCost ?? ''} ${sphere.accessAndCutoff}`,
      }),
    );
  }

  // 12. All 43 Achievements / Trophies
  for (const ach of LR_ACHIEVEMENTS) {
    const { name, guideTip } = ach;
    const desc = spoilerSafe ? ach.conditionSafe : ach.conditionReal ?? ach.conditionSafe;

    items.push(
      makeItem({
        id: `ach-${ach.id}`,
        kind: 'achievement',
        title: name,
        subtitle: `${ach.grade}${ach.xboxGamerscore ? ` (${ach.xboxGamerscore}G)` : ''} · ${desc}`,
        isMissable: ach.isMissable,
        isNgPlus: ach.requiresNgPlus,
        targetView: 'trophies',
        targetAnchorId: ach.id,
        keywords: `achievement trophy ${ach.grade} ${ach.category} ${name} ${desc} ${guideTip}`,
      }),
    );
  }

  return items;
}

const cachedIndexes: [SearchResultItem[]?, SearchResultItem[]?] = [];

export function getSearchIndex(spoilerSafe: boolean): SearchResultItem[] {
  const slot = spoilerSafe ? 0 : 1;
  return (cachedIndexes[slot] ??= buildSearchIndex(spoilerSafe));
}

export function runSearch(
  query: string,
  index: SearchResultItem[],
  limit = 24,
): SearchResultItem[] {
  const q = foldSearch(query.trim().slice(0, 120));
  if (!q) {
    return index.filter((item) => item.kind === 'day').slice(0, limit);
  }

  const tokens = Array.from(new Set(q.split(/\s+/).filter(Boolean))).slice(0, 8);
  const scored: { item: SearchResultItem; score: number }[] = [];

  for (const item of index) {
    let score = 0;
    if (item.titleLower === q) score += 140;
    else if (item.titleLower.startsWith(q)) score += 95;
    else if (item.titleLower.includes(q)) score += 60;
    else if (item.keywords.includes(q)) score += 32;

    let allMatch = true;
    for (const tok of tokens) {
      if (item.titleLower.includes(tok)) score += 20;
      else if (item.keywords.includes(tok)) score += 10;
      else allMatch = false;
    }

    if (allMatch && tokens.length > 1) score += 30;
    if (score > 0) {
      // Slight tie-breaker so primary catalog entries outrank generic Lair floor duplicates or broad item rows.
      const kindAdjustment =
        item.kind === 'item' && !item.id.startsWith('abl-')
          ? -10
          : item.id.startsWith('lair-floor-')
            ? -8
            : item.kind === 'garb' ||
                item.kind === 'enemy' ||
                item.kind === 'sidequest' ||
                item.kind === 'canvas' ||
                item.kind === 'achievement' ||
                item.kind === 'shop' ||
                item.id.startsWith('abl-')
              ? 4
              : 0;
      scored.push({ item, score: score + kindAdjustment });
    }
  }

  scored.sort((a, b) => b.score - a.score || a.item.title.localeCompare(b.item.title));
  return scored.slice(0, limit).map((entry) => entry.item);
}
