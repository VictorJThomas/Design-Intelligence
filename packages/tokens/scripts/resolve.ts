import { clampChroma, formatHex, wcagContrast, type Oklch } from "culori";
import { chromaAt, LIGHTNESS, RAMPS, type Ramp, type Step } from "../src/primitives.ts";
import type { Alias } from "../src/semantic.ts";

/** Final, in-gamut colour for a step. sRGB is the floor every screen can show. */
export function primitive(ramp: Ramp, step: Step): { l: number; c: number; h: number; hex: string } {
  const spec = RAMPS[ramp];
  const raw: Oklch = { mode: "oklch", l: LIGHTNESS[step], c: chromaAt(spec, step), h: spec.hue };
  const fit = clampChroma(raw, "oklch", "rgb") as Oklch;
  const round = (n: number) => Number(n.toFixed(4));
  return { l: round(fit.l), c: round(fit.c), h: spec.hue, hex: formatHex(fit) };
}
export function css({ ramp, step, alpha }: Alias): string {
  const { l, c, h } = primitive(ramp, step);
  return `oklch(${l} ${c} ${h}${alpha === undefined ? "" : ` / ${alpha}`})`;
}
export const contrast = (a: Alias, b: Alias) => wcagContrast(primitive(a.ramp, a.step).hex, primitive(b.ramp, b.step).hex);
