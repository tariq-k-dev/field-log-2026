import type {
  FieldCardArchetype,
  FieldCardConfig,
  FieldCardTheme,
} from './renderFieldCard';

export const CARD_HASH_PREFIX = '#card=';
export const MAX_CARD_HASH_LENGTH = 2048;

const ALLOWED_ARCHETYPES: ReadonlySet<FieldCardArchetype> = new Set([
  'Builder',
  'Explorer',
  'Catalyst',
  'Craftsperson',
]);

const ALLOWED_THEMES: ReadonlySet<FieldCardTheme> = new Set([
  'sierra-night',
  'almanac-paper',
  'aurora-pine',
]);

const MAX_NAME_LEN = 60;
const MAX_SUBTITLE_LEN = 120;
const MAX_HIGHLIGHT_LEN = 120;
const MAX_HIGHLIGHTS = 4;
const MAX_YEAR_LEN = 12;

interface CompactCardPayload {
  n: string;
  s: string;
  a: FieldCardArchetype;
  h: string[];
  t: FieldCardTheme;
  y: string;
}

function stripControlChars(input: string): string {
  // Remove ASCII control chars except standard spaces
  return input.replace(/[\u0000-\u001F\u007F]/g, '').trim();
}

function sliceCodePoints(input: string, maxLength: number): string {
  return Array.from(input).slice(0, maxLength).join('');
}

function clampText(input: string, maxLength: number): string {
  return sliceCodePoints(stripControlChars(input), maxLength);
}

function sanitizeCardConfig(config: FieldCardConfig): FieldCardConfig {
  const archetype: FieldCardArchetype = ALLOWED_ARCHETYPES.has(config.archetype)
    ? config.archetype
    : 'Builder';
  const theme: FieldCardTheme = ALLOWED_THEMES.has(config.theme)
    ? config.theme
    : 'sierra-night';

  const highlights = config.highlights
    .map((item) => clampText(item, MAX_HIGHLIGHT_LEN))
    .filter((item) => item.length > 0)
    .slice(0, MAX_HIGHLIGHTS);

  return {
    name: clampText(config.name, MAX_NAME_LEN) || 'Field Explorer',
    subtitle: clampText(config.subtitle, MAX_SUBTITLE_LEN),
    archetype,
    highlights,
    theme,
    year: clampText(config.year, MAX_YEAR_LEN) || '2026',
  };
}

function bytesToBase64Url(bytes: Uint8Array): string {
  let binary = '';
  for (let i = 0; i < bytes.length; i += 1) {
    binary += String.fromCharCode(bytes[i] ?? 0);
  }
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '');
}

function base64UrlToBytes(encoded: string): Uint8Array | null {
  if (!/^[A-Za-z0-9\-_]+$/.test(encoded)) {
    return null;
  }

  const padded = encoded.replace(/-/g, '+').replace(/_/g, '/');
  const mod = padded.length % 4;
  if (mod === 1) {
    return null;
  }
  const normalized = mod === 0 ? padded : padded + '='.repeat(4 - mod);

  try {
    const binary = atob(normalized);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i += 1) {
      bytes[i] = binary.charCodeAt(i);
    }
    return bytes;
  } catch {
    return null;
  }
}

export function encodeCardToHash(config: FieldCardConfig): string {
  const clean = sanitizeCardConfig(config);
  const payload: CompactCardPayload = {
    n: clean.name,
    s: clean.subtitle,
    a: clean.archetype,
    h: clean.highlights,
    t: clean.theme,
    y: clean.year,
  };

  const json = JSON.stringify(payload);
  const bytes = new TextEncoder().encode(json);
  const encoded = bytesToBase64Url(bytes);
  const hash = `${CARD_HASH_PREFIX}${encoded}`;

  if (hash.length > MAX_CARD_HASH_LENGTH) {
    // Gracefully trim highlights if user somehow exceeded byte budget with multi-byte Unicode
    const trimmedPayload: CompactCardPayload = {
      ...payload,
      h: payload.h.map((item) => sliceCodePoints(item, 64)).slice(0, 3),
    };
    const fallbackBytes = new TextEncoder().encode(JSON.stringify(trimmedPayload));
    return `${CARD_HASH_PREFIX}${bytesToBase64Url(fallbackBytes)}`;
  }

  return hash;
}

export function decodeCardFromHash(hash: string): FieldCardConfig | null {
  if (!hash || hash.length > MAX_CARD_HASH_LENGTH) {
    return null;
  }

  const match = /(?:^|[#&])card=([^&]+)/.exec(hash);
  if (!match?.[1]) {
    return null;
  }

  const rawPayload = match[1].trim();
  if (!rawPayload || rawPayload.length > MAX_CARD_HASH_LENGTH) {
    return null;
  }

  const bytes = base64UrlToBytes(rawPayload);
  if (!bytes) {
    return null;
  }

  let parsed: unknown;
  try {
    const decodedJson = new TextDecoder('utf-8', { fatal: true }).decode(bytes);
    parsed = JSON.parse(decodedJson);
  } catch {
    return null;
  }

  if (typeof parsed !== 'object' || parsed === null || Array.isArray(parsed)) {
    return null;
  }

  const record = parsed as Record<string, unknown>;
  const name = typeof record.n === 'string' ? record.n : '';
  const subtitle = typeof record.s === 'string' ? record.s : '';
  const archetype =
    typeof record.a === 'string' && ALLOWED_ARCHETYPES.has(record.a as FieldCardArchetype)
      ? (record.a as FieldCardArchetype)
      : 'Builder';
  const theme =
    typeof record.t === 'string' && ALLOWED_THEMES.has(record.t as FieldCardTheme)
      ? (record.t as FieldCardTheme)
      : 'sierra-night';
  const year = typeof record.y === 'string' ? record.y : '2026';

  const rawHighlights = Array.isArray(record.h) ? record.h : [];
  const highlights = rawHighlights
    .filter((entry): entry is string => typeof entry === 'string')
    .map((entry) => clampText(entry, MAX_HIGHLIGHT_LEN))
    .filter((entry) => entry.length > 0)
    .slice(0, MAX_HIGHLIGHTS);

  if (!clampText(name, MAX_NAME_LEN) && highlights.length === 0) {
    return null;
  }

  return sanitizeCardConfig({
    name,
    subtitle,
    archetype,
    highlights,
    theme,
    year,
  });
}

export function buildShareUrl(config: FieldCardConfig, baseUrl?: string): string {
  const hash = encodeCardToHash(config);
  if (baseUrl) {
    const cleanBase = baseUrl.split('#')[0] ?? baseUrl;
    return `${cleanBase}${hash}`;
  }
  if (typeof window !== 'undefined') {
    const cleanCurrent = `${window.location.origin}${window.location.pathname}${window.location.search}`;
    return `${cleanCurrent}${hash}`;
  }
  return `https://2026.tariqkhan.dev/${hash}`;
}
