/**
 * Runs layout examples in a real browser at several widths.
 *
 *   node tooling/layout-lab/check.ts [--browser chromium|firefox|webkit] [--shots] [file.html ...]
 *
 * Default files: knowledge/layout-composition/examples/*.html. Each file defines
 * window.checks = (width) => [{ name, pass, detail }]. A file fails on a failing or missing
 * check, a console or page error, or horizontal page overflow. --shots writes PNGs to
 * test-results/layout-lab/. Exit code 1 on any failure.
 */
import { mkdirSync, readdirSync } from "node:fs";
import { basename, join, resolve } from "node:path";
import { pathToFileURL, fileURLToPath } from "node:url";
import { parseArgs } from "node:util";
import { chromium, firefox, webkit } from "@playwright/test";

// pnpm passes a literal "--" before forwarded flags; drop a leading one so flags still parse.
const argv = process.argv.slice(2);
if (argv[0] === "--") argv.shift();
const { values: args, positionals } = parseArgs({
  args: argv,
  options: { browser: { type: "string", default: "chromium" }, shots: { type: "boolean", default: false } },
  allowPositionals: true,
});
const launchers = { chromium, firefox, webkit } as const;
const launcher = launchers[args.browser as keyof typeof launchers];
if (!launcher) throw new Error(`--browser must be chromium, firefox or webkit, got ${args.browser}`);

const WIDTHS = [320, 390, 768, 1024, 1440, 1920];
const root = fileURLToPath(new URL("../../", import.meta.url));
const examples = join(root, "knowledge/layout-composition/examples");
const files = positionals.length
  ? positionals.map((f) => resolve(f))
  : readdirSync(examples).filter((f) => f.endsWith(".html")).sort().map((f) => join(examples, f));
if (!files.length) {
  console.log("no example files found");
  process.exit(0);
}
const shots = join(root, "test-results/layout-lab");
if (args.shots) mkdirSync(shots, { recursive: true });

type Check = { name: string; pass: boolean; detail?: string };
const browser = await launcher.launch();
let failed = 0;
try {
  for (const file of files) {
    const name = basename(file);
    const failures: string[] = [];
    for (const width of WIDTHS) {
      const page = await browser.newPage({ viewport: { width, height: 900 } });
      const note = (msg: string) => failures.push(`${name} @${width}: ${msg}`);
      page.on("console", (m) => m.type() === "error" && note(`console error: ${m.text()}`));
      page.on("pageerror", (e) => note(`page error: ${e.message}`));
      try {
        await page.goto(pathToFileURL(file).href);
        const result = await page.evaluate((w) => {
          const fn = (window as unknown as { checks?: (w: number) => Check[] }).checks;
          const d = document.documentElement;
          return { checks: typeof fn === "function" ? fn(w) : null, scroll: d.scrollWidth, client: d.clientWidth };
        }, width);
        if (!Array.isArray(result.checks) || !result.checks.length) note("window.checks is missing or returned no checks");
        else for (const c of result.checks) if (!c.pass) note(`FAIL ${c.name}${c.detail ? `: ${c.detail}` : ""}`);
        if (result.scroll > result.client) note(`horizontal overflow, scrollWidth ${result.scroll} > clientWidth ${result.client}`);
        if (args.shots) await page.screenshot({ path: join(shots, `${name.replace(/\.html$/, "")}-${width}.png`) });
      } catch (error) {
        note(`error: ${error instanceof Error ? error.message.split("\n")[0] : String(error)}`);
      } finally {
        await page.close();
      }
    }
    if (failures.length) failed++;
    console.log(`${failures.length ? "FAIL" : "ok  "} ${name}`);
    for (const f of failures) console.log(`     ${f}`);
  }
} finally {
  await browser.close();
}
console.log(`\n${files.length - failed}/${files.length} files passed (${args.browser})`);
process.exit(failed ? 1 : 0);
