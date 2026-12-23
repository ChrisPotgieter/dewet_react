import { useEffect } from "react";
import { useFirestoreDoc } from "./useFirestoreCollection";

export const DEFAULT_ACCENT_COLOR = "#E50914";

const STORAGE_KEY = "uys_accent_color";
const HEX_COLOR_RE = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i;

export type ThemeDoc = {
  accentColor?: string;
};

export function isValidHexColor(value: string | undefined | null): value is string {
  return Boolean(value && HEX_COLOR_RE.test(value.trim()));
}

/** Applies `--accent` on `<html>` immediately and caches it for instant paint on reload. */
export function applyAccentColor(color: string, persistCache = true): void {
  if (typeof document === "undefined" || !isValidHexColor(color)) return;
  const normalized = color.trim();
  document.documentElement.style.setProperty("--accent", normalized);
  if (persistCache) {
    try {
      window.localStorage.setItem(STORAGE_KEY, normalized);
    } catch {
      // Ignore storage quota / privacy mode errors.
    }
  }
}

// Apply any cached accent immediately on module load to avoid a flash before Firestore responds.
if (typeof window !== "undefined") {
  try {
    const cached = window.localStorage.getItem(STORAGE_KEY);
    if (isValidHexColor(cached)) {
      document.documentElement.style.setProperty("--accent", cached);
    }
  } catch {
    // Ignore storage errors.
  }
}

/** Subscribes to `landing/theme` and keeps `--accent` synced live across the site and admin. */
export function useAccentColor(): string {
  const { data } = useFirestoreDoc<ThemeDoc>("landing", "theme");
  const accent = data?.accentColor;
  const color = isValidHexColor(accent) ? accent.trim() : DEFAULT_ACCENT_COLOR;

  useEffect(() => {
    if (isValidHexColor(accent)) {
      applyAccentColor(accent);
    }
  }, [accent]);

  return color;
}
