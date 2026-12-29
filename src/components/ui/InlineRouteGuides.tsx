import { ChevronDown, Compass } from 'lucide-react';
import { cleanSpoilerText } from '../../lib/spoiler';
import type { WalkthroughRouteGuide } from '../../types/guide';

interface InlineRouteGuidesProps {
  guides?: WalkthroughRouteGuide[];
  spoilerSafe: boolean;
  indentClass?: string;
}

export function InlineRouteGuides({
  guides,
  spoilerSafe,
  indentClass = '',
}: InlineRouteGuidesProps) {
  if (!guides || guides.length === 0) return null;

  return (
    <div className={`space-y-2 ${indentClass}`}>
      {guides.map((guide) => {
        const stepCount = guide.sections.reduce((sum, sec) => sum + sec.steps.length, 0);
        const safeTitle = cleanSpoilerText(guide.title, spoilerSafe);
        const safeBadge = guide.badge ? cleanSpoilerText(guide.badge, spoilerSafe) : null;
        const safeSummary = guide.summary ? cleanSpoilerText(guide.summary, spoilerSafe) : null;

        return (
          <details
            key={guide.title}
            className="group lr-plate-inset border-[var(--border-brass)]"
          >
            <summary className="lr-touch-target cursor-pointer select-none list-none [&::-webkit-details-marker]:hidden px-3 py-2 flex flex-wrap items-center justify-between gap-2 text-xs font-clock font-bold uppercase tracking-wider text-[var(--accent-brass-strong)] hover:bg-[var(--accent-brass-soft)] transition-colors">
              <span className="inline-flex items-center gap-2 min-w-0">
                <Compass
                  className="w-3.5 h-3.5 shrink-0 text-[var(--accent-brass-strong)]"
                  aria-hidden="true"
                />
                <span className="text-[var(--text-primary)] normal-case font-sans text-xs sm:text-sm font-semibold tracking-normal">
                  {safeTitle}
                </span>
                {safeBadge && <span className="lr-seal lr-seal-brass">{safeBadge}</span>}
              </span>
              <span className="inline-flex items-center gap-1.5 text-[11px] font-clock text-[var(--accent-brass-strong)] shrink-0">
                <span>{stepCount} steps</span>
                <ChevronDown
                  className="w-3.5 h-3.5 transition-transform group-open:rotate-180"
                  aria-hidden="true"
                />
              </span>
            </summary>

            <div className="px-3.5 pb-3.5 pt-2.5 border-t border-[var(--border-subtle)] space-y-3 text-xs text-[var(--text-secondary)]">
              {safeSummary && (
                <p className="text-[var(--text-primary)] leading-relaxed">{safeSummary}</p>
              )}

              {guide.sections.map((section, idx) => {
                const safeHeading = section.heading
                  ? cleanSpoilerText(section.heading, spoilerSafe)
                  : null;
                const ListTag = section.ordered ? 'ol' : 'ul';
                const listClass = section.ordered
                  ? 'list-decimal pl-5 space-y-1.5 leading-relaxed'
                  : 'list-disc pl-5 space-y-1.5 leading-relaxed';

                return (
                  <div key={section.heading ?? idx} className="space-y-1.5">
                    {safeHeading && (
                      <div className="font-clock text-[11px] font-bold uppercase tracking-wider text-[var(--accent-brass-strong)]">
                        {safeHeading}
                      </div>
                    )}
                    <ListTag className={listClass}>
                      {section.steps.map((step) => (
                        <li key={step} className="text-[var(--text-primary)]">
                          {cleanSpoilerText(step, spoilerSafe)}
                        </li>
                      ))}
                    </ListTag>
                  </div>
                );
              })}
            </div>
          </details>
        );
      })}
    </div>
  );
}
