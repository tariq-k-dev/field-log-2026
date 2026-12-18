import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Check,
  Copy,
  Download,
  Image as ImageIcon,
  Plus,
  RotateCcw,
  Sparkles,
  Trash2,
} from 'lucide-react';
import { DEFAULT_FIELD_CARD } from '../data/year2026';
import {
  downloadFieldCardPng,
  FIELD_CARD_ARCHETYPES,
  FIELD_CARD_DIMENSIONS,
  FIELD_CARD_THEMES,
  renderFieldCardToCanvas,
  type FieldCardConfig,
  type FieldCardFormat,
  type FieldCardTheme,
} from '../lib/renderFieldCard';
import { buildShareUrl, encodeCardToHash } from '../lib/shareHash';

export interface FieldCardStudioProps {
  initialConfig: FieldCardConfig;
  isFromShareHash: boolean;
}

const BLANK_CARD_TEMPLATE: FieldCardConfig = {
  name: '',
  subtitle: '',
  archetype: 'Builder',
  highlights: ['', '', ''],
  theme: 'sierra-night',
  year: '2026',
};

const HIGHLIGHT_PLACEHOLDERS = [
  'Shipped a project or learned a foundational skill…',
  'A favorite place, ritual, or creative milestone…',
  'Something you built for family, community, or curiosity…',
  'One big bet you are carrying into 2027…',
] as const;

export function FieldCardStudio({
  initialConfig,
  isFromShareHash,
}: FieldCardStudioProps) {
  const [config, setConfig] = useState<FieldCardConfig>(() => ({
    ...initialConfig,
    highlights:
      initialConfig.highlights.length > 0 ? initialConfig.highlights : [''],
  }));
  const [format, setFormat] = useState<FieldCardFormat>('portrait');
  const [isDownloading, setIsDownloading] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const [fallbackShareUrl, setFallbackShareUrl] = useState<string | null>(null);
  const [renderError, setRenderError] = useState<string | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const isCoverUtilityEnabled = useMemo(() => {
    if (typeof window === 'undefined') {
      return false;
    }
    return new URLSearchParams(window.location.search).get('mode') === 'cover';
  }, []);

  // Debounced live canvas preview (~120ms)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) {
      return;
    }

    let cancelled = false;
    const timer = window.setTimeout(() => {
      void renderFieldCardToCanvas(canvas, config, format)
        .then(() => {
          if (!cancelled) {
            setRenderError(null);
          }
        })
        .catch(() => {
          if (!cancelled) {
            setRenderError('Unable to render preview in this browser.');
          }
        });
    }, 120);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [config, format]);

  const handleHighlightChange = (index: number, value: string) => {
    const singleLineNormalized = value.replace(/\r?\n/g, ' ');
    setConfig((prev) => {
      const next = [...prev.highlights];
      next[index] = singleLineNormalized;
      return { ...prev, highlights: next };
    });
  };

  const handleAddHighlight = () => {
    setConfig((prev) => {
      if (prev.highlights.length >= 4) {
        return prev;
      }
      return { ...prev, highlights: [...prev.highlights, ''] };
    });
  };

  const handleRemoveHighlight = (index: number) => {
    setConfig((prev) => {
      if (prev.highlights.length <= 1) {
        return prev;
      }
      return {
        ...prev,
        highlights: prev.highlights.filter((_, i) => i !== index),
      };
    });
  };

  const handleDownload = async (exportFormat: FieldCardFormat) => {
    setIsDownloading(true);
    try {
      await downloadFieldCardPng(config, exportFormat);
    } finally {
      setIsDownloading(false);
    }
  };

  const handleCopyShareLink = async () => {
    const shareUrl = buildShareUrl(config);
    const hash = encodeCardToHash(config);
    if (typeof window !== 'undefined') {
      try {
        window.history.replaceState(null, '', hash);
      } catch {
        // Ignore history restrictions in sandboxed embeds
      }
    }

    let copied = false;

    if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
      try {
        await navigator.clipboard.writeText(shareUrl);
        copied = true;
      } catch {
        copied = false;
      }
    }

    if (!copied && typeof document !== 'undefined') {
      try {
        const tempTextarea = document.createElement('textarea');
        tempTextarea.value = shareUrl;
        tempTextarea.setAttribute('readonly', '');
        tempTextarea.style.position = 'fixed';
        tempTextarea.style.top = '-9999px';
        tempTextarea.style.left = '-9999px';
        tempTextarea.style.opacity = '0';
        document.body.appendChild(tempTextarea);
        tempTextarea.focus();
        tempTextarea.select();
        tempTextarea.setSelectionRange(0, shareUrl.length);
        copied = document.execCommand('copy');
        document.body.removeChild(tempTextarea);
      } catch {
        copied = false;
      }
    }

    if (copyTimerRef.current !== null) {
      window.clearTimeout(copyTimerRef.current);
      copyTimerRef.current = null;
    }

    if (copied) {
      setFallbackShareUrl(null);
      setCopiedLink(true);
      copyTimerRef.current = window.setTimeout(() => {
        setCopiedLink(false);
        copyTimerRef.current = null;
      }, 2600);
    } else {
      setCopiedLink(false);
      setFallbackShareUrl(shareUrl);
    }
  };

  const activeDimensions = FIELD_CARD_DIMENSIONS[format];
  const displayName = config.name.trim() || 'Field Explorer';

  return (
    <section
      id="studio"
      aria-labelledby="studio-heading"
      className="scroll-mt-20 border-t border-border-subtle bg-topo-dots py-14 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div className="space-y-2">
            <p className="tabular-coords inline-flex items-center gap-2 text-xs font-semibold tracking-[0.14em] text-amber uppercase">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Interactive Keepsake Studio · Client-Side PNG</span>
            </p>
            <h2
              id="studio-heading"
              className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl"
            >
              Stamp Your Own 2026 Field Card
            </h2>
          </div>

          {/* Preset toggles */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setConfig(DEFAULT_FIELD_CARD);
                setFormat('portrait');
              }}
              className="surface-elevated inline-flex min-h-11 items-center gap-1.5 rounded-full px-4 text-xs font-semibold text-ink transition hover:border-amber"
            >
              <Sparkles className="h-3.5 w-3.5 text-amber" aria-hidden="true" />
              <span>Fill with Tariq&apos;s 2026</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setConfig(BLANK_CARD_TEMPLATE);
                setFormat('portrait');
              }}
              className="surface-elevated inline-flex min-h-11 items-center gap-1.5 rounded-full px-4 text-xs font-medium text-ink-muted transition hover:border-ink-muted hover:text-ink"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Start Blank</span>
            </button>
          </div>
        </div>

        {/* Shared Card Deep-Link Banner */}
        {isFromShareHash && (
          <div
            role="status"
            className="mb-6 flex flex-wrap items-center gap-2.5 rounded-2xl border px-4 py-3 text-sm text-ink"
            style={{
              backgroundColor: 'var(--accent-amber-soft)',
              borderColor: 'var(--accent-amber-border)',
            }}
          >
            <Sparkles className="h-4 w-4 shrink-0 text-amber" aria-hidden="true" />
            <span>
              Viewing <strong>{displayName}&apos;s 2026 Field Card</strong> —
              Customize &amp; stamp your own below.
            </span>
          </div>
        )}

        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          {/* Left Column: Editor Controls */}
          <div className="surface-card space-y-4 rounded-2xl p-4 sm:space-y-5 sm:p-6 lg:col-span-6">
            {/* Name & Year */}
            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-3">
              <div className="space-y-1 sm:col-span-2">
                <div className="flex items-center justify-between">
                  <label
                    htmlFor="card-name"
                    className="text-xs font-semibold text-ink"
                  >
                    Your Name
                  </label>
                  <span className="tabular-coords text-[11px] text-ink-muted">
                    {config.name.length}/60
                  </span>
                </div>
                <input
                  id="card-name"
                  type="text"
                  maxLength={60}
                  value={config.name}
                  onChange={(e) =>
                    setConfig((prev) => ({ ...prev, name: e.target.value }))
                  }
                  placeholder="Field Explorer"
                  className="min-h-11 w-full rounded-xl border border-border-subtle bg-canvas px-3.5 py-2 text-sm text-ink placeholder:text-ink-muted/60 focus:border-amber focus:outline-none"
                />
              </div>

              <div className="space-y-1">
                <label
                  htmlFor="card-year"
                  className="block text-xs font-semibold text-ink"
                >
                  Edition Year
                </label>
                <input
                  id="card-year"
                  type="text"
                  maxLength={12}
                  value={config.year}
                  onChange={(e) =>
                    setConfig((prev) => ({ ...prev, year: e.target.value }))
                  }
                  placeholder="2026"
                  className="tabular-coords min-h-11 w-full rounded-xl border border-border-subtle bg-canvas px-3.5 py-2 text-sm text-ink placeholder:text-ink-muted/60 focus:border-amber focus:outline-none"
                />
              </div>
            </div>

            {/* Role / Location Subtitle */}
            <div className="space-y-1">
              <div className="flex items-center justify-between">
                <label
                  htmlFor="card-subtitle"
                  className="text-xs font-semibold text-ink"
                >
                  Role, Location or Theme Line
                </label>
                <span className="tabular-coords text-[11px] text-ink-muted">
                  {config.subtitle.length}/120
                </span>
              </div>
              <input
                id="card-subtitle"
                type="text"
                maxLength={120}
                value={config.subtitle}
                onChange={(e) =>
                  setConfig((prev) => ({ ...prev, subtitle: e.target.value }))
                }
                placeholder="e.g. Design engineer in Portland · Shipped 4 tools & learned shaders"
                className="min-h-11 w-full rounded-xl border border-border-subtle bg-canvas px-3.5 py-2 text-sm text-ink placeholder:text-ink-muted/60 focus:border-amber focus:outline-none"
              />
            </div>

            {/* Archetype Segmented Picker */}
            <div className="space-y-1.5">
              <span className="block text-xs font-semibold text-ink">
                2026 Archetype Stamp
              </span>
              <div
                role="group"
                aria-label="Choose your 2026 archetype"
                className="grid grid-cols-2 gap-2"
              >
                {FIELD_CARD_ARCHETYPES.map((arch) => {
                  const isSelected = config.archetype === arch.id;
                  return (
                    <button
                      key={arch.id}
                      type="button"
                      onClick={() =>
                        setConfig((prev) => ({ ...prev, archetype: arch.id }))
                      }
                      aria-pressed={isSelected}
                      className={`flex min-h-11 flex-col items-start rounded-xl border px-3 py-1.5 text-left transition ${
                        isSelected
                          ? 'border-amber text-ink'
                          : 'border-border-subtle bg-canvas/60 text-ink-muted hover:border-ink-muted hover:text-ink'
                      }`}
                      style={
                        isSelected
                          ? { backgroundColor: 'var(--accent-amber-soft)' }
                          : undefined
                      }
                    >
                      <span className="flex w-full items-center justify-between text-xs font-semibold text-ink">
                        <span>{arch.id}</span>
                        <span className="tabular-coords text-[10px] text-amber">
                          {arch.code}
                        </span>
                      </span>
                      <span className="mt-0.5 text-[11px] leading-snug text-ink-muted">
                        {arch.tagline}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Highlights */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-ink">
                  2026 Highlights ({config.highlights.length}/4)
                </span>
                {config.highlights.length < 4 && (
                  <button
                    type="button"
                    onClick={handleAddHighlight}
                    className="inline-flex min-h-11 items-center gap-1 rounded-full px-2.5 text-xs font-medium text-amber transition hover:bg-surface-elevated"
                  >
                    <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Add Highlight</span>
                  </button>
                )}
              </div>

              <div className="space-y-2">
                {config.highlights.map((highlight, idx) => (
                  <div key={idx} className="space-y-0.5">
                    <div className="flex items-start gap-2">
                      <span className="tabular-coords w-5 shrink-0 pt-2.5 text-xs font-semibold text-amber">
                        0{idx + 1}
                      </span>
                      <textarea
                        rows={2}
                        maxLength={120}
                        aria-label={`Highlight ${idx + 1}`}
                        value={highlight}
                        onChange={(e) =>
                          handleHighlightChange(idx, e.target.value)
                        }
                        placeholder={
                          HIGHLIGHT_PLACEHOLDERS[idx] ??
                          'Another 2026 highlight…'
                        }
                        className="min-h-[3.5rem] flex-1 resize-none rounded-xl border border-border-subtle bg-canvas px-3 py-2 text-sm leading-snug text-ink placeholder:text-ink-muted/60 focus:border-amber focus:outline-none"
                      />
                      {config.highlights.length > 1 && (
                        <button
                          type="button"
                          onClick={() => handleRemoveHighlight(idx)}
                          aria-label={`Remove highlight ${idx + 1}`}
                          className="inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center rounded-xl border border-border-subtle bg-canvas text-ink-muted transition hover:border-amber hover:text-amber"
                        >
                          <Trash2 className="h-4 w-4" aria-hidden="true" />
                        </button>
                      )}
                    </div>
                    <div className="flex justify-end pr-1">
                      <span className="tabular-coords text-[10px] text-ink-muted">
                        {highlight.length}/120
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Theme Swatches */}
            <div className="space-y-1.5">
              <span className="block text-xs font-semibold text-ink">
                Card Palette
              </span>
              <div
                role="group"
                aria-label="Choose card palette"
                className="grid grid-cols-1 gap-2 sm:grid-cols-3"
              >
                {(Object.keys(FIELD_CARD_THEMES) as FieldCardTheme[]).map(
                  (themeKey) => {
                    const palette = FIELD_CARD_THEMES[themeKey];
                    const isSelected = config.theme === themeKey;
                    return (
                      <button
                        key={themeKey}
                        type="button"
                        onClick={() =>
                          setConfig((prev) => ({ ...prev, theme: themeKey }))
                        }
                        aria-pressed={isSelected}
                        className={`flex min-h-11 items-center gap-2.5 rounded-xl border px-3 py-2 text-left text-xs font-medium transition ${
                          isSelected
                            ? 'border-amber text-ink'
                            : 'border-border-subtle bg-canvas/60 text-ink-muted hover:text-ink'
                        }`}
                      >
                        <span
                          aria-hidden="true"
                          className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-border-subtle"
                          style={{ backgroundColor: palette.bgTop }}
                        >
                          <span
                            className="h-2 w-2 rounded-full"
                            style={{ backgroundColor: palette.accentPrimary }}
                          />
                        </span>
                        <span className="truncate">{palette.label}</span>
                      </button>
                    );
                  }
                )}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-2.5 border-t border-border-subtle pt-4">
              <div className="flex flex-col gap-2.5 sm:flex-row">
                <button
                  type="button"
                  disabled={isDownloading}
                  onClick={() => void handleDownload('portrait')}
                  className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-full bg-amber px-5 py-2.5 text-sm font-semibold text-canvas transition hover:opacity-90 disabled:opacity-60"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>
                    {isDownloading ? 'Rendering PNG…' : 'Download PNG Card'}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => void handleCopyShareLink()}
                  className="surface-elevated inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold text-ink transition hover:border-teal"
                >
                  {copiedLink ? (
                    <>
                      <Check className="h-4 w-4 text-pine" aria-hidden="true" />
                      <span className="text-pine">Copied Share Link!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4 text-teal" aria-hidden="true" />
                      <span>Copy Shareable Link</span>
                    </>
                  )}
                </button>
              </div>

              {fallbackShareUrl && (
                <div
                  role="status"
                  aria-live="polite"
                  className="space-y-1 rounded-xl border border-teal/40 bg-canvas/80 p-2.5"
                >
                  <label
                    htmlFor="fallback-share-url"
                    className="block text-[11px] font-medium text-teal"
                  >
                    Clipboard access is restricted here — select and copy your
                    share link:
                  </label>
                  <input
                    id="fallback-share-url"
                    type="text"
                    readOnly
                    value={fallbackShareUrl}
                    onFocus={(e) => e.currentTarget.select()}
                    className="tabular-coords min-h-11 w-full rounded-lg border border-border-subtle bg-surface px-2.5 text-xs text-ink focus:border-amber focus:outline-none"
                  />
                </div>
              )}
            </div>

            {/* Author-only Cover Export Utility (?mode=cover) */}
            {isCoverUtilityEnabled && (
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-teal/40 bg-canvas/70 px-3.5 py-2.5">
                <span className="tabular-coords text-xs text-teal">
                  Author Cover Mode (1600×900)
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setFormat((prev) =>
                        prev === 'portrait' ? 'cover' : 'portrait'
                      )
                    }
                    className="surface-elevated inline-flex min-h-11 items-center gap-1.5 rounded-full px-3 text-xs font-medium text-ink"
                  >
                    <ImageIcon className="h-3.5 w-3.5 text-teal" aria-hidden="true" />
                    <span>
                      {format === 'cover' ? 'Preview 4:5' : 'Preview 16:9'}
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => void handleDownload('cover')}
                    className="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-teal px-3.5 text-xs font-semibold text-canvas"
                  >
                    <Download className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Export 1600×900</span>
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Right Column: Sticky Live Canvas Preview */}
          <div className="space-y-3 lg:sticky lg:top-24 lg:col-span-6 lg:self-start">
            <div className="flex items-center justify-between px-1">
              <span className="tabular-coords text-xs font-medium text-ink-muted">
                LIVE CANVAS PREVIEW · {activeDimensions.label}
              </span>
              <span className="tabular-coords text-xs text-amber">
                {activeDimensions.aspectLabel} px
              </span>
            </div>

            <div className="surface-card overflow-hidden rounded-2xl p-3 sm:p-4">
              <div
                className={`mx-auto w-full overflow-hidden rounded-xl border border-border-subtle bg-canvas ${
                  format === 'portrait'
                    ? 'aspect-[4/5] max-w-[460px]'
                    : 'aspect-[16/9]'
                }`}
              >
                <canvas
                  ref={canvasRef}
                  aria-label={`Live 2026 Field Card preview for ${displayName}`}
                  className="h-full w-full object-contain"
                />
              </div>

              {renderError && (
                <p role="alert" className="mt-2 text-center text-xs text-amber">
                  {renderError}
                </p>
              )}
            </div>

            <p className="text-center text-xs text-ink-muted">
              Rendered 100% locally on HTML5 Canvas — your card data lives only in
              your share URL hash.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
