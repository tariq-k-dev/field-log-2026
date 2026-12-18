import type { YearStat } from '../data/year2026';

export interface StatsStripProps {
  stats: readonly YearStat[];
}

export function StatsStrip({ stats }: StatsStripProps) {
  return (
    <section
      id="stats"
      aria-label="2026 Telemetry Summary"
      className="scroll-mt-20 border-b border-border-subtle bg-surface/65"
    >
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
        <div className="grid grid-cols-2 gap-y-6 lg:grid-cols-4">
          {stats.map((stat, idx) => (
            <div
              key={stat.label}
              className={`flex flex-col justify-between space-y-1.5 px-3 sm:px-5 ${
                idx % 2 === 1 ? 'border-l border-border-subtle' : ''
              } ${idx >= 2 ? 'lg:border-l lg:border-border-subtle' : ''}`}
            >
              <p className="tabular-coords text-[11px] font-medium tracking-wider text-ink-muted uppercase">
                {stat.label}
              </p>
              <p className="tabular-coords font-display text-lg font-semibold tracking-tight text-ink sm:text-2xl">
                {stat.value}
              </p>
              <p className="text-xs leading-relaxed text-ink-muted">
                {stat.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
