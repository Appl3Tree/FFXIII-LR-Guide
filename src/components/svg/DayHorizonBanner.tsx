import { memo } from 'react';

type HorizonScene =
  | 'luxerion'
  | 'yusnaan'
  | 'wildlands'
  | 'dead-dunes'
  | 'ultimate-lair'
  | 'final-day';

function getSceneForDay(day: number): { scene: HorizonScene; label: string } {
  if (day === 14) return { scene: 'final-day', label: 'Final Day Sanctum' };
  if (day === 13) return { scene: 'ultimate-lair', label: 'Ultimate Lair' };
  if (day === 0 || day === 5 || day === 9) return { scene: 'yusnaan', label: 'Yusnaan' };
  if (day === 3 || day === 7 || day === 10) return { scene: 'wildlands', label: 'Wildlands' };
  if (day === 6 || day === 12) return { scene: 'dead-dunes', label: 'Dead Dunes' };
  return { scene: 'luxerion', label: 'Luxerion' };
}

interface DayHorizonBannerProps {
  day: number;
  className?: string;
}

export const DayHorizonBanner = memo(function DayHorizonBanner({
  day,
  className = '',
}: DayHorizonBannerProps) {
  const { scene } = getSceneForDay(day);

  return (
    <svg
      viewBox="0 0 640 132"
      preserveAspectRatio="xMidYMid slice"
      fill="none"
      aria-hidden="true"
      className={`block w-full h-full ${className}`}
    >
      {/* Sky backdrop using theme variables */}
      <rect width="640" height="132" fill="var(--bg-inset)" />

      {/* Subtle celestial dial arcs behind every horizon */}
      <circle
        cx="520"
        cy="28"
        r="96"
        stroke="var(--border-brass)"
        strokeWidth="0.8"
        strokeDasharray="3 4"
        opacity="0.45"
      />
      <circle
        cx="520"
        cy="28"
        r="64"
        stroke="var(--accent-brass)"
        strokeWidth="0.7"
        opacity="0.32"
      />

      {scene === 'luxerion' && (
        <g>
          {/* Midnight moon + belfry spires */}
          <circle cx="520" cy="34" r="18" fill="var(--accent-brass-soft)" stroke="var(--accent-brass)" strokeWidth="1.2" />
          <path
            d="M0 132 L0 94 L42 94 L52 62 L62 94 L110 94 L126 38 L142 94 L182 94 L190 74 L198 94 L244 94 L268 18 L292 94 L338 94 L350 56 L362 94 L426 94 L438 66 L450 94 L512 94 L520 52 L528 94 L596 94 L608 72 L620 94 L640 94 L640 132 Z"
            fill="var(--bg-elevated)"
            stroke="var(--border-brass)"
            strokeWidth="1"
          />
          {/* Cathedral clock window */}
          <circle cx="268" cy="68" r="11" fill="var(--bg-surface)" stroke="var(--accent-brass)" strokeWidth="1.4" />
          <line x1="268" y1="68" x2="268" y2="60" stroke="var(--accent-crimson)" strokeWidth="1.5" />
          <line x1="268" y1="68" x2="274" y2="68" stroke="var(--accent-brass)" strokeWidth="1.3" />
          {/* Crimson lantern accents */}
          <rect x="124" y="72" width="4" height="10" fill="var(--accent-crimson)" opacity="0.75" />
          <rect x="348" y="78" width="4" height="9" fill="var(--accent-brass)" opacity="0.8" />
          <rect x="518" y="76" width="4" height="9" fill="var(--accent-crimson)" opacity="0.75" />
        </g>
      )}

      {scene === 'yusnaan' && (
        <g>
          {/* Clockwork palace arches + fireworks bursts */}
          {[
            { cx: 140, cy: 36, r: 16, color: 'var(--accent-crimson)' },
            { cx: 486, cy: 32, r: 20, color: 'var(--accent-brass)' },
            { cx: 562, cy: 48, r: 12, color: 'var(--accent-crimson)' },
          ].map((burst) => (
            <g key={`${burst.cx}-${burst.cy}`} opacity="0.75">
              {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => {
                const rad = (deg * Math.PI) / 180;
                return (
                  <line
                    key={deg}
                    x1={burst.cx + Math.cos(rad) * (burst.r * 0.3)}
                    y1={burst.cy + Math.sin(rad) * (burst.r * 0.3)}
                    x2={burst.cx + Math.cos(rad) * burst.r}
                    y2={burst.cy + Math.sin(rad) * burst.r}
                    stroke={burst.color}
                    strokeWidth="1.2"
                  />
                );
              })}
            </g>
          ))}
          <path
            d="M0 132 L0 88 L70 88 L90 54 L110 88 L176 88 L204 42 L236 42 L264 88 L302 88 L320 22 L338 88 L376 88 L406 46 L438 46 L466 88 L554 88 L576 62 L598 88 L640 88 L640 132 Z"
            fill="var(--bg-elevated)"
            stroke="var(--border-brass)"
            strokeWidth="1"
          />
          {/* Grand palace rose arch */}
          <path d="M294 132 A26 26 0 0 1 346 132" stroke="var(--accent-brass)" strokeWidth="1.4" fill="var(--bg-surface)" />
          <line x1="0" y1="108" x2="640" y2="108" stroke="var(--accent-brass)" strokeWidth="0.9" strokeDasharray="6 6" opacity="0.5" />
        </g>
      )}

      {scene === 'wildlands' && (
        <g>
          {/* Misty valley ridges + ruined temple colonnade */}
          <path
            d="M0 132 L0 84 Q110 56 210 78 T440 72 T640 66 L640 132 Z"
            fill="var(--bg-surface)"
            stroke="var(--border-subtle)"
            strokeWidth="1"
          />
          <path
            d="M0 132 L0 100 Q160 76 310 96 T640 88 L640 132 Z"
            fill="var(--bg-elevated)"
            stroke="var(--border-brass)"
            strokeWidth="1"
          />
          {/* Ancient ruin pillars */}
          {[112, 138, 164, 444, 472, 500].map((x, idx) => (
            <rect
              key={x}
              x={x}
              y={idx % 2 === 0 ? 44 : 52}
              width="10"
              height={idx % 2 === 0 ? 48 : 40}
              fill="var(--bg-elevated)"
              stroke="var(--accent-brass)"
              strokeWidth="1"
            />
          ))}
          <rect x="108" y="40" width="70" height="6" fill="var(--accent-brass-soft)" stroke="var(--accent-brass)" strokeWidth="1" />
          <rect x="440" y="48" width="74" height="5" fill="var(--accent-brass-soft)" stroke="var(--accent-brass)" strokeWidth="1" />
        </g>
      )}

      {scene === 'dead-dunes' && (
        <g>
          {/* Solar brass disc + sun-bleached pyramids & dunes */}
          <circle cx="510" cy="40" r="24" fill="var(--accent-brass-soft)" stroke="var(--accent-brass)" strokeWidth="1.4" />
          <path
            d="M150 98 L224 34 L298 98 Z M346 98 L402 52 L458 98 Z"
            fill="var(--bg-surface)"
            stroke="var(--accent-brass)"
            strokeWidth="1.2"
          />
          <path
            d="M0 132 L0 94 Q140 72 280 96 T640 84 L640 132 Z"
            fill="var(--bg-elevated)"
            stroke="var(--border-brass)"
            strokeWidth="1.1"
          />
          <path
            d="M0 116 Q180 96 360 114 T640 106"
            stroke="var(--accent-brass)"
            strokeWidth="0.9"
            opacity="0.55"
          />
        </g>
      )}

      {scene === 'ultimate-lair' && (
        <g>
          {/* Subterranean inverted bronze spire + 33-tier abyssal rings */}
          {[22, 46, 70, 94, 118].map((y) => (
            <line
              key={y}
              x1="0"
              y1={y}
              x2="640"
              y2={y}
              stroke="var(--border-brass)"
              strokeWidth="0.7"
              strokeDasharray="4 6"
              opacity="0.5"
            />
          ))}
          <polygon
            points="210,0 430,0 320,124"
            fill="var(--bg-elevated)"
            stroke="var(--accent-brass)"
            strokeWidth="1.3"
          />
          <polygon
            points="258,0 382,0 320,96"
            fill="var(--accent-crimson-soft)"
            stroke="var(--accent-crimson)"
            strokeWidth="1.1"
          />
          <circle cx="320" cy="112" r="7" fill="var(--accent-crimson)" />
          <circle cx="320" cy="112" r="14" stroke="var(--accent-crimson)" strokeWidth="1" opacity="0.7" />
        </g>
      )}

      {scene === 'final-day' && (
        <g>
          {/* Celestial sanctum eclipse + 13 zenith rays */}
          {Array.from({ length: 13 }, (_, idx) => {
            const rad = ((idx / 13) * 180 + 180) * (Math.PI / 180);
            return (
              <line
                key={idx}
                x1={320 + Math.cos(rad) * 28}
                y1={96 + Math.sin(rad) * 28}
                x2={320 + Math.cos(rad) * 180}
                y2={96 + Math.sin(rad) * 180}
                stroke={idx === 6 ? 'var(--accent-crimson)' : 'var(--accent-brass)'}
                strokeWidth={idx === 6 ? '1.5' : '0.8'}
                opacity="0.45"
              />
            );
          })}
          <circle cx="320" cy="96" r="26" fill="var(--bg-surface)" stroke="var(--accent-brass)" strokeWidth="1.8" />
          <circle cx="320" cy="96" r="18" fill="var(--accent-crimson-soft)" stroke="var(--accent-crimson)" strokeWidth="1.2" />
          <path
            d="M0 132 L0 96 L140 96 L160 66 L180 96 L460 96 L480 66 L500 96 L640 96 L640 132 Z"
            fill="var(--bg-elevated)"
            stroke="var(--border-brass)"
            strokeWidth="1"
          />
        </g>
      )}

      {/* Bottom brass hairline rule */}
      <line x1="0" y1="131" x2="640" y2="131" stroke="var(--border-brass)" strokeWidth="1.2" />
    </svg>
  );
});
