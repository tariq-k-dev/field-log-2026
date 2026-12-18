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

const WAYPOINT_LABELS: Record<string, string> = {
  'new-elevation-analog-craft': 'Spring',
  'back-to-first-principles': 'Apr',
  'data-rigor-meets-storytelling': 'Sep',
  'portfolio-rebirth-keepsake': 'Oct',
  'super-el-nino-simulator': 'Nov',
  'full-circle-family-bioflow': 'Nov · 3D',
  'multi-agent-ai-engineering': 'Dec',
};

// Subtle per-segment alpine saddle / granite shoulder offsets (in SVG Y units)
// so the traverse reads like an authentic Sierra multi-peak ridge while passing
// cleanly through every elevation waypoint.
const RIDGE_SEGMENT_SHAPES: readonly {
  t1: number;
  dy1: number;
  t2: number;
  dy2: number;
}[] = [
  { t1: 0.36, dy1: 12, t2: 0.7, dy2: -7 },
  { t1: 0.34, dy1: -8, t2: 0.68, dy2: 14 },
  { t1: 0.38, dy1: 15, t2: 0.72, dy2: -6 },
  { t1: 0.32, dy1: -9, t2: 0.66, dy2: 13 },
  { t1: 0.38, dy1: 14, t2: 0.74, dy2: -7 },
  { t1: 0.35, dy1: -6, t2: 0.68, dy2: 11 },
];

interface Vec2 {
  x: number;
  y: number;
}

function buildSmoothSplinePath(pts: readonly Vec2[], tension = 0.24): string {
  const first = pts[0];
  if (!first || pts.length < 2) {
    return '';
  }

  let d = `M${first.x.toFixed(1)},${first.y.toFixed(1)}`;
  for (let i = 0; i < pts.length - 1; i += 1) {
    const p0 = pts[Math.max(0, i - 1)] ?? first;
    const p1 = pts[i] ?? first;
    const p2 = pts[i + 1] ?? p1;
    const p3 = pts[Math.min(pts.length - 1, i + 2)] ?? p2;

    const cp1x = p1.x + (p2.x - p0.x) * tension;
    const cp1y = Math.max(14, Math.min(204, p1.y + (p2.y - p0.y) * tension));
    const cp2x = p2.x - (p3.x - p1.x) * tension;
    const cp2y = Math.max(14, Math.min(204, p2.y - (p3.y - p1.y) * tension));

    d += ` C${cp1x.toFixed(1)},${cp1y.toFixed(1)} ${cp2x.toFixed(1)},${cp2y.toFixed(1)} ${p2.x.toFixed(1)},${p2.y.toFixed(1)}`;
  }
  return d;
}

export function ElevationMap({
  milestones,
  activeCategory,
  onSelectCategory,
  activeMilestoneId,
  stamps,
  onSelectMilestone,
}: ElevationMapProps) {
  const shouldReduceMotion = useReducedMotion();

  const minElev = 5900;
  const maxElev = 8450;

  // Compute normalized SVG coordinates (viewBox 0 0 1000 220)
  // Start xPct at 15% so Y-axis elevation labels on the left never crowd WP-01.
  const points = milestones.map((m, idx) => {
    const xPct =
      milestones.length > 1
        ? 15 + (idx / (milestones.length - 1)) * 77
        : 50;
    const normY = (m.elevationFt - minElev) / (maxElev - minElev);
    // Keep bottom waypoint around ~66% and summit around ~19% for clean label clearance
    const yPct = 71.5 - normY * 57;
    return {
      milestone: m,
      shortLabel: WAYPOINT_LABELS[m.id] ?? m.dateLabel,
      xPct,
      yPct,
      svgX: xPct * 10,
      svgY: yPct * 2.2,
    };
  });

  // Construct organic multi-peak ridge vertices passing through every waypoint
  const ridgeVertices: Vec2[] = [];
  const firstPt = points[0];
  const lastPt = points[points.length - 1];

  if (firstPt) {
    ridgeVertices.push(
      { x: 0, y: Math.min(200, firstPt.svgY + 34) },
      { x: firstPt.svgX * 0.42, y: Math.min(194, firstPt.svgY + 18) },
      { x: firstPt.svgX * 0.74, y: Math.min(196, firstPt.svgY + 25) }
    );
  }

  for (let i = 0; i < points.length; i += 1) {
    const curr = points[i];
    if (!curr) {
      continue;
    }
    ridgeVertices.push({ x: curr.svgX, y: curr.svgY });

    const next = points[i + 1];
    if (next) {
      const shape = RIDGE_SEGMENT_SHAPES[i % RIDGE_SEGMENT_SHAPES.length] ?? {
        t1: 0.36,
        dy1: 12,
        t2: 0.7,
        dy2: -6,
      };
      const dx = next.svgX - curr.svgX;
      const dy = next.svgY - curr.svgY;
      ridgeVertices.push(
        {
          x: curr.svgX + dx * shape.t1,
          y: Math.max(20, Math.min(196, curr.svgY + dy * shape.t1 + shape.dy1)),
        },
        {
          x: curr.svgX + dx * shape.t2,
          y: Math.max(20, Math.min(196, curr.svgY + dy * shape.t2 + shape.dy2)),
        }
      );
    }
  }

  if (lastPt) {
    ridgeVertices.push(
      { x: lastPt.svgX + (1000 - lastPt.svgX) * 0.48, y: Math.min(190, lastPt.svgY + 18) },
      { x: 1000, y: Math.min(196, lastPt.svgY + 30) }
    );
  }

  const linePath = buildSmoothSplinePath(ridgeVertices, 0.2);
  const areaPath = linePath ? `${linePath} L1000,220 L0,220 Z` : '';

  // Secondary lower topographic contour echo for depth
  const echoVertices = ridgeVertices.map((pt, idx) => ({
    x: pt.x,
    y: Math.min(206, pt.y + 24 + (idx % 2 === 0 ? 6 : -3)),
  }));
  const echoPath = buildSmoothSplinePath(echoVertices, 0.22);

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
      <div className="relative h-56 w-full rounded-xl border border-border-subtle bg-canvas/70 sm:h-60">
        {/* Clipped SVG ridge canvas */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-xl">
          <svg
            aria-hidden="true"
            viewBox="0 0 1000 220"
            preserveAspectRatio="none"
            className="h-full w-full"
          >
            <defs>
              <linearGradient id="ridgeAreaGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="var(--accent-amber)" stopOpacity="0.22" />
                <stop offset="65%" stopColor="var(--accent-amber)" stopOpacity="0.06" />
                <stop offset="100%" stopColor="var(--accent-amber)" stopOpacity="0.01" />
              </linearGradient>
            </defs>

            {/* Horizontal elevation contour lines */}
            {[46, 108, 170].map((y) => (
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

            {/* Distant Sierra silhouette */}
            <path
              d="M0,192 Q85,152 160,164 T330,126 T495,134 T665,92 T835,72 T945,56 L1000,76 L1000,220 L0,220 Z"
              fill="var(--surface-elevated)"
              opacity="0.48"
            />

            {/* Secondary topographic contour line */}
            {echoPath && (
              <path
                d={echoPath}
                fill="none"
                stroke="var(--accent-teal)"
                strokeOpacity="0.26"
                strokeWidth="1.25"
                strokeDasharray="5 6"
              />
            )}

            {/* Main ascent area & multi-peak ridge line */}
            {areaPath && <path d={areaPath} fill="url(#ridgeAreaGrad)" />}
            {linePath && (
              <path
                d={linePath}
                fill="none"
                stroke="var(--accent-amber)"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            )}
          </svg>
        </div>

        {/* Elevation axis labels with clear vertical & left padding */}
        <span
          aria-hidden="true"
          className="tabular-coords pointer-events-none absolute top-2.5 left-3 rounded bg-canvas/85 px-1.5 py-0.5 text-[10px] font-medium text-ink-muted"
        >
          8,240 ft
        </span>
        <span
          aria-hidden="true"
          className="tabular-coords pointer-events-none absolute top-1/2 left-3 hidden -translate-y-1/2 rounded bg-canvas/75 px-1.5 py-0.5 text-[10px] text-ink-muted/80 sm:inline-block"
        >
          7,200 ft
        </span>
        <span
          aria-hidden="true"
          className="tabular-coords pointer-events-none absolute bottom-2.5 left-3 rounded bg-canvas/85 px-1.5 py-0.5 text-[10px] font-medium text-ink-muted"
        >
          6,200 ft
        </span>

        {/* Accessible interactive waypoint buttons */}
        {points.map(({ milestone, shortLabel, xPct, yPct }, idx) => {
          const isMatched =
            activeCategory === 'all' || milestone.category === activeCategory;
          const isActive = activeMilestoneId === milestone.id;
          const isStamped = Boolean(stamps[milestone.id]);
          const dotColor = ACCENT_COLOR_MAP[milestone.accent];
          const isFirst = idx === 0;
          const isLast = idx === points.length - 1;

          const tooltipPosClass = isLast
            ? 'right-0 top-10'
            : isFirst
              ? 'left-0 -top-9'
              : 'left-1/2 -translate-x-1/2 -top-9';

          return (
            <button
              key={milestone.id}
              type="button"
              onClick={() => onSelectMilestone(milestone.id)}
              aria-label={`Jump to ${milestone.title} (${shortLabel}, ${milestone.elevationFt.toLocaleString()} ft)${isStamped ? ' — stamped' : ''}`}
              style={{
                left: `${xPct}%`,
                top: `${yPct}%`,
              }}
              className={`group absolute -translate-x-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-full transition focus-visible:z-30 hover:z-20 ${
                isMatched ? 'opacity-100' : 'opacity-60 hover:opacity-95'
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

              {/* Subtle highlight ring on matched nodes when filtered */}
              {activeCategory !== 'all' && isMatched && (
                <span
                  aria-hidden="true"
                  className="absolute h-6 w-6 rounded-full opacity-25"
                  style={{ backgroundColor: dotColor }}
                />
              )}

              {/* Node circle */}
              <span
                className={`relative flex h-4 w-4 items-center justify-center rounded-full border-2 border-canvas shadow-sm transition-transform group-hover:scale-125 ${
                  isActive ? 'scale-125 ring-2 ring-amber' : ''
                }`}
                style={{ backgroundColor: dotColor }}
              >
                {isStamped && (
                  <Check className="h-2.5 w-2.5 text-canvas" strokeWidth={3} aria-hidden="true" />
                )}
              </span>

              {/* Distinct concise date/milestone label beneath node */}
              <span
                aria-hidden="true"
                className={`tabular-coords pointer-events-none absolute top-7.5 rounded border border-border-subtle/60 bg-canvas/92 px-1 py-0.5 text-[9px] leading-none font-medium whitespace-nowrap transition sm:px-1.5 sm:text-[10px] ${
                  isMatched
                    ? 'text-ink group-hover:border-amber'
                    : 'text-ink-muted group-hover:text-ink'
                }`}
              >
                {shortLabel}
              </span>

              {/* Hover/Focus tooltip (edge-aware so it never clips) */}
              <span
                role="tooltip"
                className={`pointer-events-none absolute z-30 hidden max-w-[200px] truncate rounded-lg border border-border-subtle bg-surface-elevated px-2.5 py-1 text-[11px] font-medium text-ink shadow-md group-hover:block group-focus-visible:block ${tooltipPosClass}`}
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
