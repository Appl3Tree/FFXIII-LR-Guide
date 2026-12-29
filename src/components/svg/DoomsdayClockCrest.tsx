import { memo } from 'react';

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

const ROMAN_DIAL_COORDS = ROMAN_HOURS.map((numeral, idx) => {
  const angleRad = ((idx / 13) * 360 - 90) * (Math.PI / 180);
  const cos = Math.cos(angleRad);
  const sin = Math.sin(angleRad);
  return {
    numeral,
    idx,
    xOuter: 40 + cos * 35,
    yOuter: 40 + sin * 35,
    xInner: 40 + cos * 31.5,
    yInner: 40 + sin * 31.5,
    xText: 40 + cos * 26.5,
    yText: 40 + sin * 26.5,
    isThirteenth: idx === 0,
  };
});

interface DoomsdayClockCrestProps {
  activeDay?: number;
  size?: number;
  className?: string;
}

export const DoomsdayClockCrest = memo(function DoomsdayClockCrest({
  activeDay = 1,
  size = 38,
  className = '',
}: DoomsdayClockCrestProps) {
  const clampedDay = Math.max(0, Math.min(14, activeDay));
  const dialIndex = clampedDay >= 13 ? 0 : clampedDay;
  const handAngle = (dialIndex / 13) * 360;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 80 80"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {/* Outer gothic bezel */}
      <circle
        cx="40"
        cy="40"
        r="37"
        fill="var(--bg-surface)"
        stroke="var(--accent-brass)"
        strokeWidth="2.2"
      />
      <circle
        cx="40"
        cy="40"
        r="32.5"
        stroke="var(--border-brass)"
        strokeWidth="0.9"
        strokeDasharray="2.5 2"
      />
      <circle
        cx="40"
        cy="40"
        r="21"
        fill="var(--bg-inset)"
        stroke="var(--border-brass)"
        strokeWidth="0.9"
      />

      {/* 13 Clockwork tick marks + Roman numerals */}
      {ROMAN_DIAL_COORDS.map((tick) => {
        const isSelected = clampedDay === tick.idx || (clampedDay >= 13 && tick.isThirteenth);

        return (
          <g key={tick.numeral}>
            <line
              x1={tick.xInner}
              y1={tick.yInner}
              x2={tick.xOuter}
              y2={tick.yOuter}
              stroke={tick.isThirteenth ? 'var(--accent-crimson)' : 'var(--accent-brass)'}
              strokeWidth={tick.isThirteenth ? '1.8' : '1'}
            />
            <text
              x={tick.xText}
              y={tick.yText + 2.1}
              textAnchor="middle"
              fontSize={tick.isThirteenth ? '6.0' : '5.2'}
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

      {/* Inner rose filigree cross */}
      <path
        d="M40 22 L43 37 L58 40 L43 43 L40 58 L37 43 L22 40 L37 37 Z"
        fill="var(--accent-brass-soft)"
        stroke="var(--border-brass)"
        strokeWidth="0.8"
      />

      {/* Crimson static Doomsday pointer toward XIII */}
      <path d="M40 40 L38.6 23 L40 18 L41.4 23 Z" fill="var(--accent-crimson)" opacity="0.85" />

      {/* Active Day brass hour spire */}
      <g transform={`rotate(${handAngle} 40 40)`}>
        <path
          d="M40 44 L38 38 L40 19 L42 38 Z"
          fill="var(--accent-brass-strong)"
          stroke="var(--bg-surface)"
          strokeWidth="0.6"
        />
      </g>

      {/* Center axle rivet */}
      <circle
        cx="40"
        cy="40"
        r="3.2"
        fill="var(--accent-brass)"
        stroke="var(--bg-surface)"
        strokeWidth="1.2"
      />
    </svg>
  );
});
