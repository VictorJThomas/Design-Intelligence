import type { DirectionName } from "./directions.ts";

export type ThemePreference = "system" | "light" | "dark";
export type ContrastPreference = "system" | "normal" | "high";
export interface ThemeState { direction: DirectionName; theme: ThemePreference; contrast: ContrastPreference }

export const THEME_STORAGE_KEY = "di-theme";

/** Reads stored state and system preferences, then sets the root attributes. Serialised into the page, so it must be self-contained. */
function applyTheme(key: string, defaults: ThemeState): void {
  let state = defaults;
  try {
    state = { ...defaults, ...(JSON.parse(localStorage.getItem(key) ?? "{}") as Partial<ThemeState>) };
  } catch {
    // Storage blocked or corrupted: the defaults still give a correct first paint.
  }
  const prefers = (query: string) => matchMedia(query).matches;
  const dark = state.theme === "system" ? prefers("(prefers-color-scheme: dark)") : state.theme === "dark";
  const high = state.contrast === "system" ? prefers("(prefers-contrast: more)") : state.contrast === "high";
  const root = document.documentElement;
  root.dataset.direction = state.direction;
  root.dataset.theme = dark ? "dark" : "light";
  if (high) root.dataset.contrast = "high";
  else delete root.dataset.contrast;
}

const DEFAULTS: ThemeState = { direction: "quiet", theme: "system", contrast: "system" };

/**
 * Inline this in <head> before any stylesheet, so the first frame already has the right theme:
 * `<script dangerouslySetInnerHTML={{ __html: themeScript({ direction: "fintech" }) }} />`
 */
export function themeScript(defaults: Partial<ThemeState> = {}): string {
  return `(${applyTheme.toString()})(${JSON.stringify(THEME_STORAGE_KEY)},${JSON.stringify({ ...DEFAULTS, ...defaults })})`;
}

export function getThemeState(defaults: Partial<ThemeState> = {}): ThemeState {
  try {
    return { ...DEFAULTS, ...defaults, ...(JSON.parse(localStorage.getItem(THEME_STORAGE_KEY) ?? "{}") as Partial<ThemeState>) };
  } catch {
    return { ...DEFAULTS, ...defaults };
  }
}

export function setThemeState(next: Partial<ThemeState>, defaults: Partial<ThemeState> = {}): ThemeState {
  const state = { ...getThemeState(defaults), ...next };
  try {
    localStorage.setItem(THEME_STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Not persisted; still applied below for this page view.
  }
  applyTheme(THEME_STORAGE_KEY, state);
  return state;
}

/** Re-applies when the OS preference changes. Returns an unsubscribe function. */
export function watchSystemTheme(defaults: Partial<ThemeState> = {}): () => void {
  const queries = ["(prefers-color-scheme: dark)", "(prefers-contrast: more)"].map((q) => matchMedia(q));
  const update = () => applyTheme(THEME_STORAGE_KEY, { ...DEFAULTS, ...defaults });
  for (const q of queries) q.addEventListener("change", update);
  return () => { for (const q of queries) q.removeEventListener("change", update); };
}
