import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { DIRECTION_NAMES } from "../src/directions.ts";
import { dtcgComponent, dtcgDirection, dtcgPrimitives, dtcgSemantic, type Json } from "./dtcg.ts";
import { tailwindCss, tokensCss } from "./css.ts";

const outDir = fileURLToPath(new URL("../generated/", import.meta.url));
type Files = Record<string, string>;

export function generate(): Files {
  const json = (tree: Json) => `${JSON.stringify(tree, null, 2)}\n`;
  const files: Files = {
    "tokens.css": tokensCss(),
    "tailwind.css": tailwindCss(),
    "dtcg/primitives.json": json(dtcgPrimitives()),
    "dtcg/component.json": json(dtcgComponent()),
  };
  for (const direction of DIRECTION_NAMES) {
    files[`dtcg/${direction}.base.json`] = json(dtcgDirection(direction));
    for (const theme of ["light", "dark"] as const)
      for (const contrast of ["normal", "high"] as const)
        files[`dtcg/${direction}.${theme}${contrast === "high" ? ".high-contrast" : ""}.json`] = json(dtcgSemantic(direction, theme, contrast));
  }
  return files;
}
export function write(files: Files): void {
  for (const [name, content] of Object.entries(files)) {
    mkdirSync(dirname(join(outDir, name)), { recursive: true });
    writeFileSync(join(outDir, name), content);
  }
}
export function stale(files: Files): string[] {
  return Object.entries(files)
    .filter(([name, content]) => !existsSync(join(outDir, name)) || readFileSync(join(outDir, name), "utf8").replaceAll("\r\n", "\n") !== content)
    .map(([name]) => name);
}
