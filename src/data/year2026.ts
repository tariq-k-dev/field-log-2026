import type { FieldCardConfig } from "../lib/renderFieldCard";

export type MilestoneCategory = "craft" | "shipped" | "data-ai";
export type MilestoneAccent = "amber" | "teal" | "pine";

export interface PreviewImage {
    src: string;
    alt: string;
    caption: string;
    badge: string;
}

export interface Milestone {
    id: string;
    quarter: string;
    dateLabel: string;
    elevationFt: number;
    category: MilestoneCategory;
    title: string;
    subtitle: string;
    accent: MilestoneAccent;
    storyMode: {
        headline: string;
        body: string;
        personalTakeaway: string;
    };
    blueprintMode: {
        architectureSummary: string;
        stack: string[];
        impactMetric: string;
        liveUrl?: string;
        liveLabel?: string;
        badge?: string;
    };
    previewImages?: PreviewImage[];
}

export interface YearStat {
    label: string;
    value: string;
    detail: string;
}

export interface HorizonItem {
    title: string;
    status: string;
    summary: string;
    stack: string[];
}

export interface PublicLink {
    id: string;
    label: string;
    url: string;
    description: string;
}

export const MILESTONE_CATEGORIES: readonly {
    id: "all" | MilestoneCategory;
    label: string;
    shortLabel: string;
}[] = [
    { id: "all", label: "All Waypoints", shortLabel: "All" },
    { id: "craft", label: "Craft & Foundations", shortLabel: "Craft" },
    { id: "shipped", label: "Shipped Systems", shortLabel: "Shipped" },
    { id: "data-ai", label: "Data & Applied AI", shortLabel: "Data & AI" },
] as const;

export const MILESTONES: readonly Milestone[] = [
    {
        id: "new-elevation-analog-craft",
        quarter: "Q1–Q2",
        dateLabel: "Spring",
        elevationFt: 6200,
        category: "craft",
        title: "New Elevation & Analog Craft",
        subtitle:
            "Sierra cabin basecamp, dual-OS studio & tactile daily rituals",
        accent: "amber",
        storyMode: {
            headline:
                "Trading city noise for Sierra Nevada pines and deliberate cadence.",
            body: "Moving into a Sierra alpine studio near Sierra Nevada reshaped how I think and build. Before shipping a single app this year, I rebuilt my physical rhythm: hand-ground Moka pot coffee at dawn, stripping and re-seasoning vintage cast-iron skillets, and tending trays of indoor microgreens through late-spring snow. Quiet analog craft became the anchor for long, uninterrupted engineering blocks.",
            personalTakeaway:
                "Great software starts with an uncluttered workspace and daily habits you can hold in your hands.",
        },
        blueprintMode: {
            architectureSummary:
                "Dialed in a deterministic solo engineering studio pairing a GPU-equipped Windows/WSL2 primary workstation with a portable Pop!_OS Linux laptop, unified dotfiles, and local-first dev tooling.",
            stack: [
                "WSL2 / Ubuntu",
                "Pop!_OS Linux",
                "Git Workflows",
                "Local GPU Studio",
            ],
            impactMetric:
                "6,200 ft basecamp · 2-machine parity across Windows & Linux",
        },
    },
    {
        id: "back-to-first-principles",
        quarter: "Q2",
        dateLabel: "Apr–May",
        elevationFt: 6480,
        category: "craft",
        title: "Back to First Principles",
        subtitle: "Harvard CS50x fundamentals & Blender 3D spatial modeling",
        accent: "amber",
        storyMode: {
            headline:
                "Slowing down to sharpen memory models, algorithms, and 3D form.",
            body: "In a year obsessed with instant code generation, I stepped back to fundamentals. Through Harvard CS50x I designed a custom samurai/shinobi action game in Scratch and worked straight into C pointers, memory allocation, and data structures. In parallel, I spent evenings inside Blender learning topology, lighting, and PBR materials from scratch — building the visual muscle that later powered my WebGL projects.",
            personalTakeaway:
                "AI tools multiply your ceiling only as far as your first-principles mental model can verify them.",
        },
        blueprintMode: {
            architectureSummary:
                "Completed foundational C problem sets (memory layout, hash tables, image filters), game-loop state design in Scratch, and clean quad-topology / UV / shader workflows in Blender.",
            stack: [
                "C",
                "Harvard CS50x",
                "Scratch",
                "Blender 3D",
                "Algorithms",
            ],
            impactMetric:
                "Core CS + 3D spatial pipeline unlocked for Q4 WebGL builds",
        },
    },
    {
        id: "data-rigor-meets-storytelling",
        quarter: "Q3",
        dateLabel: "Sep–Oct",
        elevationFt: 6840,
        category: "data-ai",
        title: "Data Rigor Meets Storytelling",
        subtitle:
            "Environmental Kuznets Curve CO₂ study & BLS Wage vs. Price Dynamics",
        accent: "teal",
        storyMode: {
            headline:
                "Turning raw public datasets into reproducible, scannable narratives.",
            body: "Numbers persuade when readers can inspect the methodology themselves. I published an Environmental Kuznets Curve study examining national GDP and CO₂ trajectories with Our World in Data, followed by an interactive BLS Wage & Price Dynamics notebook unpacking decades of U.S. purchasing power. Every chart was built to answer a human question cleanly without burying the reader in jargon.",
            personalTakeaway:
                "A transparent notebook beats a hot take — reproducible code earns trust.",
        },
        blueprintMode: {
            architectureSummary:
                "End-to-end reproducible analytics notebooks using Polars for fast columnar transforms, Marimo for reactive exploration, and Quarto static publishing with pinned data pipelines.",
            stack: [
                "Python",
                "Polars",
                "Marimo",
                "Quarto",
                "Our World in Data",
            ],
            impactMetric:
                "2 published open-data studies · 100% reproducible static builds",
            liveUrl: "https://tariq-k-dev.github.io/bls-wage-price-dynamics/",
            liveLabel: "Explore BLS Analysis",
        },
    },
    {
        id: "portfolio-rebirth-keepsake",
        quarter: "Q4",
        dateLabel: "Oct",
        elevationFt: 7210,
        category: "shipped",
        title: "Portfolio Rebirth & Handshake Showcase #1",
        subtitle:
            "tariqkhan.dev rebuild, Postgres cloud migrations & KEEPSAKE",
        accent: "pine",
        storyMode: {
            headline:
                "From rebuilding home base to shipping a real-time multiplayer experience.",
            body: "October was a shipping sprint. I rebuilt tariqkhan.dev from the ground up with crisp editorial polish on Cloudflare Pages, rescued and modernized legacy full-stack apps onto Render and Neon PostgreSQL, and built KEEPSAKE for my first Handshake AI Showcase — a real-time multiplayer game where edge state feels instantaneous across every connected player.",
            personalTakeaway:
                "Shipping publicly creates a flywheel: every live URL raises the bar for the next build.",
        },
        blueprintMode: {
            architectureSummary:
                "Edge-native real-time multiplayer backend on Cloudflare Workers + Durable Objects with WebSocket room coordination, paired with a React + Vite + TypeScript portfolio and Neon PostgreSQL full-stack migrations.",
            stack: [
                "Cloudflare Workers",
                "Durable Objects",
                "WebSockets",
                "TypeScript",
                "React",
                "Neon PostgreSQL",
            ],
            impactMetric:
                "Sub-50ms edge state sync · Zero-cold-start Cloudflare delivery",
            liveUrl: "https://keepsake.tariq-k-dev.workers.dev",
            liveLabel: "Play KEEPSAKE",
            badge: "Handshake AI Showcase",
        },
    },
    {
        id: "super-el-nino-simulator",
        quarter: "Q4",
        dateLabel: "Nov",
        elevationFt: 7580,
        category: "data-ai",
        title: "Super El Niño Global Impact Simulator",
        subtitle:
            "NOAA ERSSTv5 climate telemetry, DuckDB-WASM & 3D WebGL teleconnections",
        accent: "teal",
        storyMode: {
            headline:
                "Making 70+ years of Pacific climate physics tangible in a browser tab.",
            body: "Living in the Sierra means watching Pacific sea-surface temperatures shape winter snowpack firsthand. For my second Handshake AI Showcase, I united NOAA CPC ERSSTv5 ocean data with an interactive 3D globe so anyone can scrub through historic Super El Niño events and see how equatorial warming ripples into global precipitation and storm tracks — no server backend required.",
            personalTakeaway:
                "In-browser analytical engines turn dense climate science into something anyone can explore in seconds.",
        },
        blueprintMode: {
            architectureSummary:
                "Zero-backend scientific web app running DuckDB-WASM directly over NOAA CPC ERSSTv5 climate datasets, driving interactive 3D WebGL teleconnection visualizations and instant SQL filtering.",
            stack: [
                "NOAA ERSSTv5",
                "DuckDB-WASM",
                "WebGL / 3D",
                "TypeScript",
                "Cloudflare Pages",
            ],
            impactMetric:
                "Client-side SQL analytics over multi-decade NOAA telemetry at 60 fps",
            liveUrl: "https://elnino.tariqkhan.dev",
            liveLabel: "Launch Simulator",
            badge: "Handshake AI Showcase",
        },
    },
    {
        id: "full-circle-family-bioflow",
        quarter: "Q4",
        dateLabel: "Nov",
        elevationFt: 7920,
        category: "shipped",
        title: "Full Circle — Family, Craft & Molecular Biology",
        subtitle:
            "Exact-scale family 3D cabin walkthrough & BioFlow spatial transcriptomics",
        accent: "pine",
        storyMode: {
            headline:
                "My most meaningful builds of 2026 connected family and academic roots.",
            body: "Two November projects brought every thread of the year together. First, I took a SketchUp cabin design created by my son and brought it to life as an exact 1:1 true-scale 3D walkthrough with live sun studies and cutaway floor plans. Days later, I returned to my UC San Diego Molecular Biology roots to prototype BioFlow — an in-browser 3D spatial transcriptomics viewer exploring 150,000 cells across 8 cell types in real time.",
            personalTakeaway:
                "The best engineering projects carry a piece of your own story — family creativity on one screen, scientific curiosity on the next.",
        },
        blueprintMode: {
            architectureSummary:
                "Precision SketchUp → Blender 5.2 → React Three Fiber architectural pipeline (52'-0\" × 46'-8\" true scale with dynamic solar azimuth), alongside BioFlow combining DuckDB-WASM gene queries with single-draw-call instanced WebGL rendering for 150k cells.",
            stack: [
                "Blender 5.2",
                "React Three Fiber",
                "DuckDB-WASM",
                "Instanced WebGL",
                "TypeScript",
            ],
            impactMetric:
                "1:1 architectural sun study · 150,000 cells in a single WebGL draw call",
        },
        previewImages: [
            {
                src: "/images/timber-cabin-3d.png",
                alt: "Timber Cabin 3D exact-scale alpine walkthrough viewport",
                badge: "Family Build · Desktop 3D",
                caption:
                    "1:1 true-scale cabin walkthrough built from my son's SketchUp design — 52'-0\" × 46'-8\", sun study & cutaway floor plan",
            },
            {
                src: "/images/bioflow-3d.png",
                alt: "BioFlow 150,000-cell 3D spatial transcriptomics viewport",
                badge: "R&D Prototype · 150k Cells",
                caption:
                    "In-browser 3D spatial transcriptomics — 150,000 cells, 8 cell types, DuckDB-WASM & single-draw-call WebGL",
            },
        ],
    },
    {
        id: "multi-agent-ai-engineering",
        quarter: "Q4",
        dateLabel: "Dec",
        elevationFt: 8240,
        category: "data-ai",
        title: "Multi-Agent AI Engineering",
        subtitle:
            "Hybrid local + cloud inference, LangGraph RAG & structured agent workflows",
        accent: "amber",
        storyMode: {
            headline:
                "Moving from single-prompt chats to disciplined multi-agent systems.",
            body: "By December, my workflow evolved from ad-hoc prompting into deliberate systems architecture: pairing local GPU inference for private experimentation with guarded cloud models for deep synthesis, wiring LangGraph RAG pipelines for technical study, and splitting architecture from fast implementation across specialized agents. This very Field Log was built with that exact two-phase handoff discipline.",
            personalTakeaway:
                "AI engineering shines when you treat models like specialized teammates with clear contracts and verification gates.",
        },
        blueprintMode: {
            architectureSummary:
                "Hybrid local-GPU + cloud LLM orchestration with typed handoff contracts, deterministic verification gates, and stateful LangGraph retrieval-augmented study graphs.",
            stack: [
                "LangGraph",
                "Local GPU Inference",
                "Cloud Guardrails",
                "Multi-Agent Workflows",
                "TypeScript",
            ],
            impactMetric:
                "End-to-end spec → build → verify agent pipelines with zero drift",
        },
    },
] as const;

export const YEAR_STATS: readonly YearStat[] = [
    {
        label: "Elevation Gained",
        value: "6,200 → 8,240 ft",
        detail: "Seven logged waypoints from Sierra Nevada basecamp to year-end summit",
    },
    {
        label: "Handshake Showcases",
        value: "3 Shipped",
        detail: "KEEPSAKE multiplayer, Super El Niño 3D simulator & Field Log 2026",
    },
    {
        label: "Peak WebGL Scale",
        value: "150,000 Cells",
        detail: "Single-draw-call 3D spatial transcriptomics + DuckDB-WASM queries",
    },
    {
        label: "Live Stack Span",
        value: "C → WebGL → AI",
        detail: "From CS50x memory fundamentals to Durable Objects & multi-agent workflows",
    },
] as const;

export const HORIZON_2027: readonly HorizonItem[] = [
    {
        title: "SQL & DuckDB Field Guide",
        status: "In Active Production · Q1 2027",
        summary:
            "An editorial Astro 5 interactive reference for analytical SQL and DuckDB, backed by automated DuckDB SQL verification gates so every single query example is tested against real datasets on every build.",
        stack: [
            "Astro 5",
            "DuckDB",
            "SQL Verification Gates",
            "Parquet",
            "TypeScript",
        ],
    },
    {
        title: "Thalassa Station",
        status: "R&D Prototype · 2027",
        summary:
            "An interactive 3D deep-sea sci-fi habitat experience blending React Three Fiber, Rapier real-time physics, volumetric lighting, and custom GLSL ocean caustics shaders right in the browser.",
        stack: [
            "React Three Fiber",
            "Rapier Physics",
            "Custom GLSL Shaders",
            "Blender",
            "TypeScript",
        ],
    },
] as const;

export const PUBLIC_LINKS: readonly PublicLink[] = [
    {
        id: "portfolio",
        label: "tariqkhan.dev",
        url: "https://tariqkhan.dev",
        description: "Main engineering portfolio & project archive",
    },
    {
        id: "elnino",
        label: "Super El Niño Simulator",
        url: "https://elnino.tariqkhan.dev",
        description: "Handshake AI Showcase · 3D NOAA climate & DuckDB-WASM",
    },
    {
        id: "keepsake",
        label: "KEEPSAKE Multiplayer",
        url: "https://keepsake.tariq-k-dev.workers.dev",
        description: "Handshake AI Showcase · Cloudflare Durable Objects game",
    },
    {
        id: "bls",
        label: "BLS Wage & Price Dynamics",
        url: "https://tariq-k-dev.github.io/bls-wage-price-dynamics/",
        description: "Reproducible Polars, Marimo & Quarto economic study",
    },
] as const;

export const DEFAULT_FIELD_CARD: FieldCardConfig = {
    name: "Tariq Khan",
    subtitle:
        "Sierra cabin studio · Shipped WebGL, DuckDB-WASM & multi-agent AI",
    archetype: "Builder",
    highlights: [
        "Built KEEPSAKE & Super El Niño 3D Simulator for Handshake AI Showcases",
        "Turned my son’s SketchUp cabin into a 1:1 Blender + R3F walkthrough",
        "Prototyped BioFlow: 150k-cell 3D spatial transcriptomics in DuckDB-WASM",
        "Anchored daily focus in Sierra Nevada mornings, CS50x & multi-agent workflows",
    ],
    theme: "sierra-night",
    year: "2026",
};
