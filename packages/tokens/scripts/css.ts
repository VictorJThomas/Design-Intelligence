import { COMPONENT_TOKENS } from "../src/component.ts";
import { DIRECTION_NAMES, DIRECTION_TOKENS, TYPE_ROLES, type DirectionName } from "../src/directions.ts";
import { EASINGS, WEIGHTS } from "../src/primitives.ts";
import { SEMANTIC_COLORS, semanticColors, type Theme } from "../src/semantic.ts";
import { BANNER } from "./dtcg.ts";
import { css, primitive } from "./resolve.ts";

const varName = (token: string) => `--${token.replaceAll(".", "-")}`;
const block = (selector: string, lines: string[]) => `${selector} {\n${lines.map((l) => `  ${l}`).join("\n")}\n}\n`;

/** Matches both attributes on one element, or either one nested inside the other, so scopes can be mixed on a page. */
function themeSelector(direction: DirectionName, theme: Theme, high: boolean): string {
  const d = `[data-direction="${direction}"]`;
  const t = `[data-theme="${theme}"]`;
  const base = [`${d}${t}`, `${t} ${d}:not([data-theme])`, `${d} ${t}:not([data-direction])`];
  return (high ? base.flatMap((s) => [`[data-contrast="high"]${s}`, `[data-contrast="high"] ${s}`]) : base).join(",\n");
}

function shadows(direction: DirectionName, theme: Theme): string[] {
  const { l, c, h } = primitive(DIRECTION_TOKENS[direction].colors.neutral, 1000);
  const k = (alpha: number) => `oklch(${l} ${c} ${h} / ${alpha})`;
  if (theme === "dark") {
    // Drop shadows vanish on dark surfaces; a top inset highlight and luminance steps carry depth.
    const edge = "inset 0 1px 0 oklch(1 0 0 / 0.05)";
    return [`--elevation-raised: ${edge};`, `--elevation-overlay: ${edge}, 0 12px 32px ${k(0.6)};`];
  }
  return DIRECTION_TOKENS[direction].elevation === "soft"
    ? [`--elevation-raised: 0 1px 2px ${k(0.05)}, 0 8px 24px ${k(0.06)};`, `--elevation-overlay: 0 2px 6px ${k(0.06)}, 0 24px 56px ${k(0.18)};`]
    : [`--elevation-raised: 0 1px 2px ${k(0.04)};`, `--elevation-overlay: 0 1px 2px ${k(0.06)}, 0 12px 32px ${k(0.14)};`];
}

export function tokensCss(): string {
  const out = [`/* ${BANNER} */\n`];
  for (const direction of DIRECTION_NAMES) {
    const t = DIRECTION_TOKENS[direction];
    out.push(block(`${direction === "quiet" ? ":root,\n" : ""}[data-direction="${direction}"]`, [
      `--font-family-sans: ${t.fonts.sans};`,
      `--font-family-display: ${t.fonts.display};`,
      `--font-family-mono: ${t.fonts.mono};`,
      ...TYPE_ROLES.flatMap((name) => {
        const r = t.type[name];
        return [`--type-${name}-size: ${r.size};`, `--type-${name}-leading: ${r.leading};`, `--type-${name}-tracking: ${r.tracking};`, `--type-${name}-weight: ${r.weight};`];
      }),
      ...Object.entries(t.radius).map(([k, v]) => `--corner-${k}: ${v}px;`),
      ...Object.entries(t.size).map(([k, v]) => `--size-${k}: ${v}px;`),
      ...Object.entries(t.motion).map(([k, v]) => `--motion-${k}: ${v}ms;`),
    ]));
  }
  for (const high of [false, true])
    for (const direction of DIRECTION_NAMES)
      for (const theme of ["light", "dark"] as const) {
        const colors = semanticColors(DIRECTION_TOKENS[direction].colors, theme, high ? "high" : "normal");
        const fallback = direction === "quiet" && theme === "light" && !high ? ":root,\n" : "";
        out.push(block(fallback + themeSelector(direction, theme, high), [
          `color-scheme: ${theme};`,
          ...SEMANTIC_COLORS.map((token) => `${varName(token)}: ${css(colors[token])};`),
          ...shadows(direction, theme),
        ]));
      }
  // Component tokens are re-declared in every scope so they resolve against that scope's semantic layer.
  out.push(block(":root,\n[data-direction],\n[data-theme]", Object.entries(COMPONENT_TOKENS).map(([k, v]) => `${varName(k)}: var(${varName(v)});`)));
  out.push("@media (prefers-reduced-motion: reduce) {\n  :root,\n  [data-direction] {\n    --motion-fast: 0ms;\n    --motion-base: 0ms;\n    --motion-slow: 0ms;\n  }\n}\n");
  return out.join("\n");
}

export function tailwindCss(): string {
  const utility: Record<string, string> = {};
  const background = { "bg.canvas": "canvas", "bg.surface": "surface", "bg.surface-elevated": "elevated", "bg.sunken": "sunken", "bg.hover": "hover", "bg.active": "active", "bg.selected": "selected", "bg.inverse": "inverse", "overlay.scrim": "scrim" };
  for (const [token, name] of Object.entries(background)) utility[`--background-color-${name}`] = token;
  for (const name of ["primary", "secondary", "muted", "inverse", "accent"]) utility[`--text-color-${name}`] = `text.${name}`;
  for (const name of ["subtle", "default", "strong"]) utility[`--border-color-${name}`] = `border.${name}`;
  for (const token of SEMANTIC_COLORS.filter((s) => /^(action|accent|status|focus|brand|data)\./.test(s))) utility[`--color-${token.replaceAll(".", "-")}`] = token;
  for (const token of Object.keys(COMPONENT_TOKENS)) utility[`--color-${token.replaceAll(".", "-")}`] = token;

  return `/* ${BANNER} */
/* Tailwind's default palette, type scale, radii and shadows are removed on purpose:
   a class such as bg-red-500 or text-sm does not exist, so it cannot leak in. */
@theme {
  --color-*: initial;
  --text-*: initial;
  --radius-*: initial;
  --shadow-*: initial;
  --font-*: initial;
  --ease-*: initial;
  --tracking-*: initial;
  --leading-*: initial;
}
@theme inline {
  --color-transparent: transparent;
  --color-current: currentColor;
${Object.entries(utility).map(([k, token]) => `  ${k}: var(${varName(token)});`).join("\n")}
  --font-sans: var(--font-family-sans);
  --font-display: var(--font-family-display);
  --font-mono: var(--font-family-mono);
${TYPE_ROLES.map((n) => `  --text-${n}: var(--type-${n}-size);\n  --text-${n}--line-height: var(--type-${n}-leading);\n  --text-${n}--letter-spacing: var(--type-${n}-tracking);\n  --text-${n}--font-weight: var(--type-${n}-weight);`).join("\n")}
${Object.entries(WEIGHTS).map(([k, v]) => `  --font-weight-${k}: ${v};`).join("\n")}
${["mark", "badge", "item", "control", "card", "overlay"].map((r) => `  --radius-${r}: var(--corner-${r});`).join("\n")}
  --radius-full: 9999px;
${["control-sm", "control-md", "control-lg", "row", "gutter", "section"].map((s) => `  --spacing-${s}: var(--size-${s});`).join("\n")}
  --shadow-raised: var(--elevation-raised);
  --shadow-overlay: var(--elevation-overlay);
${Object.entries(EASINGS).map(([k, v]) => `  --ease-${k}: cubic-bezier(${v.join(", ")});`).join("\n")}
}

@layer base {
  :root,
  [data-direction],
  [data-theme] {
    color: var(--text-primary);
    background-color: var(--bg-canvas);
    font-family: var(--font-family-sans);
  }
  :root {
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    text-rendering: optimizeLegibility;
  }
  body,
  [data-direction] {
    font-size: var(--type-body-size);
    line-height: var(--type-body-leading);
  }
  *,
  ::before,
  ::after {
    border-color: var(--border-subtle);
  }
  h1,
  h2,
  h3 {
    text-wrap: balance;
  }
  ::selection {
    background-color: var(--accent-subtle);
    color: var(--text-primary);
  }
}

/* The one focus treatment. A 2px gap keeps the ring visible on accent-filled controls;
   a real outline survives Windows High Contrast, where box-shadow is dropped. */
@utility focus-ring {
  outline: 2px solid transparent;
  &:focus-visible {
    outline: 2px solid var(--focus-ring);
    outline-offset: 2px;
  }
}
/* For controls inside clipped containers, where an outer ring would be cut off. */
@utility focus-ring-inset {
  outline: 2px solid transparent;
  &:focus-visible {
    outline: 2px solid var(--focus-ring);
    outline-offset: -2px;
  }
}
/* State changes animate colour only: nothing that shifts layout. */
@utility transition-state {
  transition-property: color, background-color, border-color, box-shadow, opacity;
  transition-duration: var(--motion-fast);
  transition-timing-function: cubic-bezier(${EASINGS.standard.join(", ")});
}
/* Extends the pointer target to 24px (WCAG 2.5.8) without changing the visual size. */
@utility hit-area {
  position: relative;
  &::after {
    content: "";
    position: absolute;
    inset: 50% auto auto 50%;
    width: max(100%, 24px);
    height: max(100%, 24px);
    translate: -50% -50%;
  }
}
`;
}
