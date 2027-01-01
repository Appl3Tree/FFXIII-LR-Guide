import { Eye, EyeOff, X } from 'lucide-react';
import { type ComponentType, useId, useMemo } from 'react';
import { getPlaystyleSummary } from '../../data/companionProgress';
import { BESTIARY_TOTAL_COUNT } from '../../data/dayMeta';
import { usePlaystyle } from '../../hooks/useCompanion';
import { useGuideProgress } from '../../hooks/useGuideProgress';
import { getDayRoman, SECTION_ROMAN_NUMERALS } from '../../lib/clockwork';
import { PLAYSTYLES } from '../../lib/companionStorage';
import type { ActiveView } from '../../types/guide';
import {
  ArkChestIcon,
  CanvasParchmentIcon,
  ChronostasisBoltIcon,
  ClockHandPointerIcon,
  DoomsdayClockIcon,
  EclipseThemeIcon,
  type GameIconProps,
  HardModeCrownIcon,
  LastOneSkullCrystalIcon,
  LibraEyeIcon,
  SchemaGarbIcon,
  SoulSeedOrbIcon,
} from './GameIcons';

interface NavEntry {
  id: ActiveView;
  label: string;
  sublabel: string;
  icon: ComponentType<GameIconProps>;
}

const NAV_ITEMS: readonly NavEntry[] = [
  { id: 'hub', label: 'Doomsday Hub', sublabel: 'Overview & Cutoffs', icon: DoomsdayClockIcon },
  {
    id: 'schedule',
    label: 'Day 0–14 Schedule',
    sublabel: 'Hour-by-Hour Walkthrough',
    icon: ChronostasisBoltIcon,
  },
  {
    id: 'sidequests',
    label: 'Side Quests',
    sublabel: '66 Quests',
    icon: SoulSeedOrbIcon,
  },
  {
    id: 'canvas',
    label: 'Canvas of Prayers',
    sublabel: '83 Chocolina Tasks',
    icon: CanvasParchmentIcon,
  },
  {
    id: 'lastones',
    label: 'Last Ones & Lair',
    sublabel: '31 Last Ones · 33 Floors',
    icon: LastOneSkullCrystalIcon,
  },
  {
    id: 'bestiary',
    label: 'Bestiary',
    sublabel: `${BESTIARY_TOTAL_COUNT} Enemies`,
    icon: LibraEyeIcon,
  },
  {
    id: 'gear',
    label: 'Garbs, Gear & Shops',
    sublabel: '92 Garbs · Gear and Items',
    icon: SchemaGarbIcon,
  },
  {
    id: 'trophies',
    label: 'NG+ & Achievements',
    sublabel: '42 or 43 Achievements',
    icon: HardModeCrownIcon,
  },
];

interface ClockworkRightDockProps {
  activeView: ActiveView;
  onSelectView: (view: ActiveView) => void;
  onOpenBackup: () => void;
  isDrawer?: boolean;
  onCloseDrawer?: () => void;
}

/**
 * Ornate Brass-Framed LR Main/Schemata Navigation Menu with EP-Ring Doomsday
 * Chronometer, black-velvet horizontal bevel rows, and sweeping gilded
 * clock-hand active pointer.
 */
export function ClockworkRightDock({
  activeView,
  onSelectView,
  onOpenBackup,
  isDrawer = false,
  onCloseDrawer,
}: ClockworkRightDockProps) {
  const { state, updatePreferences } = useGuideProgress();
  const playstyle = usePlaystyle();
  const { spoilerSafe, theme, activeDay, platform = 'steam' } = state.preferences;
  const summary = useMemo(() => getPlaystyleSummary(state.checked, playstyle, platform), [state.checked, playstyle, platform]);
  const hourglassGradId = useId();
  const fillWidth = (summary.percent / 100) * 260;
  const ringCircumference = 2 * Math.PI * 17;
  const ringDashOffset = ringCircumference * (1 - summary.percent / 100);
  const isLightTheme = theme === 'light';

  const handleNav = (view: ActiveView) => {
    onSelectView(view);
    onCloseDrawer?.();
  };

  return (
    <div className="flex flex-col h-full lr-dock-spine">
      {/* Signature LR 3-Schema Accent Bar (Crimson · Burnished Brass · Sapphire) */}
      <div className="lr-schema-tri-rule shrink-0" aria-hidden="true" />

      {/* Drawer header (mobile only) */}
      {isDrawer && (
        <div className="flex items-center justify-between px-4 py-3 border-b border-[var(--border-brass)] bg-[var(--bg-elevated)]">
          <span className="font-display text-sm font-bold uppercase tracking-[0.14em] text-[var(--accent-brass-strong)]">
            Guide Menu
          </span>
          <button
            type="button"
            onClick={onCloseDrawer}
            aria-label="Close Guide Menu"
            className="lr-touch-target inline-flex items-center justify-center w-9 h-9 lr-btn-ghost"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      )}

      {/* EP-Ring Dial & Doomsday Hourglass 13-Day Progress Gauge */}
      <div className="p-3.5 bg-[var(--bg-elevated)]">
        <div className="flex items-center gap-2.5">
          {/* LR-inspired Circular EP-Ring / Active Day Medallion */}
          <svg
            width="44"
            height="44"
            viewBox="0 0 44 44"
            fill="none"
            aria-hidden="true"
            className="shrink-0"
          >
            <circle
              cx="22"
              cy="22"
              r="20.5"
              fill="var(--bg-inset)"
              stroke="var(--border-brass)"
              strokeWidth="1.2"
            />
            <circle
              cx="22"
              cy="22"
              r="17"
              stroke="var(--border-subtle)"
              strokeWidth="2.8"
            />
            <circle
              cx="22"
              cy="22"
              r="17"
              stroke="var(--accent-brass-strong)"
              strokeWidth="2.8"
              strokeDasharray={ringCircumference}
              strokeDashoffset={ringDashOffset}
              transform="rotate(-90 22 22)"
            />
            {/* Cardinal brass bezel lugs */}
            <path
              d="M22 0.8 L23.4 3.2 H20.6 Z M22 43.2 L23.4 40.8 H20.6 Z M0.8 22 L3.2 20.6 V23.4 Z M43.2 22 L40.8 20.6 V23.4 Z"
              fill="var(--accent-brass)"
            />
            <text
              x="22"
              y="20.5"
              textAnchor="middle"
              fontSize="7"
              fontWeight="700"
              fontFamily="'JetBrains Mono', monospace"
              fill="var(--text-muted)"
            >
              DAY
            </text>
            <text
              x="22"
              y="30.5"
              textAnchor="middle"
              fontSize="11.5"
              fontWeight="700"
              fontFamily="'Cormorant Garamond', Georgia, serif"
              fill="var(--accent-crimson-strong)"
            >
              {getDayRoman(activeDay)}
            </text>
          </svg>

          <div className="min-w-0 flex-1">
            <div className="flex items-baseline justify-between gap-2">
              <span className="font-clock text-[11px] font-bold uppercase tracking-[0.09em] text-[var(--accent-brass-strong)] truncate">
                Doomsday Gauge
              </span>
              <span className="font-clock text-sm font-bold text-[var(--text-primary)]">
                {summary.percent.toFixed(1)}%
              </span>
            </div>

            <div
              role="progressbar"
              aria-label={`${PLAYSTYLES[playstyle].shortLabel} guide completion`}
              aria-valuenow={summary.done}
              aria-valuemin={0}
              aria-valuemax={summary.total}
              className="mt-1.5 lr-hourglass-track"
            >
              <svg
                viewBox="0 0 260 12"
                preserveAspectRatio="none"
                aria-hidden="true"
                className="block w-full h-2.5"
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
                      strokeWidth={idx === 11 ? '1.4' : '0.9'}
                      opacity="0.72"
                    />
                  );
                })}
              </svg>
            </div>

            <div className="mt-1 flex items-center justify-between text-[11px] font-clock text-[var(--text-muted)]">
              <span>{PLAYSTYLES[playstyle].shortLabel}</span>
              <span className="font-bold text-[var(--text-secondary)]">
                {summary.done}/{summary.total}
              </span>
            </div>
          </div>
        </div>

        {/* Live 3-Cell Counters */}
        <dl className="mt-2.5 grid grid-cols-3 gap-1.5 text-center">
          <div className="lr-plate-inset px-1 py-1.5">
            <dt className="text-[11px] font-clock uppercase tracking-wide text-[var(--text-muted)]">
              Quests
            </dt>
            <dd className="text-[11px] font-clock font-bold text-[var(--text-primary)] mt-0.5">
              {summary.sideQuests.done}/{summary.sideQuests.total}
            </dd>
          </div>
          <div className="lr-plate-inset px-1 py-1.5">
            <dt className="text-[11px] font-clock uppercase tracking-wide text-[var(--text-muted)]">
              Canvas
            </dt>
            <dd className="text-[11px] font-clock font-bold text-[var(--text-primary)] mt-0.5">
              {summary.canvas.total ? `${summary.canvas.done}/${summary.canvas.total}` : '—'}
            </dd>
          </div>
          <div className="lr-plate-inset px-1 py-1.5">
            <dt className="text-[11px] font-clock uppercase tracking-wide text-[var(--text-muted)]">
              Last Ones
            </dt>
            <dd className="text-[11px] font-clock font-bold text-[var(--text-primary)] mt-0.5">
              {summary.lastOnes.total ? `${summary.lastOnes.done}/${summary.lastOnes.total}` : '—'}
            </dd>
          </div>
        </dl>
      </div>

      {/* LR Menu Section Header Bar */}
      <div className="px-3.5 pt-2 pb-1 flex items-center justify-between border-y border-[var(--menu-hairline)] bg-[var(--bg-inset)]">
        <span className="font-clock text-[11px] font-bold uppercase tracking-[0.12em] text-[var(--text-muted)]">
          Main Menu
        </span>
        <span className="font-display text-[11px] font-bold tracking-[0.08em] text-[var(--accent-brass-strong)]">
          Walkthrough &amp; Lists
        </span>
      </div>

      {/* Ornate Brass-Framed Velvet Navigation Menu with Sweeping Gilded Clock-Hand Pointer */}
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
                  className={`lr-menu-item lr-touch-target w-full flex items-center gap-1.5 px-2 py-2 text-left ${
                    isActive
                      ? 'text-[var(--text-primary)]'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {/* Sweeping Gilded Clock-Hand Active Pointer (or Roman numeral index) */}
                  <span
                    aria-hidden="true"
                    className="w-6 flex items-center justify-center shrink-0"
                  >
                    {isActive ? (
                      <ClockHandPointerIcon className="lr-menu-pointer w-6 h-3.5" />
                    ) : (
                      <span className="font-display text-xs font-bold text-[var(--accent-brass-strong)] opacity-85">
                        {roman}
                      </span>
                    )}
                  </span>

                  <Icon
                    className={`w-[18px] h-[18px] shrink-0 ${
                      isActive
                        ? 'text-[var(--accent-brass-strong)]'
                        : 'text-[var(--text-secondary)]'
                    }`}
                  />

                  <span className="min-w-0 flex-1 pl-0.5">
                    <span className="block text-[13px] font-semibold leading-tight truncate">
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

      <div className="lr-divider px-3" aria-hidden="true" />

      {/* Pinned Controls: Spoilers / Eclipse-Alabaster Theme / Ark Vault Backup */}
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
              <EyeOff
                className="w-3.5 h-3.5 text-[var(--accent-brass-strong)] shrink-0"
                aria-hidden="true"
              />
            ) : (
              <Eye
                className="w-3.5 h-3.5 text-[var(--accent-crimson-strong)] shrink-0"
                aria-hidden="true"
              />
            )}
            <span>{spoilerSafe ? 'Safe' : 'Spoilers'}</span>
          </button>

          <button
            type="button"
            aria-pressed={isLightTheme}
            aria-label={isLightTheme ? 'Switch to dark theme' : 'Switch to light theme'}
            onClick={() => updatePreferences({ theme: isLightTheme ? 'dark' : 'light' })}
            className="lr-touch-target inline-flex items-center justify-center gap-1 px-1.5 py-2 text-[11px] font-clock font-bold uppercase tracking-wide lr-btn-ghost aria-pressed:border-[var(--accent-brass-strong)]"
            title={isLightTheme ? 'Switch to dark theme' : 'Switch to light theme'}
          >
            <EclipseThemeIcon isLight={isLightTheme} className="w-3.5 h-3.5 shrink-0" />
            <span>{isLightTheme ? 'Light' : 'Dark'}</span>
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
          <ArkChestIcon className="w-4 h-4 text-[var(--accent-brass-strong)] shrink-0" />
          <span>Backup &amp; Restore</span>
        </button>
      </div>
    </div>
  );
}
