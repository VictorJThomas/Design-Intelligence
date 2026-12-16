/** Every component and pattern folder must be complete, and every contract token must exist. */
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import type { ComponentContract } from "../../packages/schema/src/index.ts";
import { COMPONENT_TOKENS } from "../../packages/tokens/src/component.ts";
import { DIRECTION_TOKENS } from "../../packages/tokens/src/directions.ts";
import { SEMANTIC_COLORS } from "../../packages/tokens/src/semantic.ts";

const root = fileURLToPath(new URL("../../", import.meta.url));
const problems: string[] = [];
const base = DIRECTION_TOKENS.quiet;
const known = new Set<string>([
  ...SEMANTIC_COLORS, ...Object.keys(COMPONENT_TOKENS),
  ...Object.keys(base.radius).map((k) => `radius.${k}`), ...Object.keys(base.size).map((k) => `size.${k}`),
  ...Object.keys(base.motion).map((k) => `motion.${k}`), ...Object.keys(base.type).map((k) => `type.${k}`),
  "elevation.raised", "elevation.overlay", "font.sans", "font.display", "font.mono",
]);

let count = 0;
for (const pkg of ["ui", "patterns"]) {
  const src = join(root, "packages", pkg, "src");
  const barrel = readFileSync(join(src, "index.ts"), "utf8");
  for (const entry of readdirSync(src, { withFileTypes: true })) {
    if (!entry.isDirectory() || entry.name === "lib") continue;
    const { name } = entry;
    count++;
    for (const suffix of [`${name}.tsx`, `${name}.contract.json`, `${name}.stories.tsx`, `${name}.test.tsx`, "index.ts"])
      if (!existsSync(join(src, name, suffix))) problems.push(`${pkg}/${name}: missing ${suffix}`);
    if (!barrel.includes(`./${name}/index.ts`)) problems.push(`${pkg}/${name}: not exported from src/index.ts`);
    const contractPath = join(src, name, `${name}.contract.json`);
    if (!existsSync(contractPath)) continue;
    const contract = JSON.parse(readFileSync(contractPath, "utf8")) as Partial<ComponentContract>;
    if (contract.id !== name) problems.push(`${pkg}/${name}: contract id "${contract.id}" does not match its folder`);
    for (const token of contract.tokens ?? []) if (!known.has(token)) problems.push(`${pkg}/${name}: unknown token "${token}"`);
  }
}
if (problems.length) {
  console.error(`${problems.length} contract problem(s):\n${problems.join("\n")}`);
  process.exit(1);
}
console.log(`contracts ok: ${count} folders complete`);
