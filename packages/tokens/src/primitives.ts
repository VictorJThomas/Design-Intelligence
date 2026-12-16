/**
 * Layer 1: primitives. Raw, context-free values. Nothing outside this package
 * may reference them; components see semantic tokens only.
 */

/**
 * OKLCH lightness per step, shared by every ramp so a step number means the same
 * perceived lightness in any hue. Steps are dense at both ends because surfaces
 * live there: 0-200 for light themes, 875-1000 for dark.
 */
export const LIGHTNESS = {
  0: 0.998, 50: 0.984, 100: 0.966, 150: 0.944, 200: 0.914, 300: 0.86, 400: 0.755, 450: 0.69, 500: 0.62,
  600: 0.52, 700: 0.43, 800: 0.34, 850: 0.305, 875: 0.27, 900: 0.238, 925: 0.205, 950: 0.175, 975: 0.145, 1000: 0.115,
} as const;
export type Step = keyof typeof LIGHTNESS;
export const STEPS = Object.keys(LIGHTNESS).map(Number) as Step[];

/** `vivid` hues (yellow-greens) hold high chroma at high lightness, so they skip the light-end falloff. */
export interface Hue { hue: number; chroma: number; kind: "neutral" | "color" | "vivid" }

/** Chroma falls away toward white and black, where high chroma is out of gamut or reads as tint. */
export function chromaAt({ chroma, kind }: Hue, step: Step): number {
  const l = LIGHTNESS[step];
  // The same chroma reads as a far stronger tint near white than in the dark steps.
  if (kind === "neutral") return l > 0.9 ? chroma * 0.4 : chroma;
  if (kind === "vivid" && l > 0.62) return l > 0.9 ? chroma * 0.35 : chroma;
  const falloff = l > 0.62 ? (1 - l) / 0.38 : l < 0.4 ? 0.28 + (0.72 * (l - 0.1)) / 0.3 : 1;
  return chroma * Math.max(0.07, falloff);
}

export const RAMPS = {
  // One neutral and one accent per direction.
  "neutral-quiet": { hue: 255, chroma: 0.004, kind: "neutral" },
  "neutral-editorial": { hue: 85, chroma: 0.008, kind: "neutral" },
  "neutral-fintech": { hue: 245, chroma: 0.009, kind: "neutral" },
  "neutral-expressive": { hue: 285, chroma: 0.006, kind: "neutral" },
  azure: { hue: 252, chroma: 0.17, kind: "color" },
  plum: { hue: 352, chroma: 0.135, kind: "color" },
  petrol: { hue: 228, chroma: 0.105, kind: "color" },
  cobalt: { hue: 265, chroma: 0.235, kind: "color" },
  citron: { hue: 119, chroma: 0.19, kind: "vivid" },
  // Status hues are shared, so red means the same thing in every product.
  green: { hue: 152, chroma: 0.145, kind: "color" },
  amber: { hue: 75, chroma: 0.15, kind: "color" },
  red: { hue: 26, chroma: 0.195, kind: "color" },
  blue: { hue: 245, chroma: 0.14, kind: "color" },
  // Categorical chart hues.
  teal: { hue: 190, chroma: 0.11, kind: "color" },
  violet: { hue: 300, chroma: 0.16, kind: "color" },
  ochre: { hue: 65, chroma: 0.13, kind: "color" },
  rose: { hue: 5, chroma: 0.16, kind: "color" },
} as const satisfies Record<string, Hue>;
export type Ramp = keyof typeof RAMPS;

/** 4px base. Mirrors Tailwind's numeric scale, so `p-3` is 12px. */
export const SPACING = [0, 2, 4, 6, 8, 10, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96, 120, 160] as const;

export const BREAKPOINTS = { sm: 640, md: 768, lg: 1024, xl: 1280, "2xl": 1536 } as const;
export const WEIGHTS = { regular: 400, medium: 500, semibold: 600, bold: 700 } as const;
export const EASINGS = {
  standard: [0.2, 0, 0, 1],
  enter: [0, 0, 0.2, 1],
  exit: [0.4, 0, 1, 1],
} as const;
