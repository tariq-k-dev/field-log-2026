import { Compass, Layers } from 'lucide-react';
import type { HorizonItem } from '../data/year2026';

export interface Horizon2027Props {
  items: readonly HorizonItem[];
}

export function Horizon2027({ items }: Horizon2027Props) {
  return (
    <section
      id="horizon"
      aria-labelledby="horizon-heading"
      className="scroll-mt-20 border-t border-border-subtle bg-surface/40 py-14 sm:py-18"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div className="space-y-2">
            <p className="tabular-coords inline-flex items-center gap-2 text-xs font-semibold tracking-[0.14em] text-teal uppercase">
              <Compass className="h-3.5 w-3.5" aria-hidden="true" />
              <span>On the Workbench · Q1 2027</span>
            </p>
            <h2
              id="horizon-heading"
              className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl"
            >
              Next Ridge: 2027 Horizon
            </h2>
          </div>
          <p className="max-w-md text-sm text-ink-muted">
            Two active builds carrying 2026&apos;s DuckDB-WASM and 3D WebGL
            momentum into the new year.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {items.map((item, idx) => (
            <article
              key={item.title}
              className="surface-card flex flex-col justify-between space-y-5 rounded-2xl p-6"
            >
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span
                    className="tabular-coords rounded-full border px-3 py-1 text-[11px] font-semibold"
                    style={
                      idx === 0
                        ? {
                            backgroundColor: 'var(--accent-teal-soft)',
                            borderColor: 'var(--accent-teal-border)',
                            color: 'var(--accent-teal)',
                          }
                        : {
                            backgroundColor: 'var(--accent-pine-soft)',
                            borderColor: 'var(--accent-pine-border)',
                            color: 'var(--accent-pine)',
                          }
                    }
                  >
                    {item.status}
                  </span>
                  <Layers className="h-4 w-4 text-ink-muted" aria-hidden="true" />
                </div>

                <h3 className="font-display text-2xl font-semibold text-ink">
                  {item.title}
                </h3>

                <p className="text-sm leading-relaxed text-ink-muted sm:text-base">
                  {item.summary}
                </p>
              </div>

              <div className="flex flex-wrap gap-2 border-t border-border-subtle pt-4">
                {item.stack.map((tech) => (
                  <span
                    key={tech}
                    className="tabular-coords rounded-md border border-border-subtle bg-surface-elevated px-2.5 py-1 text-xs text-ink"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
