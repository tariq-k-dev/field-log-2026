import { useEffect, useState } from 'react';
import {
  Award,
  BookOpen,
  Check,
  Compass,
  ExternalLink,
  Maximize2,
  Stamp,
} from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  MILESTONE_CATEGORIES,
  type Milestone,
  type MilestoneAccent,
  type PreviewImage,
} from '../data/year2026';
import type { LensMode } from '../lib/storage';

export interface MilestoneCardProps {
  milestone: Milestone;
  index: number;
  lens: LensMode;
  isStamped: boolean;
  isHighlighted?: boolean;
  onToggleStamp: (milestoneId: string) => void;
  onOpenLightbox: (images: PreviewImage[], startIndex: number) => void;
}

const ACCENT_STYLES: Record<
  MilestoneAccent,
  {
    spine: string;
    text: string;
    softBg: string;
    softBorder: string;
  }
> = {
  amber: {
    spine: 'bg-amber',
    text: 'text-amber',
    softBg: 'var(--accent-amber-soft)',
    softBorder: 'var(--accent-amber-border)',
  },
  teal: {
    spine: 'bg-teal',
    text: 'text-teal',
    softBg: 'var(--accent-teal-soft)',
    softBorder: 'var(--accent-teal-border)',
  },
  pine: {
    spine: 'bg-pine',
    text: 'text-pine',
    softBg: 'var(--accent-pine-soft)',
    softBorder: 'var(--accent-pine-border)',
  },
};

export function MilestoneCard({
  milestone,
  index,
  lens,
  isStamped,
  isHighlighted = false,
  onToggleStamp,
  onOpenLightbox,
}: MilestoneCardProps) {
  const shouldReduceMotion = useReducedMotion();
  const [localLensOverride, setLocalLensOverride] = useState<LensMode | null>(null);

  // Reset per-card override whenever the global lens changes
  useEffect(() => {
    setLocalLensOverride(null);
  }, [lens]);

  const effectiveLens = localLensOverride ?? lens;
  const accent = ACCENT_STYLES[milestone.accent];
  const categoryInfo = MILESTONE_CATEGORIES.find((c) => c.id === milestone.category);
  const waypointNumber = String(index + 1).padStart(2, '0');

  const handleFlipLocalLens = () => {
    const next: LensMode = effectiveLens === 'story' ? 'blueprint' : 'story';
    setLocalLensOverride(next === lens ? null : next);
  };

  return (
    <article
      id={`milestone-${milestone.id}`}
      className={`surface-card relative overflow-hidden rounded-2xl transition-shadow duration-300 ${
        isHighlighted ? 'ring-2 ring-amber' : ''
      }`}
    >
      {/* Left accent spine */}
      <div
        aria-hidden="true"
        className={`absolute inset-y-0 left-0 w-1.5 ${accent.spine}`}
      />

      <div className="space-y-5 p-5 pl-6 sm:p-7 sm:pl-8">
        {/* Card Meta Header */}
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="tabular-coords text-xs font-semibold text-ink-muted">
                WP-{waypointNumber}
              </span>
              <span className="text-ink-muted" aria-hidden="true">
                ·
              </span>
              <span className={`tabular-coords text-xs font-semibold ${accent.text}`}>
                {milestone.quarter} ({milestone.dateLabel})
              </span>
              <span
                className="tabular-coords rounded-full border px-2.5 py-0.5 text-[11px] font-medium text-ink"
                style={{
                  backgroundColor: accent.softBg,
                  borderColor: accent.softBorder,
                }}
              >
                {milestone.elevationFt.toLocaleString()} ft
              </span>
              {categoryInfo && (
                <span className="rounded-full border border-border-subtle bg-surface-elevated px-2.5 py-0.5 text-[11px] font-medium text-ink-muted">
                  {categoryInfo.label}
                </span>
              )}
              {milestone.blueprintMode.badge && (
                <span
                  className="inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold text-amber"
                  style={{
                    backgroundColor: 'var(--accent-amber-soft)',
                    borderColor: 'var(--accent-amber-border)',
                  }}
                >
                  <Award className="h-3 w-3" aria-hidden="true" />
                  {milestone.blueprintMode.badge}
                </span>
              )}
            </div>

            <div>
              <h3 className="font-display text-2xl font-semibold tracking-tight text-ink sm:text-[1.7rem]">
                {milestone.title}
              </h3>
              <p className="mt-1 text-sm text-ink-muted">{milestone.subtitle}</p>
            </div>
          </div>

          {/* Local Flip + Trail Stamp Actions */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleFlipLocalLens}
              aria-pressed={effectiveLens === 'blueprint'}
              aria-label={`Flip card to ${effectiveLens === 'story' ? 'Blueprint' : 'Story'} mode`}
              className="surface-elevated inline-flex min-h-11 items-center gap-1.5 rounded-full px-3.5 text-xs font-medium text-ink transition hover:border-teal"
            >
              {effectiveLens === 'story' ? (
                <>
                  <Compass className="h-3.5 w-3.5 text-teal" aria-hidden="true" />
                  <span>View Blueprint</span>
                </>
              ) : (
                <>
                  <BookOpen className="h-3.5 w-3.5 text-amber" aria-hidden="true" />
                  <span>View Story</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => onToggleStamp(milestone.id)}
              aria-pressed={isStamped}
              className={`inline-flex min-h-11 items-center gap-1.5 rounded-full border px-3.5 text-xs font-semibold transition ${
                isStamped
                  ? 'border-pine text-pine'
                  : 'border-border-subtle bg-surface-elevated text-ink-muted hover:border-pine hover:text-ink'
              }`}
              style={
                isStamped
                  ? {
                      backgroundColor: 'var(--accent-pine-soft)',
                      borderColor: 'var(--accent-pine-border)',
                    }
                  : undefined
              }
            >
              {isStamped ? (
                <>
                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Stamped</span>
                </>
              ) : (
                <>
                  <Stamp className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Stamp Moment</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Lens Content (Story vs. Blueprint) */}
        <AnimatePresence mode="wait" initial={false}>
          {effectiveLens === 'story' ? (
            <motion.div
              key="story"
              initial={shouldReduceMotion ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? undefined : { opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
              className="space-y-4"
            >
              <h4 className="font-display text-lg font-medium text-ink sm:text-xl">
                {milestone.storyMode.headline}
              </h4>

              <p className="text-sm leading-relaxed text-ink-muted sm:text-base">
                {milestone.storyMode.body}
              </p>

              <blockquote
                className="rounded-xl border-l-2 bg-surface-elevated/70 px-4 py-3 text-sm italic text-ink"
                style={{ borderLeftColor: `var(--accent-${milestone.accent})` }}
              >
                <span className="tabular-coords mb-1 block text-[10px] font-semibold tracking-wider text-ink-muted not-italic uppercase">
                  Field Note
                </span>
                “{milestone.storyMode.personalTakeaway}”
              </blockquote>

              {milestone.blueprintMode.liveUrl && (
                <div className="pt-1">
                  <a
                    href={milestone.blueprintMode.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center gap-2 rounded-full border border-border-subtle bg-surface-elevated px-4 text-xs font-semibold text-ink transition hover:border-amber hover:text-amber"
                  >
                    <span>
                      {milestone.blueprintMode.liveLabel ?? 'Open Live Project'}
                    </span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              )}
            </motion.div>
          ) : (
            <motion.div
              key="blueprint"
              initial={shouldReduceMotion ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? undefined : { opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
              className="space-y-4"
            >
              <div className="rounded-xl border border-border-subtle bg-canvas/60 p-4">
                <p className="tabular-coords mb-1.5 text-[11px] font-semibold tracking-wider text-teal uppercase">
                  Architecture &amp; Execution
                </p>
                <p className="text-sm leading-relaxed text-ink sm:text-base">
                  {milestone.blueprintMode.architectureSummary}
                </p>
              </div>

              {/* Stack pills */}
              <div className="flex flex-wrap gap-2">
                {milestone.blueprintMode.stack.map((tech) => (
                  <span
                    key={tech}
                    className="tabular-coords rounded-md border border-border-subtle bg-surface-elevated px-2.5 py-1 text-xs text-ink"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Impact metric + optional liveUrl */}
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border-subtle bg-surface-elevated/60 px-4 py-3">
                <p className="tabular-coords text-xs font-medium text-ink">
                  <span className="text-ink-muted">IMPACT // </span>
                  {milestone.blueprintMode.impactMetric}
                </p>

                {milestone.blueprintMode.liveUrl && (
                  <a
                    href={milestone.blueprintMode.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center gap-2 rounded-full bg-teal px-4 text-xs font-semibold text-canvas transition hover:opacity-90"
                  >
                    <span>
                      {milestone.blueprintMode.liveLabel ?? 'Launch Demo'}
                    </span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Preview Gallery (Milestone 6: Timber Cabin 3D & BioFlow) */}
        {milestone.previewImages && milestone.previewImages.length > 0 && (
          <div className="space-y-3 border-t border-border-subtle pt-5">
            <div className="flex items-center justify-between gap-2">
              <p className="tabular-coords text-xs font-semibold tracking-wider text-pine uppercase">
                Captured Viewports · Click to Inspect
              </p>
              <span className="tabular-coords text-xs text-ink-muted">
                {milestone.previewImages.length} frames
              </span>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {milestone.previewImages.map((img, imgIdx) => (
                <button
                  key={img.src}
                  type="button"
                  onClick={() =>
                    onOpenLightbox(milestone.previewImages ?? [], imgIdx)
                  }
                  aria-label={`Inspect ${img.badge}: ${img.alt}`}
                  className="group surface-elevated flex flex-col overflow-hidden rounded-xl text-left transition hover:border-pine"
                >
                  <div className="relative aspect-video w-full overflow-hidden bg-canvas">
                    <img
                      src={img.src}
                      alt={img.alt}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                    <span
                      className="tabular-coords absolute top-2.5 left-2.5 rounded-full border px-2.5 py-0.5 text-[10px] font-semibold text-ink backdrop-blur-sm"
                      style={{
                        backgroundColor: 'var(--backdrop-scrim)',
                        borderColor: 'var(--border-subtle)',
                      }}
                    >
                      {img.badge}
                    </span>
                    <span
                      aria-hidden="true"
                      className="absolute right-2.5 bottom-2.5 inline-flex h-8 w-8 items-center justify-center rounded-full border border-border-subtle bg-canvas/80 text-ink opacity-90 transition group-hover:border-pine group-hover:text-pine"
                    >
                      <Maximize2 className="h-3.5 w-3.5" />
                    </span>
                  </div>
                  <div className="p-3.5">
                    <p className="text-xs leading-relaxed text-ink-muted group-hover:text-ink">
                      {img.caption}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </article>
  );
}
