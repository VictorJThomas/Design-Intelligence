import type { DirectionColors } from "./semantic.ts";

export interface TypeRole { size: string; leading: number; tracking: string; weight: number }
export const TYPE_ROLES = ["caption", "label", "body", "reading", "title", "heading", "section", "display", "hero"] as const;
export type TypeRoleName = (typeof TYPE_ROLES)[number];

export interface DirectionTokens {
  colors: DirectionColors;
  fonts: { sans: string; display: string; mono: string };
  type: Record<TypeRoleName, TypeRole>;
  /** `mark` is for checkboxes (never round, or they read as radios); `item` for menu rows and textareas. */
  radius: { mark: number; badge: number; item: number; control: number; card: number; overlay: number };
  size: { "control-sm": number; "control-md": number; "control-lg": number; row: number; gutter: number; section: number };
  motion: { fast: number; base: number; slow: number };
  elevation: "hairline" | "soft";
}

const role = (size: number | string, leading: number, tracking = "0", weight = 400): TypeRole => ({
  size: typeof size === "number" ? `${size}px` : size, leading, tracking, weight,
});
const fallbackSans = 'ui-sans-serif, system-ui, "Segoe UI", sans-serif';
const fallbackMono = 'ui-monospace, "Cascadia Code", Consolas, monospace';

/** Sizes shared by every direction. Directions tune the top of the scale, where personality lives. */
const uiType = {
  caption: role(12, 1.35, "0.005em"),
  label: role(13, 1.4),
  body: role(14, 1.5),
  reading: role(16, 1.6),
};

export const DIRECTION_TOKENS = {
  quiet: {
    colors: { neutral: "neutral-quiet", accent: "azure", primaryAction: "ink", feature: "neutral-quiet", featureStep: { light: 925, dark: 900 } },
    fonts: { sans: `"Geist Variable", ${fallbackSans}`, display: `"Geist Variable", ${fallbackSans}`, mono: `"Geist Mono Variable", ${fallbackMono}` },
    type: {
      ...uiType, title: role(16, 1.4, "-0.006em", 600), heading: role(20, 1.3, "-0.012em", 600),
      section: role("clamp(24px, 2.4vw, 32px)", 1.2, "-0.02em", 600), display: role("clamp(32px, 4vw, 48px)", 1.06, "-0.028em", 600),
      hero: role("clamp(38px, 5.4vw, 64px)", 1.02, "-0.034em", 600),
    },
    radius: { mark: 4, badge: 5, item: 7, control: 7, card: 10, overlay: 12 },
    size: { "control-sm": 28, "control-md": 32, "control-lg": 40, row: 36, gutter: 16, section: 96 },
    motion: { fast: 90, base: 140, slow: 220 },
    elevation: "hairline",
  },
  editorial: {
    colors: { neutral: "neutral-editorial", accent: "plum", primaryAction: "ink", feature: "plum", featureStep: { light: 800, dark: 850 } },
    fonts: { sans: `"Instrument Sans Variable", ${fallbackSans}`, display: `"Newsreader Variable", "Iowan Old Style", Georgia, serif`, mono: `"Geist Mono Variable", ${fallbackMono}` },
    type: {
      ...uiType, body: role(15, 1.55), reading: role(18, 1.65), title: role(19, 1.35, "-0.005em", 500), heading: role(26, 1.22, "-0.012em", 450),
      section: role("clamp(30px, 3.4vw, 44px)", 1.12, "-0.018em", 420), display: role("clamp(40px, 5.4vw, 68px)", 1.03, "-0.024em", 400),
      hero: role("clamp(46px, 8vw, 108px)", 0.96, "-0.032em", 380),
    },
    radius: { mark: 2, badge: 2, item: 3, control: 3, card: 3, overlay: 6 },
    size: { "control-sm": 30, "control-md": 38, "control-lg": 46, row: 46, gutter: 24, section: 144 },
    motion: { fast: 120, base: 200, slow: 360 },
    elevation: "hairline",
  },
  fintech: {
    colors: { neutral: "neutral-fintech", accent: "petrol", primaryAction: "accent", feature: "petrol", featureStep: { light: 800, dark: 850 } },
    fonts: { sans: `"IBM Plex Sans Variable", ${fallbackSans}`, display: `"IBM Plex Sans Variable", ${fallbackSans}`, mono: `"IBM Plex Mono", ${fallbackMono}` },
    type: {
      ...uiType, title: role(16, 1.4, "0", 600), heading: role(22, 1.28, "-0.008em", 600),
      section: role("clamp(26px, 2.6vw, 34px)", 1.18, "-0.014em", 600), display: role("clamp(32px, 3.8vw, 46px)", 1.1, "-0.02em", 500),
      hero: role("clamp(38px, 5vw, 60px)", 1.05, "-0.026em", 500),
    },
    radius: { mark: 3, badge: 4, item: 5, control: 5, card: 8, overlay: 10 },
    size: { "control-sm": 30, "control-md": 36, "control-lg": 44, row: 40, gutter: 20, section: 104 },
    motion: { fast: 80, base: 120, slow: 180 },
    elevation: "hairline",
  },
  expressive: {
    colors: { neutral: "neutral-expressive", accent: "cobalt", primaryAction: "accent", feature: "citron", featureStep: { light: 300, dark: 300 } },
    fonts: { sans: `"Onest Variable", ${fallbackSans}`, display: `"Bricolage Grotesque Variable", ${fallbackSans}`, mono: `"Geist Mono Variable", ${fallbackMono}` },
    type: {
      ...uiType, body: role(15, 1.5), reading: role(17, 1.55), title: role(19, 1.3, "-0.01em", 650), heading: role(27, 1.15, "-0.02em", 700),
      section: role("clamp(34px, 4.6vw, 56px)", 1.02, "-0.032em", 750), display: role("clamp(44px, 7vw, 88px)", 0.95, "-0.04em", 780),
      hero: role("clamp(54px, 11vw, 148px)", 0.88, "-0.048em", 800),
    },
    radius: { mark: 6, badge: 999, item: 14, control: 999, card: 22, overlay: 26 },
    size: { "control-sm": 34, "control-md": 42, "control-lg": 52, row: 52, gutter: 24, section: 128 },
    motion: { fast: 120, base: 220, slow: 420 },
    elevation: "soft",
  },
} as const satisfies Record<string, DirectionTokens>;

export type DirectionName = keyof typeof DIRECTION_TOKENS;
export const DIRECTION_NAMES = Object.keys(DIRECTION_TOKENS) as DirectionName[];
