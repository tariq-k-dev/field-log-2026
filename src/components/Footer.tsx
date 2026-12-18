import { ArrowUp, ExternalLink, Stamp } from 'lucide-react';
import type { PublicLink } from '../data/year2026';

export interface FooterProps {
  links: readonly PublicLink[];
  stampedCount: number;
  totalMilestones: number;
}

export function Footer({
  links,
  stampedCount,
  totalMilestones,
}: FooterProps) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-border-subtle bg-surface/80 py-12">
      <div className="mx-auto max-w-6xl space-y-8 px-4 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-1">
            <p className="tabular-coords text-xs font-semibold tracking-[0.14em] text-amber uppercase">
              FIELD LOG // 2026 · 2026.tariqkhan.dev
            </p>
            <p className="text-sm text-ink-muted">
              Explore the live projects referenced in this almanac.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <span className="surface-elevated tabular-coords inline-flex min-h-11 items-center gap-2 rounded-full px-4 text-xs font-medium text-pine">
              <Stamp className="h-3.5 w-3.5" aria-hidden="true" />
              <span>
                Trail Stamps: {stampedCount}/{totalMilestones}
              </span>
            </span>

            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="surface-elevated inline-flex min-h-11 items-center gap-1.5 rounded-full px-4 text-xs font-semibold text-ink transition hover:border-amber hover:text-amber"
            >
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Back to top</span>
            </button>
          </div>
        </div>

        {/* Public Links Grid */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {links.map((link) => (
            <a
              key={link.id}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="surface-elevated group flex min-h-11 flex-col justify-between rounded-xl p-4 transition hover:border-amber"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-sm font-semibold text-ink group-hover:text-amber">
                  {link.label}
                </span>
                <ExternalLink
                  className="h-3.5 w-3.5 shrink-0 text-ink-muted transition group-hover:text-amber"
                  aria-hidden="true"
                />
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-ink-muted">
                {link.description}
              </p>
            </a>
          ))}
        </div>

        <div className="editorial-rule" />

        <div className="flex flex-col justify-between gap-3 text-xs text-ink-muted sm:flex-row sm:items-center">
          <p>
            Built with AI-assisted engineering workflows for the{' '}
            <strong className="font-medium text-ink">
              2026 Handshake AI Skills Studio Year in Review Challenge
            </strong>
            .
          </p>
          <p className="tabular-coords">
            Sierra Night &amp; Almanac Paper · Zero-Backend Static Build
          </p>
        </div>
      </div>
    </footer>
  );
}
