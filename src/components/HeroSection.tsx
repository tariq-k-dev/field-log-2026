import { ArrowDown, ArrowRight, BookOpen, Compass, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';
import type { LensMode } from '../lib/storage';

export interface HeroSectionProps {
  lens: LensMode;
  onChangeLens: (lens: LensMode) => void;
  hasSharedCardInUrl: boolean;
  onJumpToStudio: () => void;
}

export function HeroSection({
  lens,
  onChangeLens,
  hasSharedCardInUrl,
  onJumpToStudio,
}: HeroSectionProps) {
  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-border-subtle bg-topo-dots"
    >
      {/* Subtle survey grid overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-topo-grid opacity-70"
      />

      {/* Ambient summit glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-80 w-80 rounded-full blur-3xl sm:h-[28rem] sm:w-[28rem]"
        style={{ background: 'var(--accent-amber-soft)' }}
      />

      {/* Subtle SVG alpine ridge line art */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 220"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-28 w-full opacity-45 sm:h-40"
      >
        <path
          d="M0,190 L130,155 L260,170 L410,112 L550,145 L710,82 L860,124 L1020,64 L1170,118 L1310,92 L1440,130 L1440,220 L0,220 Z"
          fill="var(--surface)"
          fillOpacity="0.45"
        />
        <path
          d="M0,190 L130,155 L260,170 L410,112 L550,145 L710,82 L860,124 L1020,64 L1170,118 L1310,92 L1440,130"
          fill="none"
          stroke="var(--border-subtle)"
          strokeWidth="1.5"
        />
        <path
          d="M0,206 L190,178 L340,188 L500,144 L660,168 L830,118 L980,152 L1140,104 L1290,142 L1440,156"
          fill="none"
          stroke="var(--accent-amber)"
          strokeOpacity="0.35"
          strokeWidth="1.5"
          strokeDasharray="6 6"
        />
      </svg>

      <div className="relative mx-auto max-w-6xl px-4 pt-12 pb-16 sm:px-6 sm:pt-18 sm:pb-24">
        {hasSharedCardInUrl && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="mb-8 flex flex-wrap items-center justify-between gap-3 rounded-2xl border px-4 py-3"
            style={{
              backgroundColor: 'var(--accent-amber-soft)',
              borderColor: 'var(--accent-amber-border)',
            }}
          >
            <div className="flex items-center gap-2.5 text-sm text-ink">
              <Sparkles className="h-4 w-4 shrink-0 text-amber" aria-hidden="true" />
              <span>
                A shared <strong>2026 Field Card</strong> was loaded from your link.
              </span>
            </div>
            <button
              type="button"
              onClick={onJumpToStudio}
              className="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-amber px-4 text-xs font-semibold text-canvas transition hover:opacity-90"
            >
              <span>View Shared Card</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </motion.div>
        )}

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="max-w-3xl space-y-6"
        >
          <p className="tabular-coords inline-flex flex-wrap items-center gap-2 rounded-full border border-border-subtle bg-surface/85 px-3.5 py-1.5 text-[11px] font-medium tracking-[0.14em] text-amber uppercase sm:text-xs">
            <span>39.3280° N</span>
            <span className="text-ink-muted" aria-hidden="true">·</span>
            <span>SIERRA NEVADA</span>
            <span className="text-ink-muted" aria-hidden="true">·</span>
            <span>2026 ALMANAC</span>
          </p>

          <h1 className="font-display text-4xl leading-[1.08] font-semibold tracking-tight text-ink sm:text-5xl lg:text-6xl">
            From Donner Lake pines to{' '}
            <span className="italic text-amber">shipped 3D worlds</span> &amp;
            applied AI.
          </h1>

          <p className="max-w-2xl text-base leading-relaxed text-ink-muted sm:text-lg">
            In 2026 I traded coastal noise for a Sierra mountain cabin and rebuilt
            my engineering practice from first principles. Follow seven logged
            waypoints across data storytelling, Cloudflare edge systems, Blender
            3D, and multi-agent AI—then stamp your own 2026 keepsake card.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a
              href="#ascent"
              className="inline-flex min-h-11 items-center gap-2 rounded-full bg-amber px-5 py-2.5 text-sm font-semibold text-canvas shadow-sm transition hover:opacity-90"
            >
              <span>Read the Field Log</span>
              <ArrowDown className="h-4 w-4" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={onJumpToStudio}
              className="surface-elevated inline-flex min-h-11 items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold text-ink transition hover:border-amber"
            >
              <span>Stamp Your 2026 Card</span>
              <ArrowRight className="h-4 w-4 text-amber" aria-hidden="true" />
            </button>
          </div>

          {/* Helper hint for Story vs Blueprint lens */}
          <div className="flex flex-wrap items-center gap-2 pt-2 text-xs text-ink-muted sm:text-sm">
            <span>Reading lens:</span>
            <button
              type="button"
              onClick={() => onChangeLens('story')}
              aria-pressed={lens === 'story'}
              className={`inline-flex min-h-11 items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium transition ${
                lens === 'story'
                  ? 'border-amber text-ink'
                  : 'border-border-subtle text-ink-muted hover:text-ink'
              }`}
              style={
                lens === 'story'
                  ? { backgroundColor: 'var(--accent-amber-soft)' }
                  : undefined
              }
            >
              <BookOpen className="h-3.5 w-3.5 text-amber" aria-hidden="true" />
              <span>Story Mode (human moments)</span>
            </button>
            <button
              type="button"
              onClick={() => onChangeLens('blueprint')}
              aria-pressed={lens === 'blueprint'}
              className={`inline-flex min-h-11 items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium transition ${
                lens === 'blueprint'
                  ? 'border-teal text-ink'
                  : 'border-border-subtle text-ink-muted hover:text-ink'
              }`}
              style={
                lens === 'blueprint'
                  ? { backgroundColor: 'var(--accent-teal-soft)' }
                  : undefined
              }
            >
              <Compass className="h-3.5 w-3.5 text-teal" aria-hidden="true" />
              <span>Builder Blueprint (architecture &amp; demos)</span>
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
