import {
    ArrowDown,
    ArrowRight,
    BookOpen,
    Check,
    Compass,
    Mountain,
    Sparkles,
} from "lucide-react";
import { motion } from "motion/react";
import type { Milestone, MilestoneAccent } from "../data/year2026";
import type { LensMode, TrailStamps } from "../lib/storage";

export interface HeroSectionProps {
    lens: LensMode;
    onChangeLens: (lens: LensMode) => void;
    hasSharedCardInUrl: boolean;
    onJumpToStudio: () => void;
    milestones: readonly Milestone[];
    stamps: TrailStamps;
    onSelectMilestone: (milestoneId: string) => void;
}

const ACCENT_DOT_MAP: Record<MilestoneAccent, string> = {
    amber: "var(--accent-amber)",
    teal: "var(--accent-teal)",
    pine: "var(--accent-pine)",
};

export function HeroSection({
    lens,
    onChangeLens,
    hasSharedCardInUrl,
    onJumpToStudio,
    milestones,
    stamps,
    onSelectMilestone,
}: HeroSectionProps) {
    const stampedCount = milestones.filter((m) =>
        Boolean(stamps[m.id]),
    ).length;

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
                className="pointer-events-none absolute -top-24 right-0 h-80 w-80 rounded-full blur-3xl sm:h-112 sm:w-md"
                style={{ background: "var(--accent-amber-soft)" }}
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

            <div className="relative mx-auto max-w-6xl px-4 pt-12 pb-16 sm:px-6 sm:pt-16 sm:pb-22">
                {hasSharedCardInUrl && (
                    <motion.div
                        initial={{ opacity: 0, y: -8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.35 }}
                        className="mb-8 flex flex-wrap items-center justify-between gap-3 rounded-2xl border px-4 py-3"
                        style={{
                            backgroundColor: "var(--accent-amber-soft)",
                            borderColor: "var(--accent-amber-border)",
                        }}
                    >
                        <div className="flex items-center gap-2.5 text-sm text-ink">
                            <Sparkles
                                className="h-4 w-4 shrink-0 text-amber"
                                aria-hidden="true"
                            />
                            <span>
                                A shared <strong>2026 Field Card</strong> was
                                loaded from your link.
                            </span>
                        </div>
                        <button
                            type="button"
                            onClick={onJumpToStudio}
                            className="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-amber px-4 text-xs font-semibold text-canvas transition hover:opacity-90"
                        >
                            <span>View Shared Card</span>
                            <ArrowRight
                                className="h-3.5 w-3.5"
                                aria-hidden="true"
                            />
                        </button>
                    </motion.div>
                )}

                <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1fr)_348px] lg:items-center xl:grid-cols-[minmax(0,1fr)_372px] xl:gap-12">
                    {/* Left Editorial Column */}
                    <motion.div
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.45 }}
                        className="space-y-6"
                    >
                        <p className="tabular-coords inline-flex flex-wrap items-center gap-2 rounded-full border border-border-subtle bg-surface/85 px-3.5 py-1.5 text-[11px] font-medium tracking-[0.14em] text-amber uppercase sm:text-xs">
                            <span>39° N</span>
                            <span
                                className="text-ink-muted"
                                aria-hidden="true"
                            >
                                ·
                            </span>
                            <span>SIERRA NEVADA</span>
                            <span
                                className="text-ink-muted"
                                aria-hidden="true"
                            >
                                ·
                            </span>
                            <span>2026 ALMANAC</span>
                        </p>

                        <h1 className="font-display text-balance text-[2.15rem] leading-[1.08] font-semibold tracking-tight text-ink sm:text-[2.65rem] lg:text-[2.55rem] xl:text-[3.05rem]">
                            From Sierra Nevada pines to
                            <br className="hidden sm:inline" />{" "}
                            <span className="italic text-amber">
                                shipped 3D worlds
                            </span>{" "}
                            &amp;{" "}
                            <span className="whitespace-nowrap">
                                applied AI.
                            </span>
                        </h1>

                        <p className="max-w-2xl text-base leading-relaxed text-ink-muted sm:text-lg">
                            In 2026 I traded coastal noise for a Sierra alpine
                            studio and rebuilt my engineering practice from
                            first principles. Follow seven logged waypoints
                            across data storytelling, Cloudflare edge systems,
                            Blender 3D, and multi-agent AI—then stamp your own
                            2026 keepsake card.
                        </p>

                        <div className="flex flex-wrap items-center gap-3 pt-1">
                            <a
                                href="#ascent"
                                className="inline-flex min-h-11 items-center gap-2 rounded-full bg-amber px-5 py-2.5 text-sm font-semibold text-canvas shadow-sm transition hover:opacity-90"
                            >
                                <span>Read the Field Log</span>
                                <ArrowDown
                                    className="h-4 w-4"
                                    aria-hidden="true"
                                />
                            </a>

                            <button
                                type="button"
                                onClick={onJumpToStudio}
                                className="surface-elevated inline-flex min-h-11 items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold text-ink transition hover:border-amber"
                            >
                                <span>Stamp Your 2026 Card</span>
                                <ArrowRight
                                    className="h-4 w-4 text-amber"
                                    aria-hidden="true"
                                />
                            </button>
                        </div>

                        {/* Helper hint for Story vs Blueprint lens */}
                        <div className="flex flex-wrap items-center gap-2 pt-2 text-xs text-ink-muted sm:text-sm">
                            <span>Reading lens:</span>
                            <button
                                type="button"
                                onClick={() => onChangeLens("story")}
                                aria-pressed={lens === "story"}
                                className={`inline-flex min-h-11 items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium transition ${
                                    lens === "story"
                                        ? "border-amber text-ink"
                                        : "border-border-subtle text-ink-muted hover:text-ink"
                                }`}
                                style={
                                    lens === "story"
                                        ? {
                                              backgroundColor:
                                                  "var(--accent-amber-soft)",
                                          }
                                        : undefined
                                }
                            >
                                <BookOpen
                                    className="h-3.5 w-3.5 text-amber"
                                    aria-hidden="true"
                                />
                                <span>Story Mode (human moments)</span>
                            </button>
                            <button
                                type="button"
                                onClick={() => onChangeLens("blueprint")}
                                aria-pressed={lens === "blueprint"}
                                className={`inline-flex min-h-11 items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium transition ${
                                    lens === "blueprint"
                                        ? "border-teal text-ink"
                                        : "border-border-subtle text-ink-muted hover:text-ink"
                                }`}
                                style={
                                    lens === "blueprint"
                                        ? {
                                              backgroundColor:
                                                  "var(--accent-teal-soft)",
                                          }
                                        : undefined
                                }
                            >
                                <Compass
                                    className="h-3.5 w-3.5 text-teal"
                                    aria-hidden="true"
                                />
                                <span>
                                    Builder Blueprint (architecture &amp;
                                    demos)
                                </span>
                            </button>
                        </div>
                    </motion.div>

                    {/* Right Desktop Focal Element: 2026 Almanac Index */}
                    <motion.aside
                        initial={{ opacity: 0, y: 14 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.08 }}
                        aria-label="2026 Almanac Waypoint Index"
                        className="surface-card hidden overflow-hidden rounded-2xl lg:block"
                    >
                        {/* Topographic Header Crest */}
                        <div className="relative border-b border-border-subtle bg-canvas/75 px-4 pt-4 pb-3.5">
                            <svg
                                aria-hidden="true"
                                viewBox="0 0 360 72"
                                preserveAspectRatio="none"
                                className="pointer-events-none absolute inset-x-0 bottom-0 h-14 w-full opacity-70"
                            >
                                <defs>
                                    <linearGradient
                                        id="heroIndexRidgeGrad"
                                        x1="0"
                                        y1="0"
                                        x2="0"
                                        y2="1"
                                    >
                                        <stop
                                            offset="0%"
                                            stopColor="var(--accent-amber)"
                                            stopOpacity="0.22"
                                        />
                                        <stop
                                            offset="100%"
                                            stopColor="var(--accent-amber)"
                                            stopOpacity="0"
                                        />
                                    </linearGradient>
                                </defs>
                                <path
                                    d="M0,62 Q42,46 84,52 T168,36 T252,24 T324,14 L360,22 L360,72 L0,72 Z"
                                    fill="url(#heroIndexRidgeGrad)"
                                />
                                <path
                                    d="M0,62 Q42,46 84,52 T168,36 T252,24 T324,14 L360,22"
                                    fill="none"
                                    stroke="var(--accent-amber)"
                                    strokeOpacity="0.55"
                                    strokeWidth="1.4"
                                />
                                <path
                                    d="M0,68 Q56,56 112,60 T224,44 T320,30 L360,38"
                                    fill="none"
                                    stroke="var(--accent-teal)"
                                    strokeOpacity="0.32"
                                    strokeWidth="1"
                                    strokeDasharray="4 5"
                                />
                            </svg>

                            <div className="relative flex items-center justify-between gap-2">
                                <span className="tabular-coords inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.14em] text-amber uppercase">
                                    <Mountain
                                        className="h-3.5 w-3.5"
                                        aria-hidden="true"
                                    />
                                    <span>2026 Almanac Index</span>
                                </span>
                                <span
                                    className="tabular-coords rounded-full border px-2 py-0.5 text-[10px] font-medium text-ink"
                                    style={{
                                        backgroundColor:
                                            "var(--accent-amber-soft)",
                                        borderColor:
                                            "var(--accent-amber-border)",
                                    }}
                                >
                                    6,200–8,240 ft
                                </span>
                            </div>

                            <p className="tabular-coords relative mt-1.5 text-[11px] text-ink-muted">
                                39° N · SIERRA NEVADA
                            </p>
                        </div>

                        {/* Clickable 7-Waypoint Jump List */}
                        <nav
                            aria-label="Jump to 2026 waypoints"
                            className="divide-y divide-border-subtle/70"
                        >
                            {milestones.map((m, idx) => {
                                const isStamped = Boolean(stamps[m.id]);
                                const dotColor = ACCENT_DOT_MAP[m.accent];

                                return (
                                    <button
                                        key={m.id}
                                        type="button"
                                        onClick={() => onSelectMilestone(m.id)}
                                        className="group flex w-full items-center gap-2.5 px-4 py-2.5 text-left transition hover:bg-surface-elevated/80"
                                    >
                                        <span
                                            aria-hidden="true"
                                            className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-border-subtle bg-canvas text-[10px] font-semibold text-ink-muted transition group-hover:border-amber"
                                            style={
                                                isStamped
                                                    ? {
                                                          backgroundColor:
                                                              "var(--accent-pine-soft)",
                                                          borderColor:
                                                              "var(--accent-pine-border)",
                                                          color: "var(--accent-pine)",
                                                      }
                                                    : undefined
                                            }
                                        >
                                            {isStamped ? (
                                                <Check
                                                    className="h-3 w-3"
                                                    strokeWidth={2.75}
                                                />
                                            ) : (
                                                <span className="tabular-coords">
                                                    {String(idx + 1).padStart(
                                                        2,
                                                        "0",
                                                    )}
                                                </span>
                                            )}
                                        </span>

                                        <span
                                            aria-hidden="true"
                                            className="h-2 w-2 shrink-0 rounded-full"
                                            style={{
                                                backgroundColor: dotColor,
                                            }}
                                        />

                                        <span className="min-w-0 flex-1 truncate text-xs font-medium text-ink transition group-hover:text-amber">
                                            {m.title}
                                        </span>

                                        <span className="tabular-coords shrink-0 text-[11px] text-ink-muted">
                                            {m.elevationFt.toLocaleString()} ft
                                        </span>
                                    </button>
                                );
                            })}
                        </nav>

                        {/* Compact Index Footer */}
                        <div className="flex items-center justify-between border-t border-border-subtle bg-surface-elevated/50 px-4 py-2.5 text-[11px]">
                            <span className="tabular-coords text-ink-muted">
                                {milestones.length} WAYPOINTS · SELECT TO JUMP
                            </span>
                            <span className="tabular-coords font-semibold text-pine">
                                {stampedCount}/{milestones.length} STAMPED
                            </span>
                        </div>
                    </motion.aside>
                </div>
            </div>
        </section>
    );
}
