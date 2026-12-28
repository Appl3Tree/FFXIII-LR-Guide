import {
  AlertTriangle,
  Bookmark,
  CheckCheck,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Clock,
  Crosshair,
  EyeOff,
  Flame,
  Map as MapIcon,
  ScrollText,
  Swords,
  Trophy,
} from 'lucide-react';
import { useEffect, useId, useMemo, useRef, useState } from 'react';
import { LR_ACHIEVEMENTS } from '../../data/achievements';
import { LR_BESTIARY } from '../../data/bestiary';
import { CANVAS_OF_PRAYERS } from '../../data/canvasOfPrayers';
import { DAYS_WALKTHROUGH } from '../../data/daysWalkthrough';
import {
  LAST_ONES,
  UNIQUE_ONE_SPAWNS,
  type UniqueOneSpawnEntry,
} from '../../data/lastOnesAndLair';
import { getProgressLabel } from '../../data/progressLabels';
import { SIDE_QUESTS } from '../../data/sideQuests';
import { useGuideProgress } from '../../hooks/useGuideProgress';
import { cleanSpoilerText, scrollElementIntoView } from '../../lib/spoiler';
import type {
  CanvasQuestEntry,
  LastOneEntry,
  LrAchievementEntry,
  LrAffinityElement,
  LrBestiaryEntry,
  ScheduleBlockKind,
  SideQuestEntry,
} from '../../types/guide';
import { DayHorizonBanner } from '../svg/DayHorizonBanner';
import { ScheduleMatrixSvg } from '../svg/ScheduleMatrixSvg';
import { LrCheckbox } from '../ui/LrCheckbox';
import { ScratchpadBox } from '../ui/ScratchpadBox';
import { SpoilerText } from '../ui/SpoilerText';
import { handleTabListKeyDown } from './tabListNav';

export interface ScheduleJumpRequest {
  day?: number;
  anchorId?: string;
  nonce: number;
}

interface ScheduleWalkthroughViewProps {
  jumpRequest: ScheduleJumpRequest | null;
}

const KIND_LABELS: Record<ScheduleBlockKind, string> = {
  main: 'Main Quest',
  side: 'Side Quests',
  prep: 'Prep & Shop',
  boss: 'Boss Fight',
  cutoff: 'Hard Cutoff',
  lair: 'Ultimate Lair',
};

const ELEMENTS: readonly LrAffinityElement[] = [
  'Fire',
  'Ice',
  'Lightning',
  'Wind',
  'Physical',
  'Magic',
];

const NUMBER_FMT = new Intl.NumberFormat('en-US');

const GRADE_BADGE: Record<LrAchievementEntry['grade'], string> = {
  Platinum: 'bg-[var(--accent-slate-soft)] border-[var(--accent-brass)] text-[var(--text-primary)]',
  Gold: 'bg-[var(--accent-brass-soft)] border-[var(--border-brass)] text-[var(--accent-brass-strong)]',
  Silver: 'bg-[var(--accent-slate-soft)] border-[var(--border-subtle)] text-[var(--text-secondary)]',
  Bronze: 'bg-[var(--bg-elevated)] border-[var(--border-subtle)] text-[var(--text-secondary)]',
};

// O(1) module-level lookup Maps (loaded inside lazy ScheduleWalkthroughView chunk)
const ENEMY_BY_ID = new Map<string, LrBestiaryEntry>(
  LR_BESTIARY.map((enemy) => [enemy.id, enemy]),
);
const SIDE_QUEST_BY_ID = new Map<string, SideQuestEntry>(
  SIDE_QUESTS.map((sq) => [sq.id, sq]),
);
const CANVAS_BY_ID = new Map<string, CanvasQuestEntry>(
  CANVAS_OF_PRAYERS.map((cop) => [cop.id, cop]),
);
const LAST_ONE_BY_ID = new Map<string, LastOneEntry>(
  LAST_ONES.map((lo) => [lo.id, lo]),
);
const UNIQUE_SPAWN_BY_ID = new Map<string, UniqueOneSpawnEntry>(
  UNIQUE_ONE_SPAWNS.map((uq) => [uq.id, uq]),
);
const ACHIEVEMENT_BY_ID = new Map<string, LrAchievementEntry>(
  LR_ACHIEVEMENTS.map((ach) => [ach.id, ach]),
);
const ALL_DOSSIER_IDS = new Set<string>([
  ...ENEMY_BY_ID.keys(),
  ...SIDE_QUEST_BY_ID.keys(),
  ...CANVAS_BY_ID.keys(),
  ...LAST_ONE_BY_ID.keys(),
  ...UNIQUE_SPAWN_BY_ID.keys(),
  ...ACHIEVEMENT_BY_ID.keys(),
]);

function affinityChipClass(val: string): string {
  const lower = val.toLowerCase();
  if (lower.includes('weak')) {
    return 'bg-[var(--accent-emerald-soft)] border-[var(--accent-emerald)] text-[var(--accent-emerald)]';
  }
  if (lower.includes('absorb') || lower.includes('immune')) {
    return 'bg-[var(--accent-crimson-soft)] border-[var(--border-crimson)] text-[var(--accent-crimson-strong)]';
  }
  if (lower.includes('halv') || lower.includes('resist') || lower.includes('guard')) {
    return 'bg-[var(--accent-slate-soft)] border-[var(--border-subtle)] text-[var(--text-primary)]';
  }
  if (lower.includes('varies') || lower.includes('phase') || lower.includes('shift')) {
    return 'bg-[var(--accent-brass-soft)] border-[var(--border-brass)] text-[var(--accent-brass-strong)]';
  }
  return 'bg-[var(--bg-inset)] border-[var(--border-subtle)] text-[var(--text-secondary)]';
}

interface EnemyHpBreakdown {
  normal: string;
  hard: string;
  omega: string | null;
}

function parseEnemyHpBreakdown(enemy: LrBestiaryEntry): EnemyHpBreakdown {
  const raw = enemy.baseHp;
  const omegaMatch = /Ω:\s*([^)]+)/i.exec(raw);
  const omega = omegaMatch ? omegaMatch[1]!.trim() : null;

  const hardColonMatch = /Hard:\s*([^)]+)/i.exec(raw);
  const hardSuffixMatch = /([\d.,]+\s*[kKmM]?)\s+Hard/i.exec(raw);
  let hard: string | null = hardColonMatch
    ? hardColonMatch[1]!.trim()
    : hardSuffixMatch
      ? hardSuffixMatch[1]!.trim()
      : null;

  if (!hard) {
    if (/dmg\/hit/i.test(raw)) {
      hard = raw;
    } else {
      const leadMatch = /^([\d,]+)(?:\s|$)/.exec(raw);
      if (leadMatch) {
        const numeric = Number(leadMatch[1]!.replace(/,/g, ''));
        if (Number.isFinite(numeric) && numeric > 0) {
          hard = `${NUMBER_FMT.format(Math.round(numeric * 3.5))} (×3.5)`;
        }
      }
    }
  }

  let normal = raw
    .replace(/\s*\(Ω:[^)]+\)/i, '')
    .replace(/\s*Normal\s*\(([^)]+)\)/i, (_, inner: string) => {
      const cleaned = inner
        .replace(/;?\s*Hard:[^;)]+/gi, '')
        .split(/[;/]/)
        .map((part) => part.trim())
        .filter((part) => part.length > 0 && !/\bHard\b/i.test(part));
      return cleaned.length > 0 ? ` (${cleaned.join(' · ')})` : '';
    })
    .trim();
  if (!normal) {
    normal = raw.split(' (')[0]!.replace(/\s+Normal$/i, '').trim();
  }

  return {
    normal,
    hard: hard ?? '×3.5 Normal',
    omega,
  };
}

function AffinityChipStrip({
  affinities,
}: {
  affinities: Record<LrAffinityElement, string>;
}) {
  return (
    <div
      className="grid grid-cols-3 sm:grid-cols-6 gap-1.5"
      aria-label="Elemental and damage affinities"
    >
      {ELEMENTS.map((el) => {
        const val = affinities[el];
        return (
          <div
            key={el}
            className={`px-2 py-1.5 border rounded-[2px] text-center ${affinityChipClass(val)}`}
          >
            <div className="text-[10px] font-clock font-bold uppercase tracking-wider">{el}</div>
            <div className="text-xs font-clock font-bold leading-tight mt-0.5">{val}</div>
          </div>
        );
      })}
    </div>
  );
}

function InlineEnemyIntelCard({
  enemy,
  spoilerSafe,
  onClose,
}: {
  enemy: LrBestiaryEntry;
  spoilerSafe: boolean;
  onClose: () => void;
}) {
  const safeName = enemy.spoilerSafeName ?? cleanSpoilerText(enemy.name, true);
  const hp = parseEnemyHpBreakdown(enemy);
  const hasTelegraphs = Boolean(enemy.bossTelegraphs && enemy.bossTelegraphs.length > 0);

  return (
    <div
      className={`mt-2.5 lr-plate p-3.5 space-y-3 ${
        enemy.isBoss || enemy.isSuperboss ? 'lr-boss-bar' : ''
      }`}
    >
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-1.5">
            <span
              className={`px-2 py-0.5 text-[11px] font-clock font-bold uppercase tracking-wider border ${
                enemy.isSuperboss
                  ? 'bg-[var(--accent-crimson-soft)] border-[var(--border-crimson)] text-[var(--accent-crimson-strong)]'
                  : enemy.isBoss
                    ? 'bg-[var(--accent-brass-soft)] border-[var(--border-brass)] text-[var(--accent-brass-strong)]'
                    : 'bg-[var(--bg-elevated)] border-[var(--border-subtle)] text-[var(--text-secondary)]'
              }`}
            >
              {enemy.category}
            </span>
            <span className="px-2 py-0.5 text-[11px] font-clock font-bold uppercase tracking-wider bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-[var(--text-secondary)]">
              {enemy.region}
            </span>
            <span className="px-2 py-0.5 text-[11px] font-clock font-bold uppercase tracking-wider bg-[var(--bg-inset)] border border-[var(--border-subtle)] text-[var(--text-primary)]">
              {enemy.extinctionCount !== null
                ? `Extinction: ${NUMBER_FMT.format(enemy.extinctionCount)}`
                : enemy.isBoss || enemy.isSuperboss
                  ? 'Boss / Unique'
                  : 'Non-extinguishable'}
            </span>
            {enemy.isNgPlusHard && (
              <span className="px-2 py-0.5 text-[11px] font-clock font-bold uppercase tracking-wider bg-[var(--accent-crimson-soft)] border border-[var(--border-crimson)] text-[var(--accent-crimson-strong)]">
                NG+ / Hard Variant
              </span>
            )}
          </div>
          <h4 className="text-base font-display font-bold text-[var(--text-primary)]">
            <SpoilerText safe={safeName} real={enemy.name} spoilerSafe={spoilerSafe} />
          </h4>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="lr-touch-target inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-clock font-bold uppercase tracking-wider lr-btn-ghost shrink-0"
        >
          <ChevronUp className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Hide</span>
        </button>
      </div>

      {/* Normal / Hard / Omega HP Breakdown */}
      <dl className={`grid gap-2 text-xs ${hp.omega ? 'sm:grid-cols-3' : 'sm:grid-cols-2'}`}>
        <div className="lr-plate-inset px-2.5 py-1.5">
          <dt className="font-clock text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
            Normal HP
          </dt>
          <dd className="font-clock font-bold text-[var(--text-primary)] mt-0.5">{hp.normal}</dd>
        </div>
        <div className="lr-plate-inset px-2.5 py-1.5">
          <dt className="font-clock text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
            Hard HP
          </dt>
          <dd className="font-clock font-bold text-[var(--text-primary)] mt-0.5">{hp.hard}</dd>
        </div>
        {hp.omega && (
          <div className="lr-plate-inset px-2.5 py-1.5">
            <dt className="font-clock text-[10px] font-bold uppercase tracking-wider text-[var(--accent-brass-strong)]">
              Omega (Ω) HP
            </dt>
            <dd className="font-clock font-bold text-[var(--text-primary)] mt-0.5">{hp.omega}</dd>
          </div>
        )}
      </dl>

      {/* 6 Elemental / Damage Affinities */}
      <AffinityChipStrip affinities={enemy.affinities} />

      {/* Stagger Condition */}
      <div className="callout-brass px-3 py-2 text-xs text-[var(--text-primary)] flex items-start gap-2">
        <Crosshair
          className="w-4 h-4 text-[var(--accent-brass-strong)] shrink-0 mt-0.5"
          aria-hidden="true"
        />
        <div>
          <strong className="font-clock uppercase tracking-wider text-[11px] text-[var(--accent-brass-strong)] mr-1.5">
            Stagger:
          </strong>
          <span>{cleanSpoilerText(enemy.staggerCondition, spoilerSafe)}</span>
        </div>
      </div>

      {/* Normal / Hard / Omega Drops */}
      <dl className="grid sm:grid-cols-2 lg:grid-cols-3 gap-2 text-xs">
        <div className="lr-plate-inset p-2.5">
          <dt className="font-clock text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
            Normal Drops
          </dt>
          <dd className="text-[var(--text-primary)] mt-0.5 leading-relaxed">
            {cleanSpoilerText(enemy.normalDrops, spoilerSafe)}
          </dd>
        </div>
        {enemy.hardDrops && (
          <div className="lr-plate-inset p-2.5">
            <dt className="font-clock text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
              Hard Mode Drops
            </dt>
            <dd className="text-[var(--text-primary)] mt-0.5 leading-relaxed">
              {cleanSpoilerText(enemy.hardDrops, spoilerSafe)}
            </dd>
          </div>
        )}
        {enemy.omegaDrop && (
          <div className="lr-plate-inset p-2.5">
            <dt className="font-clock text-[10px] font-bold uppercase tracking-wider text-[var(--accent-brass-strong)]">
              Omega (Ω) Last One Drop
            </dt>
            <dd className="text-[var(--text-primary)] mt-0.5 leading-relaxed">
              {cleanSpoilerText(enemy.omegaDrop, spoilerSafe)}
            </dd>
          </div>
        )}
      </dl>

      {enemy.dayScalingNote && (
        <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
          <strong className="text-[var(--text-primary)]">Day-Scaling &amp; Field Note:</strong>{' '}
          {cleanSpoilerText(enemy.dayScalingNote, spoilerSafe)}
        </p>
      )}

      {hasTelegraphs && (
        <div className="callout-crimson p-3 space-y-1.5">
          <div className="font-clock text-xs font-bold uppercase tracking-wider text-[var(--accent-crimson-strong)]">
            Boss Telegraphs &amp; Phase Tactics
          </div>
          <ul className="space-y-1.5 text-xs text-[var(--text-primary)] list-disc pl-4 leading-relaxed">
            {enemy.bossTelegraphs!.map((note) => (
              <li key={note}>{cleanSpoilerText(note, spoilerSafe)}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

function InlineSideQuestCard({
  sq,
  spoilerSafe,
  onClose,
}: {
  sq: SideQuestEntry;
  spoilerSafe: boolean;
  onClose: () => void;
}) {
  const isMissable = Boolean(sq.missableNote) || sq.tags.includes('missable');

  return (
    <div className="mt-2.5 lr-plate p-3.5 space-y-2.5">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="font-clock text-[11px] font-bold px-2 py-0.5 bg-[var(--bg-elevated)] border border-[var(--border-brass)] text-[var(--accent-brass-strong)]">
              Side Quest #{String(sq.number).padStart(2, '0')}
            </span>
            <span className="px-2 py-0.5 text-[11px] font-clock font-bold uppercase tracking-wider bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-[var(--text-secondary)]">
              {sq.region}
            </span>
            <span className="inline-flex items-center gap-1 px-2 py-0.5 text-[11px] font-clock font-semibold bg-[var(--accent-brass-soft)] text-[var(--accent-brass-strong)]">
              <Clock className="w-3 h-3" aria-hidden="true" />
              <span>{sq.timeWindow}</span>
            </span>
            <span className="px-2 py-0.5 text-[11px] font-clock font-bold text-[var(--text-primary)] bg-[var(--bg-inset)] border border-[var(--border-subtle)]">
              {sq.eradiaReward}
            </span>
            {isMissable && (
              <span className="px-2 py-0.5 text-[11px] font-clock font-bold uppercase tracking-wider bg-[var(--accent-crimson-soft)] border border-[var(--border-crimson)] text-[var(--accent-crimson-strong)]">
                Missable
              </span>
            )}
            {sq.ngPlusOnly && (
              <span className="px-2 py-0.5 text-[11px] font-clock font-bold uppercase tracking-wider bg-[var(--accent-brass-soft)] border border-[var(--border-brass)] text-[var(--accent-brass-strong)]">
                NG+ Turn-In
              </span>
            )}
          </div>
          <h4 className="text-base font-display font-bold text-[var(--text-primary)]">
            {cleanSpoilerText(sq.name, spoilerSafe)}
          </h4>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="lr-touch-target inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-clock font-bold uppercase tracking-wider lr-btn-ghost shrink-0"
        >
          <ChevronUp className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Hide</span>
        </button>
      </div>

      <dl className="grid sm:grid-cols-3 gap-2 text-xs">
        <div className="lr-plate-inset px-2.5 py-1.5">
          <dt className="font-clock text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
            Client
          </dt>
          <dd className="text-[var(--text-primary)] font-medium mt-0.5">
            {cleanSpoilerText(sq.giver, spoilerSafe)}
          </dd>
        </div>
        <div className="lr-plate-inset px-2.5 py-1.5">
          <dt className="font-clock text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
            Availability
          </dt>
          <dd className="text-[var(--text-primary)] font-medium mt-0.5">{sq.availableDays}</dd>
        </div>
        <div className="lr-plate-inset px-2.5 py-1.5">
          <dt className="font-clock text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
            Rewards (Stats &amp; Gil)
          </dt>
          <dd className="text-[var(--text-primary)] font-medium mt-0.5">
            {sq.statReward} · {sq.gilReward}
          </dd>
        </div>
      </dl>

      <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
        <strong className="text-[var(--text-primary)]">Requirements &amp; Notes:</strong>{' '}
        {cleanSpoilerText(sq.summary, spoilerSafe)}
      </p>

      {sq.missableNote && (
        <div className="callout-crimson px-3 py-2 text-xs text-[var(--text-primary)] flex items-start gap-2">
          <AlertTriangle
            className="w-3.5 h-3.5 text-[var(--accent-crimson-strong)] shrink-0 mt-0.5"
            aria-hidden="true"
          />
          <span>
            <strong>Cutoff / Fail Warning:</strong> {cleanSpoilerText(sq.missableNote, spoilerSafe)}
          </span>
        </div>
      )}

      {sq.mutuallyExclusiveWith && (
        <div className="callout-brass px-3 py-2 text-xs text-[var(--text-primary)]">
          <strong>Mutually Exclusive With:</strong>{' '}
          {cleanSpoilerText(sq.mutuallyExclusiveWith, spoilerSafe)}
        </div>
      )}
    </div>
  );
}

function InlineCanvasPrayerCard({
  cop,
  spoilerSafe,
  onClose,
}: {
  cop: CanvasQuestEntry;
  spoilerSafe: boolean;
  onClose: () => void;
}) {
  return (
    <div className="mt-2.5 lr-plate p-3.5 space-y-2.5">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="font-clock text-[11px] font-bold uppercase tracking-wider px-2 py-0.5 bg-[var(--accent-brass-soft)] border border-[var(--border-brass)] text-[var(--accent-brass-strong)]">
              Canvas of Prayers
            </span>
            <span className="px-2 py-0.5 text-[11px] font-clock font-bold uppercase tracking-wider bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-[var(--text-secondary)]">
              {cop.region}
            </span>
            {cop.extinctionWarning && (
              <span className="px-2 py-0.5 text-[11px] font-clock font-bold uppercase tracking-wider bg-[var(--accent-crimson-soft)] border border-[var(--border-crimson)] text-[var(--accent-crimson-strong)]">
                Extinction Risk
              </span>
            )}
          </div>
          <h4 className="text-base font-display font-bold text-[var(--text-primary)]">
            {cleanSpoilerText(cop.name, spoilerSafe)}
          </h4>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="lr-touch-target inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-clock font-bold uppercase tracking-wider lr-btn-ghost shrink-0"
        >
          <ChevronUp className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Hide</span>
        </button>
      </div>

      <dl className="grid sm:grid-cols-3 gap-2 text-xs">
        <div className="lr-plate-inset px-2.5 py-1.5">
          <dt className="font-clock text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
            Client &amp; Availability
          </dt>
          <dd className="text-[var(--text-primary)] font-medium mt-0.5">
            Chocolina (Canvas Board)
            {cop.prerequisite ? ` · ${cleanSpoilerText(cop.prerequisite, spoilerSafe)}` : ''}
          </dd>
        </div>
        <div className="lr-plate-inset px-2.5 py-1.5">
          <dt className="font-clock text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
            Requirements
          </dt>
          <dd className="text-[var(--text-primary)] font-medium mt-0.5">
            {cleanSpoilerText(cop.requirements, spoilerSafe)}
          </dd>
        </div>
        <div className="lr-plate-inset px-2.5 py-1.5">
          <dt className="font-clock text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
            Rewards (Stats &amp; Gil)
          </dt>
          <dd className="text-[var(--text-primary)] font-medium mt-0.5">
            {cop.statReward} · {cop.gilReward}
          </dd>
        </div>
      </dl>

      {cop.specialReward && (
        <p className="text-xs text-[var(--accent-brass-strong)] font-medium">
          <strong>Item / Special Reward:</strong> {cleanSpoilerText(cop.specialReward, spoilerSafe)}
        </p>
      )}

      {cop.extinctionWarning && (
        <div className="callout-crimson px-3 py-2 text-xs text-[var(--text-primary)] flex items-start gap-2">
          <AlertTriangle
            className="w-3.5 h-3.5 text-[var(--accent-crimson-strong)] shrink-0 mt-0.5"
            aria-hidden="true"
          />
          <span>
            <strong>Extinction / Cutoff Warning:</strong>{' '}
            {cleanSpoilerText(cop.extinctionWarning, spoilerSafe)}
          </span>
        </div>
      )}
    </div>
  );
}

function InlineLastOneCard({
  lo,
  spoilerSafe,
  onClose,
}: {
  lo: LastOneEntry;
  spoilerSafe: boolean;
  onClose: () => void;
}) {
  const safeName = lo.spoilerSafeName ?? cleanSpoilerText(lo.omegaName, true);
  const linkedBestiary = lo.bestiaryId ? ENEMY_BY_ID.get(lo.bestiaryId) : undefined;

  return (
    <div className="mt-2.5 lr-plate lr-boss-bar p-3.5 space-y-2.5">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-1.5">
            <span
              className={`inline-flex items-center gap-1 px-2 py-0.5 text-[11px] font-clock font-bold uppercase tracking-wider border ${
                lo.finalDayOnly
                  ? 'bg-[var(--accent-crimson-soft)] border-[var(--border-crimson)] text-[var(--accent-crimson-strong)]'
                  : 'bg-[var(--accent-brass-soft)] border-[var(--border-brass)] text-[var(--accent-brass-strong)]'
              }`}
            >
              <Flame className="w-3 h-3" aria-hidden="true" />
              <span>{lo.lairFloor !== null ? `Lair Floor ${lo.lairFloor}` : 'Final Day Only'}</span>
            </span>
            <span className="px-2 py-0.5 text-[11px] font-clock font-bold uppercase tracking-wider bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-[var(--text-secondary)]">
              {lo.region}
            </span>
            <span className="px-2 py-0.5 text-[11px] font-clock font-bold uppercase tracking-wider bg-[var(--bg-inset)] border border-[var(--border-subtle)] text-[var(--text-primary)]">
              Extinction: {NUMBER_FMT.format(lo.extinctionCount)}
            </span>
          </div>
          <h4 className="text-base font-display font-bold text-[var(--text-primary)]">
            <SpoilerText safe={safeName} real={lo.omegaName} spoilerSafe={spoilerSafe} />
          </h4>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="lr-touch-target inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-clock font-bold uppercase tracking-wider lr-btn-ghost shrink-0"
        >
          <ChevronUp className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Hide</span>
        </button>
      </div>

      <dl className="grid sm:grid-cols-3 gap-2 text-xs">
        <div className="lr-plate-inset px-2.5 py-1.5">
          <dt className="font-clock text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
            Normal → Ω HP
          </dt>
          <dd className="font-clock font-bold text-[var(--text-primary)] mt-0.5">
            {lo.normalHp} → {lo.omegaHp}
          </dd>
        </div>
        <div className="lr-plate-inset px-2.5 py-1.5">
          <dt className="font-clock text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
            Species Pool
          </dt>
          <dd className="text-[var(--text-primary)] font-medium mt-0.5">{lo.species}</dd>
        </div>
        <div className="lr-plate-inset px-2.5 py-1.5">
          <dt className="font-clock text-[10px] font-bold uppercase tracking-wider text-[var(--accent-brass-strong)]">
            Omega (Ω) Drop
          </dt>
          <dd className="text-[var(--text-primary)] font-medium mt-0.5">
            {cleanSpoilerText(lo.omegaDrop, spoilerSafe)}
          </dd>
        </div>
      </dl>

      {linkedBestiary && (
        <>
          <AffinityChipStrip affinities={linkedBestiary.affinities} />
          <div className="callout-brass px-3 py-2 text-xs text-[var(--text-primary)] flex items-start gap-2">
            <Crosshair
              className="w-4 h-4 text-[var(--accent-brass-strong)] shrink-0 mt-0.5"
              aria-hidden="true"
            />
            <div>
              <strong className="font-clock uppercase tracking-wider text-[11px] text-[var(--accent-brass-strong)] mr-1.5">
                Stagger:
              </strong>
              <span>{cleanSpoilerText(linkedBestiary.staggerCondition, spoilerSafe)}</span>
            </div>
          </div>
        </>
      )}

      <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
        <strong className="text-[var(--text-primary)]">Notes:</strong>{' '}
        {cleanSpoilerText(lo.notes, spoilerSafe)}
      </p>
    </div>
  );
}

function InlineUniqueSpawnCard({
  uq,
  spoilerSafe,
  onClose,
}: {
  uq: UniqueOneSpawnEntry;
  spoilerSafe: boolean;
  onClose: () => void;
}) {
  const safeName = uq.spoilerSafeName ?? cleanSpoilerText(uq.name, true);

  return (
    <div className="mt-2.5 lr-plate lr-boss-bar p-3.5 space-y-2.5">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="px-2 py-0.5 text-[11px] font-clock font-bold uppercase tracking-wider bg-[var(--accent-brass-soft)] border border-[var(--border-brass)] text-[var(--accent-brass-strong)]">
              Unique Encounter
            </span>
            <span className="px-2 py-0.5 text-[11px] font-clock font-bold uppercase tracking-wider bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-[var(--text-secondary)]">
              {uq.region}
            </span>
            {uq.requiredForLastOneStanding && (
              <span className="px-2 py-0.5 text-[11px] font-clock font-bold uppercase tracking-wider bg-[var(--accent-crimson-soft)] border border-[var(--border-crimson)] text-[var(--accent-crimson-strong)]">
                Required: Last One Standing
              </span>
            )}
          </div>
          <h4 className="text-base font-display font-bold text-[var(--text-primary)]">
            <SpoilerText safe={safeName} real={uq.name} spoilerSafe={spoilerSafe} />
          </h4>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="lr-touch-target inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-clock font-bold uppercase tracking-wider lr-btn-ghost shrink-0"
        >
          <ChevronUp className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Hide</span>
        </button>
      </div>

      <dl className="grid sm:grid-cols-3 gap-2 text-xs">
        <div className="lr-plate-inset px-2.5 py-1.5">
          <dt className="font-clock text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
            HP
          </dt>
          <dd className="font-clock font-bold text-[var(--text-primary)] mt-0.5">{uq.hp}</dd>
        </div>
        <div className="lr-plate-inset px-2.5 py-1.5">
          <dt className="font-clock text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
            Location &amp; Window
          </dt>
          <dd className="text-[var(--text-primary)] font-medium mt-0.5">
            {cleanSpoilerText(uq.locationAndWindow, spoilerSafe)}
          </dd>
        </div>
        <div className="lr-plate-inset px-2.5 py-1.5">
          <dt className="font-clock text-[10px] font-bold uppercase tracking-wider text-[var(--accent-brass-strong)]">
            Rewards
          </dt>
          <dd className="text-[var(--text-primary)] font-medium mt-0.5">
            {cleanSpoilerText(uq.reward, spoilerSafe)}
          </dd>
        </div>
      </dl>
    </div>
  );
}

function InlineAchievementCard({
  ach,
  spoilerSafe,
  onClose,
}: {
  ach: LrAchievementEntry;
  spoilerSafe: boolean;
  onClose: () => void;
}) {
  const realCond = ach.conditionReal ?? ach.conditionSafe;

  return (
    <div className="mt-2.5 lr-plate p-3.5 space-y-2.5">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-1.5">
            <span
              className={`inline-flex items-center gap-1 px-2 py-0.5 text-[11px] font-clock font-bold uppercase tracking-wider border ${GRADE_BADGE[ach.grade]}`}
            >
              <Trophy className="w-3 h-3" aria-hidden="true" />
              <span>{ach.grade}</span>
            </span>
            {ach.xboxGamerscore && (
              <span className="px-2 py-0.5 text-[11px] font-clock font-bold bg-[var(--accent-brass-soft)] text-[var(--accent-brass-strong)]">
                {ach.xboxGamerscore} G
              </span>
            )}
            <span className="px-2 py-0.5 text-[11px] font-clock font-semibold bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-[var(--text-secondary)]">
              {ach.category}
            </span>
            {ach.requiresNgPlus && (
              <span className="px-2 py-0.5 text-[11px] font-clock font-bold uppercase tracking-wider bg-[var(--accent-brass-soft)] border border-[var(--border-brass)] text-[var(--accent-brass-strong)]">
                NG+ Required
              </span>
            )}
            {ach.isMissable && (
              <span className="px-2 py-0.5 text-[11px] font-clock font-bold uppercase tracking-wider bg-[var(--accent-crimson-soft)] border border-[var(--border-crimson)] text-[var(--accent-crimson-strong)]">
                Missable
              </span>
            )}
          </div>
          <h4 className="text-base font-display font-bold text-[var(--text-primary)]">
            {cleanSpoilerText(ach.name, spoilerSafe)}
          </h4>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="lr-touch-target inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-clock font-bold uppercase tracking-wider lr-btn-ghost shrink-0"
        >
          <ChevronUp className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Hide</span>
        </button>
      </div>

      <p className="text-xs sm:text-sm text-[var(--text-primary)] leading-relaxed">
        <strong>Condition:</strong>{' '}
        <SpoilerText safe={ach.conditionSafe} real={realCond} spoilerSafe={spoilerSafe} />
      </p>

      <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
        <strong className="text-[var(--text-primary)]">Tip:</strong>{' '}
        {cleanSpoilerText(ach.guideTip, spoilerSafe)}
      </p>
    </div>
  );
}

function InlineDossierCard({
  targetId,
  spoilerSafe,
  onClose,
}: {
  targetId: string;
  spoilerSafe: boolean;
  onClose: () => void;
}) {
  const enemy = ENEMY_BY_ID.get(targetId);
  if (enemy) {
    return <InlineEnemyIntelCard enemy={enemy} spoilerSafe={spoilerSafe} onClose={onClose} />;
  }
  const sq = SIDE_QUEST_BY_ID.get(targetId);
  if (sq) {
    return <InlineSideQuestCard sq={sq} spoilerSafe={spoilerSafe} onClose={onClose} />;
  }
  const cop = CANVAS_BY_ID.get(targetId);
  if (cop) {
    return <InlineCanvasPrayerCard cop={cop} spoilerSafe={spoilerSafe} onClose={onClose} />;
  }
  const lo = LAST_ONE_BY_ID.get(targetId);
  if (lo) {
    return <InlineLastOneCard lo={lo} spoilerSafe={spoilerSafe} onClose={onClose} />;
  }
  const uq = UNIQUE_SPAWN_BY_ID.get(targetId);
  if (uq) {
    return <InlineUniqueSpawnCard uq={uq} spoilerSafe={spoilerSafe} onClose={onClose} />;
  }
  const ach = ACHIEVEMENT_BY_ID.get(targetId);
  if (ach) {
    return <InlineAchievementCard ach={ach} spoilerSafe={spoilerSafe} onClose={onClose} />;
  }
  return null;
}

export function ScheduleWalkthroughView({ jumpRequest }: ScheduleWalkthroughViewProps) {
  const { state, isChecked, toggleChecked, setCheckedMany, updatePreferences } =
    useGuideProgress();
  const [showMatrix, setShowMatrix] = useState(false);
  const [openDossiers, setOpenDossiers] = useState<Record<string, true>>({});
  const handledNonceRef = useRef<number | null>(null);
  const dayTabBaseId = useId();
  const dayPanelId = useId();
  const dossierBaseId = useId();
  const dayTabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const toggleDossier = (key: string) => {
    setOpenDossiers((prev) => {
      if (prev[key]) {
        const next = { ...prev };
        delete next[key];
        return next;
      }
      return { ...prev, [key]: true };
    });
  };

  const { spoilerSafe, activeDay, hideCompleted, routeBookmark } = state.preferences;
  const latestRef = useRef({
    activeDay,
    hideCompleted,
    checked: state.checked,
    updatePreferences,
  });
  latestRef.current = {
    activeDay,
    hideCompleted,
    checked: state.checked,
    updatePreferences,
  };

  const dayEntry = useMemo(
    () => DAYS_WALKTHROUGH.find((d) => d.day === activeDay) ?? DAYS_WALKTHROUGH[1]!,
    [activeDay],
  );

  useEffect(() => {
    if (!jumpRequest || handledNonceRef.current === jumpRequest.nonce) return;
    handledNonceRef.current = jumpRequest.nonce;

    const {
      activeDay: currentDay,
      hideCompleted: currentHideCompleted,
      checked: currentChecked,
      updatePreferences: patchPrefs,
    } = latestRef.current;

    const patch: { activeDay?: number; hideCompleted?: boolean } = {};
    if (typeof jumpRequest.day === 'number' && jumpRequest.day !== currentDay) {
      patch.activeDay = jumpRequest.day;
    }
    if (jumpRequest.anchorId && currentHideCompleted && currentChecked[jumpRequest.anchorId]) {
      patch.hideCompleted = false;
    }
    if (patch.activeDay !== undefined || patch.hideCompleted !== undefined) {
      patchPrefs(patch);
    }
    if (jumpRequest.anchorId) {
      const targetId = jumpRequest.anchorId;
      let innerRaf = 0;
      const outerRaf = window.requestAnimationFrame(() => {
        innerRaf = window.requestAnimationFrame(() => {
          scrollElementIntoView(document.getElementById(targetId));
        });
      });
      return () => {
        window.cancelAnimationFrame(outerRaf);
        if (innerRaf) window.cancelAnimationFrame(innerRaf);
      };
    }
  }, [jumpRequest]);

  const blockIds = useMemo(() => dayEntry.blocks.map((b) => b.id), [dayEntry]);
  const doneCount = blockIds.filter((id) => isChecked(id)).length;
  const allDayDone = blockIds.length > 0 && doneCount === blockIds.length;

  const visibleBlocks = hideCompleted
    ? dayEntry.blocks.filter((b) => !isChecked(b.id))
    : dayEntry.blocks;

  const setDay = (nextDay: number) => {
    const clamped = Math.max(0, Math.min(14, nextDay));
    updatePreferences({ activeDay: clamped });
  };

  return (
    <div className="space-y-5">
      {/* Day Selector Strip + Matrix Toggle */}
      <div className="lr-plate p-3.5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={dayEntry.day <= 0}
              onClick={() => setDay(dayEntry.day - 1)}
              aria-label="Previous day"
              className="lr-touch-target inline-flex items-center justify-center w-9 h-9 lr-btn-ghost disabled:opacity-40"
            >
              <ChevronLeft className="w-4 h-4" aria-hidden="true" />
            </button>
            <span className="font-clock text-sm font-bold uppercase tracking-[0.12em] text-[var(--accent-brass-strong)]">
              Day 0 – Day 14 Schedule
            </span>
            <button
              type="button"
              disabled={dayEntry.day >= 14}
              onClick={() => setDay(dayEntry.day + 1)}
              aria-label="Next day"
              className="lr-touch-target inline-flex items-center justify-center w-9 h-9 lr-btn-ghost disabled:opacity-40"
            >
              <ChevronRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              aria-expanded={showMatrix}
              onClick={() => setShowMatrix((prev) => !prev)}
              className={`lr-touch-target inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-clock font-bold uppercase tracking-wider ${
                showMatrix ? 'lr-btn-active' : 'lr-btn-ghost'
              }`}
            >
              <MapIcon className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{showMatrix ? 'Hide Route Matrix' : 'Day 0–14 Matrix'}</span>
            </button>

            <button
              type="button"
              aria-pressed={hideCompleted}
              onClick={() => updatePreferences({ hideCompleted: !hideCompleted })}
              className={`lr-touch-target inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-clock font-bold uppercase tracking-wider ${
                hideCompleted ? 'lr-btn-active' : 'lr-btn-ghost'
              }`}
            >
              <EyeOff className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Hide Completed</span>
            </button>
          </div>
        </div>

        {/* Horizontal Day Buttons */}
        <div
          className="flex items-center gap-1 overflow-x-auto pb-1"
          role="tablist"
          aria-label="Choose walkthrough day"
        >
          {DAYS_WALKTHROUGH.map((d, idx) => {
            const isSelected = d.day === dayEntry.day;
            const dDone = d.blocks.every((b) => isChecked(b.id));
            return (
              <button
                key={d.day}
                ref={(el) => {
                  dayTabRefs.current[idx] = el;
                }}
                id={`${dayTabBaseId}-${d.day}`}
                type="button"
                role="tab"
                tabIndex={isSelected ? 0 : -1}
                aria-selected={isSelected}
                aria-controls={dayPanelId}
                onClick={() => setDay(d.day)}
                onKeyDown={(e) =>
                  handleTabListKeyDown(
                    e,
                    idx,
                    DAYS_WALKTHROUGH.length,
                    (nextIdx) => setDay(DAYS_WALKTHROUGH[nextIdx]!.day),
                    dayTabRefs,
                  )
                }
                className={`lr-touch-target shrink-0 px-2.5 py-1.5 text-xs font-clock font-bold uppercase tracking-wider border rounded-[2px] transition-colors relative ${
                  isSelected
                    ? 'lr-btn-active'
                    : dDone
                      ? 'border-[var(--border-brass)] bg-[var(--accent-brass-soft)] text-[var(--text-primary)]'
                      : 'lr-btn-ghost'
                }`}
              >
                D{d.day}
                {d.cutoffWarning && (
                  <span
                    aria-hidden="true"
                    className="absolute top-0.5 right-0.5 w-1.5 h-1.5 bg-[var(--accent-crimson)]"
                  />
                )}
              </button>
            );
          })}
        </div>

        {showMatrix && (
          <div className="pt-2 border-t border-[var(--border-subtle)]">
            <ScheduleMatrixSvg activeDay={dayEntry.day} />
          </div>
        )}
      </div>

      <div
        id={dayPanelId}
        role="tabpanel"
        aria-labelledby={`${dayTabBaseId}-${dayEntry.day}`}
        className="space-y-5"
      >
      {/* Day Hero Banner */}
      <section
        id={`day-${dayEntry.day}`}
        className="lr-anchor lr-plate lr-boss-bar overflow-hidden"
      >
        <div className="relative h-24 sm:h-28 overflow-hidden">
          <DayHorizonBanner day={dayEntry.day} />
          <div className="absolute inset-x-0 bottom-0 px-4 py-2 bg-gradient-to-t from-[var(--bg-surface)] via-[var(--bg-surface)]/85 to-transparent flex flex-wrap items-center justify-between gap-2">
            <span className="font-clock text-xs font-bold uppercase tracking-[0.16em] text-[var(--accent-brass-strong)]">
              {dayEntry.dayCode} · {dayEntry.regions}
            </span>
            <span className="font-clock text-xs font-bold text-[var(--text-primary)]">
              {doneCount} / {dayEntry.blocks.length} completed
            </span>
          </div>
        </div>

        <div className="p-4 sm:p-5 space-y-3">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <h2 className="text-xl sm:text-2xl font-display font-bold text-[var(--text-primary)]">
              <SpoilerText
                safe={dayEntry.safeTitle}
                real={dayEntry.realTitle}
                spoilerSafe={spoilerSafe}
              />
            </h2>
            <button
              type="button"
              onClick={() => setCheckedMany(blockIds, !allDayDone)}
              className="lr-touch-target inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-clock font-bold uppercase tracking-wider lr-btn-ghost"
            >
              <CheckCheck className="w-3.5 h-3.5 text-[var(--accent-brass-strong)]" aria-hidden="true" />
              <span>{allDayDone ? 'Uncheck Day' : 'Mark Day Complete'}</span>
            </button>
          </div>

          <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
            {cleanSpoilerText(dayEntry.summary, spoilerSafe)}
          </p>

          {dayEntry.cutoffWarning && (
            <div className="callout-crimson p-3 text-xs sm:text-sm text-[var(--text-primary)] flex items-start gap-2">
              <AlertTriangle
                className="w-4 h-4 text-[var(--accent-crimson-strong)] shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <span>{cleanSpoilerText(dayEntry.cutoffWarning, spoilerSafe)}</span>
            </div>
          )}
        </div>
      </section>

      {/* Hourly Schedule Blocks */}
      {visibleBlocks.length === 0 ? (
        <div className="lr-plate-inset p-6 text-center space-y-2">
          <p className="text-sm font-semibold text-[var(--text-primary)]">
            Every block on {dayEntry.dayCode} is checked off.
          </p>
          <button
            type="button"
            onClick={() => updatePreferences({ hideCompleted: false })}
            className="lr-touch-target px-3.5 py-2 text-xs font-clock font-bold uppercase tracking-wider lr-btn-ghost"
          >
            Show Completed Blocks
          </button>
        </div>
      ) : (
        <ol className="space-y-3.5">
          {visibleBlocks.map((block) => {
            const checked = isChecked(block.id);
            const bookmarkKey = `day-${dayEntry.day}:${block.id}`;
            const isBookmarked = routeBookmark === bookmarkKey;
            const safeBlockTitle = block.safeTitle ?? cleanSpoilerText(block.title, true);

            return (
              <li
                key={block.id}
                id={block.id}
                className={`lr-anchor lr-plate-subtle ${
                  block.kind === 'boss' || block.kind === 'cutoff' ? 'lr-boss-bar' : ''
                } ${checked ? 'opacity-80' : ''}`}
              >
                <div className="p-4 space-y-3">
                  {/* Top meta bar */}
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 text-xs font-clock font-bold bg-[var(--accent-brass-soft)] border border-[var(--border-brass)] text-[var(--accent-brass-strong)]">
                        <Clock className="w-3 h-3" aria-hidden="true" />
                        <span>{block.timeWindow}</span>
                      </span>
                      <span className="px-2 py-0.5 text-[11px] font-clock font-bold uppercase tracking-wider bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-[var(--text-secondary)]">
                        {block.region}
                      </span>
                      <span className="px-2 py-0.5 text-[11px] font-clock font-bold uppercase tracking-wider bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-[var(--text-primary)]">
                        {KIND_LABELS[block.kind]}
                      </span>
                      {block.missable && (
                        <span className="px-2 py-0.5 text-[11px] font-clock font-bold uppercase tracking-wider bg-[var(--accent-crimson-soft)] border border-[var(--border-crimson)] text-[var(--accent-crimson-strong)]">
                          Missable
                        </span>
                      )}
                      {block.isNgPlus && (
                        <span className="px-2 py-0.5 text-[11px] font-clock font-bold uppercase tracking-wider bg-[var(--accent-brass-soft)] border border-[var(--border-brass)] text-[var(--accent-brass-strong)]">
                          NG+
                        </span>
                      )}
                    </div>

                    <button
                      type="button"
                      aria-pressed={isBookmarked}
                      onClick={() =>
                        updatePreferences({
                          routeBookmark: isBookmarked ? undefined : bookmarkKey,
                        })
                      }
                      className={`lr-touch-target inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-clock font-bold uppercase tracking-wider ${
                        isBookmarked ? 'lr-btn-active' : 'lr-btn-ghost'
                      }`}
                    >
                      <Bookmark className="w-3 h-3" aria-hidden="true" />
                      <span>{isBookmarked ? 'Bookmarked' : 'Bookmark'}</span>
                    </button>
                  </div>

                  {/* Title + Checkbox (SpoilerText sibling outside <label>) */}
                  <div className="flex items-start gap-2.5">
                    <LrCheckbox
                      id={`chk-${block.id}`}
                      checked={checked}
                      onChange={() => toggleChecked(block.id)}
                      label={null}
                      ariaLabel={`Mark ${safeBlockTitle} complete`}
                    />
                    <h3
                      className={`text-base font-bold text-[var(--text-primary)] leading-snug ${
                        checked ? 'line-through opacity-75' : ''
                      }`}
                    >
                      <SpoilerText
                        safe={safeBlockTitle}
                        real={block.title}
                        spoilerSafe={spoilerSafe}
                      />
                    </h3>
                  </div>

                  {/* Details */}
                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed pl-7">
                    {cleanSpoilerText(block.details, spoilerSafe)}
                  </p>

                  {/* Tactics list */}
                  {block.tactics && block.tactics.length > 0 && (
                    <div className="ml-7 callout-slate p-3 space-y-1.5">
                      <div className="text-[11px] font-clock font-bold uppercase tracking-wider text-[var(--accent-brass-strong)]">
                        Route &amp; Combat Notes
                      </div>
                      <ul className="text-xs text-[var(--text-secondary)] space-y-1 list-disc pl-4">
                        {block.tactics.map((tip) => (
                          <li key={tip}>{cleanSpoilerText(tip, spoilerSafe)}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Inline Collapsible Enemy Intel, Quest Briefings, & Sub-Check Pills */}
                  {(() => {
                    const dedupedCheckIds = Array.from(new Set(block.checkIds ?? []));
                    const checkIdSet = new Set(dedupedCheckIds);
                    const linkedEnemy = block.linkedEnemyId
                      ? ENEMY_BY_ID.get(block.linkedEnemyId)
                      : undefined;
                    const standaloneQuestId =
                      block.linkedQuestId && !checkIdSet.has(block.linkedQuestId)
                        ? block.linkedQuestId
                        : null;
                    const standaloneSq = standaloneQuestId
                      ? SIDE_QUEST_BY_ID.get(standaloneQuestId)
                      : undefined;
                    const standaloneCop = standaloneQuestId
                      ? CANVAS_BY_ID.get(standaloneQuestId)
                      : undefined;

                    const dossierIdSet = new Set<string>();
                    if (linkedEnemy) dossierIdSet.add(linkedEnemy.id);
                    if (standaloneSq) dossierIdSet.add(standaloneSq.id);
                    else if (standaloneCop) dossierIdSet.add(standaloneCop.id);
                    for (const subId of dedupedCheckIds) {
                      if (ALL_DOSSIER_IDS.has(subId)) {
                        dossierIdSet.add(subId);
                      }
                    }
                    const dossierIds = Array.from(dossierIdSet);

                    if (!linkedEnemy && !standaloneSq && !standaloneCop && dedupedCheckIds.length === 0) {
                      return null;
                    }

                    const enemyKey = linkedEnemy ? `${block.id}::${linkedEnemy.id}` : '';
                    const enemyOpen = Boolean(enemyKey && openDossiers[enemyKey]);
                    const enemyPanelId = linkedEnemy
                      ? `${dossierBaseId}-${block.id}-${linkedEnemy.id}`
                      : '';
                    const enemyDisplayName = linkedEnemy
                      ? spoilerSafe
                        ? (linkedEnemy.spoilerSafeName ?? cleanSpoilerText(linkedEnemy.name, true))
                        : linkedEnemy.name
                      : '';
                    const enemyNormalHp = linkedEnemy
                      ? linkedEnemy.baseHp.split(' (')[0]!.replace(/\s+Normal$/i, '').trim()
                      : '';

                    const questId = standaloneSq?.id ?? standaloneCop?.id ?? null;
                    const questKey = questId ? `${block.id}::${questId}` : '';
                    const questOpen = Boolean(questKey && openDossiers[questKey]);
                    const questPanelId = questId ? `${dossierBaseId}-${block.id}-${questId}` : '';
                    const questToggleLabel = standaloneSq
                      ? `Side Quest #${standaloneSq.number}: ${cleanSpoilerText(standaloneSq.name, spoilerSafe)}`
                      : standaloneCop
                        ? `Canvas Prayer: ${cleanSpoilerText(standaloneCop.name, spoilerSafe)}`
                        : '';

                    return (
                      <>
                        <div className="sm:pl-7 pt-1 flex flex-wrap items-center gap-2">
                          {linkedEnemy && (
                            <button
                              type="button"
                              aria-expanded={enemyOpen}
                              aria-controls={enemyPanelId}
                              onClick={() => toggleDossier(enemyKey)}
                              className={`lr-touch-target inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-clock font-bold uppercase tracking-wider ${
                                enemyOpen ? 'lr-btn-active' : 'lr-btn-ghost'
                              }`}
                            >
                              <Swords
                                className={`w-3.5 h-3.5 shrink-0 ${
                                  enemyOpen ? '' : 'text-[var(--accent-crimson-strong)]'
                                }`}
                                aria-hidden="true"
                              />
                              <span>
                                Enemy Intel: {enemyDisplayName} · HP {enemyNormalHp}
                              </span>
                              {enemyOpen ? (
                                <ChevronUp className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                              ) : (
                                <ChevronDown className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                              )}
                            </button>
                          )}

                          {questId && (
                            <button
                              type="button"
                              aria-expanded={questOpen}
                              aria-controls={questPanelId}
                              onClick={() => toggleDossier(questKey)}
                              className={`lr-touch-target inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-clock font-bold uppercase tracking-wider ${
                                questOpen ? 'lr-btn-active' : 'lr-btn-ghost'
                              }`}
                            >
                              <ScrollText
                                className={`w-3.5 h-3.5 shrink-0 ${
                                  questOpen ? '' : 'text-[var(--accent-brass-strong)]'
                                }`}
                                aria-hidden="true"
                              />
                              <span>{questToggleLabel}</span>
                              {questOpen ? (
                                <ChevronUp className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                              ) : (
                                <ChevronDown className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                              )}
                            </button>
                          )}

                          {dedupedCheckIds.map((subId) => {
                            const subChecked = isChecked(subId);
                            const subLabel = getProgressLabel(subId, spoilerSafe);
                            const canExpand = ALL_DOSSIER_IDS.has(subId);
                            const subKey = `${block.id}::${subId}`;
                            const subOpen = Boolean(openDossiers[subKey]);
                            const subPanelId = `${dossierBaseId}-${block.id}-${subId}`;

                            return (
                              <span key={subId} className="inline-flex items-stretch">
                                <button
                                  type="button"
                                  aria-pressed={subChecked}
                                  onClick={() => toggleChecked(subId)}
                                  className={`lr-touch-target inline-flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-clock font-semibold ${
                                    subChecked ? 'lr-btn-active' : 'lr-btn-ghost'
                                  }`}
                                >
                                  <span>{subChecked ? '✓' : '+'}</span>
                                  <span className="truncate max-w-[220px]">{subLabel}</span>
                                </button>
                                {canExpand && (
                                  <button
                                    type="button"
                                    aria-expanded={subOpen}
                                    aria-controls={subPanelId}
                                    aria-label={
                                      subOpen
                                        ? `Hide details for ${subLabel}`
                                        : `Show details for ${subLabel}`
                                    }
                                    title={
                                      subOpen
                                        ? `Hide details for ${subLabel}`
                                        : `Show details for ${subLabel}`
                                    }
                                    onClick={() => toggleDossier(subKey)}
                                    className={`lr-touch-target inline-flex items-center justify-center px-2 py-1 text-[11px] -ml-px ${
                                      subOpen ? 'lr-btn-active' : 'lr-btn-ghost'
                                    }`}
                                  >
                                    {subOpen ? (
                                      <ChevronUp className="w-3.5 h-3.5" aria-hidden="true" />
                                    ) : (
                                      <ChevronDown
                                        className="w-3.5 h-3.5 text-[var(--accent-brass-strong)]"
                                        aria-hidden="true"
                                      />
                                    )}
                                  </button>
                                )}
                              </span>
                            );
                          })}
                        </div>

                        {dossierIds.length > 0 && (
                          <div className="sm:ml-7">
                            {dossierIds.map((targetId) => {
                              const dKey = `${block.id}::${targetId}`;
                              const isOpen = Boolean(openDossiers[dKey]);
                              const panelId = `${dossierBaseId}-${block.id}-${targetId}`;
                              return (
                                <div key={targetId} id={panelId} hidden={!isOpen}>
                                  {isOpen && (
                                    <InlineDossierCard
                                      targetId={targetId}
                                      spoilerSafe={spoilerSafe}
                                      onClose={() => toggleDossier(dKey)}
                                    />
                                  )}
                                </div>
                              );
                            })}
                          </div>
                        )}
                      </>
                    );
                  })()}
                </div>
              </li>
            );
          })}
        </ol>
      )}

      {/* Day Scratchpad */}
      <ScratchpadBox
        noteKey={`day-${dayEntry.day}`}
        label={`${dayEntry.dayCode} Scratchpad`}
        placeholder={`Notes for ${dayEntry.dayCode} — timers, shops, or items to grab...`}
      />
      </div>

      {/* Footer Day Pager */}
      <div className="flex items-center justify-between gap-2 pt-2">
        <button
          type="button"
          disabled={dayEntry.day <= 0}
          onClick={() => setDay(dayEntry.day - 1)}
          className="lr-touch-target inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-clock font-bold uppercase tracking-wider lr-btn-ghost disabled:opacity-40"
        >
          <ChevronLeft className="w-4 h-4" aria-hidden="true" />
          <span>Previous Day</span>
        </button>
        <button
          type="button"
          disabled={dayEntry.day >= 14}
          onClick={() => setDay(dayEntry.day + 1)}
          className="lr-touch-target inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-clock font-bold uppercase tracking-wider lr-btn-ghost disabled:opacity-40"
        >
          <span>Next Day</span>
          <ChevronRight className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
