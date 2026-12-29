import { AlertTriangle, ArrowRight, Bookmark, Check } from 'lucide-react';
import { type ComponentType, useId, useMemo, useRef, useState } from 'react';
import {
  BESTIARY_TOTAL_COUNT,
  CHRONOSTASIS_AND_DIFFICULTY_GUIDE,
  DAY_META,
} from '../../data/dayMeta';
import { getPlaystyleSummary, isScheduleTarget } from '../../data/companionProgress';
import { usePlaystyle } from '../../hooks/useCompanion';
import { useGuideProgress } from '../../hooks/useGuideProgress';
import { getDayRoman } from '../../lib/clockwork';
import { PLAYSTYLES } from '../../lib/companionStorage';
import { cleanSpoilerText } from '../../lib/spoiler';
import { parseRouteBookmark } from '../../lib/storage';
import type { ActiveView, GuidePlatform } from '../../types/guide';
import { DayHorizonBanner } from '../svg/DayHorizonBanner';
import { GameEmblem } from '../ui/GameEmblem';
import {
  CanvasParchmentIcon,
  ChronostasisBoltIcon,
  DoomsdayClockIcon,
  type GameIconProps,
  HardModeCrownIcon,
  LastOneSkullCrystalIcon,
  LibraEyeIcon,
  SchemaGarbIcon,
  SoulSeedOrbIcon,
} from '../ui/GameIcons';
import { PlaystyleSelector } from '../ui/PlaystyleSelector';
import { RecoveryBadges } from '../ui/RecoveryBadges';
import { ScratchpadBox } from '../ui/ScratchpadBox';
import { SpoilerText } from '../ui/SpoilerText';
import { handleTabListKeyDown } from './tabListNav';

interface CutoffAlert {
  id: string;
  tag: string;
  title: string;
  detail: string;
  actionLabel: string;
  targetView: ActiveView;
  targetDay?: number;
  targetAnchorId?: string;
}

const CRITICAL_CUTOFFS: readonly CutoffAlert[] = [
  {
    id: 'cutoff-day1-whither-faith',
    tag: 'DAY 1 · 23:45 HARD FAIL',
    title: 'Whither Faith (MQ 1-1)',
    detail:
      'Auto-starts upon reaching Luxerion North Station Plaza. Gather at least 7 of 13 clues and report to the Inquisitor before 23:45 to avoid a permanent fail and unlock Chronostasis.',
    actionLabel: 'Open Day 1',
    targetView: 'schedule',
    targetDay: 1,
    targetAnchorId: 'day01-01',
  },
  {
    id: 'cutoff-day1-holmes',
    tag: 'DAY 1 · 06:00 EXPIRY',
    title: 'Where Are You, Holmes?',
    detail:
      'Day 1 exclusive Side Quest in North Station Plaza. Escort Holmes back to Thornton before 06:00 or the quest vanishes for the rest of the playthrough.',
    actionLabel: 'View Quest #02',
    targetView: 'sidequests',
    targetAnchorId: 'sq-02',
  },
  {
    id: 'cutoff-avid-reader-sinless',
    tag: 'MUTUAL EXCLUSION',
    title: 'The Avid Reader ↔ To Save the Sinless',
    detail:
      'Completing The Avid Reader locks out To Save the Sinless. Intentionally read the journal to fail The Avid Reader if you want To Save the Sinless on this run (max 64 quests NG1 / 65 NG+).',
    actionLabel: 'Inspect Both',
    targetView: 'sidequests',
    targetAnchorId: 'sq-13',
  },
  {
    id: 'cutoff-day4-fireworks',
    tag: 'DAY 4 · 00:30 CUTOFF',
    title: 'Yusnaan Fireworks Missables (MQ 2-2)',
    detail:
      'Clear Fireworks in a Bottle and all pre-show Yusnaan errands before the 00:30 patron fireworks cutoff during MQ 2-2.',
    actionLabel: 'Open Day 4',
    targetView: 'schedule',
    targetDay: 4,
    targetAnchorId: 'day04-03',
  },
  {
    id: 'cutoff-day6-boss-tier',
    tag: 'DAY 6 / DAY 7 TIER SHIFT',
    title: 'Beat Main Bosses Before +/++ Upgrades',
    detail:
      'Luxerion, Yusnaan, and Dead Dunes main bosses upgrade to much stronger +/++ forms from Day 6/7/10 onward. Following the Day 3–6 schedule beats all three at Tier 1.',
    actionLabel: 'Open Day 6',
    targetView: 'schedule',
    targetDay: 6,
    targetAnchorId: 'day06-02',
  },
  {
    id: 'cutoff-day12-extra-day',
    tag: 'DAY 12 · 06:00 POINT OF NO RETURN',
    title: 'Extra Day (Day 13) Unlock & Canvas Drop Check',
    detail:
      'Complete all 5 Main Quests + 45–50+ Side Quests before 06:00 after Day 12 to unlock the Day 13 Extra Day & Ultimate Lair. Finish Canvas drop farming before killing species Last Ones!',
    actionLabel: 'Open Day 12',
    targetView: 'schedule',
    targetDay: 12,
    targetAnchorId: 'day12-03',
  },
];

const CUTOFF_IDS = CRITICAL_CUTOFFS.map((c) => c.id);

const PLATFORM_INFO: Record<
  GuidePlatform,
  { label: string; achievements: string; garbs: string; note: string }
> = {
  steam: {
    label: 'Steam (PC)',
    achievements: '42 Achievements',
    garbs: '90 Stock PC Garbs',
    note: 'Includes bundled DLC (including Tomb Raider) & save bonuses; omits only Midgar’s Flower Girl & Siegfried. 0 Hard Mode achievements.',
  },
  'win-store': {
    label: 'Windows Store (PC)',
    achievements: '42 Achievements · 1,000 G',
    garbs: '90 Stock PC Garbs',
    note: 'Shares PC DLC bundle (90 garbs) and 1,000 Gamerscore list. All 42 unlockable on Easy Mode.',
  },
  ps3: {
    label: 'PlayStation 3',
    achievements: '43 Trophies (incl. Platinum)',
    garbs: '92 Total Garbs',
    note: 'Includes Eternal Light Platinum trophy plus all 92 garbs (19 DLC/save bonus outfits). 0 Hard Mode trophies.',
  },
  xbox: {
    label: 'Xbox 360 / Back-Compat',
    achievements: '42 Achievements · 1,000 G',
    garbs: '92 Total Garbs',
    note: 'Full 1,000 Gamerscore across 42 achievements; 6 require Clear-Save NG+ Forge/Craftsman upgrades on any difficulty.',
  },
};

type QuickTab = 'chronostasis' | 'difficulty' | 'scaling';

const PRIMER_TABS: readonly { id: QuickTab; label: string }[] = [
  { id: 'chronostasis', label: 'Chronostasis & EP' },
  { id: 'difficulty', label: 'Easy / Normal / Hard' },
  { id: 'scaling', label: 'Day Scaling & Day 13' },
];

interface ClockworkHubViewProps {
  onNavigateView: (view: ActiveView) => void;
  onJumpToSchedule: (day: number, anchorId?: string) => void;
  onJumpToSideQuest: (anchorId: string) => void;
  onJumpToCanvas: (anchorId: string) => void;
  onJumpToLastOne: (anchorId: string) => void;
}

export function ClockworkHubView({
  onNavigateView,
  onJumpToSchedule,
  onJumpToSideQuest,
  onJumpToCanvas,
  onJumpToLastOne,
}: ClockworkHubViewProps) {
  const { state, updatePreferences } = useGuideProgress();
  const [quickTab, setQuickTab] = useState<QuickTab>('chronostasis');
  const platformSelectId = useId();
  const primerTabBaseId = useId();
  const primerPanelId = useId();
  const primerTabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const { spoilerSafe, activeDay, routeBookmark, platform = 'steam', reviewedCutoffs = [] } =
    state.preferences;

  const playstyle = usePlaystyle();
  const summary = useMemo(() => getPlaystyleSummary(state.checked, playstyle, platform), [state.checked, playstyle, platform]);
  const dayEntry = useMemo(
    () => DAY_META.find((d) => d.day === activeDay) ?? DAY_META[1]!,
    [activeDay],
  );
  const parsedBookmark = useMemo(
    () => (routeBookmark ? parseRouteBookmark(routeBookmark) : undefined),
    [routeBookmark],
  );
  const reviewedSet = useMemo(() => new Set(reviewedCutoffs), [reviewedCutoffs]);
  const allReviewed = CUTOFF_IDS.every((id) => reviewedSet.has(id));

  const dayTargetIds = dayEntry.blockIds.filter((id) => isScheduleTarget(id, playstyle));
  const dayBlockDone = dayTargetIds.filter((id) => Boolean(state.checked[id])).length;
  const platformDetails = PLATFORM_INFO[platform];

  const toggleCutoffReviewed = (id: string) => {
    const next = new Set(reviewedCutoffs);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    updatePreferences({ reviewedCutoffs: Array.from(next) });
  };

  const toggleAllCutoffsReviewed = () => {
    updatePreferences({ reviewedCutoffs: allReviewed ? [] : [...CUTOFF_IDS] });
  };

  const handleCutoffJump = (alert: CutoffAlert) => {
    if (alert.targetView === 'schedule') {
      onJumpToSchedule(alert.targetDay ?? 1, alert.targetAnchorId);
    } else if (alert.targetView === 'sidequests' && alert.targetAnchorId) {
      onJumpToSideQuest(alert.targetAnchorId);
    } else if (alert.targetView === 'canvas' && alert.targetAnchorId) {
      onJumpToCanvas(alert.targetAnchorId);
    } else if (alert.targetView === 'lastones' && alert.targetAnchorId) {
      onJumpToLastOne(alert.targetAnchorId);
    } else {
      onNavigateView(alert.targetView);
    }
  };

  const counter = ({ done, total }: { done: number; total: number }) => total ? `${done}/${total}` : '—';

  const completionCells: {
    label: string;
    value: string;
    sub: string;
    view: ActiveView;
    icon: ComponentType<GameIconProps>;
  }[] = [
    {
      label: 'Schedule',
      value: counter(summary.schedule),
      sub: playstyle === 'story' ? 'Main route' : 'Day 0–14 blocks',
      view: 'schedule',
      icon: ChronostasisBoltIcon,
    },
    {
      label: 'Side Quests',
      value: counter(summary.sideQuests),
      sub: playstyle === 'story' ? 'Whither Faith' : playstyle === 'platinum' ? 'Extra Day target' : 'Across both branches',
      view: 'sidequests',
      icon: SoulSeedOrbIcon,
    },
    {
      label: 'Canvas',
      value: counter(summary.canvas),
      sub: summary.canvas.total ? '4 Ether · 3 Roads' : 'Optional in Story',
      view: 'canvas',
      icon: CanvasParchmentIcon,
    },
    {
      label: 'Last Ones',
      value: counter({ done: summary.lastOnes.done + summary.uniques.done, total: summary.lastOnes.total + summary.uniques.total }),
      sub: summary.lastOnes.total ? 'Ω + unique foes' : 'Optional in Story',
      view: 'lastones',
      icon: LastOneSkullCrystalIcon,
    },
    {
      label: 'Bestiary',
      value: `${BESTIARY_TOTAL_COUNT} Foes`,
      sub: 'Stagger & Drops',
      view: 'bestiary',
      icon: LibraEyeIcon,
    },
    {
      label: platform === 'ps3' ? 'Trophies' : 'Achievements',
      value: counter(summary.achievements),
      sub: summary.achievements.total ? '0 Hard Required' : 'Optional in Story',
      view: 'trophies',
      icon: HardModeCrownIcon,
    },
    {
      label: 'Garbs',
      value: counter(summary.garbs),
      sub: summary.garbs.total ? `${summary.route.done}/${summary.route.total} field & NG+ checks` : 'True 100% only',
      view: 'gear',
      icon: SchemaGarbIcon,
    },
  ];

  return (
    <div className="space-y-6">
      {/* Open, Borderless Ark Horizon Main-Menu Title Lockup */}
      <GameEmblem
        activeDay={dayEntry.day}
        dayCode={dayEntry.dayCode}
        overallPercent={summary.percent}
        scheduleDone={summary.schedule.done}
        scheduleTotal={summary.schedule.total}
        onContinueDay={() => onJumpToSchedule(dayEntry.day)}
      />

      {/* Active Day Route + Edition Plate */}
      <section className="grid xl:grid-cols-[minmax(0,1.6fr)_minmax(260px,1fr)] gap-4">
        {/* Active Day Hero */}
        <div className="lr-plate lr-boss-bar flex flex-col overflow-hidden">
          <div className="relative h-28 sm:h-32 overflow-hidden">
            <DayHorizonBanner day={dayEntry.day} />
            <div className="absolute inset-x-0 bottom-0 px-4 py-2 bg-gradient-to-t from-[var(--bg-surface)] via-[var(--bg-surface)]/90 to-transparent flex items-center justify-between gap-2">
              <span className="lr-seal lr-seal-brass">
                Day {getDayRoman(dayEntry.day)} · {dayEntry.dayCode}
              </span>
              <span className="lr-seal lr-seal-ink">
                {dayTargetIds.length ? `${dayBlockDone} / ${dayTargetIds.length} route steps` : 'No story targets today'}
              </span>
            </div>
          </div>

          <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between gap-4">
            <div className="space-y-2">
              <h2 className="text-2xl sm:text-[1.75rem] font-display font-bold text-[var(--text-primary)] leading-tight">
                <SpoilerText
                  safe={dayEntry.safeTitle}
                  real={dayEntry.realTitle}
                  spoilerSafe={spoilerSafe}
                />
              </h2>
              <p className="text-xs font-clock font-semibold uppercase tracking-wider text-[var(--accent-brass-strong)]">
                {dayEntry.regions}
              </p>
              <div className="lr-divider my-1" aria-hidden="true" />
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                {cleanSpoilerText(dayEntry.summary, spoilerSafe)}
              </p>
            </div>

            {dayEntry.cutoffWarning && (
              <div className="callout-crimson px-3 py-2 text-xs text-[var(--text-primary)] flex items-start gap-2">
                <AlertTriangle
                  className="w-4 h-4 text-[var(--accent-crimson-strong)] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div className="space-y-1.5">
                  <p>{cleanSpoilerText(dayEntry.cutoffWarning, spoilerSafe)}</p>
                  <div className="flex flex-wrap gap-1"><RecoveryBadges timeWindow={dayEntry.day !== 14} /></div>
                </div>
              </div>
            )}

            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => onJumpToSchedule(dayEntry.day)}
                className="lr-touch-target lr-bevel-cta px-5 py-2.5 text-sm"
              >
                <span>Continue {dayEntry.dayCode}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              {parsedBookmark && (
                <button
                  type="button"
                  onClick={() => onJumpToSchedule(parsedBookmark.day, parsedBookmark.blockId)}
                  className="lr-touch-target inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-clock font-bold uppercase tracking-wider lr-btn-ghost"
                >
                  <Bookmark
                    className="w-3.5 h-3.5 text-[var(--accent-brass-strong)]"
                    aria-hidden="true"
                  />
                  <span>
                    Resume Bookmark (Day {parsedBookmark.day})
                  </span>
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Persisted Edition & Overall Plate */}
        <div className="lr-plate p-4 sm:p-5 flex flex-col justify-between gap-4">
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-2.5">
              <span className="font-clock text-xs font-bold uppercase tracking-[0.14em] text-[var(--accent-brass-strong)]">
                Edition &amp; Route Target
              </span>
              <span className="font-clock text-xs font-bold text-[var(--text-primary)]" role="status">
                {summary.done}/{summary.total} · {summary.percent.toFixed(1)}%
              </span>
            </div>

            <PlaystyleSelector showDescription />

            <div>
              <label
                htmlFor={platformSelectId}
                className="block text-xs font-clock font-bold uppercase tracking-wider text-[var(--text-secondary)] mb-1.5"
              >
                Game Edition
              </label>
              <select
                id={platformSelectId}
                value={platform}
                onChange={(e) => {
                  const val = e.target.value;
                  if (
                    val === 'steam' ||
                    val === 'win-store' ||
                    val === 'ps3' ||
                    val === 'xbox'
                  ) {
                    updatePreferences({ platform: val });
                  }
                }}
                className="w-full px-3 py-2 text-base sm:text-sm lr-control"
              >
                <option value="steam">Steam (PC — 42 Achievements)</option>
                <option value="win-store">Windows Store (PC — 42 / 1,000G)</option>
                <option value="ps3">PlayStation 3 (43 Trophies incl. Platinum)</option>
                <option value="xbox">Xbox (42 Achievements · 1,000G)</option>
              </select>
            </div>

            <div className="lr-plate-inset p-3 space-y-1.5 text-xs">
              <div className="flex items-center justify-between font-clock font-bold text-[var(--text-primary)]">
                <span>{platformDetails.achievements}</span>
                <span className="text-[var(--accent-brass-strong)]">{platformDetails.garbs}</span>
              </div>
              <p className="text-[var(--text-secondary)] leading-relaxed">{platformDetails.note}</p>
            </div>
          </div>

          <div className="callout-brass p-3 text-xs text-[var(--text-secondary)] space-y-1">
            <div className="font-clock font-bold uppercase tracking-wider text-[var(--accent-brass-strong)] flex items-center gap-1.5">
              <ChronostasisBoltIcon className="w-4 h-4 shrink-0" />
              <span>{PLAYSTYLES[playstyle].shortLabel}</span>
            </div>
            <p>
              Every trophy unlocks on Easy Mode; six require Clear-Save NG+. True 100% also tracks
              Hard Mode gear and the NG+ finale. The checklist spans runs, not the current game save.
            </p>
          </div>
        </div>
      </section>

      <section aria-label="Category completion summary">
        <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-2.5">
          {completionCells.map((cell) => {
            const CellIcon = cell.icon;
            return (
              <button
                key={cell.label}
                type="button"
                onClick={() => onNavigateView(cell.view)}
                className="lr-plate-subtle border-[var(--border-control)] p-3 text-left hover:border-[var(--accent-brass)] transition-colors group"
              >
                <div className="flex items-center justify-between gap-1.5">
                  <span className="text-[10px] font-clock font-bold uppercase tracking-[0.08em] text-[var(--text-muted)] group-hover:text-[var(--accent-brass-strong)] truncate">
                    {cell.label}
                  </span>
                  <CellIcon className="w-4 h-4 shrink-0 text-[var(--accent-brass-strong)]" />
                </div>
                <div className="text-lg font-clock font-bold text-[var(--text-primary)] mt-1">
                  {cell.value}
                </div>
                <div className="text-[11px] text-[var(--text-secondary)] mt-0.5 truncate">
                  {cell.sub}
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Compact Day 0–14 Roman Clockwork Matrix */}
      <section className="lr-plate p-4 sm:p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="text-xl font-display font-bold text-[var(--text-primary)]">
              13-Day Doomsday Dial (Day 0 – Day XIV)
            </h3>
            <p className="text-xs text-[var(--text-muted)]">
              Select any day to inspect its hourly rail. Crimson diamonds flag hard cutoffs or boss
              tier shifts.
            </p>
          </div>
          <span className="lr-seal lr-seal-brass">
            {summary.schedule.done} / {summary.schedule.total} route steps
          </span>
        </div>

        <div className="lr-divider" aria-hidden="true" />

        <div className="grid grid-cols-3 sm:grid-cols-5 xl:grid-cols-5 gap-2">
          {DAY_META.map((d) => {
            const ids = d.blockIds.filter((id) => isScheduleTarget(id, playstyle));
            const done = ids.filter((id) => Boolean(state.checked[id])).length;
            const total = ids.length;
            const isComplete = done === total && total > 0;
            const isCurrent = d.day === activeDay;
            const roman = getDayRoman(d.day);
            return (
              <button
                key={d.day}
                type="button"
                onClick={() => onJumpToSchedule(d.day)}
                className={`p-2.5 text-left border rounded-[2px] transition-colors ${
                  isCurrent
                    ? 'border-[var(--accent-brass)] border-t-2 bg-[var(--accent-brass-soft)]'
                    : isComplete
                      ? 'border-[var(--border-brass)] bg-[var(--bg-inset)] opacity-90'
                      : 'border-[var(--border-control)] bg-[var(--bg-inset)] hover:border-[var(--accent-brass)]'
                }`}
              >
                <div className="flex items-center justify-between gap-1">
                  <span className="inline-flex items-baseline gap-1.5">
                    <span className="font-display text-base font-bold leading-none text-[var(--text-primary)]">
                      {roman}
                    </span>
                    <span className="font-clock text-[10px] font-bold uppercase text-[var(--text-muted)]">
                      D{d.day}
                    </span>
                  </span>
                  <div className="flex items-center gap-1.5">
                    {d.hasCutoff && (
                      <span
                        className="w-2 h-2 rotate-45 bg-[var(--accent-crimson)] inline-block"
                        title="Cutoff warning on this day"
                        aria-label="Cutoff warning"
                      />
                    )}
                    <span className="font-clock text-[11px] font-bold text-[var(--accent-brass-strong)]">
                      {total ? `${done}/${total}` : '—'}
                    </span>
                  </div>
                </div>
                <div className="text-[11px] text-[var(--text-secondary)] truncate mt-1">
                  {spoilerSafe ? d.safeTitle : d.realTitle}
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Critical Cutoff Watch */}
      <section className="lr-plate p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-2 font-clock text-xs font-bold uppercase tracking-[0.14em] text-[var(--accent-crimson-strong)]">
              <LastOneSkullCrystalIcon className="w-4 h-4 shrink-0" />
              <span>Critical Cutoff Watch</span>
            </div>
            <h3 className="text-xl font-display font-bold text-[var(--text-primary)]">
              This Run’s Missables &amp; Mutual Exclusions
            </h3>
          </div>

          <button
            type="button"
            aria-pressed={allReviewed}
            onClick={toggleAllCutoffsReviewed}
            className={`lr-touch-target inline-flex items-center gap-2 px-3.5 py-2 text-xs font-clock font-bold uppercase tracking-wider ${
              allReviewed ? 'lr-btn-active' : 'lr-btn-ghost'
            }`}
          >
            <Check className="w-3.5 h-3.5" aria-hidden="true" />
            <span>
              {allReviewed
                ? `Warnings Reviewed (${CUTOFF_IDS.length}/${CUTOFF_IDS.length})`
                : `Mark Warnings Reviewed (${reviewedCutoffs.filter((id) => CUTOFF_IDS.includes(id)).length}/${CUTOFF_IDS.length})`}
            </span>
          </button>
        </div>

        <div className="lr-divider" aria-hidden="true" />

        <div className="grid md:grid-cols-2 gap-3">
          {CRITICAL_CUTOFFS.map((item) => {
            const isReviewed = reviewedSet.has(item.id);
            return (
              <div
                key={item.id}
                className={`p-3.5 flex flex-col justify-between gap-3 ${
                  isReviewed ? 'lr-plate-inset opacity-85' : 'callout-crimson'
                }`}
              >
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="lr-seal lr-seal-crimson">{item.tag}</span>
                    <button
                      type="button"
                      aria-pressed={isReviewed}
                      onClick={() => toggleCutoffReviewed(item.id)}
                      className={`lr-touch-target px-2.5 py-1 text-[11px] font-clock font-bold uppercase tracking-wider ${
                        isReviewed ? 'lr-btn-active' : 'lr-btn-ghost'
                      }`}
                    >
                      {isReviewed ? 'Reviewed' : 'Mark Reviewed'}
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-1.5"><RecoveryBadges timeWindow={item.id !== 'cutoff-avid-reader-sinless'} /></div>
                  <h4 className="text-sm font-bold text-[var(--text-primary)]">{item.title}</h4>
                  <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                    {item.detail}
                  </p>
                </div>

                <div>
                  <button
                    type="button"
                    onClick={() => handleCutoffJump(item)}
                    className="lr-touch-target inline-flex items-center gap-1 text-xs font-clock font-bold uppercase tracking-wider text-[var(--accent-brass-strong)] hover:underline"
                  >
                    <span>{item.actionLabel}</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Chronostasis & Difficulty Quick Guide */}
      <section className="lr-plate p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex items-center gap-2">
            <DoomsdayClockIcon className="w-4 h-4 text-[var(--accent-brass-strong)] shrink-0" />
            <h3 className="text-lg font-display font-bold text-[var(--text-primary)]">
              Chronostasis, EP &amp; Difficulty Primer
            </h3>
          </div>

          <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Primer topics">
            {PRIMER_TABS.map((tab, idx) => {
              const isSelected = quickTab === tab.id;
              return (
                <button
                  key={tab.id}
                  ref={(el) => {
                    primerTabRefs.current[idx] = el;
                  }}
                  id={`${primerTabBaseId}-${tab.id}`}
                  type="button"
                  role="tab"
                  tabIndex={isSelected ? 0 : -1}
                  aria-selected={isSelected}
                  aria-controls={primerPanelId}
                  onClick={() => setQuickTab(tab.id)}
                  onKeyDown={(e) =>
                    handleTabListKeyDown(
                      e,
                      idx,
                      PRIMER_TABS.length,
                      (nextIdx) => setQuickTab(PRIMER_TABS[nextIdx]!.id),
                      primerTabRefs,
                    )
                  }
                  className={`lr-touch-target px-3 py-1.5 text-xs font-clock font-bold uppercase tracking-wider ${
                    isSelected ? 'lr-btn-active' : 'lr-btn-ghost'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div
          id={primerPanelId}
          role="tabpanel"
          aria-labelledby={`${primerTabBaseId}-${quickTab}`}
        >
          {quickTab === 'chronostasis' && (
            <div className="space-y-4 text-xs text-[var(--text-secondary)]">
              <p className="text-sm text-[var(--text-primary)] leading-relaxed">
                {CHRONOSTASIS_AND_DIFFICULTY_GUIDE.clockSummary}
              </p>
              <div className="grid md:grid-cols-2 gap-3">
                <div className="lr-plate-inset p-3.5 space-y-2">
                  <h4 className="font-clock text-xs font-bold uppercase tracking-wider text-[var(--accent-brass-strong)]">
                    Chronostasis Rules
                  </h4>
                  <ul className="space-y-1.5 list-disc pl-4">
                    {CHRONOSTASIS_AND_DIFFICULTY_GUIDE.chronostasisRules.map((rule) => (
                      <li key={rule}>{rule}</li>
                    ))}
                  </ul>
                </div>
                <div className="lr-plate-inset p-3.5 space-y-2">
                  <h4 className="font-clock text-xs font-bold uppercase tracking-wider text-[var(--accent-brass-strong)]">
                    Infinite-Time EP Loop
                  </h4>
                  <ul className="space-y-1.5 list-disc pl-4">
                    {CHRONOSTASIS_AND_DIFFICULTY_GUIDE.epRechargeLoop.map((rule) => (
                      <li key={rule}>{rule}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          )}

          {quickTab === 'difficulty' && (
            <div
              className="overflow-x-auto"
              tabIndex={0}
              role="region"
              aria-label="Scrollable reference table"
            >
              <table className="w-full text-left border-collapse text-xs min-w-[600px]">
                <thead>
                  <tr className="border-b border-[var(--border-brass)] font-clock uppercase tracking-wider text-[var(--accent-brass-strong)]">
                    <th className="py-2 pr-3">Mode</th>
                    <th className="py-2 pr-3">Enemy HP / ATK</th>
                    <th className="py-2 pr-3">EP Gain</th>
                    <th className="py-2 pr-3">Escape / Regen</th>
                    <th className="py-2">Achievements</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border-subtle)] text-[var(--text-secondary)]">
                  {CHRONOSTASIS_AND_DIFFICULTY_GUIDE.difficultyModes.map((m) => (
                    <tr key={m.difficulty}>
                      <td className="py-2.5 pr-3 font-bold text-[var(--text-primary)]">
                        {m.difficulty}
                      </td>
                      <td className="py-2.5 pr-3 font-clock">
                        {m.enemyHpMultiplier} / {m.enemyAtkMultiplier}
                      </td>
                      <td className="py-2.5 pr-3">{m.battleEpMultiplier}</td>
                      <td className="py-2.5 pr-3">
                        {m.escapePenalty}; {m.fieldHpRecovery}
                      </td>
                      <td className="py-2.5 text-[var(--text-primary)]">{m.trophiesUnlockable}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {quickTab === 'scaling' && (
            <div className="space-y-3 text-xs text-[var(--text-secondary)]">
              <div className="callout-brass p-3.5 space-y-1">
                <div className="font-clock font-bold uppercase tracking-wider text-[var(--accent-brass-strong)]">
                  Extra Day (Day 13) &amp; Secret Ending Trigger
                </div>
                <p className="text-[var(--text-primary)]">
                  {CHRONOSTASIS_AND_DIFFICULTY_GUIDE.bonusDayThreshold.mandatoryRequirement}{' '}
                  Target:{' '}
                  <strong>
                    {CHRONOSTASIS_AND_DIFFICULTY_GUIDE.bonusDayThreshold.safeSideQuestTarget}
                  </strong>
                </p>
                <p>{CHRONOSTASIS_AND_DIFFICULTY_GUIDE.bonusDayThreshold.triggerTiming}</p>
              </div>
              <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-2">
                {CHRONOSTASIS_AND_DIFFICULTY_GUIDE.dayScalingTiers.map((tier) => (
                  <div key={tier.days} className="lr-plate-inset p-2.5 space-y-1">
                    <div className="font-clock font-bold text-[var(--accent-brass-strong)]">
                      {tier.days}
                    </div>
                    <div className="font-clock text-[var(--text-primary)]">
                      HP {tier.hpMultiplier} · ATK {tier.atkMultiplier}
                    </div>
                    <div className="text-[11px] text-[var(--text-muted)]">
                      Drops: {tier.abilityDropLevel}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      <ScratchpadBox
        noteKey="hub-notes"
        label="Run-Wide Scratchpad"
        placeholder="Track your target Schemata, Soul Seed count, or NG+ carry-over reminders..."
      />
    </div>
  );
}
