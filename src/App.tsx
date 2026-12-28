import {
  AlertTriangle,
  ChevronUp,
  Cloud,
  CloudOff,
  PanelRightOpen,
  RefreshCw,
  Search,
  X,
} from 'lucide-react';
import {
  lazy,
  Suspense,
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from 'react';
import { DoomsdayClockCrest } from './components/svg/DoomsdayClockCrest';
import { ClockworkRightDock } from './components/ui/ClockworkRightDock';
import { ViewBoundary } from './components/ui/ViewBoundary';
import { ClockworkHubView } from './components/views/ClockworkHubView';
import type { ScheduleJumpRequest } from './components/views/ScheduleWalkthroughView';
import type { SimpleJumpRequest } from './components/views/SideQuestsView';
import { DAY_META } from './data/dayMeta';
import { useGuideProgress } from './hooks/useGuideProgress';
import { prefersReducedMotion } from './lib/spoiler';
import type { ActiveView, SearchResultItem } from './types/guide';

const AuthSyncModal = lazy(() =>
  import('./components/ui/AuthSyncModal').then((m) => ({ default: m.AuthSyncModal })),
);
const BackupModal = lazy(() =>
  import('./components/ui/BackupModal').then((m) => ({ default: m.BackupModal })),
);
const CommandPalette = lazy(() =>
  import('./components/ui/CommandPalette').then((m) => ({ default: m.CommandPalette })),
);
const SyncConflictModal = lazy(() =>
  import('./components/ui/SyncConflictModal').then((m) => ({ default: m.SyncConflictModal })),
);

const ScheduleWalkthroughView = lazy(() =>
  import('./components/views/ScheduleWalkthroughView').then((m) => ({
    default: m.ScheduleWalkthroughView,
  })),
);
const SideQuestsView = lazy(() =>
  import('./components/views/SideQuestsView').then((m) => ({ default: m.SideQuestsView })),
);
const CanvasView = lazy(() =>
  import('./components/views/CanvasView').then((m) => ({ default: m.CanvasView })),
);
const LastOnesLairView = lazy(() =>
  import('./components/views/LastOnesLairView').then((m) => ({ default: m.LastOnesLairView })),
);
const BestiaryView = lazy(() =>
  import('./components/views/BestiaryView').then((m) => ({ default: m.BestiaryView })),
);
const GarbsGearView = lazy(() =>
  import('./components/views/GarbsGearView').then((m) => ({ default: m.GarbsGearView })),
);
const NgPlusTrophiesView = lazy(() =>
  import('./components/views/NgPlusTrophiesView').then((m) => ({ default: m.NgPlusTrophiesView })),
);

type ActiveModal = 'search' | 'auth' | 'backup' | null;

interface ReturnOrigin {
  day: number;
  blockId: string;
  label: string;
}

const VIEW_LABELS: Record<ActiveView, string> = {
  hub: 'Doomsday Hub',
  schedule: 'Day 0–14 Schedule',
  sidequests: 'Side Quests',
  canvas: 'Canvas of Prayers',
  lastones: 'Last Ones & Lair',
  bestiary: 'Bestiary',
  gear: 'Garbs, Gear & Shops',
  trophies: 'NG+ & Achievements',
};

const DRAWER_FOCUSABLE =
  'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

function ScrollToTopButton() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let rafId: number | null = null;
    const onScroll = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = null;
        setVisible(window.scrollY > 420);
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={() => {
        window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
        document.getElementById('main-content')?.focus({ preventScroll: true });
      }}
      aria-label="Scroll back to top"
      className="fixed bottom-4 right-4 lg:right-[268px] z-30 lr-touch-target inline-flex items-center gap-1.5 px-3 py-2 text-xs font-clock font-bold uppercase tracking-wider lr-plate hover:border-[var(--accent-brass-strong)] shadow-lg"
    >
      <ChevronUp className="w-4 h-4 text-[var(--accent-brass-strong)]" aria-hidden="true" />
      <span>Top</span>
    </button>
  );
}

function ViewLoadingFallback({ label }: { label: string }) {
  return (
    <div className="lr-plate p-8 text-center space-y-2" role="status" aria-live="polite">
      <div className="font-clock text-xs font-bold uppercase tracking-[0.16em] text-[var(--accent-brass-strong)]">
        Winding the Clockwork…
      </div>
      <p className="text-sm text-[var(--text-secondary)]">Loading {label}</p>
    </div>
  );
}

export default function App() {
  const { state, user, firebaseEnabled, syncStatus, conflict, updatePreferences } =
    useGuideProgress();
  const [activeView, setActiveView] = useState<ActiveView>('hub');
  const [activeModal, setActiveModal] = useState<ActiveModal>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [returnOrigin, setReturnOrigin] = useState<ReturnOrigin | null>(null);

  const [scheduleJump, setScheduleJump] = useState<ScheduleJumpRequest | null>(null);
  const [sqJump, setSqJump] = useState<SimpleJumpRequest | null>(null);
  const [canvasJump, setCanvasJump] = useState<SimpleJumpRequest | null>(null);
  const [lairJump, setLairJump] = useState<SimpleJumpRequest | null>(null);
  const [bestiaryJump, setBestiaryJump] = useState<SimpleJumpRequest | null>(null);
  const [gearJump, setGearJump] = useState<SimpleJumpRequest | null>(null);
  const [trophyJump, setTrophyJump] = useState<SimpleJumpRequest | null>(null);

  const headerRef = useRef<HTMLElement>(null);
  const shellRef = useRef<HTMLDivElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);
  const drawerPrevFocusRef = useRef<HTMLElement | null>(null);
  const lastShellFocusRef = useRef<HTMLElement | null>(null);
  const wasShellInertRef = useRef(false);
  const jumpNonceRef = useRef(0);

  const { activeDay, spoilerSafe, theme } = state.preferences;

  // Keep native color-scheme synced with Light / Dark mode
  useEffect(() => {
    document.documentElement.style.colorScheme = theme === 'light' ? 'light' : 'dark';
  }, [theme]);

  // Auto-close any open modal or mobile drawer if a sync conflict arrives
  useEffect(() => {
    if (conflict) {
      setActiveModal(null);
      setDrawerOpen(false);
    }
  }, [conflict]);

  // Single cached ResizeObserver for --lr-header-height
  useEffect(() => {
    const headerEl = headerRef.current;
    if (!headerEl) return;
    let lastHeight = 0;
    const applyHeight = (h: number) => {
      const rounded = Math.round(h);
      if (rounded > 0 && rounded !== lastHeight) {
        lastHeight = rounded;
        document.documentElement.style.setProperty('--lr-header-height', `${rounded}px`);
      }
    };
    applyHeight(headerEl.getBoundingClientRect().height);

    if (typeof ResizeObserver === 'undefined') return;
    const observer = new ResizeObserver((entries) => {
      const rect = entries[0]?.contentRect;
      if (rect) applyHeight(rect.height);
    });
    observer.observe(headerEl);
    return () => observer.disconnect();
  }, []);

  // Clear inert synchronously before modal/drawer unmount restores focus, and
  // apply inert in useEffect after child overlays have captured previous focus.
  const isShellInert = Boolean(activeModal || drawerOpen || conflict);
  useLayoutEffect(() => {
    const el = shellRef.current;
    if (!el) return;
    if (!isShellInert) {
      el.inert = false;
    } else if (!wasShellInertRef.current) {
      const active = document.activeElement;
      if (active instanceof HTMLElement && el.contains(active)) {
        lastShellFocusRef.current = active;
      }
    }
  }, [isShellInert]);

  useEffect(() => {
    const el = shellRef.current;
    if (!el) return;
    if (isShellInert) {
      el.inert = true;
    } else if (wasShellInertRef.current) {
      const active = document.activeElement;
      const prev = lastShellFocusRef.current;
      if (
        (!active || active === document.body || !el.contains(active)) &&
        prev &&
        prev.isConnected
      ) {
        prev.focus({ preventScroll: true });
      }
    }
    wasShellInertRef.current = isShellInert;
  }, [isShellInert]);

  // Close mobile drawer if viewport expands past lg (1024px)
  useEffect(() => {
    if (!drawerOpen || typeof window.matchMedia !== 'function') return;
    const mq = window.matchMedia('(min-width: 1024px)');
    const onChange = (e: MediaQueryListEvent) => {
      if (e.matches) setDrawerOpen(false);
    };
    if (mq.matches) {
      setDrawerOpen(false);
      return;
    }
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, [drawerOpen]);

  const isDrawerVisible = drawerOpen && !conflict;

  // Focus trap & Escape handling for mobile right slide-over drawer
  useEffect(() => {
    if (!isDrawerVisible) return;
    const shellEl = shellRef.current;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    drawerPrevFocusRef.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;
    drawerRef.current?.focus({ preventScroll: true });

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.isComposing) return;
      if (e.key === 'Escape') {
        e.preventDefault();
        setDrawerOpen(false);
        return;
      }
      if (e.key === 'Tab' && drawerRef.current) {
        const drawer = drawerRef.current;
        const items = Array.from(
          drawer.querySelectorAll<HTMLElement>(DRAWER_FOCUSABLE),
        ).filter((node) => node.getClientRects().length > 0);
        if (items.length === 0) {
          e.preventDefault();
          drawer.focus({ preventScroll: true });
          return;
        }
        const first = items[0]!;
        const last = items[items.length - 1]!;
        const active = document.activeElement;
        if (!active || !drawer.contains(active) || active === drawer) {
          e.preventDefault();
          (e.shiftKey ? last : first).focus();
        } else if (e.shiftKey && active === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && active === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevOverflow;
      const prev = drawerPrevFocusRef.current;
      if (prev && prev.isConnected && !shellEl?.inert) {
        prev.focus({ preventScroll: true });
      }
    };
  }, [isDrawerVisible]);

  // Global Ctrl+K / Cmd+K search shortcut
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.isComposing || conflict) return;
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setDrawerOpen(false);
        setActiveModal((prev) => (prev === 'search' ? null : 'search'));
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [conflict]);

  const nextNonce = () => {
    jumpNonceRef.current += 1;
    return jumpNonceRef.current;
  };

  const clearAllJumps = useCallback(() => {
    setScheduleJump(null);
    setSqJump(null);
    setCanvasJump(null);
    setLairJump(null);
    setBestiaryJump(null);
    setGearJump(null);
    setTrophyJump(null);
  }, []);

  const captureScheduleReturnOrigin = useCallback(
    (explicitBlockId?: string) => {
      const focusedBlockId =
        explicitBlockId ||
        (document.activeElement instanceof HTMLElement
          ? document.activeElement.closest<HTMLElement>('li[id^="day"]')?.id
          : undefined) ||
        DAY_META.find((d) => d.day === activeDay)?.blockIds[0] ||
        '';
      setReturnOrigin({
        day: activeDay,
        blockId: focusedBlockId,
        label: `Day ${activeDay} Schedule`,
      });
    },
    [activeDay],
  );

  const handleNavigateView = useCallback(
    (view: ActiveView) => {
      clearAllJumps();
      if (view === 'hub' || view === 'schedule') {
        setReturnOrigin(null);
      } else if (activeView === 'schedule') {
        captureScheduleReturnOrigin();
      }
      setActiveView(view);
      window.scrollTo({ top: 0, behavior: 'auto' });
    },
    [activeView, captureScheduleReturnOrigin, clearAllJumps],
  );

  const handleJumpToSchedule = useCallback(
    (day: number, anchorId?: string) => {
      setReturnOrigin(null);
      updatePreferences({ activeDay: day });
      setActiveView('schedule');
      setScheduleJump({ day, anchorId, nonce: nextNonce() });
      if (!anchorId) {
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
    },
    [updatePreferences],
  );

  const handleJumpToSideQuest = useCallback((anchorId: string) => {
    setActiveView('sidequests');
    setSqJump({ anchorId, nonce: nextNonce() });
  }, []);

  const handleJumpToCanvas = useCallback((anchorId: string) => {
    setActiveView('canvas');
    setCanvasJump({ anchorId, nonce: nextNonce() });
  }, []);

  const handleJumpToLastOne = useCallback((anchorId: string) => {
    setActiveView('lastones');
    setLairJump({ anchorId, nonce: nextNonce() });
  }, []);

  const handleJumpToBestiary = useCallback((anchorId: string) => {
    setActiveView('bestiary');
    setBestiaryJump({ anchorId, nonce: nextNonce() });
  }, []);

  const handleJumpToGear = useCallback((anchorId: string) => {
    setActiveView('gear');
    setGearJump({ anchorId, nonce: nextNonce() });
  }, []);

  const handleJumpToTrophy = useCallback((anchorId: string) => {
    setActiveView('trophies');
    setTrophyJump({ anchorId, nonce: nextNonce() });
  }, []);

  const handleJumpToSideQuestFromSchedule = useCallback(
    (anchorId: string, fromBlockId?: string) => {
      captureScheduleReturnOrigin(fromBlockId);
      handleJumpToSideQuest(anchorId);
    },
    [captureScheduleReturnOrigin, handleJumpToSideQuest],
  );

  const handleJumpToCanvasFromSchedule = useCallback(
    (anchorId: string, fromBlockId?: string) => {
      captureScheduleReturnOrigin(fromBlockId);
      handleJumpToCanvas(anchorId);
    },
    [captureScheduleReturnOrigin, handleJumpToCanvas],
  );

  const handleJumpToBestiaryFromSchedule = useCallback(
    (anchorId: string, fromBlockId?: string) => {
      captureScheduleReturnOrigin(fromBlockId);
      handleJumpToBestiary(anchorId);
    },
    [captureScheduleReturnOrigin, handleJumpToBestiary],
  );

  const handleJumpToLastOneFromSchedule = useCallback(
    (anchorId: string, fromBlockId?: string) => {
      captureScheduleReturnOrigin(fromBlockId);
      handleJumpToLastOne(anchorId);
    },
    [captureScheduleReturnOrigin, handleJumpToLastOne],
  );

  const handleJumpToTrophyFromSchedule = useCallback(
    (anchorId: string, fromBlockId?: string) => {
      captureScheduleReturnOrigin(fromBlockId);
      handleJumpToTrophy(anchorId);
    },
    [captureScheduleReturnOrigin, handleJumpToTrophy],
  );

  const handleSearchSelect = useCallback(
    (item: SearchResultItem) => {
      if (
        activeView === 'schedule' &&
        item.targetView !== 'hub' &&
        item.targetView !== 'schedule'
      ) {
        captureScheduleReturnOrigin();
      }
      switch (item.targetView) {
        case 'schedule':
          handleJumpToSchedule(item.targetDay ?? activeDay, item.targetAnchorId);
          break;
        case 'sidequests':
          if (item.targetAnchorId) handleJumpToSideQuest(item.targetAnchorId);
          else handleNavigateView('sidequests');
          break;
        case 'canvas':
          if (item.targetAnchorId) handleJumpToCanvas(item.targetAnchorId);
          else handleNavigateView('canvas');
          break;
        case 'lastones':
          if (item.targetAnchorId) handleJumpToLastOne(item.targetAnchorId);
          else handleNavigateView('lastones');
          break;
        case 'bestiary':
          if (item.targetAnchorId) handleJumpToBestiary(item.targetAnchorId);
          else handleNavigateView('bestiary');
          break;
        case 'gear':
          if (item.targetAnchorId) handleJumpToGear(item.targetAnchorId);
          else handleNavigateView('gear');
          break;
        case 'trophies':
          if (item.targetAnchorId) handleJumpToTrophy(item.targetAnchorId);
          else handleNavigateView('trophies');
          break;
        default:
          handleNavigateView('hub');
      }
    },
    [
      activeDay,
      activeView,
      captureScheduleReturnOrigin,
      handleJumpToBestiary,
      handleJumpToCanvas,
      handleJumpToGear,
      handleJumpToLastOne,
      handleJumpToSchedule,
      handleJumpToSideQuest,
      handleJumpToTrophy,
      handleNavigateView,
    ],
  );

  const syncChipLabel = (() => {
    if (!firebaseEnabled) return 'Save & Sync';
    if (syncStatus === 'conflict') return 'Resolve Sync';
    if (syncStatus === 'saving' || syncStatus === 'loading-cloud') return 'Syncing…';
    if (syncStatus === 'error') return 'Sync Retry';
    if (user && syncStatus === 'saved') return 'Synced';
    return 'Save & Sync';
  })();

  return (
    <>
      {/* Background Shell (set inert when modal or mobile drawer is open) */}
      <div ref={shellRef} className="min-h-screen flex flex-col">
        {/* Skip link */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:px-4 focus:py-2 lr-bevel-cta text-xs"
        >
          Skip to main guide content
        </a>

        {/* Sticky Top 60px 13-Day Clock Ribbon */}
        <header
          ref={headerRef}
          className="sticky top-0 z-30 min-h-[60px] bg-[var(--bg-header)] border-b border-[var(--border-brass)]"
        >
          <div className="max-w-[1480px] mx-auto px-3 sm:px-4 min-h-[60px] flex items-center justify-between gap-2 sm:gap-3">
            {/* Crest + Single Semantic H1 (visible across every viewport 390px..1440px+) */}
            <h1 className="m-0 leading-none min-w-0">
              <button
                type="button"
                onClick={() => handleNavigateView('hub')}
                className="inline-flex items-center gap-2 sm:gap-2.5 text-left group py-1 max-w-full"
              >
                <DoomsdayClockCrest activeDay={activeDay} size={34} className="shrink-0" />
                <span className="min-w-0">
                  <span className="block font-display text-sm sm:text-base font-bold tracking-[0.02em] sm:tracking-[0.03em] text-[var(--text-primary)] group-hover:text-[var(--accent-brass-strong)] leading-tight truncate">
                    LIGHTNING RETURNS
                  </span>
                  <span className="block font-clock text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.13em] sm:tracking-[0.15em] text-[var(--accent-brass-strong)] leading-tight truncate">
                    FFXIII · 100% Guide
                  </span>
                </span>
              </button>
            </h1>

            {/* 13-Day Clock Ribbon D0–D14 (xl+) */}
            <nav
              aria-label="13-Day Clock Ribbon"
              className="hidden xl:flex items-center gap-0.5 px-1.5 py-1 bg-[var(--bg-inset)] border border-[var(--border-subtle)] rounded-[2px]"
            >
              {DAY_META.map((d) => {
                const isSelected = activeView === 'schedule' && activeDay === d.day;
                const isFocusDay = activeDay === d.day;
                return (
                  <button
                    key={d.day}
                    type="button"
                    onClick={() => handleJumpToSchedule(d.day)}
                    aria-label={`Jump to Day ${d.day}`}
                    aria-current={isSelected ? 'true' : undefined}
                    title={`${d.dayCode}: ${spoilerSafe ? d.safeTitle : d.realTitle}`}
                    className={`relative px-1.5 py-1 text-[11px] font-clock font-bold uppercase tracking-wider rounded-[2px] transition-colors ${
                      isSelected
                        ? 'bg-[var(--accent-brass)] text-[var(--accent-brass-ink)]'
                        : isFocusDay
                          ? 'bg-[var(--accent-brass-soft)] text-[var(--accent-brass-strong)] border border-[var(--border-brass)]'
                          : 'text-[var(--text-secondary)] hover:bg-[var(--bg-elevated)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    D{d.day}
                    {d.hasCutoff && (
                      <span
                        aria-hidden="true"
                        className="absolute top-0.5 right-0.5 w-1 h-1 bg-[var(--accent-crimson)]"
                      />
                    )}
                  </button>
                );
              })}
            </nav>

            {/* Right Controls: Compact Day Pill (<xl), Search, Save & Sync, Drawer (<lg) */}
            <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
              <button
                type="button"
                onClick={() => handleJumpToSchedule(activeDay)}
                className="hidden sm:inline-flex xl:hidden items-center lr-touch-target px-2.5 py-1.5 text-xs font-clock font-bold uppercase tracking-wider lr-btn-ghost text-[var(--accent-brass-strong)]"
                title="Open active day schedule"
              >
                Day {activeDay}
              </button>

              <button
                type="button"
                onClick={() => setActiveModal('search')}
                aria-label="Search guide (Ctrl+K)"
                className="lr-touch-target inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 text-xs font-clock font-bold uppercase tracking-wider lr-btn-ghost"
              >
                <Search className="w-3.5 h-3.5 text-[var(--accent-brass-strong)]" aria-hidden="true" />
                <span className="hidden sm:inline">Search</span>
                <kbd className="hidden md:inline-block ml-1 px-1 py-0.5 text-[10px] bg-[var(--bg-inset)] border border-[var(--border-subtle)] text-[var(--text-muted)]">
                  Ctrl K
                </kbd>
              </button>

              <button
                type="button"
                onClick={() => setActiveModal('auth')}
                aria-label={syncChipLabel}
                className={`lr-touch-target inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 text-xs font-clock font-bold uppercase tracking-wider ${
                  syncStatus === 'conflict' || syncStatus === 'error'
                    ? 'bg-[var(--accent-crimson-soft)] border border-[var(--border-crimson)] text-[var(--accent-crimson-strong)]'
                    : 'lr-btn-ghost'
                }`}
              >
                {syncStatus === 'saving' || syncStatus === 'loading-cloud' ? (
                  <RefreshCw className="w-3.5 h-3.5 animate-spin" aria-hidden="true" />
                ) : syncStatus === 'conflict' || syncStatus === 'error' ? (
                  <AlertTriangle className="w-3.5 h-3.5" aria-hidden="true" />
                ) : user ? (
                  <Cloud className="w-3.5 h-3.5 text-[var(--accent-emerald)]" aria-hidden="true" />
                ) : (
                  <CloudOff className="w-3.5 h-3.5 text-[var(--accent-brass-strong)]" aria-hidden="true" />
                )}
                <span className="hidden sm:inline">{syncChipLabel}</span>
              </button>

              <button
                type="button"
                aria-expanded={drawerOpen}
                aria-controls="celestial-drawer"
                aria-label="Open Celestial Index menu"
                onClick={() => setDrawerOpen(true)}
                className="lg:hidden lr-touch-target inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-clock font-bold uppercase tracking-wider lr-btn-active"
              >
                <PanelRightOpen className="w-4 h-4" aria-hidden="true" />
                <span className="hidden sm:inline">Index</span>
              </button>
            </div>
          </div>
        </header>

        {/* Main Workspace (LEFT) + Pinned 252px Right Celestial Index Spine (RIGHT) */}
        <div className="flex-1 w-full max-w-[1480px] mx-auto lg:grid lg:grid-cols-[minmax(0,1fr)_252px]">
          <main
            id="main-content"
            tabIndex={-1}
            className="min-w-0 px-3 sm:px-5 lg:px-7 py-5 sm:py-6"
          >
            {returnOrigin && activeView !== 'hub' && activeView !== 'schedule' && (
              <div
                role="region"
                aria-label="Return to schedule"
                className="sticky top-[calc(var(--lr-header-height,60px)+8px)] z-20 mb-4 lr-plate px-3 py-2 flex items-center justify-between gap-2 shadow-md bg-[var(--bg-elevated)]"
              >
                <button
                  type="button"
                  onClick={() =>
                    handleJumpToSchedule(
                      returnOrigin.day,
                      returnOrigin.blockId || undefined,
                    )
                  }
                  className="lr-touch-target inline-flex items-center gap-1.5 text-xs font-clock font-bold uppercase tracking-wider text-[var(--accent-brass-strong)] hover:text-[var(--text-primary)]"
                >
                  <span>← Return to {returnOrigin.label}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setReturnOrigin(null)}
                  aria-label="Dismiss return bar"
                  className="lr-touch-target inline-flex items-center justify-center w-8 h-8 lr-btn-ghost shrink-0"
                >
                  <X className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            )}

            <ViewBoundary
              key={activeView}
              viewName={VIEW_LABELS[activeView]}
              onReturnHub={() => handleNavigateView('hub')}
            >
              {activeView === 'hub' ? (
                <ClockworkHubView
                  onNavigateView={handleNavigateView}
                  onJumpToSchedule={handleJumpToSchedule}
                  onJumpToSideQuest={handleJumpToSideQuest}
                  onJumpToCanvas={handleJumpToCanvas}
                  onJumpToLastOne={handleJumpToLastOne}
                />
              ) : (
                <Suspense fallback={<ViewLoadingFallback label={VIEW_LABELS[activeView]} />}>
                  {activeView === 'schedule' && (
                    <ScheduleWalkthroughView
                      jumpRequest={scheduleJump}
                      onJumpToSideQuest={handleJumpToSideQuestFromSchedule}
                      onJumpToCanvas={handleJumpToCanvasFromSchedule}
                      onJumpToBestiary={handleJumpToBestiaryFromSchedule}
                      onJumpToLastOne={handleJumpToLastOneFromSchedule}
                      onJumpToTrophy={handleJumpToTrophyFromSchedule}
                    />
                  )}
                  {activeView === 'sidequests' && <SideQuestsView jumpRequest={sqJump} />}
                  {activeView === 'canvas' && <CanvasView jumpRequest={canvasJump} />}
                  {activeView === 'lastones' && (
                    <LastOnesLairView
                      jumpRequest={lairJump}
                      onJumpToBestiary={handleJumpToBestiary}
                    />
                  )}
                  {activeView === 'bestiary' && <BestiaryView jumpRequest={bestiaryJump} />}
                  {activeView === 'gear' && (
                    <GarbsGearView
                      jumpRequest={gearJump}
                      onJumpToBestiary={handleJumpToBestiary}
                    />
                  )}
                  {activeView === 'trophies' && <NgPlusTrophiesView jumpRequest={trophyJump} />}
                </Suspense>
              )}
            </ViewBoundary>
          </main>

          {/* Right-Docked 252px Celestial Index Spine (Desktop lg+) */}
          <aside
            aria-label="Celestial Index"
            className="hidden lg:block sticky top-[var(--lr-header-height)] h-[calc(100vh-var(--lr-header-height))]"
          >
            <ClockworkRightDock
              activeView={activeView}
              onSelectView={handleNavigateView}
              onOpenBackup={() => setActiveModal('backup')}
            />
          </aside>
        </div>

        <ScrollToTopButton />
      </div>

      {/* Mobile / Tablet (<lg) Right Slide-Over Celestial Index Drawer */}
      {isDrawerVisible && (
        <div
          className="fixed inset-0 z-40 lg:hidden flex justify-end"
          style={{ backgroundColor: 'var(--scrim)' }}
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) setDrawerOpen(false);
          }}
        >
          <div
            ref={drawerRef}
            id="celestial-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Celestial Index"
            tabIndex={-1}
            className="w-[272px] max-w-[85vw] h-full shadow-2xl"
          >
            <ClockworkRightDock
              activeView={activeView}
              onSelectView={handleNavigateView}
              onOpenBackup={() => {
                setDrawerOpen(false);
                setActiveModal('backup');
              }}
              isDrawer
              onCloseDrawer={() => setDrawerOpen(false)}
            />
          </div>
        </div>
      )}

      {/* Lazy Modals */}
      <Suspense fallback={null}>
        {!conflict && activeModal === 'search' && (
          <CommandPalette
            open
            spoilerSafe={spoilerSafe}
            onClose={() => setActiveModal(null)}
            onSelect={handleSearchSelect}
          />
        )}

        {!conflict && activeModal === 'auth' && (
          <AuthSyncModal
            open
            onClose={() => setActiveModal(null)}
            onOpenBackup={() => setActiveModal('backup')}
          />
        )}

        {!conflict && activeModal === 'backup' && (
          <BackupModal open onClose={() => setActiveModal(null)} />
        )}

        {Boolean(conflict) && <SyncConflictModal />}
      </Suspense>
    </>
  );
}
