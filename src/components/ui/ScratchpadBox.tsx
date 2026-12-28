import { NotebookPen, Trash2 } from 'lucide-react';
import { useId } from 'react';
import { useGuideProgress } from '../../hooks/useGuideProgress';
import { MAX_NOTE_LENGTH } from '../../lib/storage';

interface ScratchpadBoxProps {
  noteKey: string;
  label: string;
  placeholder?: string;
  rows?: number;
}

export function ScratchpadBox({
  noteKey,
  label,
  placeholder = 'Jot down EP plan, garb swaps, shop reminders, or quest timers...',
  rows = 3,
}: ScratchpadBoxProps) {
  const { state, setNote, getAuthGeneration } = useGuideProgress();
  const textareaId = useId();
  const value = state.notes[noteKey] ?? '';

  const handleChange = (next: string) => {
    setNote(noteKey, next.slice(0, MAX_NOTE_LENGTH), getAuthGeneration());
  };

  return (
    <div className="lr-plate-subtle p-3.5">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
        <label
          htmlFor={textareaId}
          className="inline-flex items-center gap-2 text-xs font-clock font-bold uppercase tracking-wider text-[var(--accent-brass-strong)]"
        >
          <NotebookPen className="w-3.5 h-3.5" aria-hidden="true" />
          <span>{label}</span>
        </label>
        <div className="flex items-center gap-3">
          <span className="text-xs font-clock text-[var(--text-muted)]">
            {value.length} / {MAX_NOTE_LENGTH}
          </span>
          {value.length > 0 && (
            <button
              type="button"
              onClick={() => handleChange('')}
              className="lr-touch-target inline-flex items-center gap-1 px-2 py-1 text-xs font-clock font-semibold uppercase tracking-wider lr-btn-ghost"
            >
              <Trash2 className="w-3 h-3" aria-hidden="true" />
              <span>Clear</span>
            </button>
          )}
        </div>
      </div>
      <textarea
        id={textareaId}
        rows={rows}
        value={value}
        maxLength={MAX_NOTE_LENGTH}
        onChange={(e) => handleChange(e.target.value)}
        placeholder={placeholder}
        className="w-full p-2.5 text-base sm:text-sm lr-control resize-y placeholder:text-[var(--text-muted)]"
      />
    </div>
  );
}
