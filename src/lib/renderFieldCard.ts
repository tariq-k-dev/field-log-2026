export type FieldCardArchetype =
  | 'Builder'
  | 'Explorer'
  | 'Catalyst'
  | 'Craftsperson';

export type FieldCardTheme =
  | 'sierra-night'
  | 'almanac-paper'
  | 'aurora-pine';

export type FieldCardFormat = 'portrait' | 'cover';

export interface FieldCardConfig {
  name: string;
  subtitle: string;
  archetype: FieldCardArchetype;
  highlights: string[];
  theme: FieldCardTheme;
  year: string;
}

export interface FieldCardDimensions {
  width: number;
  height: number;
  label: string;
  aspectLabel: string;
}

export const FIELD_CARD_DIMENSIONS: Record<FieldCardFormat, FieldCardDimensions> = {
  portrait: {
    width: 1080,
    height: 1350,
    label: 'Postcard (4:5)',
    aspectLabel: '1080 × 1350',
  },
  cover: {
    width: 1600,
    height: 900,
    label: 'Cover (16:9)',
    aspectLabel: '1600 × 900',
  },
};

export const FIELD_CARD_ARCHETYPES: readonly {
  id: FieldCardArchetype;
  tagline: string;
  code: string;
}[] = [
  { id: 'Builder', tagline: 'Ships real systems from zero to live', code: 'BLD-01' },
  { id: 'Explorer', tagline: 'Maps unfamiliar terrain & disciplines', code: 'EXP-02' },
  { id: 'Catalyst', tagline: 'Connects people, data & momentum', code: 'CAT-03' },
  { id: 'Craftsperson', tagline: 'Obsesses over quiet, lasting details', code: 'CRF-04' },
] as const;

interface ThemePalette {
  id: FieldCardTheme;
  label: string;
  bgTop: string;
  bgBottom: string;
  glowColor: string;
  cardFill: string;
  frameStroke: string;
  ruleStroke: string;
  dotColor: string;
  ink: string;
  inkMuted: string;
  accentPrimary: string;
  accentSecondary: string;
  accentSoft: string;
  ridgeBack: string;
  ridgeMid: string;
  ridgeFront: string;
  ridgeStroke: string;
}

export const FIELD_CARD_THEMES: Record<FieldCardTheme, ThemePalette> = {
  'sierra-night': {
    id: 'sierra-night',
    label: 'Sierra Night',
    bgTop: '#0B1220',
    bgBottom: '#131D31',
    glowColor: 'rgba(232, 155, 60, 0.14)',
    cardFill: 'rgba(26, 39, 64, 0.72)',
    frameStroke: 'rgba(155, 168, 191, 0.24)',
    ruleStroke: 'rgba(155, 168, 191, 0.22)',
    dotColor: 'rgba(155, 168, 191, 0.13)',
    ink: '#F3EFE6',
    inkMuted: '#9BA8BF',
    accentPrimary: '#E89B3C',
    accentSecondary: '#38BDF8',
    accentSoft: 'rgba(232, 155, 60, 0.16)',
    ridgeBack: 'rgba(56, 189, 248, 0.08)',
    ridgeMid: 'rgba(26, 39, 64, 0.65)',
    ridgeFront: 'rgba(11, 18, 32, 0.88)',
    ridgeStroke: 'rgba(232, 155, 60, 0.48)',
  },
  'almanac-paper': {
    id: 'almanac-paper',
    label: 'Almanac Paper',
    bgTop: '#F7F4EC',
    bgBottom: '#EAE2D2',
    glowColor: 'rgba(184, 107, 20, 0.12)',
    cardFill: 'rgba(255, 255, 255, 0.78)',
    frameStroke: 'rgba(75, 88, 114, 0.28)',
    ruleStroke: 'rgba(75, 88, 114, 0.22)',
    dotColor: 'rgba(75, 88, 114, 0.16)',
    ink: '#131B2E',
    inkMuted: '#4B5872',
    accentPrimary: '#B86B14',
    accentSecondary: '#0369A1',
    accentSoft: 'rgba(184, 107, 20, 0.12)',
    ridgeBack: 'rgba(3, 105, 161, 0.09)',
    ridgeMid: 'rgba(218, 208, 190, 0.68)',
    ridgeFront: 'rgba(235, 227, 212, 0.92)',
    ridgeStroke: 'rgba(184, 107, 20, 0.5)',
  },
  'aurora-pine': {
    id: 'aurora-pine',
    label: 'Aurora Pine',
    bgTop: '#071718',
    bgBottom: '#0F2929',
    glowColor: 'rgba(52, 211, 153, 0.15)',
    cardFill: 'rgba(16, 46, 45, 0.72)',
    frameStroke: 'rgba(148, 180, 172, 0.26)',
    ruleStroke: 'rgba(148, 180, 172, 0.22)',
    dotColor: 'rgba(148, 180, 172, 0.14)',
    ink: '#EEF5F1',
    inkMuted: '#94B4AC',
    accentPrimary: '#34D399',
    accentSecondary: '#38BDF8',
    accentSoft: 'rgba(52, 211, 153, 0.16)',
    ridgeBack: 'rgba(56, 189, 248, 0.1)',
    ridgeMid: 'rgba(15, 45, 44, 0.72)',
    ridgeFront: 'rgba(7, 23, 24, 0.9)',
    ridgeStroke: 'rgba(52, 211, 153, 0.5)',
  },
};

const FONT_DISPLAY =
  "'Fraunces', Georgia, serif, 'Apple Color Emoji', 'Segoe UI Emoji', 'Noto Color Emoji'";
const FONT_SANS =
  "'Plus Jakarta Sans', system-ui, sans-serif, 'Apple Color Emoji', 'Segoe UI Emoji', 'Noto Color Emoji'";
const FONT_MONO = "'JetBrains Mono', ui-monospace, monospace";

function splitGraphemes(text: string): string[] {
  if (typeof Intl !== 'undefined' && 'Segmenter' in Intl) {
    const segmenter = new Intl.Segmenter(undefined, { granularity: 'grapheme' });
    return Array.from(segmenter.segment(text), (entry) => entry.segment);
  }
  return Array.from(text);
}

async function waitForDocumentFonts(): Promise<void> {
  if (typeof document === 'undefined' || !('fonts' in document)) {
    return;
  }

  const preload = Promise.allSettled([
    document.fonts.load(`600 64px ${FONT_DISPLAY}`),
    document.fonts.load(`500 28px ${FONT_SANS}`),
    document.fonts.load(`500 20px ${FONT_MONO}`),
    document.fonts.ready,
  ]);

  const timeout = new Promise<void>((resolve) => {
    window.setTimeout(resolve, 1500);
  });

  await Promise.race([preload.then(() => undefined), timeout]);
}

function clampSingleLine(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string {
  const clean = text.replace(/\s+/g, ' ').trim();
  if (!clean || maxWidth <= 0 || ctx.measureText(clean).width <= maxWidth) {
    return clean;
  }

  const graphemes = splitGraphemes(clean);
  const ellipsis = '…';
  let low = 0;
  let high = graphemes.length;
  while (low < high) {
    const mid = Math.ceil((low + high) / 2);
    const candidate = graphemes.slice(0, mid).join('').trimEnd() + ellipsis;
    if (ctx.measureText(candidate).width <= maxWidth) {
      low = mid;
    } else {
      high = mid - 1;
    }
  }
  if (low === 0) {
    return ellipsis;
  }
  return graphemes.slice(0, low).join('').trimEnd() + ellipsis;
}

function fitPrefixWithoutEllipsis(
  ctx: CanvasRenderingContext2D,
  graphemes: readonly string[],
  maxWidth: number
): number {
  let low = 1;
  let high = graphemes.length;
  while (low < high) {
    const mid = Math.ceil((low + high) / 2);
    const candidate = graphemes.slice(0, mid).join('');
    if (ctx.measureText(candidate).width <= maxWidth) {
      low = mid;
    } else {
      high = mid - 1;
    }
  }
  return low;
}

function wrapTextClamped(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
  maxLines: number
): string[] {
  const normalized = text.replace(/\s+/g, ' ').trim();
  if (!normalized || maxLines <= 0) {
    return [];
  }

  const words = normalized.split(' ');
  const lines: string[] = [];
  let current = '';

  for (let i = 0; i < words.length; i += 1) {
    const word = words[i] ?? '';
    const candidate = current ? `${current} ${word}` : word;

    if (ctx.measureText(candidate).width <= maxWidth) {
      current = candidate;
      continue;
    }

    if (lines.length === maxLines - 1) {
      const remaining = current
        ? `${current} ${words.slice(i).join(' ')}`
        : words.slice(i).join(' ');
      lines.push(clampSingleLine(ctx, remaining, maxWidth));
      return lines;
    }

    if (current) {
      lines.push(current);
      current = '';
      // Re-evaluate current word on the new line (handles very long unbroken strings cleanly)
      i -= 1;
      continue;
    }

    // Single unbroken token exceeds maxWidth on a non-final line: split by grapheme boundary
    const graphemes = splitGraphemes(word);
    const fitCount = fitPrefixWithoutEllipsis(ctx, graphemes, maxWidth);
    lines.push(graphemes.slice(0, fitCount).join(''));
    const rest = graphemes.slice(fitCount).join('');
    if (rest) {
      words[i] = rest;
      i -= 1;
    }
  }

  if (current) {
    if (lines.length >= maxLines) {
      const lastIndex = maxLines - 1;
      const prev = lines[lastIndex] ?? '';
      lines[lastIndex] = clampSingleLine(ctx, `${prev} ${current}`, maxWidth);
    } else {
      lines.push(clampSingleLine(ctx, current, maxWidth));
    }
  }

  return lines.slice(0, maxLines);
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  width: number,
  height: number,
  radius: number
): void {
  const r = Math.min(radius, width / 2, height / 2);
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + width - r, y);
  ctx.quadraticCurveTo(x + width, y, x + width, y + r);
  ctx.lineTo(x + width, y + height - r);
  ctx.quadraticCurveTo(x + width, y + height, x + width - r, y + height);
  ctx.lineTo(x + r, y + height);
  ctx.quadraticCurveTo(x, y + height, x, y + height - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function drawSurveyCrosshair(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  size: number,
  color: string
): void {
  ctx.save();
  ctx.strokeStyle = color;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(x - size, y);
  ctx.lineTo(x + size, y);
  ctx.moveTo(x, y - size);
  ctx.lineTo(x, y + size);
  ctx.stroke();
  ctx.restore();
}

function drawTopographicBackdrop(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  palette: ThemePalette,
  seedText: string
): void {
  // Base atmospheric gradient
  const bg = ctx.createLinearGradient(0, 0, 0, height);
  bg.addColorStop(0, palette.bgTop);
  bg.addColorStop(1, palette.bgBottom);
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, width, height);

  // Subtle ambient summit glow
  const glow = ctx.createRadialGradient(
    width * 0.76,
    height * 0.16,
    24,
    width * 0.76,
    height * 0.16,
    Math.max(width, height) * 0.58
  );
  glow.addColorStop(0, palette.glowColor);
  glow.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, width, height);

  // Fine topographic dot grid
  ctx.fillStyle = palette.dotColor;
  const step = 34;
  for (let y = 52; y < height - 52; y += step) {
    for (let x = 52; x < width - 52; x += step) {
      ctx.fillRect(x, y, 2, 2);
    }
  }

  // Deterministic phase offset from visitor name so every card has a unique ridge profile
  let seed = 0;
  for (let i = 0; i < seedText.length; i += 1) {
    seed = (seed * 31 + seedText.charCodeAt(i)) % 997;
  }
  const phase = (seed / 997) * Math.PI * 2;

  const drawRidge = (
    baseY: number,
    amp1: number,
    amp2: number,
    freq1: number,
    freq2: number,
    offset: number,
    fillStyle: string,
    strokeStyle?: string,
    dashed?: boolean
  ): void => {
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(0, height);
    const segments = 90;
    for (let i = 0; i <= segments; i += 1) {
      const t = i / segments;
      const x = t * width;
      const envelope = Math.sin(t * Math.PI) * 0.65 + 0.35;
      const y =
        baseY -
        (Math.sin(t * Math.PI * freq1 + phase + offset) * amp1 +
          Math.cos(t * Math.PI * freq2 + phase * 1.4 + offset) * amp2) *
          envelope;
      ctx.lineTo(x, y);
    }
    ctx.lineTo(width, height);
    ctx.closePath();
    ctx.fillStyle = fillStyle;
    ctx.fill();

    if (strokeStyle) {
      ctx.beginPath();
      for (let i = 0; i <= segments; i += 1) {
        const t = i / segments;
        const x = t * width;
        const envelope = Math.sin(t * Math.PI) * 0.65 + 0.35;
        const y =
          baseY -
          (Math.sin(t * Math.PI * freq1 + phase + offset) * amp1 +
            Math.cos(t * Math.PI * freq2 + phase * 1.4 + offset) * amp2) *
            envelope;
        if (i === 0) {
          ctx.moveTo(x, y);
        } else {
          ctx.lineTo(x, y);
        }
      }
      if (dashed) {
        ctx.setLineDash([7, 8]);
      }
      ctx.strokeStyle = strokeStyle;
      ctx.lineWidth = dashed ? 1.5 : 2.2;
      ctx.stroke();
    }
    ctx.restore();
  };

  // Three layered Sierra elevation ridges
  drawRidge(
    height * 0.8,
    height * 0.085,
    height * 0.032,
    2.4,
    5.1,
    0.4,
    palette.ridgeBack,
    palette.frameStroke,
    true
  );
  drawRidge(
    height * 0.855,
    height * 0.068,
    height * 0.028,
    3.1,
    6.4,
    1.8,
    palette.ridgeMid
  );
  drawRidge(
    height * 0.905,
    height * 0.048,
    height * 0.022,
    2.7,
    5.8,
    3.1,
    palette.ridgeFront,
    palette.ridgeStroke,
    false
  );
}

function drawArchetypeStamp(
  ctx: CanvasRenderingContext2D,
  rightX: number,
  topY: number,
  archetype: FieldCardArchetype,
  palette: ThemePalette
): void {
  const label = archetype.toUpperCase();
  ctx.save();
  ctx.font = `600 18px ${FONT_MONO}`;
  const textWidth = ctx.measureText(label).width;
  const padX = 22;
  const iconSpace = 24;
  const pillWidth = textWidth + padX * 2 + iconSpace;
  const pillHeight = 44;
  const x = rightX - pillWidth;

  drawRoundedRect(ctx, x, topY, pillWidth, pillHeight, 999);
  ctx.fillStyle = palette.accentSoft;
  ctx.fill();
  ctx.strokeStyle = palette.accentPrimary;
  ctx.lineWidth = 1.75;
  ctx.stroke();

  // Small summit peak glyph
  const iconX = x + 20;
  const iconY = topY + pillHeight / 2 + 5;
  ctx.beginPath();
  ctx.moveTo(iconX, iconY);
  ctx.lineTo(iconX + 7, iconY - 12);
  ctx.lineTo(iconX + 14, iconY);
  ctx.closePath();
  ctx.strokeStyle = palette.accentPrimary;
  ctx.lineWidth = 2;
  ctx.lineJoin = 'round';
  ctx.stroke();

  ctx.fillStyle = palette.accentPrimary;
  ctx.textBaseline = 'middle';
  ctx.textAlign = 'left';
  ctx.fillText(label, iconX + 22, topY + pillHeight / 2 + 1);
  ctx.restore();
}

function drawHighlightsList(
  ctx: CanvasRenderingContext2D,
  highlights: string[],
  x: number,
  startY: number,
  width: number,
  maxBottomY: number,
  palette: ThemePalette,
  compact: boolean
): void {
  const sanitized = highlights
    .map((item) => item.trim())
    .filter((item) => item.length > 0)
    .slice(0, 4);

  const items =
    sanitized.length > 0
      ? sanitized
      : ['Add your top 2026 milestones in the Field Card Studio.'];

  const fontSize = compact ? 25 : 27;
  const lineHeight = compact ? 33 : 37;
  let padY = compact ? 19 : 23;
  let gap = compact ? 15 : 19;
  const padX = compact ? 24 : 28;
  const indexColWidth = 54;
  const textMaxWidth = width - padX * 2 - indexColWidth;

  // Pre-wrap lines so we can adapt vertical rhythm cleanly when all 4 cards wrap to 2 lines
  ctx.font = `500 ${fontSize}px ${FONT_SANS}`;
  const wrappedItems = items.map((item) => wrapTextClamped(ctx, item, textMaxWidth, 2));

  const availableHeight = Math.max(0, maxBottomY - startY);
  const measureTotalHeight = (py: number, g: number): number =>
    wrappedItems.reduce(
      (acc, lines, idx) =>
        acc +
        py * 2 +
        Math.max(1, lines.length) * lineHeight +
        (idx < wrappedItems.length - 1 ? g : 0),
      0
    );

  if (measureTotalHeight(padY, gap) > availableHeight) {
    padY = compact ? 14 : 18;
    gap = compact ? 11 : 14;
  }

  let cursorY = startY;

  for (let idx = 0; idx < wrappedItems.length; idx += 1) {
    const lines = wrappedItems[idx] ?? [];
    const cardHeight = padY * 2 + Math.max(1, lines.length) * lineHeight;

    if (cursorY + cardHeight > maxBottomY) {
      break;
    }

    // Translucent editorial highlight card
    ctx.save();
    drawRoundedRect(ctx, x, cursorY, width, cardHeight, 16);
    ctx.fillStyle = palette.cardFill;
    ctx.fill();
    ctx.strokeStyle = palette.frameStroke;
    ctx.lineWidth = 1.4;
    ctx.stroke();

    // Left accent spine
    drawRoundedRect(ctx, x, cursorY + 12, 5, cardHeight - 24, 2.5);
    ctx.fillStyle = idx % 2 === 0 ? palette.accentPrimary : palette.accentSecondary;
    ctx.fill();

    // Numbered index tag
    const indexLabel = String(idx + 1).padStart(2, '0');
    ctx.font = `600 18px ${FONT_MONO}`;
    ctx.fillStyle = idx % 2 === 0 ? palette.accentPrimary : palette.accentSecondary;
    ctx.textBaseline = 'top';
    ctx.textAlign = 'left';
    ctx.fillText(indexLabel, x + padX, cursorY + padY + 4);

    // Wrapped highlight lines
    ctx.font = `500 ${fontSize}px ${FONT_SANS}`;
    ctx.fillStyle = palette.ink;
    lines.forEach((line, lineIdx) => {
      ctx.fillText(
        line,
        x + padX + indexColWidth,
        cursorY + padY + lineIdx * lineHeight
      );
    });
    ctx.restore();

    cursorY += cardHeight + gap;
  }
}

function drawFooter(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  margin: number,
  year: string,
  palette: ThemePalette
): void {
  const footerY = height - margin - 18;
  const ruleY = footerY - 34;
  const halfWidth = (width - margin * 2 - 24) / 2;

  ctx.save();
  ctx.strokeStyle = palette.ruleStroke;
  ctx.lineWidth = 1.25;
  ctx.beginPath();
  ctx.moveTo(margin, ruleY);
  ctx.lineTo(width - margin, ruleY);
  ctx.stroke();

  ctx.font = `500 18px ${FONT_MONO}`;
  ctx.textBaseline = 'middle';
  ctx.fillStyle = palette.inkMuted;
  ctx.textAlign = 'left';
  ctx.fillText(
    clampSingleLine(ctx, 'FIELD LOG 2026 · 2026.tariqkhan.dev', halfWidth),
    margin,
    footerY
  );

  ctx.textAlign = 'right';
  ctx.fillStyle = palette.accentPrimary;
  ctx.fillText(
    clampSingleLine(ctx, `ELEV. 6,200 → 8,240 FT · ${year}`, halfWidth),
    width - margin,
    footerY
  );
  ctx.restore();
}

export async function renderFieldCardToCanvas(
  canvas: HTMLCanvasElement,
  config: FieldCardConfig,
  format: FieldCardFormat = 'portrait'
): Promise<void> {
  await waitForDocumentFonts();

  const { width, height } = FIELD_CARD_DIMENSIONS[format];
  canvas.width = width;
  canvas.height = height;

  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('Could not initialize 2D canvas context for Field Card.');
  }

  const palette = FIELD_CARD_THEMES[config.theme] ?? FIELD_CARD_THEMES['sierra-night'];
  const safeName = config.name.trim() || 'Field Explorer';
  const safeSubtitle = config.subtitle.trim() || 'A year of craft, curiosity, and shipped work.';
  const safeYear = (config.year.trim() || '2026').slice(0, 12);

  drawTopographicBackdrop(ctx, width, height, palette, `${safeName}:${config.archetype}`);

  // Outer frame & surveyor crosshairs
  const frameInset = 32;
  ctx.save();
  drawRoundedRect(
    ctx,
    frameInset,
    frameInset,
    width - frameInset * 2,
    height - frameInset * 2,
    24
  );
  ctx.strokeStyle = palette.frameStroke;
  ctx.lineWidth = 1.5;
  ctx.stroke();
  ctx.restore();

  const crossOffset = frameInset + 22;
  drawSurveyCrosshair(ctx, crossOffset, crossOffset, 7, palette.accentPrimary);
  drawSurveyCrosshair(ctx, width - crossOffset, crossOffset, 7, palette.accentPrimary);
  drawSurveyCrosshair(ctx, crossOffset, height - crossOffset, 7, palette.frameStroke);
  drawSurveyCrosshair(ctx, width - crossOffset, height - crossOffset, 7, palette.frameStroke);

  const margin = 76;

  // Top editorial kicker & archetype stamp
  ctx.save();
  ctx.font = `600 19px ${FONT_MONO}`;
  ctx.fillStyle = palette.accentPrimary;
  ctx.textBaseline = 'middle';
  ctx.textAlign = 'left';
  ctx.fillText(
    clampSingleLine(ctx, `FIELD LOG // ${safeYear}`, width - margin * 2 - 280),
    margin,
    margin + 22
  );
  ctx.restore();

  drawArchetypeStamp(ctx, width - margin, margin, config.archetype, palette);

  if (format === 'portrait') {
    const contentWidth = width - margin * 2;
    let cursorY = margin + 92;

    // Divider line
    ctx.save();
    ctx.strokeStyle = palette.ruleStroke;
    ctx.lineWidth = 1.25;
    ctx.beginPath();
    ctx.moveTo(margin, cursorY);
    ctx.lineTo(width - margin, cursorY);
    ctx.stroke();
    ctx.restore();
    cursorY += 44;

    // Visitor Display Name
    const nameLen = splitGraphemes(safeName).length;
    const nameSize = nameLen > 26 ? 54 : nameLen > 18 ? 64 : 76;
    ctx.save();
    ctx.font = `600 ${nameSize}px ${FONT_DISPLAY}`;
    ctx.fillStyle = palette.ink;
    ctx.textBaseline = 'top';
    ctx.textAlign = 'left';
    const nameLines = wrapTextClamped(ctx, safeName, contentWidth, 2);
    const nameLineHeight = Math.round(nameSize * 1.12);
    nameLines.forEach((line, idx) => {
      ctx.fillText(line, margin, cursorY + idx * nameLineHeight);
    });
    cursorY += nameLines.length * nameLineHeight + 22;

    // Subtitle
    ctx.font = `400 28px ${FONT_SANS}`;
    ctx.fillStyle = palette.inkMuted;
    const subLines = wrapTextClamped(ctx, safeSubtitle, contentWidth, 2);
    subLines.forEach((line, idx) => {
      ctx.fillText(line, margin, cursorY + idx * 40);
    });
    cursorY += subLines.length * 40 + 40;

    // Section kicker
    ctx.font = `600 16px ${FONT_MONO}`;
    ctx.fillStyle = palette.accentSecondary;
    ctx.fillText(
      clampSingleLine(ctx, `KEY WAYPOINTS · ${safeYear}`, contentWidth),
      margin,
      cursorY
    );
    ctx.restore();
    cursorY += 32;

    // Highlights
    drawHighlightsList(
      ctx,
      config.highlights,
      margin,
      cursorY,
      contentWidth,
      height - margin - 80,
      palette,
      false
    );
  } else {
    // 1600 × 900 editorial two-column cover spread (tuned for crisp thumbnail legibility)
    const topContentY = margin + 84;
    const dividerY = topContentY;
    ctx.save();
    ctx.strokeStyle = palette.ruleStroke;
    ctx.lineWidth = 1.25;
    ctx.beginPath();
    ctx.moveTo(margin, dividerY);
    ctx.lineTo(width - margin, dividerY);
    ctx.stroke();
    ctx.restore();

    const leftWidth = 640;
    const colGap = 56;
    const rightX = margin + leftWidth + colGap;
    const rightWidth = width - margin - rightX;

    let leftY = dividerY + 40;

    // Coordinates & dispatch label
    ctx.save();
    ctx.font = `600 17px ${FONT_MONO}`;
    ctx.fillStyle = palette.accentSecondary;
    ctx.textBaseline = 'top';
    ctx.textAlign = 'left';
    ctx.fillText('39.32° N · SIERRA NEVADA · YEAR IN REVIEW', margin, leftY);
    leftY += 36;

    // Display Name (larger focal presence so small Round 1 thumbnails read crisply)
    const nameLen = splitGraphemes(safeName).length;
    const nameSize = nameLen > 26 ? 58 : nameLen > 16 ? 72 : 88;
    ctx.font = `600 ${nameSize}px ${FONT_DISPLAY}`;
    ctx.fillStyle = palette.ink;
    const nameLines = wrapTextClamped(ctx, safeName, leftWidth, 2);
    const nameLineHeight = Math.round(nameSize * 1.08);
    nameLines.forEach((line, idx) => {
      ctx.fillText(line, margin, leftY + idx * nameLineHeight);
    });
    leftY += nameLines.length * nameLineHeight + 20;

    // Editorial amber accent rule under title
    drawRoundedRect(ctx, margin, leftY, 84, 5, 2.5);
    ctx.fillStyle = palette.accentPrimary;
    ctx.fill();
    leftY += 26;

    // Subtitle
    ctx.font = `400 28px ${FONT_SANS}`;
    ctx.fillStyle = palette.inkMuted;
    const subLines = wrapTextClamped(ctx, safeSubtitle, leftWidth, 3);
    subLines.forEach((line, idx) => {
      ctx.fillText(line, margin, leftY + idx * 40);
    });
    leftY += subLines.length * 40 + 30;

    // Grounded archetype & telemetry stamp chip
    const archetypeInfo = FIELD_CARD_ARCHETYPES.find((a) => a.id === config.archetype);
    const maxBadgeY = height - margin - 134;
    if (archetypeInfo && leftY <= maxBadgeY) {
      const badgeText = `${archetypeInfo.code} · ${archetypeInfo.tagline.toUpperCase()}`;
      ctx.font = `600 16px ${FONT_MONO}`;
      const clampedBadge = clampSingleLine(ctx, badgeText, leftWidth - 40);
      const badgeWidth = Math.min(leftWidth, ctx.measureText(clampedBadge).width + 38);
      const badgeHeight = 44;

      drawRoundedRect(ctx, margin, leftY, badgeWidth, badgeHeight, 12);
      ctx.fillStyle = palette.cardFill;
      ctx.fill();
      ctx.strokeStyle = palette.frameStroke;
      ctx.lineWidth = 1.25;
      ctx.stroke();

      ctx.fillStyle = palette.accentPrimary;
      ctx.textBaseline = 'middle';
      ctx.fillText(clampedBadge, margin + 19, leftY + badgeHeight / 2 + 1);
    }
    ctx.restore();

    // Right column: Key Waypoints
    ctx.save();
    ctx.font = `600 16px ${FONT_MONO}`;
    ctx.fillStyle = palette.accentSecondary;
    ctx.textBaseline = 'top';
    ctx.textAlign = 'left';
    ctx.fillText(
      clampSingleLine(ctx, `FIELD HIGHLIGHTS · ${safeYear}`, rightWidth),
      rightX,
      dividerY + 40
    );
    ctx.restore();

    drawHighlightsList(
      ctx,
      config.highlights,
      rightX,
      dividerY + 72,
      rightWidth,
      height - margin - 68,
      palette,
      true
    );
  }

  drawFooter(ctx, width, height, margin, safeYear, palette);
}

function slugifyFilename(value: string): string {
  const slug = value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 32);
  return slug || 'explorer';
}

export async function downloadFieldCardPng(
  config: FieldCardConfig,
  format: FieldCardFormat = 'portrait'
): Promise<void> {
  if (typeof document === 'undefined') {
    throw new Error('Field Card PNG export is only available in the browser.');
  }

  const canvas = document.createElement('canvas');
  await renderFieldCardToCanvas(canvas, config, format);

  const fileName = `field-log-${slugifyFilename(config.year || '2026')}-${slugifyFilename(config.name)}-${format}.png`;

  const blob = await new Promise<Blob | null>((resolve) => {
    canvas.toBlob((result) => resolve(result), 'image/png', 1);
  });

  const anchor = document.createElement('a');
  anchor.download = fileName;

  if (blob) {
    const objectUrl = URL.createObjectURL(blob);
    anchor.href = objectUrl;
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
    window.setTimeout(() => URL.revokeObjectURL(objectUrl), 1000);
    return;
  }

  // Fallback for environments where toBlob returns null
  anchor.href = canvas.toDataURL('image/png');
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
}
