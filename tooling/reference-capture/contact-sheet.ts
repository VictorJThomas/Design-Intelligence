/**
 * Review aid: puts each reference's first capture beside its summary, so a reviewer can compare claim and evidence.
 *   node tooling/reference-capture/contact-sheet.ts
 * Writes tooling/visual-qa/.output/contact-<n>.png. The output shows private captures: never commit or share it.
 */
import { mkdirSync, readFileSync, readdirSync } from "node:fs";
import { chromium } from "@playwright/test";

const dir = "references/entries";
const entries = readdirSync(dir).map((f) => JSON.parse(readFileSync(`${dir}/${f}`, "utf8")) as { id: string; summary: string; evidenceType: string; confidence: string; captures: { path: string }[] });
const out = "tooling/visual-qa/.output";
mkdirSync(out, { recursive: true });
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1500, height: 1000 } });
const escape = (s: string) => s.replace(/[&<]/g, (c) => (c === "&" ? "&amp;" : "&lt;"));
for (let i = 0; i * 12 < entries.length; i++) {
  const cells = entries.slice(i * 12, i * 12 + 12).map((e) => {
    const shot = e.captures[0] ? `<img src="data:image/png;base64,${readFileSync(e.captures[0].path).toString("base64")}">` : "<p>no capture</p>";
    return `<figure>${shot}<figcaption><b>${e.id}</b> (${e.evidenceType}, ${e.confidence}) ${escape(e.summary)}</figcaption></figure>`;
  });
  await page.setContent(`<style>body{display:grid;grid-template-columns:repeat(4,1fr);gap:14px;font:12px/1.35 sans-serif;margin:14px}figure{margin:0}img{width:100%;height:215px;object-fit:cover;object-position:top;border:1px solid #bbb}</style>${cells.join("")}`);
  await page.screenshot({ path: `${out}/contact-${i + 1}.png`, fullPage: true });
}
await browser.close();
