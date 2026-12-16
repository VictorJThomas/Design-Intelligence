/**
 * Contact sheet of baselines, so a person or agent can judge many states at once.
 *   node tooling/visual-qa/sheet.ts <name> <substring> [columns]
 */
import { readFileSync, readdirSync } from "node:fs";
import { chromium } from "@playwright/test";

const [name, filter = "", columns = "4"] = process.argv.slice(2);
const dir = `tooling/visual-qa/baselines/${process.platform}`;
const files = readdirSync(dir).filter((f) => new RegExp(filter).test(f));
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1800, height: 1000 } });
await page.setContent(`<style>body{display:grid;grid-template-columns:repeat(${columns},1fr);align-items:start;gap:12px;font:11px sans-serif;margin:12px;background:#777;color:#fff}figure{margin:0}img{width:100%;display:block}</style>${files.map((f) => `<figure>${f.replace(".png", "")}<img src="data:image/png;base64,${readFileSync(`${dir}/${f}`).toString("base64")}"></figure>`).join("")}`);
await page.screenshot({ path: `tooling/visual-qa/.output/sheet-${name}.png`, fullPage: true });
await browser.close();
console.log(`${files.length} images: tooling/visual-qa/.output/sheet-${name}.png`);
