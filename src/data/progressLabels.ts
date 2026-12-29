import { LR_ACHIEVEMENTS } from './achievements';
import { CANVAS_OF_PRAYERS } from './canvasOfPrayers';
import { DAYS_WALKTHROUGH } from './daysWalkthrough';
import { LR_GARBS } from './gearAndShops';
import { LAST_ONES, UNIQUE_ONE_SPAWNS } from './lastOnesAndLair';
import { ROUTE_CHECK_LABELS } from './routeChecks';
import { SIDE_QUESTS } from './sideQuests';
import { cleanSpoilerText } from '../lib/spoiler';

interface LabelPair {
  safe: string;
  full: string;
}

let labelCache: Map<string, LabelPair> | null = null;

function getLabelMap(): Map<string, LabelPair> {
  if (labelCache) return labelCache;
  const map = new Map<string, LabelPair>();

  for (const day of DAYS_WALKTHROUGH) {
    for (const block of day.blocks) {
      const safeTitle = cleanSpoilerText(block.safeTitle ?? block.title, true);
      const fullTitle = block.title;
      map.set(block.id, {
        safe: `${day.dayCode} · ${safeTitle}`,
        full: `${day.dayCode} · ${fullTitle}`,
      });
    }
  }

  for (const sq of SIDE_QUESTS) {
    const safeName = cleanSpoilerText(sq.name, true);
    map.set(sq.id, {
      safe: `Side Quest #${sq.number}: ${safeName} (${sq.region})`,
      full: `Side Quest #${sq.number}: ${sq.name} (${sq.region})`,
    });
  }

  for (const cop of CANVAS_OF_PRAYERS) {
    const safeName = cleanSpoilerText(cop.name, true);
    map.set(cop.id, {
      safe: `Canvas: ${safeName} (${cop.region})`,
      full: `Canvas: ${cop.name} (${cop.region})`,
    });
  }

  for (const lo of LAST_ONES) {
    const loc = lo.lairFloor !== null ? `Lair F${lo.lairFloor}` : 'Final Day';
    const safeName = cleanSpoilerText(lo.spoilerSafeName ?? lo.omegaName, true);
    map.set(lo.id, {
      safe: `Last One: ${safeName} (${loc})`,
      full: `Last One: ${lo.omegaName} (${loc})`,
    });
  }

  for (const uq of UNIQUE_ONE_SPAWNS) {
    const safeName = cleanSpoilerText(uq.spoilerSafeName ?? uq.name, true);
    map.set(uq.id, {
      safe: `Unique Encounter: ${safeName} (${uq.region})`,
      full: `Unique Encounter: ${uq.name} (${uq.region})`,
    });
  }

  for (const ach of LR_ACHIEVEMENTS) {
    const safeName = cleanSpoilerText(ach.name, true);
    map.set(ach.id, {
      safe: `Achievement: ${safeName} (${ach.grade})`,
      full: `Achievement: ${ach.name} (${ach.grade})`,
    });
  }

  for (const garb of LR_GARBS) {
    const safeName = cleanSpoilerText(garb.name, true);
    map.set(garb.id, {
      safe: `Garb: ${safeName}`,
      full: `Garb: ${garb.name}`,
    });
  }

  for (const [id, rawLabel] of Object.entries(ROUTE_CHECK_LABELS)) {
    map.set(id, {
      safe: cleanSpoilerText(rawLabel, true),
      full: rawLabel,
    });
  }

  labelCache = map;
  return map;
}

/**
 * Returns a human-readable, spoiler-safe-aware label for any tracked progress key
 * (used by SyncConflictModal, ScheduleWalkthroughView, and progress summaries).
 */
export function getProgressLabel(id: string, spoilerSafe: boolean = true): string {
  const entry = getLabelMap().get(id);
  if (entry) return spoilerSafe ? entry.safe : entry.full;
  return cleanSpoilerText(id, spoilerSafe);
}
