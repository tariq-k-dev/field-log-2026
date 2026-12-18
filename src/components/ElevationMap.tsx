import { Check, Mountain } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import {
  MILESTONE_CATEGORIES,
  type Milestone,
  type MilestoneAccent,
  type MilestoneCategory,
} from '../data/year2026';
import type { TrailStamps } from '../lib/storage';

export interface ElevationMapProps {
  milestones: readonly Milestone[];
  activeCategory: 'all' | MilestoneCategory;
  onSelectCategory: (category: 'all' | MilestoneCategory) => void;
  activeMilestoneId: string | null;
  stamps: TrailStamps;
  onSelectMilestone: (milestoneId: string) => void;
}

const ACCENT_COLOR_MAP: Record<MilestoneAccent, string> = {
  amber: 'var(--accent-amber)',
  teal: 'var(--accent-teal)',
  pine: 'var(--accent-pine)',
};

export function ElevationMap({
  milestones,
  activeCategory,
  onSelectCategory,
  activeMilestoneId,
  stamps,
  onSelectMilestone,
}: ElevationMapProps) {
  const shouldReduceMotion = useReducedMotion();

  const minElev = 6000;
  const maxElev = 8450;

  // Compute normalized SVG coordinates (viewBox 0 0 1000 220)
  const points = milestones.map((m, idx) => {
    const xPct =
      milestones.length > 1
        ? 8 + (idx / (milestones.length - 1)) * 84
        : 50;
    const normY = (m.elevationFt - minElev) / (maxElev - minElev);
    const yPct = 78 - normY * 58; // 20% (top) to 78% (bottom)
    return {
      milestone: m,
      xPct,
      yPct,
      svgX: xPct * 10,
      svgY: yPct * 2.2,
    };
  });

  const linePath = points
    .map((pt, idx) => `${idx === 0 ? 'M' : 'L'}${pt.svgX.toFixed(1)},${pt.svgY.toFixed(1)}`)
    .join(' ');

  const firstPt = points[0];
  const lastPt = points[points.length - 1];
  const areaPath =
    firstPt && lastPt
      ? `${linePath} L${lastPt.svgX.toFixed(1)},220 L${firstPt.svgX.toFixed(1)},220 Z`
      : '';

  const categoryCounts: Record<'all' | MilestoneCategory, number> = {
    all: milestones.length,
    craft: milestones.filter((m) => m.category === 'craft').length,
    shipped: milestones.filter((m) => m.category === 'shipped').length,
    'data-ai': milestones.filter((m) => m.category === 'data-ai').length,
  };

  return (
    <div className="surface-card rounded-2xl p-4 sm:p-6">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Mountain className="h-4 w-4 text-amber" aria-hidden="true" />
          <h3 className="tabular-coords text-xs font-semibold tracking-[0.14em] text-ink uppercase">
            2026 Sierra Ascent Profile
          </h3>
        </div>
        <span className="tabular-coords text-xs text-ink-muted">
          6,200 ft → 8,240 ft · Select a waypoint
        </span>
      </div>

      {/* Interactive Mountain-Ridge Elevation Profile */}
      <div className="relative h-48 w-full overflow-hidden rounded-xl border border-border-subtle bg-canvas/70 sm:h-56">
        <svg
          aria-hidden="true"
          viewBox="0 0 1000 220"
          preserveAspectRatio="none"
          className="h-full w-full"
        >
          <defs>
            <linearGradient id="ridgeAreaGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="var(--accent-amber)" stopOpacity="0.24" />
              <stop offset="100%" stopColor="var(--accent-amber)" stopOpacity="0.02" />
            </linearGradient>
          </defs>

          {/* Horizontal elevation contour lines */}
          {[55, 105, 155].map((y) => (
            <line
              key={y}
              x1="0"
              y1={y}
              x2="1000"
              y2={y}
              stroke="var(--border-subtle)"
              strokeWidth="1"
              strokeDasharray="4 6"
              opacity="0.7"
            />
          ))}

          {/* Distant background silhouette */}
          <path
            d="M0,195 L140,150 L290,165 L450,115 L620,140 L790,78 L930,104 L1000,88 L1000,220 L0,220 Z"
            fill="var(--surface-elevated)"
            opacity="0.45"
          />

          {/* Main ascent area & ridge line */}
          {areaPath && <path d={areaPath} fill="url(#ridgeAreaGrad)" />}
          {linePath && (
            <path
              d={linePath}
              fill="none"
              stroke="var(--accent-amber)"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          )}
        </svg>

        {/* Elevation axis labels */}
        <span
          aria-hidden="true"
          className="tabular-coords pointer-events-none absolute top-2 left-2.5 text-[10px] text-ink-muted"
        >
          8,240 ft
        </span>
        <span
          aria-hidden="true"
          className="tabular-coords pointer-events-none absolute bottom-2 left-2.5 text-[10px] text-ink-muted"
        >
          6,200 ft
        </span>

        {/* Accessible interactive waypoint buttons */}
        {points.map(({ milestone, xPct, yPct }) => {
          const isMatched =
            activeCategory === 'all' || milestone.category === activeCategory;
          const isActive = activeMilestoneId === milestone.id;
          const isStamped = Boolean(stamps[milestone.id]);
          const dotColor = ACCENT_COLOR_MAP[milestone.accent];

          return (
            <button
              key={milestone.id}
              type="button"
              onClick={() => onSelectMilestone(milestone.id)}
              aria-label={`Jump to ${milestone.title} (${milestone.quarter}, ${milestone.elevationFt.toLocaleString()} ft)${isStamped ? ' — stamped' : ''}`}
              style={{
                left: `${xPct}%`,
                top: `${yPct}%`,
              }}
              className={`group absolute -translate-x-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-full transition focus-visible:z-30 ${
                isMatched ? 'opacity-100' : 'opacity-35 hover:opacity-80'
              }`}
            >
              {/* Pulse ring when active */}
              {isActive && !shouldReduceMotion && (
                <span
                  aria-hidden="true"
                  className="absolute h-7 w-7 animate-ping rounded-full opacity-40"
                  style={{ backgroundColor: dotColor }}
                />
              )}

              {/* Node circle */}
              <span
                className={`relative flex h-4 w-4 items-center justify-center rounded-full border-2 border-canvas transition-transform group-hover:scale-125 ${
                  isActive ? 'scale-125 ring-2 ring-amber' : ''
                }`}
                style={{ backgroundColor: dotColor }}
              >
                {isStamped && (
                  <Check className="h-2.5 w-2.5 text-canvas" strokeWidth={3} aria-hidden="true" />
                )}
              </span>

              {/* Quarter label beneath node */}
              <span
                aria-hidden="true"
                className="tabular-coords pointer-events-none absolute top-8 rounded bg-canvas/90 px-1.5 py-0.5 text-[10px] font-medium text-ink-muted transition group-hover:text-ink"
              >
                {milestone.quarter}
              </span>

              {/* Hover/Focus tooltip */}
              <span
                role="tooltip"
                className="pointer-events-none absolute -top-9 z-20 hidden max-w-[180px] truncate rounded-lg border border-border-subtle bg-surface-elevated px-2.5 py-1 text-[11px] font-medium text-ink shadow-md group-hover:block group-focus-visible:block"
              >
                {milestone.elevationFt.toLocaleString()} ft · {milestone.title}
              </span>
            </button>
          );
        })}
      </div>

      {/* Category Filter Chips */}
      <div
        role="group"
        aria-label="Filter milestones by category"
        className="mt-4 flex flex-wrap items-center gap-2"
      >
        {MILESTONE_CATEGORIES.map((cat) => {
          const isSelected = activeCategory === cat.id;
          const count = categoryCounts[cat.id];

          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => onSelectCategory(cat.id)}
              aria-pressed={isSelected}
              className={`relative inline-flex min-h-11 items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-medium transition ${
                isSelected
                  ? 'border-amber text-ink'
                  : 'border-border-subtle bg-surface-elevated/60 text-ink-muted hover:border-ink-muted hover:text-ink'
              }`}
            >
              {isSelected && (
                <motion.span
                  layoutId={shouldReduceMotion ? undefined : 'active-category-pill'}
                  transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  aria-hidden="true"
                  className="absolute inset-0 rounded-full"
                  style={{ backgroundColor: 'var(--accent-amber-soft)' }}
                />
              )}
              <span className="relative z-10 sm:hidden">{cat.shortLabel}</span>
              <span className="relative z-10 hidden sm:inline">{cat.label}</span>
              <span className="tabular-coords relative z-10 rounded-full bg-canvas/70 px-1.5 py-0.5 text-[10px] text-ink-muted">
                {count}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
