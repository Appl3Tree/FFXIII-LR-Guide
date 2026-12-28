import { CornerDownLeft, Search, X } from 'lucide-react';
import { useEffect, useId, useRef, useState } from 'react';
import type { getSearchIndex, runSearch } from '../../lib/search';
import type { SearchResultItem, SearchResultKind } from '../../types/guide';
import { ModalShell } from './ModalShell';

interface SearchModule {
  getSearchIndex: typeof getSearchIndex;
  runSearch: typeof runSearch;
}

const KIND_LABELS: Record<SearchResultKind, string> = {
  day: 'Day',
  block: 'Schedule',
  sidequest: 'Side Quest',
  canvas: 'Canvas',
  lastone: 'Last One',
  enemy: 'Bestiary',
  garb: 'Garb',
  weapon: 'Weapon',
  shield: 'Shield',
  accessory: 'Accessory',
  item: 'Item',
  shop: 'Shop',
  achievement: 'Achievement',
};

interface CommandPaletteProps {
  open: boolean;
  spoilerSafe: boolean;
  onClose: () => void;
  onSelect: (item: SearchResultItem) => void;
}

export function CommandPalette({
  open,
  spoilerSafe,
  onClose,
  onSelect,
}: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<SearchResultItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [searchMod, setSearchMod] = useState<SearchModule | null>(null);
  const searchRef = useRef<HTMLElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const lastNavSourceRef = useRef<'keyboard' | 'pointer'>('keyboard');
  const queryRef = useRef(query);
  const resultsRef = useRef(results);
  const activeIndexRef = useRef(activeIndex);
  const onCloseRef = useRef(onClose);
  const onSelectRef = useRef(onSelect);
  const inputId = useId();
  const listboxId = useId();

  queryRef.current = query;
  resultsRef.current = results;
  activeIndexRef.current = activeIndex;
  onCloseRef.current = onClose;
  onSelectRef.current = onSelect;

  useEffect(() => {
    if (!open || searchMod) return;
    let cancelled = false;
    setLoading(true);
    import('../../lib/search')
      .then((mod) => {
        if (!cancelled) {
          setSearchMod(mod);
          setLoading(false);
        }
      })
      .catch(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [open, searchMod]);

  useEffect(() => {
    if (!open || !searchMod) return;
    const index = searchMod.getSearchIndex(spoilerSafe);
    const next = searchMod.runSearch(query, index, 28);
    setResults(next);
    setActiveIndex(0);
  }, [open, searchMod, spoilerSafe, query]);

  useEffect(() => {
    if (!open) {
      setQuery('');
      setActiveIndex(0);
    }
  }, [open]);

  useEffect(() => {
    if (!open || lastNavSourceRef.current !== 'keyboard') return;
    const activeEl = listRef.current?.querySelector<HTMLElement>(
      `[data-result-index="${activeIndex}"]`,
    );
    activeEl?.scrollIntoView({ block: 'nearest' });
  }, [open, activeIndex]);

  useEffect(() => {
    if (!open) return;
    const onDialogKeyDown = (e: KeyboardEvent) => {
      if (e.isComposing) return;
      const dialogEl = searchRef.current?.closest('[role="dialog"]');
      if (dialogEl && document.activeElement && !dialogEl.contains(document.activeElement)) {
        return;
      }

      if (e.key === 'Escape') {
        e.preventDefault();
        if (queryRef.current.length > 0) {
          setQuery('');
          inputRef.current?.focus();
        } else {
          onCloseRef.current();
        }
        return;
      }

      const items = resultsRef.current;
      if (items.length === 0) return;

      if (e.key === 'ArrowDown') {
        e.preventDefault();
        lastNavSourceRef.current = 'keyboard';
        setActiveIndex((prev) => (prev + 1) % items.length);
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        lastNavSourceRef.current = 'keyboard';
        setActiveIndex((prev) => (prev - 1 + items.length) % items.length);
      } else if (e.key === 'Home') {
        e.preventDefault();
        lastNavSourceRef.current = 'keyboard';
        setActiveIndex(0);
      } else if (e.key === 'End') {
        e.preventDefault();
        lastNavSourceRef.current = 'keyboard';
        setActiveIndex(items.length - 1);
      } else if (e.key === 'Enter' && document.activeElement === inputRef.current) {
        const chosen = items[activeIndexRef.current];
        if (chosen) {
          e.preventDefault();
          onSelectRef.current(chosen);
          onCloseRef.current();
        }
      }
    };
    document.addEventListener('keydown', onDialogKeyDown);
    return () => document.removeEventListener('keydown', onDialogKeyDown);
  }, [open]);

  const activeItem = results[activeIndex];

  return (
    <ModalShell
      open={open}
      onClose={onClose}
      title="Search Guide"
      subtitle="Jump to any Day, Side Quest, Canvas task, Last One, Bestiary foe, Garb, Weapon, Shop, or Achievement."
      maxWidthClass="max-w-2xl"
      disableEscapeClose
      initialFocusRef={inputRef}
    >
      <search ref={searchRef} className="space-y-3">
        <div className="relative flex items-center">
          <label htmlFor={inputId} className="sr-only">
            Search the Lightning Returns guide
          </label>
          <Search
            className="w-4 h-4 text-[var(--text-muted)] absolute left-3 pointer-events-none"
            aria-hidden="true"
          />
          <input
            ref={inputRef}
            id={inputId}
            type="text"
            role="combobox"
            aria-autocomplete="list"
            aria-expanded={results.length > 0}
            aria-controls={results.length > 0 ? listboxId : undefined}
            aria-activedescendant={
              results.length > 0 && activeItem ? `${listboxId}-opt-${activeIndex}` : undefined
            }
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Try Whither Faith, Meonekton, Quiet Guardian, Roadworks, Zaltys..."
            className="w-full pl-9 pr-20 py-2.5 text-base sm:text-sm lr-control placeholder:text-[var(--text-muted)]"
          />
          {query.length > 0 && (
            <button
              type="button"
              onClick={() => {
                setQuery('');
                inputRef.current?.focus();
              }}
              className="lr-touch-target absolute right-1.5 inline-flex items-center gap-1 px-2 py-1 text-xs font-clock font-bold uppercase tracking-wider lr-btn-ghost"
            >
              <X className="w-3 h-3" aria-hidden="true" />
              <span>Clear</span>
            </button>
          )}
        </div>

        <div className="flex items-center justify-between text-xs font-clock text-[var(--text-muted)]">
          <span>
            {loading
              ? 'Loading guide index…'
              : query.trim()
                ? `${results.length} matching entries`
                : 'Quick jump: Day 0–14 walkthrough'}
          </span>
          <span className="hidden sm:inline">
            ↑↓ navigate · Enter jump · Esc {query ? 'clear' : 'close'}
          </span>
        </div>

        {!loading && results.length === 0 ? (
          <div className="lr-plate-inset p-6 text-center text-sm text-[var(--text-secondary)]">
            No guide entries match <strong className="text-[var(--text-primary)]">{query}</strong>.
            Try a shorter keyword, region, or equipment name.
          </div>
        ) : results.length > 0 ? (
          <ul
            ref={listRef}
            id={listboxId}
            role="listbox"
            aria-label="Search results"
            className="max-h-[52vh] overflow-y-auto divide-y divide-[var(--border-subtle)] border border-[var(--border-subtle)] bg-[var(--bg-inset)]"
          >
            {results.map((item, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <li
                  key={item.id}
                  id={`${listboxId}-opt-${idx}`}
                  role="option"
                  aria-selected={isSelected}
                  data-result-index={idx}
                  onMouseDown={(e) => e.preventDefault()}
                  onMouseMove={() => {
                    if (activeIndex !== idx) {
                      lastNavSourceRef.current = 'pointer';
                      setActiveIndex(idx);
                    }
                  }}
                  onClick={() => {
                    onSelect(item);
                    onClose();
                  }}
                  className={`cursor-pointer w-full text-left px-3 py-2.5 flex items-start justify-between gap-3 transition-colors ${
                    isSelected
                      ? 'bg-[var(--accent-brass-soft)] text-[var(--text-primary)]'
                      : 'hover:bg-[var(--bg-elevated)]'
                  }`}
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="px-1.5 py-0.5 text-[10px] font-clock font-bold uppercase tracking-wider bg-[var(--bg-elevated)] border border-[var(--border-brass)] text-[var(--accent-brass-strong)]">
                        {KIND_LABELS[item.kind]}
                      </span>
                      <span className="text-sm font-semibold text-[var(--text-primary)]">
                        {item.title}
                      </span>
                      {item.isMissable && (
                        <span className="px-1.5 py-0.5 text-[10px] font-clock font-bold uppercase tracking-wider bg-[var(--accent-crimson-soft)] border border-[var(--border-crimson)] text-[var(--accent-crimson-strong)]">
                          Missable
                        </span>
                      )}
                      {item.isNgPlus && (
                        <span className="px-1.5 py-0.5 text-[10px] font-clock font-bold uppercase tracking-wider bg-[var(--accent-brass-soft)] border border-[var(--border-brass)] text-[var(--accent-brass-strong)]">
                          NG+
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-[var(--text-secondary)] mt-1 line-clamp-2">
                      {item.subtitle}
                    </p>
                  </div>
                  {isSelected && (
                    <CornerDownLeft
                      className="w-4 h-4 text-[var(--accent-brass-strong)] shrink-0 mt-1"
                      aria-hidden="true"
                    />
                  )}
                </li>
              );
            })}
          </ul>
        ) : null}
      </search>
    </ModalShell>
  );
}
