# Phase 2 Handoff — Field Log 2026 (`2026.tariqkhan.dev`)

Phase 1 (foundation, Tailwind v4 Alpine Editorial design system, typed 2026 data contract, Canvas 2D Field Card engine, UTF-8 share-hash codec, and safe storage layer) is complete and verified (`pnpm tsc --noEmit`, `pnpm tsc -p tsconfig.node.json --noEmit`, and `pnpm build` all pass cleanly).

Phase 2 replaces the minimal placeholder in `src/App.tsx` with the complete interactive experience using the exact modules and contracts documented below.

---

## 1. Non-Negotiable Guardrails

1. **Protected Assets (DO NOT DELETE OR MODIFY):**
   - `docs/` (kept local via `.gitignore`)
   - `public/images/timber-cabin-3d.png`
   - `public/images/bioflow-3d.png`
2. **Strict Link Policy:**
   - Only Milestones 3 (`bls-wage-price-dynamics`), 4 (`keepsake`), and 5 (`elnino.tariqkhan.dev`) have `blueprintMode.liveUrl`.
   - **Never** add a `liveUrl` or invent domain names for **Timber Cabin 3D** or **BioFlow** (Milestone 6). Render their `previewImages` with an interactive lightbox instead.
   - Footer / external links must come exclusively from `PUBLIC_LINKS` in `src/data/year2026.ts`.
3. **Tooling & TypeScript Rules:**
   - Always use `pnpm` (never `npm`, `npx`, or `yarn`).
   - Tailwind CSS v4 is configured via `@tailwindcss/vite` + `src/index.css`. Do **not** create `tailwind.config.js` or `postcss.config.js`.
   - `tsconfig.app.json` enforces `strict: true`, `noUnusedLocals: true`, `noUnusedParameters: true`, `noUncheckedIndexedAccess: true`, and `verbatimModuleSyntax: true` (always use `import type { ... }` for type-only imports; zero `any`).
   - React components must use `PascalCase` filenames under `src/components/`.
   - Import motion primitives from `motion/react` (`import { motion, AnimatePresence, useReducedMotion } from 'motion/react'`), never `framer-motion`. Always honor `useReducedMotion()`.

---

## 2. Design System Reference (`src/index.css`)

Themes toggle via `data-theme="dark"` (default **Sierra Night**) and `data-theme="light"` (**Almanac Paper**) on `<html>`.

### Tailwind v4 Utility Tokens (`@theme` & `@theme inline`)
- **Fonts:** `font-display` (`Fraunces`), `font-sans` (`Plus Jakarta Sans`), `font-mono` (`JetBrains Mono`)
- **Colors:** `bg-canvas`, `bg-surface`, `bg-surface-elevated`, `border-border-subtle`, `text-ink`, `text-ink-muted`, `text-amber`, `text-teal`, `text-pine` (and matching `bg-*`, `border-*`, `ring-*` variants including opacity modifiers like `bg-surface/85`)

### CSS Custom Properties (for tinted pills / subtle borders)
- `--accent-amber-soft`, `--accent-amber-border`
- `--accent-teal-soft`, `--accent-teal-border`
- `--accent-pine-soft`, `--accent-pine-border`
- `--shadow-card`, `--shadow-elevated`, `--backdrop-scrim`, `--focus-ring`

### Utility Classes
- `.bg-topo-dots` — 24px cartographic dot matrix
- `.bg-topo-grid` — 40px survey grid
- `.surface-card` — card surface + subtle border + theme shadow
- `.surface-elevated` — elevated panel surface + subtle border
- `.editorial-rule` — tapered horizontal hairline rule
- `.tabular-coords` — monospace with `tabular-nums` for elevations, dates, and counters

---

## 3. Exact Phase 1 Module Exports

### `src/data/year2026.ts`
- **Types:** `MilestoneCategory` (`'craft' | 'shipped' | 'data-ai'`), `MilestoneAccent` (`'amber' | 'teal' | 'pine'`), `PreviewImage`, `Milestone`, `YearStat`, `HorizonItem`, `PublicLink`
- **Constants:**
  - `MILESTONES: readonly Milestone[]` (7 ordered milestones, `6200` ft → `8240` ft)
  - `MILESTONE_CATEGORIES` (`all`, `craft`, `shipped`, `data-ai` with `label` & `shortLabel`)
  - `YEAR_STATS: readonly YearStat[]` (4 headline metrics)
  - `HORIZON_2027: readonly HorizonItem[]` (`SQL & DuckDB Field Guide`, `Thalassa Station`)
  - `PUBLIC_LINKS: readonly PublicLink[]` (`tariqkhan.dev`, `Super El Niño Simulator`, `KEEPSAKE Multiplayer`, `BLS Wage & Price Dynamics`)
  - `DEFAULT_FIELD_CARD: FieldCardConfig` (Tariq's populated 2026 card preset)

### `src/lib/renderFieldCard.ts`
- **Types:**
  - `FieldCardArchetype = 'Builder' | 'Explorer' | 'Catalyst' | 'Craftsperson'`
  - `FieldCardTheme = 'sierra-night' | 'almanac-paper' | 'aurora-pine'`
  - `FieldCardFormat = 'portrait' | 'cover'`
  - `FieldCardConfig = { name: string; subtitle: string; archetype: FieldCardArchetype; highlights: string[]; theme: FieldCardTheme; year: string }`
- **Constants:**
  - `FIELD_CARD_DIMENSIONS` (`portrait`: `1080×1350`, `cover`: `1600×900`, with `label` & `aspectLabel`)
  - `FIELD_CARD_ARCHETYPES` (`id`, `tagline`, `code`)
  - `FIELD_CARD_THEMES` (palette metadata including `label`, `bgTop`, `accentPrimary`, `accentSecondary` for UI swatches)
- **Functions:**
  - `renderFieldCardToCanvas(canvas: HTMLCanvasElement, config: FieldCardConfig, format?: FieldCardFormat): Promise<void>`
  - `downloadFieldCardPng(config: FieldCardConfig, format?: FieldCardFormat): Promise<void>`

### `src/lib/shareHash.ts`
- **Constants:** `CARD_HASH_PREFIX` (`'#card='`), `MAX_CARD_HASH_LENGTH` (`2048`)
- **Functions:**
  - `encodeCardToHash(config: FieldCardConfig): string`
  - `decodeCardFromHash(hash: string): FieldCardConfig | null`
  - `buildShareUrl(config: FieldCardConfig, baseUrl?: string): string`

### `src/lib/storage.ts`
- **Types:** `ThemeMode = 'dark' | 'light'`, `LensMode = 'story' | 'blueprint'`, `TrailStamps = Record<string, boolean>`
- **Constants:** `STORAGE_KEYS`
- **Functions:**
  - `getStoredTheme()`, `setStoredTheme(theme)`, `applyThemeToDocument(theme)`
  - `getStoredLens()`, `setStoredLens(lens)`
  - `getStoredStamps()`, `setStoredStamps(stamps)`, `toggleStoredStamp(current, milestoneId)`

---

## 4. Phase 2 Component Build List & Prop Contracts

Create these components under `src/components/` and wire them together in `src/App.tsx`:

1. **`HeaderBar.tsx`**
   ```ts
   interface HeaderBarProps {
     theme: ThemeMode;
     onToggleTheme: () => void;
     lens: LensMode;
     onChangeLens: (lens: LensMode) => void;
     stampedCount: number;
     totalMilestones: number;
   }
   ```
   - Sticky translucent backdrop (`bg-canvas/85 backdrop-blur-md border-b border-border-subtle`).
   - Brand lockup (`Field Log 2026`), section nav links (`#ascent`, `#stats`, `#horizon`, `#studio`), accessible segmented **Story / Blueprint** lens toggle, trail stamp counter pill (`3/7`), and **Sierra Night / Almanac Paper** theme toggle button.

2. **`HeroSection.tsx`**
   ```ts
   interface HeroSectionProps {
     lens: LensMode;
     onChangeLens: (lens: LensMode) => void;
     hasSharedCardInUrl: boolean;
     onJumpToStudio: () => void;
   }
   ```
   - Editorial hero with subtle SVG alpine ridge line art, monospace location/edition kicker (`39.32° N · SIERRA NEVADA · 2026 DISPATCH`), `Fraunces` display headline, concise personal framing, dual CTAs (`Explore the 7 Waypoints` + `Mint Your 2026 Field Card`), and an inline banner when `hasSharedCardInUrl` is `true` inviting the viewer to jump directly to the decoded shared Field Card.

3. **`ElevationMap.tsx`**
   ```ts
   interface ElevationMapProps {
     milestones: readonly Milestone[];
     activeCategory: 'all' | MilestoneCategory;
     onSelectCategory: (category: 'all' | MilestoneCategory) => void;
     activeMilestoneId: string | null;
     stamps: TrailStamps;
     onSelectMilestone: (milestoneId: string) => void;
   }
   ```
   - Interactive responsive SVG elevation ridge profile plotting all 7 milestones (`6,200 ft` → `8,240 ft`).
   - Category filter pills (`MILESTONE_CATEGORIES`) above the chart; dimmed nodes when filtered out, highlighted amber/teal/pine nodes for matching & stamped waypoints, keyboard-focusable buttons/nodes that smooth-scroll to `#milestone-<id>`.

4. **`MilestoneCard.tsx` + `ImageLightbox.tsx`**
   ```ts
   interface MilestoneCardProps {
     milestone: Milestone;
     index: number;
     lens: LensMode;
     isStamped: boolean;
     onToggleStamp: (milestoneId: string) => void;
     onOpenLightbox: (images: PreviewImage[], startIndex: number) => void;
   }

   interface ImageLightboxProps {
     images: PreviewImage[];
     activeIndex: number;
     onClose: () => void;
     onNavigate: (nextIndex: number) => void;
   }
   ```
   - Displays quarter, date, elevation (`tabular-coords`), category label, accent spine (`amber` / `teal` / `pine`), optional `blueprintMode.badge` (`Handshake AI Showcase`), and interactive **Trail Stamp** toggle button (tactile stamped seal state).
   - Uses `AnimatePresence` (with reduced-motion fallback) to transition cleanly between:
     - **Story Mode:** `storyMode.headline`, `storyMode.body`, italic `personalTakeaway` callout, and subtle external link button if `blueprintMode.liveUrl` exists.
     - **Blueprint Mode:** `blueprintMode.architectureSummary`, `stack` tag chips, `impactMetric` monospace bar, and prominent external CTA if `blueprintMode.liveUrl` exists.
   - When `milestone.previewImages?.length` is present (Milestone 6), renders a responsive 2-column thumbnail showcase with badge overlays, captions, and click-to-zoom trigger opening `ImageLightbox`.
   - `ImageLightbox`: accessible modal (`role="dialog"`, `aria-modal="true"`), Esc / ArrowLeft / ArrowRight keyboard navigation, backdrop click to close, high-res image frame, badge, and full caption.

5. **`StatsStrip.tsx`**
   ```ts
   interface StatsStripProps {
     stats: readonly YearStat[];
   }
   ```
   - 4-column responsive editorial metrics grid (`grid-cols-1 sm:grid-cols-2 lg:grid-cols-4`) with hairline dividers and `tabular-coords` emphasis.

6. **`Horizon2027.tsx`**
   ```ts
   interface Horizon2027Props {
     items: readonly HorizonItem[];
   }
   ```
   - 2-column "Next Ridge · 2027 Horizon" cards for `SQL & DuckDB Field Guide` and `Thalassa Station` with status chips and stack tags.

7. **`FieldCardStudio.tsx`**
   ```ts
   interface FieldCardStudioProps {
     initialConfig: FieldCardConfig;
     isFromShareHash: boolean;
   }
   ```
   - Section `id="studio"` — interactive visitor keepsake generator (zero backend):
     - Quick presets: **"Tariq's 2026 Card"** (`DEFAULT_FIELD_CARD`) and **"Make Your Own 2026 Card"** (clean visitor starter template).
     - Controls: Name input (max 60), Subtitle input (max 120), Year input (max 12), Archetype selector (`FIELD_CARD_ARCHETYPES`), Theme swatch selector (`FIELD_CARD_THEMES`), Format switch (`portrait` 4:5 Postcard vs. `cover` 16:9 Cover), and 1–4 Highlight inputs (with add/remove controls).
     - Live `<canvas>` preview rendered via `renderFieldCardToCanvas(canvas, config, format)` with ~120ms debounce while typing so typing stays butter-smooth, plus responsive aspect-ratio wrapper (`aspect-[4/5]` vs `aspect-[16/9]`).
     - Export actions: **Download PNG** (`downloadFieldCardPng` with loading state) and **Copy Share Link** (`buildShareUrl` + `navigator.clipboard.writeText` + `window.history.replaceState(null, '', encodeCardToHash(config))` + accessible copied status feedback).

8. **`Footer.tsx`**
   ```ts
   interface FooterProps {
     links: readonly PublicLink[];
     stampedCount: number;
     totalMilestones: number;
   }
   ```
   - Clean editorial footer listing `PUBLIC_LINKS` (`target="_blank" rel="noopener noreferrer"`), trail completion summary, and colophon (`Field Log 2026 · 2026.tariqkhan.dev · Built for Handshake AI Skills Studio`).

---

## 5. Phase 2 Acceptance Checklist

- [ ] `pnpm tsc --noEmit` exits with code 0
- [ ] `pnpm build` succeeds cleanly and outputs to `dist/`
- [ ] All 7 milestones render in both `Story` and `Blueprint` modes with zero broken or invented links
- [ ] Milestone 6 shows both `/images/timber-cabin-3d.png` and `/images/bioflow-3d.png` and opens `ImageLightbox` cleanly
- [ ] Theme toggle persists across reload and meets WCAG AA+ contrast in both **Sierra Night** and **Almanac Paper**
- [ ] Field Card Studio renders both `portrait` (1080×1350) and `cover` (1600×900) canvases, downloads crisp PNGs, and round-trips `#card=...` share links cleanly
- [ ] Verified responsive layout at `375px` (mobile), `768px` (tablet), and `1440px` (desktop) with zero horizontal overflow
