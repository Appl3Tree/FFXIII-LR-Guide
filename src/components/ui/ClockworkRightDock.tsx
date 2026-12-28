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
import { useMemo } from 'react';
import { getProgressSummary } from '../../data/progressIds';
import { useGuideProgress } from '../../hooks/useGuideProgress';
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

  const handleNav = (view: ActiveView) => {
    onSelectView(view);
    onCloseDrawer?.();
  };

  return (
    <div className="flex flex-col h-full bg-[var(--bg-surface)] border-l border-[var(--border-brass)]">
      {/* Drawer header (mobile only) */}
      {isDrawer && (
        <div className="flex items-center justify-between px-4 py-3 border-b border-[var(--border-subtle)] bg-[var(--bg-elevated)]">
          <span className="font-clock text-xs font-bold uppercase tracking-[0.14em] text-[var(--accent-brass-strong)]">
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

      {/* Doomsday Completion Gauge */}
      <div className="p-3.5 border-b border-[var(--border-subtle)] bg-[var(--bg-elevated)]">
        <div className="flex items-baseline justify-between gap-2">
          <span className="font-clock text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--accent-brass-strong)]">
            Doomsday Progress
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
          className="mt-2 h-2 w-full bg-[var(--bg-inset)] border border-[var(--border-subtle)] overflow-hidden"
        >
          <div
            className="h-full transition-[width] duration-200"
            style={{
              width: `${Math.min(100, summary.overallPercent)}%`,
              background:
                'linear-gradient(90deg, var(--accent-crimson) 0%, var(--accent-brass) 65%, var(--accent-brass-strong) 100%)',
            }}
          />
        </div>

        <div className="mt-1.5 flex items-center justify-between text-[11px] font-clock text-[var(--text-muted)]">
          <span>Core 100% Tasks</span>
          <span className="font-bold text-[var(--text-secondary)]">
            {summary.overallDone} / {summary.overallTotal}
          </span>
        </div>

        {/* Live 3-Cell Counters */}
        <dl className="mt-3 grid grid-cols-3 gap-1.5 text-center">
          <div className="lr-plate-inset px-1.5 py-1.5">
            <dt className="text-[10px] font-clock uppercase tracking-wider text-[var(--text-muted)]">
              Side Quests
            </dt>
            <dd className="text-xs font-clock font-bold text-[var(--text-primary)] mt-0.5">
              {summary.sideQuestsDone}/{summary.sideQuestsTotal}
            </dd>
          </div>
          <div className="lr-plate-inset px-1.5 py-1.5">
            <dt className="text-[10px] font-clock uppercase tracking-wider text-[var(--text-muted)]">
              Canvas
            </dt>
            <dd className="text-xs font-clock font-bold text-[var(--text-primary)] mt-0.5">
              {summary.canvasDone}/{summary.canvasTotal}
            </dd>
          </div>
          <div className="lr-plate-inset px-1.5 py-1.5">
            <dt className="text-[10px] font-clock uppercase tracking-wider text-[var(--text-muted)]">
              Last Ones
            </dt>
            <dd className="text-xs font-clock font-bold text-[var(--text-primary)] mt-0.5">
              {summary.lastOnesDone}/{summary.lastOnesTotal}
            </dd>
          </div>
        </dl>
      </div>

      {/* Vertical Section Navigation */}
      <nav aria-label="Guide sections" className="flex-1 overflow-y-auto py-2 px-2">
        <ul className="space-y-1">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeView === item.id;
            return (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => handleNav(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`lr-touch-target w-full flex items-center gap-2.5 px-2.5 py-2 text-left transition-colors border-l-2 ${
                    isActive
                      ? 'border-[var(--accent-brass)] bg-[var(--accent-brass-soft)] text-[var(--text-primary)]'
                      : 'border-transparent text-[var(--text-secondary)] hover:bg-[var(--bg-elevated)] hover:text-[var(--text-primary)] hover:border-[var(--border-brass)]'
                  }`}
                >
                  <Icon
                    className={`w-4 h-4 shrink-0 ${
                      isActive ? 'text-[var(--accent-brass-strong)]' : 'text-[var(--text-muted)]'
                    }`}
                    aria-hidden="true"
                  />
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm font-semibold leading-tight truncate">
                      {item.label}
                    </span>
                    <span className="block text-[11px] font-clock text-[var(--text-muted)] leading-tight truncate mt-0.5">
                      {item.sublabel}
                    </span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Pinned Controls: Spoilers / Theme / Backup */}
      <div className="p-3 border-t border-[var(--border-subtle)] bg-[var(--bg-elevated)] space-y-2">
        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            aria-pressed={!spoilerSafe}
            onClick={() => updatePreferences({ spoilerSafe: !spoilerSafe })}
            className="lr-touch-target inline-flex items-center justify-center gap-1.5 px-2 py-2 text-xs font-clock font-bold uppercase tracking-wider lr-btn-ghost"
            title={spoilerSafe ? 'Spoiler-safe mode active' : 'Full spoilers shown'}
          >
            {spoilerSafe ? (
              <EyeOff className="w-3.5 h-3.5 text-[var(--accent-brass-strong)]" aria-hidden="true" />
            ) : (
              <Eye className="w-3.5 h-3.5 text-[var(--accent-crimson-strong)]" aria-hidden="true" />
            )}
            <span>{spoilerSafe ? 'Safe' : 'Spoilers'}</span>
          </button>

          <button
            type="button"
            aria-pressed={theme === 'light'}
            onClick={() => updatePreferences({ theme: theme === 'dark' ? 'light' : 'dark' })}
            className="lr-touch-target inline-flex items-center justify-center gap-1.5 px-2 py-2 text-xs font-clock font-bold uppercase tracking-wider lr-btn-ghost"
            title={theme === 'dark' ? 'Switch to Cathedral Vellum Light' : 'Switch to Obsidian Belfry Dark'}
          >
            {theme === 'dark' ? (
              <Moon className="w-3.5 h-3.5 text-[var(--accent-brass-strong)]" aria-hidden="true" />
            ) : (
              <Sun className="w-3.5 h-3.5 text-[var(--accent-brass-strong)]" aria-hidden="true" />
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
          className="lr-touch-target w-full inline-flex items-center justify-center gap-2 px-3 py-2 text-xs font-clock font-bold uppercase tracking-wider lr-btn-ghost"
        >
          <Download className="w-3.5 h-3.5 text-[var(--accent-brass-strong)]" aria-hidden="true" />
          <span>Backup &amp; Restore</span>
        </button>
      </div>
    </div>
  );
}
