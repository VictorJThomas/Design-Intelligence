#!/usr/bin/env node
// Finds the library on this machine and forwards to its CLI. Kept free of logic so the installed plugin never goes stale.
import { spawnSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import { homedir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const cli = "packages/cli/src/di.ts";
const config = join(homedir(), ".design-intelligence.json");
const candidates = [process.env.DESIGN_INTELLIGENCE_HOME];
try {
  candidates.push(JSON.parse(readFileSync(config, "utf8")).home);
} catch {
  // Not linked yet; the remaining candidates may still work.
}
// Set when the plugin is loaded straight from the repository instead of the plugin cache.
candidates.push(resolve(dirname(fileURLToPath(import.meta.url)), "../../.."));

const home = candidates.find((dir) => dir && existsSync(join(dir, cli)));
if (!home) {
  console.error(`Design Intelligence library not found. In the library folder run "pnpm di link", or set DESIGN_INTELLIGENCE_HOME.`);
  process.exit(1);
}
const major = Number(process.versions.node.split(".")[0]);
if (major < 24) {
  console.error(`The library CLI needs Node 24 or later. This is Node ${process.versions.node}.`);
  process.exit(1);
}
process.exit(spawnSync(process.execPath, [join(home, cli), ...process.argv.slice(2)], { stdio: "inherit" }).status ?? 1);
