/**
 * Captures a public page as private research evidence.
 *
 *   node tooling/reference-capture/capture.ts --id linear-home --url https://linear.app/ \
 *     [--viewports desktop,mobile] [--schemes light,dark] [--full] [--state default] \
 *     [--wait 2500] [--scroll 0] [--click "css"] [--hover "css"] [--press "Control+k"] \
 *     [--measure "h1;button;body"]
 *
 * Writes PNGs to references/captures/<id>/ (gitignored) plus capture.json, whose
 * `captures` and `measured` arrays paste directly into a reference entry.
 *
 * It loads pages as an ordinary visitor. If a site answers with a bot check or an
 * error, that is recorded as a limitation: there is no workaround here on purpose.
 */
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { parseArgs } from "node:util";
import { chromium } from "@playwright/test";

const { values: args } = parseArgs({
  options: {
    id: { type: "string" },
    url: { type: "string" },
    viewports: { type: "string", default: "desktop,mobile" },
    schemes: { type: "string", default: "light" },
    full: { type: "boolean", default: false },
    state: { type: "string", default: "default" },
    wait: { type: "string", default: "2500" },
    scroll: { type: "string", default: "0" },
    click: { type: "string" },
    hover: { type: "string" },
    press: { type: "string" },
    measure: { type: "string", default: "body;h1;h2;p;nav a;button" },
  },
});
if (!args.id || !args.url) throw new Error("--id and --url are required");

const VIEWPORTS: Record<string, { width: number; height: number }> = {
  desktop: { width: 1440, height: 900 },
  tablet: { width: 834, height: 1112 },
  mobile: { width: 390, height: 844 },
};
const PROPERTIES = [
  "font-family", "font-size", "font-weight", "line-height", "letter-spacing", "color", "background-color",
  "border-radius", "border", "box-shadow", "padding", "height", "transition-duration",
];
const CHALLENGE = /just a moment|verify you are human|attention required|access denied|are you a robot|captcha/i;

const root = fileURLToPath(new URL("../../", import.meta.url));
const dir = join(root, "references/captures", args.id);
mkdirSync(dir, { recursive: true });
const recordPath = join(dir, "capture.json");

interface CaptureLog {
  id: string;
  url: string;
  captures: { path: string; [key: string]: unknown }[];
  measured: { target: string; property: string; value: string }[];
  failures: string[];
}
const log: CaptureLog = existsSync(recordPath)
  ? (JSON.parse(readFileSync(recordPath, "utf8")) as CaptureLog)
  : { id: args.id, url: args.url, captures: [], measured: [], failures: [] };

const browser = await chromium.launch();
try {
  for (const scheme of args.schemes.split(",") as ("light" | "dark")[]) {
    for (const name of args.viewports.split(",")) {
      const viewport = VIEWPORTS[name];
      if (!viewport) throw new Error(`unknown viewport ${name}`);
      const label = `${name}-${scheme}-${args.state}`;
      const page = await browser.newPage({ viewport, colorScheme: scheme, isMobile: name === "mobile", hasTouch: name === "mobile" });
      try {
        const response = await page.goto(args.url, { waitUntil: "domcontentloaded", timeout: 45_000 });
        await page.waitForTimeout(Number(args.wait));
        const status = response?.status() ?? 0;
        const title = await page.title();
        if (status >= 400 || CHALLENGE.test(title)) throw new Error(`HTTP ${status}, title "${title}"`);

        if (Number(args.scroll)) await page.mouse.wheel(0, Number(args.scroll)).then(() => page.waitForTimeout(1200));
        if (args.hover) await page.locator(args.hover).first().hover({ timeout: 8000 });
        if (args.click) await page.locator(args.click).first().click({ timeout: 8000 });
        if (args.press) await page.keyboard.press(args.press);
        if (args.hover || args.click || args.press) await page.waitForTimeout(900);

        const file = join(dir, `${label}.png`);
        const buffer = await page.screenshot({ path: file, fullPage: args.full });
        const path = `references/captures/${args.id}/${label}.png`;
        log.captures = log.captures.filter((c) => c.path !== path);
        log.captures.push({
          path, viewport, fullPage: args.full, colorScheme: scheme, state: args.state,
          capturedAt: new Date().toISOString(), sha256: createHash("sha256").update(buffer).digest("hex"),
        });

        if (name === "desktop" && args.state === "default") {
          const measured = await page.evaluate(
            ({ targets, properties }) =>
              targets.flatMap((target) => {
                const el = [...document.querySelectorAll<HTMLElement>(target)].find((e) => e.offsetWidth > 0 && e.offsetHeight > 0);
                if (!el) return [];
                const style = getComputedStyle(el);
                return properties.map((property) => ({ target, property, value: style.getPropertyValue(property) }));
              }),
            { targets: args.measure.split(";"), properties: PROPERTIES },
          );
          const noise = new Set(["", "none", "normal", "0px", "0s", "rgba(0, 0, 0, 0)", "auto"]);
          log.measured.push(
            ...measured
              .filter((m) => !noise.has(m.value) && !m.value.startsWith("0px none"))
              .map((m) => ({ ...m, target: scheme === "dark" ? `${m.target} (dark)` : m.target })),
          );
        }
        console.log(`ok   ${label}  "${title}"  ${page.url()}`);
      } catch (error) {
        const message = `${label}: ${error instanceof Error ? error.message.split("\n")[0] : String(error)}`;
        log.failures.push(message);
        console.log(`FAIL ${message}`);
      } finally {
        await page.close();
      }
    }
  }
} finally {
  await browser.close();
}
writeFileSync(recordPath, `${JSON.stringify(log, null, 2)}\n`);
