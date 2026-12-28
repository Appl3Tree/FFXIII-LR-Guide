import { Eye, EyeOff } from 'lucide-react';
import { useEffect, useId, useState, type MouseEvent } from 'react';

interface SpoilerTextProps {
  safe: string;
  real: string;
  spoilerSafe: boolean;
  className?: string;
}

export function SpoilerText({
  safe,
  real,
  spoilerSafe,
  className = '',
}: SpoilerTextProps) {
  const [revealed, setRevealed] = useState(false);
  const [announcement, setAnnouncement] = useState('');
  const contentId = useId();

  useEffect(() => {
    setRevealed(false);
    setAnnouncement('');
  }, [safe, real, spoilerSafe]);

  if (!spoilerSafe || safe === real) {
    return <span className={className}>{real}</span>;
  }

  const handleToggle = (e: MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    const next = !revealed;
    setRevealed(next);
    setAnnouncement(next ? `Spoiler revealed: ${real}` : `Spoiler hidden: ${safe}`);
  };

  return (
    <span className={`inline-flex flex-wrap items-baseline gap-1.5 ${className}`}>
      <span id={contentId}>{revealed ? real : safe}</span>
      <button
        type="button"
        onClick={handleToggle}
        aria-expanded={revealed}
        aria-controls={contentId}
        aria-label={revealed ? `Hide spoiler for ${safe}` : `Reveal spoiler for ${safe}`}
        className="lr-touch-target inline-flex items-center gap-1 px-1.5 py-0.5 text-[11px] font-clock font-semibold uppercase tracking-wider lr-btn-ghost align-baseline"
      >
        {revealed ? (
          <>
            <EyeOff className="w-3 h-3" aria-hidden="true" />
            <span>Hide</span>
          </>
        ) : (
          <>
            <Eye className="w-3 h-3" aria-hidden="true" />
            <span>Reveal</span>
          </>
        )}
      </button>
      <span role="status" aria-live="polite" className="sr-only">
        {announcement}
      </span>
    </span>
  );
}
