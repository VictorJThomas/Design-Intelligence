/** Verifies contrast in every direction x theme x contrast mode, and that generated files are current. */
import { DIRECTION_NAMES, DIRECTION_TOKENS } from "../src/directions.ts";
import { CONTRAST_RULES, semanticColors } from "../src/semantic.ts";
import { generate, stale } from "./generate.ts";
import { contrast } from "./resolve.ts";

const failures: string[] = [];
let checked = 0;
let tightest = { label: "", margin: Infinity };
for (const direction of DIRECTION_NAMES)
  for (const theme of ["light", "dark"] as const)
    for (const mode of ["normal", "high"] as const) {
      const colors = semanticColors(DIRECTION_TOKENS[direction].colors, theme, mode);
      for (const rule of CONTRAST_RULES)
        for (const on of rule.on) {
          const ratio = contrast(colors[rule.fg], colors[on]);
          const min = mode === "high" ? rule.minHigh : rule.min;
          const label = `${direction}/${theme}/${mode}: ${rule.fg} on ${on} = ${ratio.toFixed(2)} (needs ${min})`;
          checked++;
          if (ratio < min) failures.push(label);
          else if (ratio - min < tightest.margin) tightest = { label, margin: ratio - min };
        }
    }
const outdated = stale(generate());
if (outdated.length) failures.push(`stale generated files, run pnpm tokens:build: ${outdated.join(", ")}`);
if (failures.length) {
  console.error(`${failures.length} token failure(s):\n${failures.join("\n")}`);
  process.exit(1);
}
console.log(`tokens ok: ${checked} contrast pairs across 16 themes. Tightest: ${tightest.label}`);
