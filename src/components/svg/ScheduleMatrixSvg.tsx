import { memo, useEffect, useId, useRef } from 'react';
import { prefersReducedMotion } from '../../lib/spoiler';

interface ScheduleMatrixSvgProps {
  activeDay: number;
  className?: string;
}

const REGIONS = ['Luxerion', 'Yusnaan', 'Wildlands', 'Dead Dunes', 'Ark / Final'] as const;

interface SpanBlock {
  lane: number;
  dayStart: number;
  dayEnd: number;
  label: string;
  accent?: 'brass' | 'crimson' | 'slate';
}

const SCHEDULE_SPANS: readonly SpanBlock[] = [
  { lane: 1, dayStart: 0, dayEnd: 0, label: 'Prologue', accent: 'slate' },
  { lane: 0, dayStart: 1, dayEnd: 1, label: 'MQ 1-1/1-2', accent: 'crimson' },
  { lane: 2, dayStart: 2, dayEnd: 3, label: 'Chocobo & Moogles', accent: 'brass' },
  { lane: 0, dayStart: 2, dayEnd: 3, label: 'Codes → MQ 1-5 Boss', accent: 'brass' },
  { lane: 1, dayStart: 4, dayEnd: 5, label: 'MQ 2-1..2-3 & Fireworks', accent: 'crimson' },
  { lane: 3, dayStart: 5, dayEnd: 6, label: 'Ruins → MQ 4-5 Boss', accent: 'crimson' },
  { lane: 2, dayStart: 7, dayEnd: 7, label: 'MQ 3-3 Boss', accent: 'brass' },
  { lane: 3, dayStart: 7, dayEnd: 7, label: 'Cactair', accent: 'slate' },
  { lane: 0, dayStart: 8, dayEnd: 8, label: 'Warren', accent: 'brass' },
  { lane: 1, dayStart: 9, dayEnd: 9, label: 'Roadworks', accent: 'brass' },
  { lane: 2, dayStart: 10, dayEnd: 10, label: 'MQ 5 Done', accent: 'brass' },
  { lane: 0, dayStart: 11, dayEnd: 12, label: 'Multi-Day & Sinless', accent: 'brass' },
  { lane: 3, dayStart: 12, dayEnd: 12, label: 'Flying Boss', accent: 'crimson' },
  { lane: 3, dayStart: 13, dayEnd: 13, label: 'Lair F1–33', accent: 'crimson' },
  { lane: 4, dayStart: 14, dayEnd: 14, label: 'Final Day', accent: 'crimson' },
];

const CUTOFF_DAYS = [
  { day: 1, note: '23:45 Fail' },
  { day: 4, note: 'Fireworks' },
  { day: 6, note: 'Boss Tier' },
  { day: 9, note: 'Roadworks' },
  { day: 12, note: 'Extra Day' },
  { day: 13, note: 'Lair Only' },
  { day: 14, note: 'No Return' },
] as const;

const CUTOFF_DAY_SET = new Set<number>(CUTOFF_DAYS.map((c) => c.day));

export const ScheduleMatrixSvg = memo(function ScheduleMatrixSvg({
  activeDay,
  className = '',
}: ScheduleMatrixSvgProps) {
  const titleId = useId();
  const descId = useId();
  const scrollerRef = useRef<HTMLDivElement>(null);

  const leftPad = 108;
  const colW = 74;
  const topPad = 42;
  const laneH = 38;
  const width = leftPad + colW * 15 + 16;
  const height = topPad + laneH * REGIONS.length + 46;

  useEffect(() => {
    const el = scrollerRef.current;
    if (!el || el.scrollWidth <= el.clientWidth) return;
    if (activeDay < 0 || activeDay > 14) return;
    const colCenterRatio = (leftPad + (activeDay + 0.5) * colW) / width;
    const targetLeft = Math.max(
      0,
      Math.min(el.scrollWidth - el.clientWidth, colCenterRatio * el.scrollWidth - el.clientWidth / 2),
    );
    el.scrollTo({
      left: targetLeft,
      behavior: prefersReducedMotion() ? 'auto' : 'smooth',
    });
  }, [activeDay, leftPad, colW, width]);

  return (
    <div
      ref={scrollerRef}
      tabIndex={0}
      role="region"
      aria-label="Scrollable Day 0 to 14 regional schedule schematic"
      className={`overflow-x-auto ${className}`}
    >
      <svg
        role="img"
        aria-labelledby={`${titleId} ${descId}`}
        viewBox={`0 0 ${width} ${height}`}
        className="w-full min-w-[920px] h-auto block"
        fill="none"
      >
        <title id={titleId}>Day 0 to Day 14 Regional Route and Cutoff Matrix</title>
        <desc id={descId}>
          Schematic mapping the optimal 15-day Lightning Returns schedule across Luxerion, Yusnaan,
          Wildlands, Dead Dunes, and the Final Day, highlighting Day 1, Day 4, Day 6, Day 9, Day 12,
          Day 13 Ultimate Lair, and Day 14 Final Day cutoff windows.
        </desc>

        <g aria-hidden="true">
          <rect width={width} height={height} fill="var(--bg-inset)" />

          {/* Active day column highlight */}
          {activeDay >= 0 && activeDay <= 14 && (
            <rect
              x={leftPad + activeDay * colW}
              y={topPad - 24}
              width={colW}
              height={laneH * REGIONS.length + 24}
              fill="var(--accent-brass-soft)"
              stroke="var(--accent-brass)"
              strokeWidth="1"
            />
          )}

          {/* Day column headers and gridlines */}
          {Array.from({ length: 15 }, (_, d) => {
            const x = leftPad + d * colW;
            const isCutoff = CUTOFF_DAY_SET.has(d);
            return (
              <g key={d}>
                <line
                  x1={x}
                  y1={topPad}
                  x2={x}
                  y2={topPad + laneH * REGIONS.length}
                  stroke={isCutoff ? 'var(--border-crimson)' : 'var(--border-subtle)'}
                  strokeWidth={isCutoff ? '0.9' : '0.6'}
                  strokeDasharray={isCutoff ? '3 3' : undefined}
                  opacity={isCutoff ? '0.7' : '0.65'}
                />
                <text
                  x={x + colW / 2}
                  y={topPad - 9}
                  textAnchor="middle"
                  fontSize="10.5"
                  fontWeight="700"
                  fontFamily="'JetBrains Mono', monospace"
                  fill={
                    d === activeDay
                      ? 'var(--accent-brass-strong)'
                      : isCutoff
                        ? 'var(--accent-crimson-strong)'
                        : 'var(--text-secondary)'
                  }
                >
                  D{d}
                </text>
              </g>
            );
          })}

          {/* Region row lanes */}
          {REGIONS.map((region, idx) => {
            const y = topPad + idx * laneH;
            return (
              <g key={region}>
                <line
                  x1={0}
                  y1={y}
                  x2={width}
                  y2={y}
                  stroke="var(--border-subtle)"
                  strokeWidth="0.7"
                />
                <text
                  x="12"
                  y={y + laneH / 2 + 4}
                  fontSize="11"
                  fontWeight="600"
                  fontFamily="'Lora', Georgia, serif"
                  fill="var(--text-secondary)"
                >
                  {region}
                </text>
              </g>
            );
          })}
          <line
            x1={0}
            y1={topPad + laneH * REGIONS.length}
            x2={width}
            y2={topPad + laneH * REGIONS.length}
            stroke="var(--border-brass)"
            strokeWidth="1"
          />

          {/* Schedule span bars */}
          {SCHEDULE_SPANS.map((span) => {
            const x = leftPad + span.dayStart * colW + 3;
            const w = (span.dayEnd - span.dayStart + 1) * colW - 6;
            const y = topPad + span.lane * laneH + 7;
            const h = laneH - 14;
            const fill =
              span.accent === 'crimson'
                ? 'var(--accent-crimson-soft)'
                : span.accent === 'slate'
                  ? 'var(--accent-slate-soft)'
                  : 'var(--accent-brass-soft)';
            const stroke =
              span.accent === 'crimson'
                ? 'var(--accent-crimson)'
                : span.accent === 'slate'
                  ? 'var(--accent-slate)'
                  : 'var(--accent-brass)';
            return (
              <g key={`${span.lane}-${span.dayStart}-${span.label}`}>
                <rect x={x} y={y} width={w} height={h} rx="2" fill={fill} stroke={stroke} strokeWidth="1.1" />
                <text
                  x={x + w / 2}
                  y={y + h / 2 + 3.5}
                  textAnchor="middle"
                  fontSize="8.4"
                  fontWeight="600"
                  fontFamily="'Lora', Georgia, serif"
                  fill="var(--text-primary)"
                >
                  {span.label}
                </text>
              </g>
            );
          })}

          {/* Cutoff callout badges along bottom */}
          {CUTOFF_DAYS.map((cut) => {
            const cx = leftPad + cut.day * colW + colW / 2;
            const by = topPad + laneH * REGIONS.length + 18;
            return (
              <g key={cut.day}>
                <circle cx={cx} cy={by - 10} r="3" fill="var(--accent-crimson)" />
                <text
                  x={cx}
                  y={by + 6}
                  textAnchor="middle"
                  fontSize="8.5"
                  fontWeight="700"
                  fontFamily="'JetBrains Mono', monospace"
                  fill="var(--accent-crimson-strong)"
                >
                  {cut.note}
                </text>
              </g>
            );
          })}
        </g>
      </svg>
    </div>
  );
});
