import type { MouseEvent } from 'react';
import { BookOpen, Compass, Moon, Stamp, Sun } from 'lucide-react';
import type { LensMode, ThemeMode } from '../lib/storage';

export type NavSectionId = 'stats' | 'ascent' | 'horizon' | 'studio';

export interface HeaderBarProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
  lens: LensMode;
  onChangeLens: (lens: LensMode) => void;
  stampedCount: number;
  totalMilestones: number;
  activeSection: NavSectionId | null;
  onSelectSection: (sectionId: NavSectionId) => void;
  onScrollToTop: () => void;
}

const NAV_LINKS: readonly {
  id: NavSectionId;
  href: `#${NavSectionId}`;
  label: string;
}[] = [
  { id: 'stats', href: '#stats', label: 'Telemetry' },
  { id: 'ascent', href: '#ascent', label: 'Ascent' },
  { id: 'horizon', href: '#horizon', label: '2027' },
  { id: 'studio', href: '#studio', label: 'Studio' },
] as const;

export function HeaderBar({
  theme,
  onToggleTheme,
  lens,
  onChangeLens,
  stampedCount,
  totalMilestones,
  activeSection,
  onSelectSection,
  onScrollToTop,
}: HeaderBarProps) {
  const handleLogoClick = (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    onScrollToTop();
  };

  return (
    <header className="sticky top-0 z-40 border-b border-border-subtle bg-canvas/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-1.5 px-2.5 py-2 sm:gap-2 sm:px-6">
        {/* Brand lockup */}
        <a
          href="#top"
          onClick={handleLogoClick}
          className="inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-lg px-1 text-ink transition hover:text-amber sm:gap-2 sm:px-1.5"
        >
          <span
            aria-hidden="true"
            className="inline-flex h-2 w-2 rounded-full bg-amber shadow-[0_0_10px_var(--accent-amber)] sm:h-2.5 sm:w-2.5"
          />
          <span className="tabular-coords text-[10.5px] font-semibold tracking-[0.08em] uppercase min-[400px]:text-[11px] sm:text-xs sm:tracking-[0.14em]">
            FIELD LOG{' '}
            <span className="hidden text-amber min-[400px]:inline">// </span>
            <span className="text-amber min-[400px]:text-ink">2026</span>
          </span>
        </a>

        {/* Desktop section navigation */}
        <nav
          aria-label="Primary sections"
          className="hidden items-center gap-1 lg:flex"
        >
          {NAV_LINKS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.href}
                href={item.href}
                onClick={() => onSelectSection(item.id)}
                aria-current={isActive ? 'location' : undefined}
                className={`relative inline-flex min-h-11 items-center gap-1.5 rounded-full border px-3.5 text-xs transition ${
                  isActive
                    ? 'font-semibold text-amber'
                    : 'border-transparent font-medium text-ink-muted hover:bg-surface-elevated hover:text-ink'
                }`}
                style={
                  isActive
                    ? {
                        backgroundColor: 'var(--accent-amber-soft)',
                        borderColor: 'var(--accent-amber-border)',
                      }
                    : undefined
                }
              >
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rounded-full bg-amber"
                  />
                )}
                <span>{item.label}</span>
              </a>
            );
          })}
        </nav>

        {/* Controls: Lens segmented toggle + Stamp pill + Theme toggle + Studio jump */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          {/* Global Story <-> Blueprint segmented toggle */}
          <div
            role="group"
            aria-label="Reading lens"
            className="inline-flex items-center rounded-full border border-border-subtle bg-surface p-0.5"
          >
            <button
              type="button"
              onClick={() => onChangeLens('story')}
              aria-pressed={lens === 'story'}
              className={`inline-flex min-h-11 min-w-11 items-center justify-center gap-1.5 rounded-full px-2.5 text-[11px] font-medium transition sm:px-3 sm:text-xs ${
                lens === 'story'
                  ? 'bg-amber text-canvas shadow-sm'
                  : 'text-ink-muted hover:text-ink'
              }`}
            >
              <BookOpen className="hidden h-3.5 w-3.5 sm:inline" aria-hidden="true" />
              <span>Story</span>
            </button>
            <button
              type="button"
              onClick={() => onChangeLens('blueprint')}
              aria-pressed={lens === 'blueprint'}
              className={`inline-flex min-h-11 min-w-11 items-center justify-center gap-1.5 rounded-full px-2.5 text-[11px] font-medium transition sm:px-3 sm:text-xs ${
                lens === 'blueprint'
                  ? 'bg-teal text-canvas shadow-sm'
                  : 'text-ink-muted hover:text-ink'
              }`}
            >
              <Compass className="hidden h-3.5 w-3.5 sm:inline" aria-hidden="true" />
              <span>Blueprint</span>
            </button>
          </div>

          {/* Trail stamp counter pill (sm+) */}
          <a
            href="#ascent"
            aria-label={`Trail stamps collected: ${stampedCount} of ${totalMilestones}`}
            className="surface-elevated hidden min-h-11 items-center gap-1.5 rounded-full px-3 text-xs font-medium text-pine transition hover:border-pine sm:inline-flex"
          >
            <Stamp className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="tabular-coords">
              {stampedCount}/{totalMilestones}
            </span>
          </a>

          {/* Quick-jump to Field Card Studio (md+) */}
          <a
            href="#studio"
            className="hidden min-h-11 items-center rounded-full border border-amber/40 bg-surface-elevated px-3.5 text-xs font-semibold text-ink transition hover:border-amber hover:text-amber md:inline-flex"
          >
            Stamp Your Card
          </a>

          {/* Theme toggle */}
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={
              theme === 'dark'
                ? 'Switch to Almanac Paper light theme'
                : 'Switch to Sierra Night dark theme'
            }
            aria-pressed={theme === 'light'}
            title={theme === 'dark' ? 'Sierra Night (switch to Almanac Paper)' : 'Almanac Paper (switch to Sierra Night)'}
            className="surface-elevated inline-flex min-h-11 min-w-11 items-center justify-center gap-1.5 rounded-full px-2.5 text-xs font-medium text-ink transition hover:border-amber sm:px-3"
          >
            {theme === 'dark' ? (
              <Sun className="h-4 w-4 text-amber" aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4 text-amber" aria-hidden="true" />
            )}
            <span className="hidden xl:inline">
              {theme === 'dark' ? 'Sierra Night' : 'Almanac Paper'}
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
