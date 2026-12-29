import { memo, useId } from 'react';
import { getDayRoman } from '../../lib/clockwork';

const ROMAN_HOURS = [
  'XIII',
  'I',
  'II',
  'III',
  'IV',
  'V',
  'VI',
  'VII',
  'VIII',
  'IX',
  'X',
  'XI',
  'XII',
] as const;

const CX = 152;
const CY = 136;

const DIAL_TICKS = ROMAN_HOURS.map((numeral, idx) => {
  const angleDeg = (idx / 13) * 360 - 90;
  const rad = (angleDeg * Math.PI) / 180;
  const cos = Math.cos(rad);
  const sin = Math.sin(rad);
  return {
    numeral,
    idx,
    isThirteenth: idx === 0,
    xOuter: CX + cos * 107,
    yOuter: CY + sin * 107,
    xInner: CX + cos * 97,
    yInner: CY + sin * 97,
    xNum: CX + cos * 83.5,
    yNum: CY + sin * 83.5,
  };
});


interface GameEmblemProps {
  activeDay: number;
  dayCode: string;
  overallPercent: number;
  scheduleDone: number;
  scheduleTotal: number;
  onContinueDay?: () => void;
}

/**
 * Open, borderless Ark Horizon Title-Screen Lockup for Lightning Returns: FFXIII.
 * Features an asymmetric 13-Roman-Numeral (I–XIII) Celestial Rose-Compass Clockface
 * with sweeping gilt hands, fractured crimson lightning-bolt arcs, and crossed
 * Crimson Blitz / Etro Shield silhouette — intersected directly by the
 * LIGHTNING RETURNS · FINAL FANTASY XIII typographic wordmark.
 */
export const GameEmblem = memo(function GameEmblem({
  activeDay,
  dayCode,
  overallPercent,
  scheduleDone,
  scheduleTotal,
  onContinueDay,
}: GameEmblemProps) {
  const clampedDay = Math.max(0, Math.min(14, activeDay));
  const dialIndex = clampedDay >= 13 ? 0 : clampedDay;
  const hourAngle = (dialIndex / 13) * 360;
  const daysRemaining = Math.max(0, 13 - clampedDay);
  const romanDay = getDayRoman(clampedDay);

  const gradPrefix = useId();
  const auraGradId = `${gradPrefix}-aura`;
  const brassGradId = `${gradPrefix}-brass`;
  const boltGradId = `${gradPrefix}-bolt`;
  const steelGradId = `${gradPrefix}-steel`;

  return (
    <section
      aria-label="Lightning Returns: Final Fantasy XIII Title Lockup"
      className="lr-ark-horizon relative overflow-x-clip py-3 sm:py-5"
    >
      {/* Atmospheric open Ark filigree background arcs (borderless) */}
      <svg
        viewBox="0 0 960 280"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 w-full h-full opacity-65"
      >
        <defs>
          <radialGradient id={auraGradId} cx="28%" cy="50%" r="52%">
            <stop offset="0%" stopColor="var(--accent-brass)" stopOpacity="0.18" />
            <stop offset="48%" stopColor="var(--accent-crimson)" stopOpacity="0.08" />
            <stop offset="100%" stopColor="var(--bg-ground)" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="960" height="280" fill={`url(#${auraGradId})`} />
        {/* Large sweeping Ark baroque orbit arcs */}
        <circle
          cx="185"
          cy="142"
          r="210"
          stroke="var(--border-brass)"
          strokeWidth="0.9"
          strokeDasharray="6 8"
          opacity="0.42"
        />
        <circle
          cx="185"
          cy="142"
          r="258"
          stroke="var(--accent-crimson)"
          strokeWidth="0.7"
          strokeDasharray="2 10"
          opacity="0.34"
        />
        {/* Sweeping right-side horizon curve */}
        <path
          d="M320 264 Q640 206 960 244"
          stroke="var(--border-brass)"
          strokeWidth="0.85"
          opacity="0.45"
        />
      </svg>

      {/* Asymmetric Overlapping Title-Screen Composition */}
      <div className="relative z-10 flex flex-col md:flex-row md:items-center">
        {/* Asymmetric Gothic 13-Hour Celestial Rose-Compass Clockface SVG */}
        <div className="relative shrink-0 w-[236px] sm:w-[276px] lg:w-[310px] mx-auto md:mx-0">
          <svg
            viewBox="0 0 330 272"
            fill="none"
            aria-hidden="true"
            className="block w-full h-auto drop-shadow-[0_10px_22px_var(--plate-shadow)]"
          >
            <defs>
              <linearGradient id={brassGradId} x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="var(--accent-brass-strong)" />
                <stop offset="52%" stopColor="var(--accent-brass)" />
                <stop offset="100%" stopColor="var(--border-brass)" />
              </linearGradient>
              <linearGradient id={boltGradId} x1="20%" y1="0%" x2="80%" y2="100%">
                <stop offset="0%" stopColor="var(--accent-crimson-strong)" />
                <stop offset="50%" stopColor="var(--accent-crimson)" />
                <stop offset="100%" stopColor="var(--accent-brass-strong)" />
              </linearGradient>
              <linearGradient id={steelGradId} x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="var(--text-primary)" stopOpacity="0.92" />
                <stop offset="55%" stopColor="var(--accent-brass-strong)" stopOpacity="0.82" />
                <stop offset="100%" stopColor="var(--accent-slate)" stopOpacity="0.7" />
              </linearGradient>
            </defs>

            {/* Outer gothic filigree crown lugs (N / S / E / W + diagonals) */}
            <g stroke={`url(#${brassGradId})`} strokeWidth="1.35">
              {/* Zenith XIII crown spire */}
              <path
                d="M152 4 L158 17 L152 21 L146 17 Z"
                fill="var(--accent-crimson)"
                stroke="var(--accent-brass-strong)"
                strokeWidth="1.1"
              />
              <path d="M138 19 Q152 8 166 19" fill="none" strokeWidth="1.1" />
              {/* Nadir lug */}
              <path d="M152 266 L157 254 L152 250 L147 254 Z" fill="var(--accent-brass-soft)" />
              {/* West & East gothic bezel lugs */}
              <path d="M22 136 L34 131 L38 136 L34 141 Z" fill="var(--accent-brass-soft)" />
              <path d="M282 136 L270 131 L266 136 L270 141 Z" fill="var(--accent-brass-soft)" />
              {/* Curved filigree corner flourishes */}
              <path d="M68 42 Q82 28 100 26" fill="none" strokeWidth="1" opacity="0.7" />
              <path d="M236 42 Q222 28 204 26" fill="none" strokeWidth="1" opacity="0.7" />
              <path d="M68 230 Q82 244 100 246" fill="none" strokeWidth="1" opacity="0.7" />
              <path d="M236 230 Q222 244 204 246" fill="none" strokeWidth="1" opacity="0.7" />
            </g>

            {/* Primary obsidian-and-brass beveled clockface */}
            <circle
              cx={CX}
              cy={CY}
              r="117"
              fill="var(--bg-inset)"
              fillOpacity="0.88"
              stroke={`url(#${brassGradId})`}
              strokeWidth="2.4"
            />
            <circle
              cx={CX}
              cy={CY}
              r="109"
              fill="none"
              stroke="var(--border-brass)"
              strokeWidth="0.95"
            />

            {/* 52 fine clockwork sub-ticks + 13 major rim notches (2 circles via pathLength) */}
            <circle
              cx={CX}
              cy={CY}
              r="113.5"
              pathLength={52}
              fill="none"
              stroke="var(--border-brass)"
              strokeWidth="4.2"
              strokeDasharray="0.14 0.86"
              opacity="0.58"
              transform={`rotate(-90 ${CX} ${CY})`}
            />
            <circle
              cx={CX}
              cy={CY}
              r="113"
              pathLength={13}
              fill="none"
              stroke="var(--accent-brass-strong)"
              strokeWidth="5.8"
              strokeDasharray="0.09 0.91"
              opacity="0.92"
              transform={`rotate(-90 ${CX} ${CY})`}
            />

            {/* Inner numeral track ring & Celestial Rose-Compass basin */}
            <circle
              cx={CX}
              cy={CY}
              r="67"
              fill="var(--bg-surface)"
              fillOpacity="0.84"
              stroke="var(--border-brass)"
              strokeWidth="1.2"
            />
            <circle
              cx={CX}
              cy={CY}
              r="61"
              fill="none"
              stroke="var(--accent-crimson)"
              strokeWidth="0.7"
              strokeDasharray="3 3"
              opacity="0.65"
            />

            {/* 13 Roman Numerals (I–XIII) */}
            {DIAL_TICKS.map((tick) => {
              const isSelected = clampedDay === tick.idx || (clampedDay >= 13 && tick.isThirteenth);
              return (
                <g key={tick.numeral}>
                  <line
                    x1={tick.xInner}
                    y1={tick.yInner}
                    x2={tick.xOuter}
                    y2={tick.yOuter}
                    stroke={
                      tick.isThirteenth
                        ? 'var(--accent-crimson-strong)'
                        : isSelected
                          ? 'var(--accent-brass-strong)'
                          : 'var(--accent-brass)'
                    }
                    strokeWidth={tick.isThirteenth || isSelected ? '2' : '1.15'}
                  />
                  <text
                    x={tick.xNum}
                    y={tick.yNum + 4}
                    textAnchor="middle"
                    fontSize={tick.isThirteenth ? '11.5' : '10.2'}
                    fontWeight="700"
                    fontFamily="'Cormorant Garamond', Georgia, serif"
                    fill={
                      tick.isThirteenth
                        ? 'var(--accent-crimson-strong)'
                        : isSelected
                          ? 'var(--accent-brass-strong)'
                          : 'var(--text-secondary)'
                    }
                  >
                    {tick.numeral}
                  </text>
                </g>
              );
            })}

            {/* Celestial Rose-Compass: 8-point faceted star + gothic thorn-rose petals */}
            <g opacity="0.85">
              {/* Diagonal secondary compass needles */}
              <path
                d="M152 136 L190 98 L161 136 L190 174 L152 145 L114 174 L143 136 L114 98 Z"
                fill="var(--accent-brass-soft)"
                stroke="var(--border-brass)"
                strokeWidth="0.9"
              />
              {/* Primary cardinal rose-compass star */}
              <path
                d="M152 74 L160 128 L214 136 L160 144 L152 198 L144 144 L90 136 L144 128 Z"
                fill="var(--bg-elevated)"
                stroke={`url(#${brassGradId})`}
                strokeWidth="1.2"
              />
              {/* Subtle rose petal arcs */}
              <path
                d="M126 110 Q152 94 178 110 Q194 136 178 162 Q152 178 126 162 Q110 136 126 110 Z"
                fill="none"
                stroke="var(--accent-crimson)"
                strokeWidth="0.85"
                opacity="0.55"
              />
            </g>

            {/* Crossed Crimson Blitz Sword & Etro/Night Lotus Shield Silhouette */}
            <g>
              {/* Ornate Gothic Shield Silhouette (tilted gently left-to-right) */}
              <g transform="rotate(-14 152 136)">
                <path
                  d="M152 88 L178 101 L172 150 L152 184 L132 150 L126 101 Z"
                  fill="var(--bg-inset)"
                  fillOpacity="0.82"
                  stroke={`url(#${brassGradId})`}
                  strokeWidth="1.5"
                />
                <path
                  d="M152 95 L170 105 L165 147 L152 174 L139 147 L134 105 Z"
                  fill="var(--accent-crimson-soft)"
                  stroke="var(--accent-crimson)"
                  strokeWidth="0.95"
                />
                <path d="M152 95 V174 M134 124 H170" stroke="var(--accent-brass)" strokeWidth="0.85" opacity="0.8" />
              </g>

              {/* Crossed Crimson Blitz Gunblade/Sword Silhouette (angled bottom-left to top-right) */}
              <g transform="rotate(36 152 136)">
                {/* Tapered fuller blade */}
                <path
                  d="M152 44 L158.5 62 L156.5 162 L147.5 162 L145.5 62 Z"
                  fill={`url(#${steelGradId})`}
                  stroke="var(--accent-brass-strong)"
                  strokeWidth="1.15"
                />
                <path d="M152 54 V158" stroke="var(--accent-crimson-strong)" strokeWidth="1.1" />
                {/* Geometric Crimson Blitz crossguard */}
                <path
                  d="M133 160 L152 154 L171 160 L165 168 L152 164 L139 168 Z"
                  fill="var(--accent-brass)"
                  stroke="var(--bg-inset)"
                  strokeWidth="0.9"
                />
                {/* Hilt & pommel */}
                <rect x="149" y="165" width="6" height="24" fill="var(--bg-elevated)" stroke="var(--accent-brass-strong)" strokeWidth="1" />
                <polygon points="152,197 157,190 152,186 147,190" fill="var(--accent-crimson-strong)" />
              </g>
            </g>

            {/* Fractured Crimson Lightning-Bolt Arcs (signature LR asymmetric energy slash) */}
            <g>
              {/* Primary sweeping lightning slash breaking beyond the clockface toward the wordmark */}
              <path
                d="M258 20 L196 86 L221 90 L162 146 L186 150 L102 246 L142 162 L119 158 L174 102 L153 98 Z"
                fill={`url(#${boltGradId})`}
                fillOpacity="0.22"
                stroke="var(--accent-crimson-strong)"
                strokeWidth="1.5"
                strokeLinejoin="miter"
              />
              {/* Crisp high-voltage inner filament */}
              <path
                d="M254 24 L199 84 L217 88 L164 143 L181 147 L110 236"
                stroke="var(--accent-crimson-strong)"
                strokeWidth="1.3"
                strokeLinecap="square"
              />
              {/* Secondary horizontal crimson-brass spark extending right into the wordmark */}
              <path
                d="M214 118 L266 106 L256 119 L318 111"
                stroke="var(--accent-crimson-strong)"
                strokeWidth="1.25"
                opacity="0.88"
              />
              <path
                d="M224 156 L278 150 L269 161 L306 158"
                stroke="var(--accent-brass-strong)"
                strokeWidth="1"
                opacity="0.78"
              />
            </g>

            {/* Sweeping Gilded Clock Hands */}
            {/* Active Day Pierced Cathedral Hour Hand */}
            <g transform={`rotate(${hourAngle} ${CX} ${CY})`}>
              <path
                d={`M${CX} ${CY + 22} L${CX - 4.2} ${CY + 4} L${CX - 2.6} ${CY - 58} L${CX} ${CY - 76} L${CX + 2.6} ${CY - 58} L${CX + 4.2} ${CY + 4} Z`}
                fill="var(--accent-brass-strong)"
                stroke="var(--bg-inset)"
                strokeWidth="1.1"
              />
              <circle cx={CX} cy={CY - 44} r="3.4" fill="var(--bg-inset)" stroke="var(--accent-crimson-strong)" strokeWidth="1.1" />
            </g>

            {/* Protruding Sweeping Doomsday Needle (echoing LR's real HUD clock hand breaking the bezel!) */}
            <g transform={`rotate(58 ${CX} ${CY})`}>
              <path
                d={`M${CX} ${CY + 34} L${CX - 2.2} ${CY} L${CX} ${CY - 129} L${CX + 2.2} ${CY} Z`}
                fill="var(--accent-brass-strong)"
                stroke="var(--accent-crimson)"
                strokeWidth="0.7"
              />
              <polygon
                points={`${CX},${CY + 41} ${CX + 4.5},${CY + 31} ${CX},${CY + 23} ${CX - 4.5},${CY + 31}`}
                fill="var(--accent-crimson)"
                stroke="var(--accent-brass-strong)"
                strokeWidth="0.9"
              />
            </g>

            {/* Center Rivet Ruby Axle */}
            <circle
              cx={CX}
              cy={CY}
              r="7.2"
              fill="var(--bg-surface)"
              stroke="var(--accent-brass-strong)"
              strokeWidth="2"
            />
            <circle cx={CX} cy={CY} r="3.2" fill="var(--accent-crimson-strong)" />
          </svg>
        </div>

        {/* Overlapping / Intersecting Title Wordmark & Open Ark Horizon Readout */}
        <div className="relative z-20 -mt-14 sm:-mt-16 md:mt-0 md:-ml-10 lg:-ml-12 flex-1 min-w-0 text-center md:text-left">
          {/* Primary Overlapping Display Wordmark (Single Page H1 on Hub) */}
          <h1 className="lr-title-wordmark m-0 font-display font-bold uppercase leading-[0.94] tracking-[0.05em] sm:tracking-[0.08em] text-[1.95rem] sm:text-[2.85rem] xl:text-[3.35rem]">
            <span className="block">LIGHTNING RETURNS</span>
          </h1>

          {/* Signature LR Crimson–Brass–Sapphire Horizon Hairline Rule with 3-Schema Pips */}
          <div className="my-2.5 flex items-center justify-center md:justify-start gap-2" aria-hidden="true">
            <span className="w-2 h-2 rotate-45 bg-[var(--accent-crimson-strong)] shrink-0" />
            <span className="w-2 h-2 rotate-45 bg-[var(--accent-brass-strong)] shrink-0" />
            <span className="w-2 h-2 rotate-45 bg-[var(--accent-sapphire)] shrink-0" />
            <span className="h-[1.5px] flex-1 max-w-[440px] lr-horizon-rule" />
          </div>

          <div className="flex flex-wrap items-center justify-center md:justify-between gap-x-4 gap-y-2">
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-2.5">
              <p className="m-0 font-display text-sm sm:text-base lg:text-lg font-bold uppercase tracking-[0.24em] text-[var(--accent-brass-strong)]">
                FINAL FANTASY XIII
              </p>
              <span className="lr-day-readout-pill">
                <span className="text-[var(--accent-brass-strong)]">Day {romanDay}</span>
                <span aria-hidden="true" className="opacity-50">·</span>
                <span>
                  {clampedDay === 14
                    ? 'Final Day'
                    : clampedDay === 13
                      ? 'Extra Day'
                      : `${String(daysRemaining).padStart(2, '0')} Days Left`}
                </span>
              </span>
            </div>

            {/* Open Horizon Live Completion Strip */}
            <div className="inline-flex flex-wrap items-center justify-center md:justify-end gap-2">
              <span className="lr-seal lr-seal-ink">
                Overall {overallPercent.toFixed(1)}%
              </span>
              <span className="lr-seal lr-seal-brass">
                {scheduleDone}/{scheduleTotal} Schedule
              </span>
              {onContinueDay && (
                <button
                  type="button"
                  onClick={onContinueDay}
                  className="lr-touch-target lr-bevel-cta px-3.5 py-1.5 text-[11px]"
                >
                  <span>Resume {dayCode}</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Subtle borderless Ark checkered-marble & etched brass horizon baseline */}
      <div className="lr-ark-horizon-floor mt-4" aria-hidden="true" />
    </section>
  );
});
