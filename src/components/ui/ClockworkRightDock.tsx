import {
  BookOpen,
  CalendarClock,
  Compass,
  Download,
  Eye,
  EyeOff,
  Flame,
  Moon,
  ScrollText,
  Shield,
  SquareCheck,
  Sun,
  Trophy,
  X,
} from 'lucide-react';
import { useId, useMemo } from 'react';
import { getProgressSummary } from '../../data/progressIds';
import { useGuideProgress } from '../../hooks/useGuideProgress';
import { SECTION_ROMAN_NUMERALS } from '../../lib/clockwork';
import type { ActiveView } from '../../types/guide';

interface NavEntry {
  id: ActiveView;
  label: string;
  sublabel: string;
  icon: typeof Compass;
}

const NAV_ITEMS: readonly NavEntry[] = [
  { id: 'hub', label: 'Doomsday Hub', sublabel: 'Overview & Cutoffs', icon: Compass },
  { id: 'schedule', label: 'Day 0–14 Schedule', sublabel: 'Hourly Route', icon: CalendarClock },
  { id: 'sidequests', label: 'Side Quests', sublabel: '66 Quests · Eradia', icon: SquareCheck },
  { id: 'canvas', label: 'Canvas of Prayers', sublabel: '83 Chocolina Tasks', icon: ScrollText },
  { id: 'lastones', label: 'Last Ones & Lair', sublabel: '31 Ω · 33 Floors', icon: Flame },
  { id: 'bestiary', label: 'Bestiary', sublabel: '56 Foes · Stagger', icon: BookOpen },
  { id: 'gear', label: 'Garbs, Gear & Shops', sublabel: '92 Garbs · Forge', icon: Shield },
  { id: 'trophies', label: 'NG+ & Achievements', sublabel: '42 / 43 · Easy OK', icon: Trophy },
];

interface ClockworkRightDockProps {
  activeView: ActiveView;
  onSelectView: (view: ActiveView) => void;
  onOpenBackup: () => void;
  isDrawer?: boolean;
  onCloseDrawer?: () => void;
}

export function ClockworkRightDock({
  activeView,
  onSelectView,
  onOpenBackup,
  isDrawer = false,
  onCloseDrawer,
}: ClockworkRightDockProps) {
  const { state, updatePreferences } = useGuideProgress();
  const summary = useMemo(() => getProgressSummary(state.checked), [state.checked]);
  const { spoilerSafe, theme } = state.preferences;
  const hourglassGradId = useId();
  const fillWidth = Math.max(0, Math.min(260, (summary.overallPercent / 100) * 260));

  const handleNav = (view: ActiveView) => {
    onSelectView(view);
    onCloseDrawer?.();
  };

  return (
    <div className="flex flex-col h-full lr-dock-spine">
      {/* Drawer header (mobile only) */}
      {isDrawer && (
        <div className="flex items-center justify-between px-4 py-3 border-b border-[var(--border-brass)] bg-[var(--bg-elevated)]">
          <span className="font-display text-sm font-bold uppercase tracking-[0.12em] text-[var(--accent-brass-strong)]">
            Celestial Index
          </span>
          <button
            type="button"
            onClick={onCloseDrawer}
            aria-label="Close Celestial Index"
            className="lr-touch-target inline-flex items-center justify-center w-9 h-9 lr-btn-ghost"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      )}

      {/* Doomsday Hourglass 13-Day Progress Gauge */}
      <div className="p-3.5 bg-[var(--bg-elevated)]">
        <div className="flex items-baseline justify-between gap-2">
          <span className="font-clock text-[10px] font-bold uppercase tracking-[0.1em] text-[var(--accent-brass-strong)]">
            Doomsday Hourglass
          </span>
          <span className="font-clock text-sm font-bold text-[var(--text-primary)]">
            {summary.overallPercent.toFixed(1)}%
          </span>
        </div>

        <div
          role="progressbar"
          aria-label="Overall 100% guide completion"
          aria-valuenow={summary.overallDone}
          aria-valuemin={0}
          aria-valuemax={summary.overallTotal}
          className="mt-2 lr-hourglass-track"
        >
          <svg
            viewBox="0 0 260 12"
            preserveAspectRatio="none"
            aria-hidden="true"
            className="block w-full h-3"
          >
            <defs>
              <linearGradient id={hourglassGradId} x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="var(--accent-brass)" />
                <stop offset="62%" stopColor="var(--accent-brass-strong)" />
                <stop offset="100%" stopColor="var(--accent-crimson)" />
              </linearGradient>
            </defs>
            <rect x="0" y="0" width="260" height="12" fill="var(--bg-inset)" />
            <rect x="0" y="0" width={fillWidth} height="12" fill={`url(#${hourglassGradId})`} />
            {/* 13-Day Segment Ticks */}
            {Array.from({ length: 12 }, (_, idx) => {
              const x = ((idx + 1) / 13) * 260;
              return (
                <line
                  key={idx}
                  x1={x}
                  y1="0"
                  x2={x}
                  y2="12"
                  stroke={idx === 11 ? 'var(--accent-crimson)' : 'var(--bg-surface)'}
                  strokeWidth={idx === 11 ? '1.3' : '0.9'}
                  opacity="0.72"
                />
              );
            })}
          </svg>
        </div>

        <div className="mt-1.5 flex items-center justify-between text-[10px] font-clock text-[var(--text-muted)]">
          <span>XIII-Day Core</span>
          <span className="font-bold text-[var(--text-secondary)]">
            {summary.overallDone}/{summary.overallTotal}
          </span>
        </div>

        {/* Live 3-Cell Engraved Counters */}
        <dl className="mt-2.5 grid grid-cols-3 gap-1.5 text-center">
          <div className="lr-plate-inset px-1 py-1.5">
            <dt className="text-[9px] font-clock uppercase tracking-wide text-[var(--text-muted)]">
              Quests
            </dt>
            <dd className="text-[11px] font-clock font-bold text-[var(--text-primary)] mt-0.5">
              {summary.sideQuestsDone}/{summary.sideQuestsTotal}
            </dd>
          </div>
          <div className="lr-plate-inset px-1 py-1.5">
            <dt className="text-[9px] font-clock uppercase tracking-wide text-[var(--text-muted)]">
              Canvas
            </dt>
            <dd className="text-[11px] font-clock font-bold text-[var(--text-primary)] mt-0.5">
              {summary.canvasDone}/{summary.canvasTotal}
            </dd>
          </div>
          <div className="lr-plate-inset px-1 py-1.5">
            <dt className="text-[9px] font-clock uppercase tracking-wide text-[var(--text-muted)]">
              Ω Lair
            </dt>
            <dd className="text-[11px] font-clock font-bold text-[var(--text-primary)] mt-0.5">
              {summary.lastOnesDone}/{summary.lastOnesTotal}
            </dd>
          </div>
        </dl>
      </div>

      <div className="lr-divider px-3" aria-hidden="true" />

      {/* Vertical Section Navigation */}
      <nav aria-label="Guide sections" className="flex-1 overflow-y-auto py-1.5 px-2">
        <ul className="space-y-1">
          {NAV_ITEMS.map((item, idx) => {
            const Icon = item.icon;
            const isActive = activeView === item.id;
            const roman = SECTION_ROMAN_NUMERALS[idx] ?? String(idx + 1);
            return (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => handleNav(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`lr-touch-target w-full flex items-center gap-2 px-2.5 py-2 text-left transition-colors border-l-2 rounded-[2px] ${
                    isActive
                      ? 'border-[var(--accent-crimson)] bg-[var(--accent-brass-soft)] text-[var(--text-primary)]'
                      : 'border-transparent text-[var(--text-secondary)] hover:bg-[var(--bg-elevated)] hover:text-[var(--text-primary)] hover:border-[var(--border-brass)]'
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`font-display text-xs font-bold w-5 text-center shrink-0 ${
                      isActive ? 'text-[var(--accent-crimson-strong)]' : 'text-[var(--accent-brass-strong)]'
                    }`}
                  >
                    {roman}
                  </span>
                  <Icon
                    className={`w-3.5 h-3.5 shrink-0 ${
                      isActive ? 'text-[var(--accent-brass-strong)]' : 'text-[var(--text-muted)]'
                    }`}
                    aria-hidden="true"
                  />
                  <span className="min-w-0 flex-1">
                    <span className="block text-[13px] font-semibold leading-tight truncate">
                      {item.label}
                    </span>
                    <span className="block text-[10px] font-clock text-[var(--text-muted)] leading-tight truncate mt-0.5">
                      {item.sublabel}
                    </span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="lr-divider px-3" aria-hidden="true" />

      {/* Pinned Controls: Spoilers / Theme / Backup */}
      <div className="p-3 bg-[var(--bg-elevated)] space-y-2">
        <div className="grid grid-cols-2 gap-1.5">
          <button
            type="button"
            aria-pressed={!spoilerSafe}
            onClick={() => updatePreferences({ spoilerSafe: !spoilerSafe })}
            className="lr-touch-target inline-flex items-center justify-center gap-1 px-1.5 py-2 text-[11px] font-clock font-bold uppercase tracking-wide lr-btn-ghost"
            title={spoilerSafe ? 'Spoiler-safe mode active' : 'Full spoilers shown'}
          >
            {spoilerSafe ? (
              <EyeOff className="w-3.5 h-3.5 text-[var(--accent-brass-strong)] shrink-0" aria-hidden="true" />
            ) : (
              <Eye className="w-3.5 h-3.5 text-[var(--accent-crimson-strong)] shrink-0" aria-hidden="true" />
            )}
            <span>{spoilerSafe ? 'Safe' : 'Spoilers'}</span>
          </button>

          <button
            type="button"
            aria-pressed={theme === 'light'}
            onClick={() => updatePreferences({ theme: theme === 'dark' ? 'light' : 'dark' })}
            className="lr-touch-target inline-flex items-center justify-center gap-1 px-1.5 py-2 text-[11px] font-clock font-bold uppercase tracking-wide lr-btn-ghost"
            title={
              theme === 'dark'
                ? 'Switch to Luxerion Parchment Light'
                : 'Switch to Obsidian Belfry Dark'
            }
          >
            {theme === 'dark' ? (
              <Moon className="w-3.5 h-3.5 text-[var(--accent-brass-strong)] shrink-0" aria-hidden="true" />
            ) : (
              <Sun className="w-3.5 h-3.5 text-[var(--accent-brass-strong)] shrink-0" aria-hidden="true" />
            )}
            <span>{theme === 'dark' ? 'Dark' : 'Light'}</span>
          </button>
        </div>

        <button
          type="button"
          onClick={() => {
            onCloseDrawer?.();
            onOpenBackup();
          }}
          className="lr-touch-target w-full inline-flex items-center justify-center gap-2 px-3 py-2 text-[11px] font-clock font-bold uppercase tracking-wider lr-btn-ghost"
        >
          <Download className="w-3.5 h-3.5 text-[var(--accent-brass-strong)]" aria-hidden="true" />
          <span>Backup &amp; Restore</span>
        </button>
      </div>
    </div>
  );
}
