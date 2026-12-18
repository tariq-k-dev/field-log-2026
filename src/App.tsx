import { useEffect, useMemo, useRef, useState } from 'react';
import { Compass, Download, Moon, Sun } from 'lucide-react';
import {
  DEFAULT_FIELD_CARD,
  HORIZON_2027,
  MILESTONES,
  PUBLIC_LINKS,
  YEAR_STATS,
} from './data/year2026';
import {
  downloadFieldCardPng,
  renderFieldCardToCanvas,
  type FieldCardConfig,
} from './lib/renderFieldCard';
import { decodeCardFromHash, encodeCardToHash } from './lib/shareHash';
import {
  getStoredLens,
  getStoredStamps,
  getStoredTheme,
  setStoredLens,
  setStoredTheme,
  toggleStoredStamp,
  type LensMode,
  type ThemeMode,
  type TrailStamps,
} from './lib/storage';

export function App() {
  const [theme, setTheme] = useState<ThemeMode>(() => getStoredTheme());
  const [lens, setLens] = useState<LensMode>(() => getStoredLens());
  const [stamps, setStamps] = useState<TrailStamps>(() => getStoredStamps());
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const activeCard: FieldCardConfig = useMemo(() => {
    if (typeof window === 'undefined') {
      return DEFAULT_FIELD_CARD;
    }
    return decodeCardFromHash(window.location.hash) ?? DEFAULT_FIELD_CARD;
  }, []);

  const shareHashPreview = useMemo(
    () => encodeCardToHash(activeCard),
    [activeCard]
  );

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) {
      return;
    }
    void renderFieldCardToCanvas(canvas, activeCard, 'cover');
  }, [activeCard]);

  const handleToggleTheme = () => {
    const next: ThemeMode = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    setStoredTheme(next);
  };

  const handleToggleLens = () => {
    const next: LensMode = lens === 'story' ? 'blueprint' : 'story';
    setLens(next);
    setStoredLens(next);
  };

  const handleStampFirst = () => {
    const first = MILESTONES[0];
    if (!first) {
      return;
    }
    setStamps((prev) => toggleStoredStamp(prev, first.id));
  };

  return (
    <main className="min-h-dvh bg-canvas bg-topo-dots px-6 py-12 text-ink">
      <div className="mx-auto max-w-4xl space-y-8">
        <header className="surface-card flex flex-wrap items-center justify-between gap-4 rounded-2xl p-6">
          <div className="space-y-1">
            <p className="tabular-coords text-xs tracking-widest text-amber uppercase">
              Field Log 2026 · Phase 1 Foundation Verified
            </p>
            <h1 className="font-display text-3xl font-semibold tracking-tight text-ink">
              Tariq Khan — 2026 Year in Review
            </h1>
            <p className="text-sm text-ink-muted">
              {MILESTONES.length} milestones · {YEAR_STATS.length} headline stats ·{' '}
              {HORIZON_2027.length} horizon items · {PUBLIC_LINKS.length} verified links
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleToggleTheme}
              className="surface-elevated inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium text-ink transition hover:border-amber"
            >
              {theme === 'dark' ? <Sun className="h-4 w-4 text-amber" /> : <Moon className="h-4 w-4 text-amber" />}
              {theme === 'dark' ? 'Sierra Night' : 'Almanac Paper'}
            </button>
            <button
              type="button"
              onClick={handleToggleLens}
              className="surface-elevated inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium text-ink transition hover:border-teal"
            >
              <Compass className="h-4 w-4 text-teal" />
              Lens: {lens}
            </button>
            <button
              type="button"
              onClick={handleStampFirst}
              className="surface-elevated rounded-full px-4 py-2 text-xs font-medium text-pine transition hover:border-pine"
            >
              Stamps: {Object.values(stamps).filter(Boolean).length}/{MILESTONES.length}
            </button>
          </div>
        </header>

        <section className="surface-card space-y-4 rounded-2xl p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-xl font-semibold text-ink">
                Canvas Field Card Engine Smoke Preview (1600 × 900)
              </h2>
              <p className="tabular-coords text-xs text-ink-muted">
                Share hash length: {shareHashPreview.length} chars
              </p>
            </div>
            <button
              type="button"
              onClick={() => void downloadFieldCardPng(activeCard, 'cover')}
              className="inline-flex items-center gap-2 rounded-full bg-amber px-4 py-2 text-xs font-semibold text-canvas transition hover:opacity-90"
            >
              <Download className="h-4 w-4" />
              Export Cover PNG
            </button>
          </div>

          <canvas
            ref={canvasRef}
            className="w-full rounded-xl border border-border-subtle"
            aria-label="Field Card 2026 canvas preview"
          />
        </section>
      </div>
    </main>
  );
}

export default App;
