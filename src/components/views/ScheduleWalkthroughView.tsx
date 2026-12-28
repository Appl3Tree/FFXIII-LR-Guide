import {
  AlertTriangle,
  Bookmark,
  BookOpen,
  CheckCheck,
  ChevronLeft,
  ChevronRight,
  Clock,
  ExternalLink,
  EyeOff,
  Map as MapIcon,
} from 'lucide-react';
import { useEffect, useId, useMemo, useRef, useState } from 'react';
import { DAYS_WALKTHROUGH } from '../../data/daysWalkthrough';
import { getProgressLabel } from '../../data/progressLabels';
import { useGuideProgress } from '../../hooks/useGuideProgress';
import { cleanSpoilerText, scrollElementIntoView } from '../../lib/spoiler';
import type { ScheduleBlockKind } from '../../types/guide';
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
  onJumpToSideQuest: (questId: string, fromBlockId?: string) => void;
  onJumpToCanvas: (canvasId: string, fromBlockId?: string) => void;
  onJumpToBestiary: (enemyId: string, fromBlockId?: string) => void;
  onJumpToTrophy: (trophyId: string, fromBlockId?: string) => void;
  onJumpToLastOne?: (lastOneId: string, fromBlockId?: string) => void;
}

const KIND_LABELS: Record<ScheduleBlockKind, string> = {
  main: 'Main Quest',
  side: 'Side Quests',
  prep: 'Prep & Shop',
  boss: 'Boss Fight',
  cutoff: 'Hard Cutoff',
  lair: 'Ultimate Lair',
};

export function ScheduleWalkthroughView({
  jumpRequest,
  onJumpToSideQuest,
  onJumpToCanvas,
  onJumpToBestiary,
  onJumpToTrophy,
  onJumpToLastOne,
}: ScheduleWalkthroughViewProps) {
  const { state, isChecked, toggleChecked, setCheckedMany, updatePreferences } =
    useGuideProgress();
  const [showMatrix, setShowMatrix] = useState(false);
  const handledNonceRef = useRef<number | null>(null);
  const dayTabBaseId = useId();
  const dayPanelId = useId();
  const dayTabRefs = useRef<Array<HTMLButtonElement | null>>([]);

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

                  {/* Linked Side Quest, Canvas Prayer, Bestiary, & Sub-Check Buttons */}
                  {(block.linkedQuestId || block.linkedEnemyId || (block.checkIds && block.checkIds.length > 0)) && (
                    <div className="pl-7 pt-1 flex flex-wrap items-center gap-2">
                      {block.linkedQuestId && (
                        <button
                          type="button"
                          onClick={() =>
                            block.linkedQuestId!.startsWith('cop-')
                              ? onJumpToCanvas(block.linkedQuestId!, block.id)
                              : onJumpToSideQuest(block.linkedQuestId!, block.id)
                          }
                          className="lr-touch-target inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-clock font-bold uppercase tracking-wider lr-btn-ghost"
                        >
                          <ExternalLink className="w-3.5 h-3.5 text-[var(--accent-brass-strong)]" aria-hidden="true" />
                          <span>
                            {block.linkedQuestId.startsWith('cop-')
                              ? 'Open Linked Canvas Prayer'
                              : 'Open Linked Side Quest'}
                          </span>
                        </button>
                      )}
                      {block.linkedEnemyId && (
                        <button
                          type="button"
                          onClick={() => onJumpToBestiary(block.linkedEnemyId!, block.id)}
                          className="lr-touch-target inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-clock font-bold uppercase tracking-wider lr-btn-ghost"
                        >
                          <BookOpen className="w-3.5 h-3.5 text-[var(--accent-crimson-strong)]" aria-hidden="true" />
                          <span>Inspect Bestiary Entry</span>
                        </button>
                      )}
                      {block.checkIds?.map((subId) => {
                        const subChecked = isChecked(subId);
                        const subLabel = getProgressLabel(subId, spoilerSafe);
                        const inspectSubItem = subId.startsWith('sq-')
                          ? () => onJumpToSideQuest(subId, block.id)
                          : subId.startsWith('cop-')
                            ? () => onJumpToCanvas(subId, block.id)
                            : subId.startsWith('ach-')
                              ? () => onJumpToTrophy(subId, block.id)
                              : (subId.startsWith('lo-') || subId.startsWith('uq-')) &&
                                  onJumpToLastOne
                                ? () => onJumpToLastOne(subId, block.id)
                                : null;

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
                            {inspectSubItem && (
                              <button
                                type="button"
                                onClick={inspectSubItem}
                                aria-label={`Inspect ${subLabel}`}
                                title={`Inspect ${subLabel}`}
                                className="lr-touch-target inline-flex items-center justify-center px-2 py-1 text-[11px] lr-btn-ghost -ml-px"
                              >
                                <ExternalLink
                                  className="w-3 h-3 text-[var(--accent-brass-strong)]"
                                  aria-hidden="true"
                                />
                              </button>
                            )}
                          </span>
                        );
                      })}
                    </div>
                  )}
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
