import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Stamp } from 'lucide-react';
import { AnimatePresence, MotionConfig } from 'motion/react';
import { ElevationMap } from './components/ElevationMap';
import { FieldCardStudio } from './components/FieldCardStudio';
import { Footer } from './components/Footer';
import { HeaderBar, type NavSectionId } from './components/HeaderBar';
import { HeroSection } from './components/HeroSection';
import { Horizon2027 } from './components/Horizon2027';
import { ImageLightbox } from './components/ImageLightbox';
import { MilestoneCard } from './components/MilestoneCard';
import { StatsStrip } from './components/StatsStrip';
import {
  DEFAULT_FIELD_CARD,
  HORIZON_2027,
  MILESTONES,
  PUBLIC_LINKS,
  YEAR_STATS,
  type MilestoneCategory,
  type PreviewImage,
} from './data/year2026';
import type { FieldCardConfig } from './lib/renderFieldCard';
import { decodeCardFromHash } from './lib/shareHash';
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

interface LightboxState {
  images: PreviewImage[];
  activeIndex: number;
}

const SECTION_ORDER: readonly NavSectionId[] = [
  'stats',
  'ascent',
  'horizon',
  'studio',
];
const SECTION_HASHES = new Set([
  '#top',
  '#stats',
  '#ascent',
  '#horizon',
  '#studio',
]);

export function App() {
  const [theme, setTheme] = useState<ThemeMode>(() => getStoredTheme());
  const [lens, setLens] = useState<LensMode>(() => getStoredLens());
  const [stamps, setStamps] = useState<TrailStamps>(() => getStoredStamps());
  const [activeCategory, setActiveCategory] = useState<'all' | MilestoneCategory>('all');
  const [activeMilestoneId, setActiveMilestoneId] = useState<string | null>(null);
  const [activeSection, setActiveSection] = useState<NavSectionId | null>(null);
  const [lightbox, setLightbox] = useState<LightboxState | null>(null);
  const highlightTimerRef = useRef<number | null>(null);
  const navLockTimerRef = useRef<number | null>(null);
  const isNavLockedRef = useRef(false);

  const lockScrollSpyBriefly = useCallback(() => {
    isNavLockedRef.current = true;
    if (navLockTimerRef.current !== null) {
      window.clearTimeout(navLockTimerRef.current);
    }
    navLockTimerRef.current = window.setTimeout(() => {
      isNavLockedRef.current = false;
      navLockTimerRef.current = null;
    }, 750);
  }, []);

  const handleSelectSection = useCallback(
    (sectionId: NavSectionId) => {
      setActiveSection(sectionId);
      lockScrollSpyBriefly();
    },
    [lockScrollSpyBriefly]
  );

  const handleScrollToTop = useCallback(() => {
    setActiveSection(null);
    lockScrollSpyBriefly();

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });

    if (SECTION_HASHES.has(window.location.hash)) {
      window.history.replaceState(
        null,
        '',
        `${window.location.pathname}${window.location.search}`
      );
    }
  }, [lockScrollSpyBriefly]);

  // Scroll-spy for active navbar section state
  useEffect(() => {
    let rafId: number | null = null;

    const updateActiveSection = () => {
      rafId = null;
      if (isNavLockedRef.current) {
        return;
      }

      if (window.scrollY < 140) {
        setActiveSection(null);
        return;
      }

      const scrollBottom = window.scrollY + window.innerHeight;
      const docHeight = document.documentElement.scrollHeight;
      if (docHeight - scrollBottom < 48) {
        setActiveSection('studio');
        return;
      }

      let current: NavSectionId | null = null;
      for (const id of SECTION_ORDER) {
        const el = document.getElementById(id);
        if (!el) {
          continue;
        }
        const rect = el.getBoundingClientRect();
        if (rect.top <= 140) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    const handleScroll = () => {
      if (rafId !== null) {
        return;
      }
      rafId = window.requestAnimationFrame(updateActiveSection);
    };

    updateActiveSection();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });

    return () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  const sharedCardResult = useMemo<{
    config: FieldCardConfig;
    isFromShareHash: boolean;
  }>(() => {
    if (typeof window === 'undefined') {
      return { config: DEFAULT_FIELD_CARD, isFromShareHash: false };
    }
    const decoded = decodeCardFromHash(window.location.hash);
    if (decoded) {
      return { config: decoded, isFromShareHash: true };
    }
    return { config: DEFAULT_FIELD_CARD, isFromShareHash: false };
  }, []);

  const jumpToStudio = useCallback(() => {
    document.getElementById('studio')?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  // Scroll smoothly to #studio when arriving via a shared #card= link
  useEffect(() => {
    if (!sharedCardResult.isFromShareHash) {
      return;
    }
    const timer = window.setTimeout(() => {
      document.getElementById('studio')?.scrollIntoView({ behavior: 'smooth' });
    }, 180);
    return () => window.clearTimeout(timer);
  }, [sharedCardResult.isFromShareHash]);

  useEffect(() => {
    return () => {
      if (highlightTimerRef.current !== null) {
        window.clearTimeout(highlightTimerRef.current);
      }
      if (navLockTimerRef.current !== null) {
        window.clearTimeout(navLockTimerRef.current);
      }
    };
  }, []);

  const handleToggleTheme = () => {
    const next: ThemeMode = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    setStoredTheme(next);
  };

  const handleChangeLens = (nextLens: LensMode) => {
    setLens(nextLens);
    setStoredLens(nextLens);
  };

  const handleToggleStamp = (milestoneId: string) => {
    setStamps((prev) => toggleStoredStamp(prev, milestoneId));
  };

  const handleSelectMilestone = (milestoneId: string) => {
    const targetMilestone = MILESTONES.find((m) => m.id === milestoneId);
    if (
      targetMilestone &&
      activeCategory !== 'all' &&
      targetMilestone.category !== activeCategory
    ) {
      setActiveCategory('all');
    }

    setActiveMilestoneId(milestoneId);
    if (highlightTimerRef.current !== null) {
      window.clearTimeout(highlightTimerRef.current);
    }
    highlightTimerRef.current = window.setTimeout(() => {
      setActiveMilestoneId(null);
    }, 2200);

    window.requestAnimationFrame(() => {
      document
        .getElementById(`milestone-${milestoneId}`)
        ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  };

  const handleOpenLightbox = (images: PreviewImage[], startIndex: number) => {
    if (images.length === 0) {
      return;
    }
    setLightbox({ images, activeIndex: startIndex });
  };

  const stampedCount = useMemo(
    () => MILESTONES.filter((m) => Boolean(stamps[m.id])).length,
    [stamps]
  );

  const visibleMilestones = useMemo(() => {
    return MILESTONES.map((milestone, originalIndex) => ({
      milestone,
      originalIndex,
    })).filter(
      ({ milestone }) =>
        activeCategory === 'all' || milestone.category === activeCategory
    );
  }, [activeCategory]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-dvh bg-canvas text-ink">
        <HeaderBar
          theme={theme}
          onToggleTheme={handleToggleTheme}
          lens={lens}
          onChangeLens={handleChangeLens}
          stampedCount={stampedCount}
          totalMilestones={MILESTONES.length}
          activeSection={activeSection}
          onSelectSection={handleSelectSection}
          onScrollToTop={handleScrollToTop}
        />

        <main>
          <HeroSection
            lens={lens}
            onChangeLens={handleChangeLens}
            hasSharedCardInUrl={sharedCardResult.isFromShareHash}
            onJumpToStudio={jumpToStudio}
            milestones={MILESTONES}
            stamps={stamps}
            onSelectMilestone={handleSelectMilestone}
          />

          <StatsStrip stats={YEAR_STATS} />

          {/* 2026 Ascent Timeline */}
          <section
            id="ascent"
            aria-labelledby="ascent-heading"
            className="mx-auto max-w-6xl scroll-mt-20 space-y-8 px-4 py-14 sm:px-6 sm:py-18"
          >
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div className="space-y-2">
                <p className="tabular-coords text-xs font-semibold tracking-[0.14em] text-amber uppercase">
                  Logged Waypoints · Q1–Q4 2026
                </p>
                <h2
                  id="ascent-heading"
                  className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl"
                >
                  The 2026 Ascent
                </h2>
              </div>

              <div className="surface-elevated inline-flex min-h-11 items-center gap-2 rounded-full px-4 text-xs font-medium text-ink">
                <Stamp className="h-3.5 w-3.5 text-pine" aria-hidden="true" />
                <span className="tabular-coords">
                  <strong className="text-pine">{stampedCount}</strong> of{' '}
                  {MILESTONES.length} moments stamped
                </span>
              </div>
            </div>

            <ElevationMap
              milestones={MILESTONES}
              activeCategory={activeCategory}
              onSelectCategory={setActiveCategory}
              activeMilestoneId={activeMilestoneId}
              stamps={stamps}
              onSelectMilestone={handleSelectMilestone}
            />

            <div className="space-y-6">
              {visibleMilestones.map(({ milestone, originalIndex }) => (
                <MilestoneCard
                  key={milestone.id}
                  milestone={milestone}
                  index={originalIndex}
                  lens={lens}
                  isStamped={Boolean(stamps[milestone.id])}
                  isHighlighted={activeMilestoneId === milestone.id}
                  onToggleStamp={handleToggleStamp}
                  onOpenLightbox={handleOpenLightbox}
                />
              ))}
            </div>
          </section>

          <Horizon2027 items={HORIZON_2027} />

          <FieldCardStudio
            initialConfig={sharedCardResult.config}
            isFromShareHash={sharedCardResult.isFromShareHash}
          />
        </main>

        <Footer
          links={PUBLIC_LINKS}
          stampedCount={stampedCount}
          totalMilestones={MILESTONES.length}
        />

        <AnimatePresence>
          {lightbox && (
            <ImageLightbox
              images={lightbox.images}
              activeIndex={lightbox.activeIndex}
              onClose={() => setLightbox(null)}
              onNavigate={(nextIndex) =>
                setLightbox((prev) =>
                  prev ? { ...prev, activeIndex: nextIndex } : null
                )
              }
            />
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}

export default App;
