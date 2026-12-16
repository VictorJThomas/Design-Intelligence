/**
 * Quick look at any running page, for a person or agent to open and judge.
 *   node tooling/visual-qa/shot.ts <url> <name> [--direction quiet] [--theme light] [--contrast normal] [--width 1440] [--height 900] [--full] [--click css] [--press Tab] [--unseeded]
 * --unseeded leaves the theme alone, to see what a first-time visitor gets.
 * Writes tooling/visual-qa/.output/<name>.png and prints console errors and horizontal overflow.
 */
import { mkdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { parseArgs } from "node:util";
import { chromium } from "@playwright/test";

const { values: o, positionals } = parseArgs({
  allowPositionals: true,
  options: {
    direction: { type: "string", default: "quiet" }, theme: { type: "string", default: "light" }, contrast: { type: "string", default: "normal" },
    width: { type: "string", default: "1440" }, height: { type: "string", default: "900" }, full: { type: "boolean", default: false },
    click: { type: "string" }, press: { type: "string" }, unseeded: { type: "boolean", default: false },
  },
});
const [url, name] = positionals;
if (!url || !name) throw new Error("usage: shot.ts <url> <name>");
const dir = fileURLToPath(new URL("./.output/", import.meta.url));
mkdirSync(dir, { recursive: true });

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: Number(o.width), height: Number(o.height) } });
page.on("console", (m) => { if (m.type() === "error") console.log("console error:", m.text()); });
page.on("pageerror", (e) => console.log("page error:", e.message));
if (!o.unseeded) await page.addInitScript(`localStorage.setItem("di-theme", ${JSON.stringify(JSON.stringify({ direction: o.direction, theme: o.theme, contrast: o.contrast }))})`);
await page.goto(url, { waitUntil: "networkidle" });
await page.evaluate(() => document.fonts.ready);
if (o.click) await page.locator(o.click).first().click();
if (o.press) for (const key of o.press.split(" ")) await page.keyboard.press(key);
await page.waitForTimeout(350);
const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
if (overflow > 0) console.log(`horizontal overflow: ${overflow}px`);
await page.screenshot({ path: `${dir}${name}.png`, fullPage: o.full });
await browser.close();
console.log(`${dir}${name}.png`);
