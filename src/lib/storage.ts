export type ThemeMode = 'dark' | 'light';
export type LensMode = 'story' | 'blueprint';
export type TrailStamps = Record<string, boolean>;

export const STORAGE_KEYS = {
  theme: 'fieldlog2026:theme',
  lens: 'fieldlog2026:lens',
  stamps: 'fieldlog2026:stamps',
} as const;

function safeGetItem(key: string): string | null {
  if (typeof window === 'undefined') {
    return null;
  }
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

function safeSetItem(key: string, value: string): boolean {
  if (typeof window === 'undefined') {
    return false;
  }
  try {
    window.localStorage.setItem(key, value);
    return true;
  } catch {
    return false;
  }
}

export function getStoredTheme(): ThemeMode {
  const value = safeGetItem(STORAGE_KEYS.theme);
  return value === 'light' || value === 'dark' ? value : 'dark';
}

export function applyThemeToDocument(theme: ThemeMode): void {
  if (typeof document === 'undefined') {
    return;
  }
  document.documentElement.setAttribute('data-theme', theme);
  const metaTheme = document.querySelector('meta[name="theme-color"]');
  if (metaTheme) {
    metaTheme.setAttribute('content', theme === 'light' ? '#F7F4EC' : '#0B1220');
  }
}

export function setStoredTheme(theme: ThemeMode): void {
  safeSetItem(STORAGE_KEYS.theme, theme);
  applyThemeToDocument(theme);
}

export function getStoredLens(): LensMode {
  const value = safeGetItem(STORAGE_KEYS.lens);
  return value === 'story' || value === 'blueprint' ? value : 'story';
}

export function setStoredLens(lens: LensMode): void {
  safeSetItem(STORAGE_KEYS.lens, lens);
}

export function getStoredStamps(): TrailStamps {
  const raw = safeGetItem(STORAGE_KEYS.stamps);
  if (!raw) {
    return {};
  }
  try {
    const parsed: unknown = JSON.parse(raw);
    if (typeof parsed !== 'object' || parsed === null || Array.isArray(parsed)) {
      return {};
    }
    const clean: TrailStamps = {};
    for (const [key, val] of Object.entries(parsed as Record<string, unknown>)) {
      if (typeof val === 'boolean' && key.length <= 64) {
        clean[key] = val;
      }
    }
    return clean;
  } catch {
    return {};
  }
}

export function setStoredStamps(stamps: TrailStamps): void {
  try {
    safeSetItem(STORAGE_KEYS.stamps, JSON.stringify(stamps));
  } catch {
    // Ignore serialization or storage quota errors gracefully
  }
}

export function toggleStoredStamp(
  current: TrailStamps,
  milestoneId: string
): TrailStamps {
  const next: TrailStamps = {
    ...current,
    [milestoneId]: !current[milestoneId],
  };
  setStoredStamps(next);
  return next;
}
