/**
 * Layer 2: semantic tokens. Names state intent; values are aliases to primitives.
 * A theme is nothing more than a different set of aliases.
 */
import type { Ramp, Step } from "./primitives.ts";

export type Alias = { ramp: Ramp; step: Step; alpha?: number };
export type Theme = "light" | "dark";
export type Contrast = "normal" | "high";

export const SEMANTIC_COLORS = [
  "bg.canvas", "bg.surface", "bg.surface-elevated", "bg.sunken", "bg.hover", "bg.active", "bg.selected", "bg.inverse",
  "text.primary", "text.secondary", "text.muted", "text.inverse", "text.accent",
  "border.subtle", "border.default", "border.strong",
  "action.primary", "action.primary-hover", "action.primary-active", "action.on-primary",
  "accent.interactive", "accent.interactive-hover", "accent.on-interactive", "accent.subtle",
  "status.success", "status.success-subtle", "status.success-text",
  "status.warning", "status.warning-subtle", "status.warning-text",
  "status.danger", "status.danger-hover", "status.danger-subtle", "status.danger-text", "status.on-danger",
  "status.info", "status.info-subtle", "status.info-text",
  "focus.ring", "overlay.scrim", "brand.feature", "brand.on-feature",
  "data.1", "data.2", "data.3", "data.4", "data.5", "data.6",
] as const;
export type SemanticColor = (typeof SEMANTIC_COLORS)[number];

export interface DirectionColors {
  neutral: Ramp;
  accent: Ramp;
  /** `ink` makes the primary action the highest-contrast neutral; `accent` fills it with the accent hue. */
  primaryAction: "ink" | "accent";
  /** One large-area brand surface for marketing and empty states. */
  feature: Ramp;
  featureStep: { light: Step; dark: Step };
}

export function semanticColors(d: DirectionColors, theme: Theme, contrast: Contrast): Record<SemanticColor, Alias> {
  const n = (step: Step, alpha?: number): Alias => ({ ramp: d.neutral, step, ...(alpha === undefined ? {} : { alpha }) });
  const a = (step: Step): Alias => ({ ramp: d.accent, step });
  const c = (ramp: Ramp, step: Step): Alias => ({ ramp, step });
  const hc = contrast === "high";
  const ink = d.primaryAction === "ink";
  const feature = d.featureStep[theme];

  if (theme === "light") {
    return {
      "bg.canvas": n(50), "bg.surface": n(0), "bg.surface-elevated": n(0), "bg.sunken": n(100),
      "bg.hover": n(100), "bg.active": n(150), "bg.selected": n(150), "bg.inverse": n(925),
      "text.primary": n(hc ? 1000 : 950), "text.secondary": n(hc ? 875 : 700), "text.muted": n(hc ? 800 : 600),
      "text.inverse": n(50), "text.accent": a(hc ? 800 : 600),
      "border.subtle": n(hc ? 500 : 200), "border.default": n(hc ? 600 : 300), "border.strong": n(hc ? 800 : 500),
      "action.primary": ink ? n(925) : a(hc ? 700 : 600), "action.primary-hover": ink ? n(850) : a(hc ? 800 : 700),
      "action.primary-active": ink ? n(800) : a(800), "action.on-primary": ink ? n(50) : n(0),
      "accent.interactive": a(hc ? 700 : 600), "accent.interactive-hover": a(hc ? 800 : 700),
      "accent.on-interactive": n(0), "accent.subtle": a(100),
      "status.success": c("green", hc ? 700 : 600), "status.success-subtle": c("green", 100), "status.success-text": c("green", hc ? 800 : 700),
      "status.warning": c("amber", hc ? 700 : 500), "status.warning-subtle": c("amber", 100), "status.warning-text": c("amber", hc ? 800 : 700),
      "status.danger": c("red", hc ? 700 : 600), "status.danger-hover": c("red", hc ? 800 : 700), "status.danger-subtle": c("red", 100), "status.danger-text": c("red", hc ? 800 : 700), "status.on-danger": n(0),
      "status.info": c("blue", hc ? 700 : 600), "status.info-subtle": c("blue", 100), "status.info-text": c("blue", hc ? 800 : 700),
      "focus.ring": a(hc ? 700 : 600), "overlay.scrim": n(1000, 0.45),
      "brand.feature": c(d.feature, feature), "brand.on-feature": feature >= 600 ? n(0) : n(950),
      "data.1": a(600), "data.2": c("ochre", 500), "data.3": c("teal", 600), "data.4": c("rose", 500), "data.5": c("violet", 700), "data.6": n(500),
    };
  }
  return {
    "bg.canvas": n(975), "bg.surface": n(950), "bg.surface-elevated": n(925), "bg.sunken": n(1000),
    "bg.hover": n(900), "bg.active": n(875), "bg.selected": n(875), "bg.inverse": n(100),
    "text.primary": n(hc ? 0 : 100), "text.secondary": n(hc ? 200 : 300), "text.muted": n(hc ? 300 : 450),
    "text.inverse": n(950), "text.accent": a(hc ? 300 : 400),
    "border.subtle": n(hc ? 500 : 875), "border.default": n(hc ? 450 : 800), "border.strong": n(hc ? 300 : 500),
    "action.primary": ink ? n(150) : a(hc ? 300 : 400), "action.primary-hover": ink ? n(0) : a(hc ? 200 : 300),
    "action.primary-active": ink ? n(300) : a(hc ? 400 : 450), "action.on-primary": n(1000),
    "accent.interactive": a(hc ? 300 : 400), "accent.interactive-hover": a(hc ? 200 : 300),
    "accent.on-interactive": n(1000), "accent.subtle": a(900),
    "status.success": c("green", hc ? 400 : 450), "status.success-subtle": c("green", 900), "status.success-text": c("green", hc ? 200 : 300),
    "status.warning": c("amber", hc ? 300 : 400), "status.warning-subtle": c("amber", 900), "status.warning-text": c("amber", hc ? 200 : 300),
    "status.danger": c("red", hc ? 300 : 450), "status.danger-hover": c("red", hc ? 200 : 400), "status.danger-subtle": c("red", 900), "status.danger-text": c("red", hc ? 200 : 300), "status.on-danger": n(1000),
    "status.info": c("blue", hc ? 300 : 450), "status.info-subtle": c("blue", 900), "status.info-text": c("blue", hc ? 200 : 300),
    "focus.ring": a(hc ? 200 : 400), "overlay.scrim": n(1000, 0.65),
    "brand.feature": c(d.feature, feature), "brand.on-feature": feature >= 600 ? n(50) : n(1000),
    "data.1": a(400), "data.2": c("ochre", 400), "data.3": c("teal", 450), "data.4": c("rose", 450), "data.5": c("violet", 400), "data.6": n(450),
  };
}

/** Pairs that must hold in every direction, theme and contrast mode. Ratios follow WCAG 2.2 SC 1.4.3 and 1.4.11. */
export const CONTRAST_RULES: { fg: SemanticColor; on: SemanticColor[]; min: number; minHigh: number }[] = [
  { fg: "text.primary", on: ["bg.canvas", "bg.surface", "bg.surface-elevated", "bg.sunken", "bg.hover", "bg.active", "bg.selected", "accent.subtle"], min: 7, minHigh: 10 },
  { fg: "text.secondary", on: ["bg.canvas", "bg.surface", "bg.surface-elevated", "bg.sunken", "bg.hover", "bg.selected", "accent.subtle"], min: 4.5, minHigh: 7 },
  { fg: "text.muted", on: ["bg.canvas", "bg.surface", "bg.surface-elevated", "bg.sunken", "bg.hover", "bg.selected", "accent.subtle"], min: 4.5, minHigh: 7 },
  { fg: "text.accent", on: ["bg.canvas", "bg.surface", "bg.surface-elevated", "accent.subtle"], min: 4.5, minHigh: 7 },
  { fg: "text.inverse", on: ["bg.inverse"], min: 7, minHigh: 10 },
  { fg: "action.on-primary", on: ["action.primary", "action.primary-hover", "action.primary-active"], min: 4.5, minHigh: 7 },
  { fg: "accent.on-interactive", on: ["accent.interactive", "accent.interactive-hover"], min: 4.5, minHigh: 7 },
  { fg: "status.on-danger", on: ["status.danger", "status.danger-hover"], min: 4.5, minHigh: 7 },
  { fg: "status.success-text", on: ["status.success-subtle", "bg.surface", "bg.canvas"], min: 4.5, minHigh: 7 },
  { fg: "status.warning-text", on: ["status.warning-subtle", "bg.surface", "bg.canvas"], min: 4.5, minHigh: 7 },
  { fg: "status.danger-text", on: ["status.danger-subtle", "bg.surface", "bg.canvas"], min: 4.5, minHigh: 7 },
  { fg: "status.info-text", on: ["status.info-subtle", "bg.surface", "bg.canvas"], min: 4.5, minHigh: 7 },
  { fg: "brand.on-feature", on: ["brand.feature"], min: 4.5, minHigh: 7 },
  // Non-text: control boundaries, focus indicators, status dots and chart marks.
  { fg: "border.strong", on: ["bg.canvas", "bg.surface", "bg.surface-elevated"], min: 3, minHigh: 4.5 },
  { fg: "focus.ring", on: ["bg.canvas", "bg.surface", "bg.surface-elevated", "bg.sunken"], min: 3, minHigh: 4.5 },
  { fg: "accent.interactive", on: ["bg.canvas", "bg.surface", "bg.surface-elevated"], min: 3, minHigh: 4.5 },
  ...(["status.success", "status.warning", "status.danger", "status.info", "data.1", "data.2", "data.3", "data.4", "data.5", "data.6"] as const)
    .map((fg) => ({ fg, on: ["bg.surface", "bg.surface-elevated"] as SemanticColor[], min: 3, minHigh: 3 })),
];
