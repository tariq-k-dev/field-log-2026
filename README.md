# Field Log 2026 (`2026.tariqkhan.dev`)

An alpine editorial **Year in Review** built by Tariq Khan for the **2026 Handshake AI Skills Studio Year in Review Challenge** — pairing seven logged 2026 engineering & craft waypoints with a zero-backend **2026 Field Card Studio** so every visitor can stamp and share their own keepsake card.

## Features

- **Dual Reading Lens (`Story Mode` ↔ `Builder Blueprint`):** Switch globally in the sticky header or per milestone card between personal narrative reflections and technical architecture, stack pills, impact metrics, and live deployment links.
- **Interactive Sierra Ascent Profile:** Multi-peak topographic elevation ridge (`6,200 ft` → `8,240 ft`) with distinct waypoint markers (`Spring`, `Apr`, `Sep`, `Oct`, `Nov`, `Nov · 3D`, `Dec`), category filters (`Craft`, `Shipped`, `Data & AI`), and keyboard-accessible jump navigation.
- **Trail Stamps & Dual Themes:** Collect persistent trail stamps across all seven milestones and switch seamlessly between **Sierra Night** (dark) and **Almanac Paper** (light) with zero-flash initialization.
- **Captured 3D Viewport Lightbox:** Inspect high-resolution viewport captures of **Timber Cabin 3D** and **BioFlow** in an accessible modal dialog with focus trapping, keyboard navigation (`Esc` / `←` / `→`), and focus restoration.
- **Interactive 2026 Field Card Studio:** Live HTML5 Canvas 2D postcard generator (`1080×1350` 4:5 portrait + `1600×900` 16:9 cover mode via `?mode=cover`) with three palettes, four archetype stamps, instant PNG export, and URL-hash (`#card=...`) deep-link sharing — 100% client-side with zero backend or tracking.

## Tech Stack

- **Framework:** React 19, TypeScript (`strict: true`), Vite 6
- **Styling & Motion:** Tailwind CSS v4 (`@tailwindcss/vite`), Motion (`motion/react`), Lucide Icons
- **Typography:** Fraunces (display), Plus Jakarta Sans (UI), JetBrains Mono (telemetry & coordinates)
- **Rendering & State:** Native HTML5 Canvas 2D API, UTF-8 Base64URL share-hash codec, safe `localStorage` persistence
- **Deployment:** Static build on Cloudflare Pages (`public/_headers` security & caching rules)

## Local Development

```bash
pnpm install
pnpm dev
```

Build & verify production output:

```bash
pnpm tsc --noEmit
pnpm build
pnpm preview
```

## AI-Assisted Build Workflow

Field Log 2026 was built using a disciplined three-phase multi-agent engineering workflow:

1. **Phase 1 — Architecture & Core Systems:** Defined the Alpine Editorial Tailwind v4 token system, typed 2026 dataset (`src/data/year2026.ts`), Canvas 2D card renderer (`src/lib/renderFieldCard.ts`), UTF-8 share-hash codec (`src/lib/shareHash.ts`), and safe storage utilities.
2. **Phase 2 — Interactive UI Implementation:** Built the responsive editorial components (`HeroSection`, `ElevationMap`, `MilestoneCard`, `ImageLightbox`, `StatsStrip`, `Horizon2027`, `FieldCardStudio`, `HeaderBar`, `Footer`) against strict TypeScript contracts.
3. **Phase 3 — Director's Audit, Accessibility & Deploy Prep:** Refined widescreen hero balance and typography, sculpted the organic multi-peak elevation ridge, added sticky live studio preview and multiline highlight editing, hardened modal focus trapping and 360px mobile touch targets, audited link/privacy guardrails, and configured Cloudflare Pages headers and social metadata.
