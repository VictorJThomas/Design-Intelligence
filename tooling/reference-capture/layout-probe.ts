/**
 * Captures a public page at several widths and measures how it is laid out.
 *
 *   node tooling/reference-capture/layout-probe.ts --id linear-docs --url https://linear.app/docs \
 *     [--widths 390,834,1440,1920] [--height 900] [--state default] [--wait 2500] [--full] [--click "css"]
 *
 * Writes references/captures/<id>/layout-<state>-<width>.png (gitignored) and layout.json:
 * `captures` in the ReferenceEntry shape, `pages` (one measurement per state and width) and
 * `css` (counts from the CSS actually delivered). Measurements are computed styles at one
 * viewport: they show the result, not what the author wrote.
 *
 * Loads pages as an ordinary visitor. On a bot check, login wall or error the failure is
 * recorded and nothing else is tried.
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
    widths: { type: "string", default: "390,834,1440,1920" },
    height: { type: "string", default: "900" },
    state: { type: "string", default: "default" },
    wait: { type: "string", default: "2500" },
    full: { type: "boolean", default: false },
    click: { type: "string" },
  },
});
if (!args.id || !args.url) throw new Error("--id and --url are required");

const CHALLENGE = /just a moment|verify you are human|attention required|access denied|are you a robot|captcha/i;
const LOGIN_WALL = /\/(log-?in|sign-?in|auth|sso)\b/i;

const root = fileURLToPath(new URL("../../", import.meta.url));
const dir = join(root, "references/captures", args.id);
mkdirSync(dir, { recursive: true });
const recordPath = join(dir, "layout.json");

interface Log {
  id: string;
  url: string;
  captures: { path: string; [key: string]: unknown }[];
  pages: Record<string, unknown>;
  css: Record<string, unknown>;
  failures: string[];
}
const log: Log = existsSync(recordPath)
  ? (JSON.parse(readFileSync(recordPath, "utf8")) as Log)
  : { id: args.id, url: args.url, captures: [], pages: {}, css: {}, failures: [] };

function countCss(css: string) {
  const n = (re: RegExp) => css.match(re)?.length ?? 0;
  const media: Record<string, number> = {};
  for (const m of css.matchAll(/@media([^{]+)\{/g)) {
    for (const c of m[1]!.matchAll(/\(\s*(?:(?:min|max)-width\s*:\s*[^)]+|width\s*[<>]=?\s*[^)]+|[^()]*[<>]=?\s*width[^)]*)\)/g)) {
      const key = c[0].replace(/\s+/g, " ");
      media[key] = (media[key] ?? 0) + 1;
    }
  }
  return {
    cssBytes: css.length,
    "display:grid": n(/display\s*:\s*(?:inline-)?grid/g), "display:flex": n(/display\s*:\s*(?:inline-)?flex/g),
    subgrid: n(/subgrid/g), "@container": n(/@container/g), "auto-fit": n(/auto-fit/g), "auto-fill": n(/auto-fill/g),
    "minmax(": n(/minmax\(/g), "clamp(": n(/clamp\(/g), dvh: n(/\d(?:\.\d+)?dvh\b/g), svh: n(/\d(?:\.\d+)?svh\b/g),
    lvh: n(/\d(?:\.\d+)?lvh\b/g), ":has(": n(/:has\(/g),
    mediaWidth: Object.fromEntries(Object.entries(media).sort((a, b) => b[1] - a[1])),
  };
}

/** Runs in the page. Plain JS semantics only; it is serialised by Playwright. */
function measure() {
  const vw = document.documentElement.clientWidth;
  const r = (b: DOMRect) => [Math.round(b.x), Math.round(b.y + scrollY), Math.round(b.width), Math.round(b.height)];
  const visible = (e: Element) => {
    const b = e.getBoundingClientRect();
    if (b.width < 1 || b.height < 1) return false;
    const s = getComputedStyle(e);
    return s.visibility !== "hidden" && s.display !== "none";
  };
  const sel = (e: Element) => {
    const tag = e.tagName.toLowerCase();
    if (e.id && e.id.length < 30) return `${tag}#${e.id}`;
    const cls = [...e.classList].filter((c) => c.length < 28).slice(0, 2).join(".");
    if (cls) return `${tag}.${cls}`;
    const role = e.getAttribute("role");
    return role ? `${tag}[role=${role}]` : e.parentElement ? `${e.parentElement.tagName.toLowerCase()}>${tag}` : tag;
  };
  const trunc = (v: string) => (v.length > 200 ? `${v.slice(0, 200)}...` : v);
  const all = [...document.querySelectorAll("*")].slice(0, 25_000).filter(visible);
  const styles = new Map(all.map((e) => [e, getComputedStyle(e)]));

  const display: Record<string, number> = {};
  for (const s of styles.values()) display[s.display] = (display[s.display] ?? 0) + 1;

  const html = getComputedStyle(document.documentElement);
  const body = getComputedStyle(document.body);
  const hidden = [html.overflowX, body.overflowX].some((v) => v === "hidden" || v === "clip");
  const sw = document.documentElement.scrollWidth;
  const pastEdge = all
    .filter((e) => {
      const b = e.getBoundingClientRect();
      return (b.right > vw + 1 || b.left < -1) && styles.get(e)!.position !== "fixed";
    })
    .slice(0, 10)
    .map((e) => ({ selector: sel(e), rect: r(e.getBoundingClientRect()) }));

  const regionSel = "header,nav,main,aside,footer,[role=banner],[role=navigation],[role=main],[role=complementary],[role=contentinfo]";
  const regions = all.filter((e) => e.matches(regionSel)).slice(0, 30).map((e) => {
    const s = styles.get(e)!;
    return { selector: sel(e), rect: r(e.getBoundingClientRect()), display: s.display, position: s.position, overflow: `${s.overflowX}/${s.overflowY}` };
  });

  const containers = all
    .filter((e) => /grid|flex/.test(styles.get(e)!.display))
    .map((e) => ({ e, b: e.getBoundingClientRect() }))
    .sort((a, b) => b.b.width * b.b.height - a.b.width * a.b.height)
    .slice(0, 40)
    .map(({ e, b }) => {
      const s = styles.get(e)!;
      const isGrid = s.display.includes("grid");
      return {
        selector: sel(e), rect: r(b), display: s.display, children: e.children.length, gap: s.gap,
        ...(isGrid
          ? { columns: trunc(s.gridTemplateColumns), rows: trunc(s.gridTemplateRows), areas: trunc(s.gridTemplateAreas) }
          : { direction: s.flexDirection, wrap: s.flexWrap }),
        justify: s.justifyContent, align: s.alignItems, containerType: s.containerType, maxWidth: s.maxWidth,
      };
    });

  const main = document.querySelector("main,[role=main]") ?? document.body;
  const edges: Record<number, number> = {};
  for (const e of main.querySelectorAll("h1,h2,h3,h4,h5,h6,p,td,th,input,button,textarea,select")) {
    if (!styles.has(e)) continue;
    const x = Math.round(e.getBoundingClientRect().x);
    edges[x] = (edges[x] ?? 0) + 1;
  }
  const leftEdges = Object.entries(edges).sort((a, b) => b[1] - a[1]).slice(0, 12).map(([x, count]) => ({ x: Number(x), count }));

  const canvas = document.createElement("canvas").getContext("2d")!;
  const paragraphs = [...document.querySelectorAll("p")]
    .filter((e) => styles.has(e))
    .sort((a, b) => (b.textContent?.length ?? 0) - (a.textContent?.length ?? 0))
    .slice(0, 10)
    .map((e) => {
      const s = styles.get(e)!;
      canvas.font = `${s.fontStyle} ${s.fontWeight} ${s.fontSize} ${s.fontFamily}`;
      const alphabet = "abcdefghijklmnopqrstuvwxyz";
      const width = e.getBoundingClientRect().width - parseFloat(s.paddingLeft) - parseFloat(s.paddingRight);
      return { selector: sel(e), widthPx: Math.round(width), fontSize: s.fontSize, charsPerLine: Math.round(width / (canvas.measureText(alphabet).width / 26)), textLength: e.textContent?.length ?? 0 };
    });

  const pinned = all
    .filter((e) => /sticky|fixed/.test(styles.get(e)!.position))
    .slice(0, 15)
    .map((e) => ({ selector: sel(e), rect: r(e.getBoundingClientRect()), position: styles.get(e)!.position }));

  return {
    page: { clientWidth: vw, scrollWidth: sw, scrollsHorizontally: sw > vw && !hidden, overflowXHidden: hidden, visibleElementsPastViewport: pastEdge },
    display, regions, containers, leftEdges, paragraphs, pinned,
  };
}

const widths = args.widths.split(",").map(Number);
const browser = await chromium.launch();
try {
  let cssDone = false;
  for (const width of widths) {
    const label = `layout-${args.state}-${width}`;
    const viewport = { width, height: Number(args.height) };
    const page = await browser.newPage({ viewport, colorScheme: "light", isMobile: width < 600, hasTouch: width < 600 });
    const sheets: Promise<string>[] = [];
    if (!cssDone) {
      page.on("response", (res) => {
        if (res.request().resourceType() === "stylesheet") sheets.push(res.text().catch(() => ""));
      });
    }
    try {
      const response = await page.goto(args.url, { waitUntil: "domcontentloaded", timeout: 45_000 });
      await page.waitForTimeout(Number(args.wait));
      const status = response?.status() ?? 0;
      const title = await page.title();
      if (status >= 400 || CHALLENGE.test(title)) throw new Error(`HTTP ${status}, title "${title}"`);
      if (LOGIN_WALL.test(new URL(page.url()).pathname) && !LOGIN_WALL.test(new URL(args.url).pathname)) throw new Error(`login wall: ${page.url()}`);
      if (args.click) {
        await page.locator(args.click).first().click({ timeout: 8000 });
        await page.waitForTimeout(900);
      }

      const file = join(dir, `${label}.png`);
      const buffer = await page.screenshot({ path: file, fullPage: args.full });
      const path = `references/captures/${args.id}/${label}.png`;
      log.captures = log.captures.filter((c) => c.path !== path);
      log.captures.push({
        path, viewport, fullPage: args.full, colorScheme: "light", state: args.state,
        capturedAt: new Date().toISOString(), sha256: createHash("sha256").update(buffer).digest("hex"),
      });

      const data = await page.evaluate(measure);
      log.pages[`${args.state}-${width}`] = data;

      if (!cssDone) {
        cssDone = true;
        const inline = await page.evaluate(() => [...document.querySelectorAll("style")].map((s) => s.textContent ?? "").join("\n"));
        log.css = { state: args.state, width, ...countCss([inline, ...(await Promise.all(sheets))].join("\n")) };
      }
      console.log(summary(width, title, page.url(), data));
    } catch (error) {
      const message = `${label}: ${error instanceof Error ? error.message.split("\n")[0] : String(error)}`;
      if (!log.failures.includes(message)) log.failures.push(message);
      console.log(`FAIL ${message}`);
    } finally {
      await page.close();
    }
  }
} finally {
  await browser.close();
}
writeFileSync(recordPath, `${JSON.stringify(log, null, 2)}\n`);
if (log.css.cssBytes !== undefined) {
  const { state: _s, width: _w, mediaWidth, ...counts } = log.css as { mediaWidth: Record<string, number> };
  console.log(`\nCSS delivered: ${Object.entries(counts).map(([k, v]) => `${k} ${v}`).join(", ")}`);
  console.log(`@media widths: ${Object.entries(mediaWidth).slice(0, 12).map(([k, v]) => `${k} x${v}`).join("; ") || "none"}`);
}
console.log(`\nwrote references/captures/${args.id}/layout.json`);

function summary(width: number, title: string, url: string, d: ReturnType<typeof measure>): string {
  const lines = [`\n== ${width}px "${title}" ${url}`];
  const p = d.page;
  lines.push(`page: client ${p.clientWidth}, scroll ${p.scrollWidth}, h-scroll ${p.scrollsHorizontally}${p.overflowXHidden ? " (overflow-x hidden on html/body)" : ""}`);
  if (p.visibleElementsPastViewport.length)
    lines.push(`past viewport: ${p.visibleElementsPastViewport.slice(0, 5).map((e) => `${e.selector} [${e.rect}]`).join("; ")}`);
  lines.push(`display: ${Object.entries(d.display).sort((a, b) => b[1] - a[1]).slice(0, 8).map(([k, v]) => `${k} ${v}`).join(", ")}`);
  lines.push(`regions: ${d.regions.slice(0, 8).map((e) => `${e.selector} [${e.rect}] ${e.display}/${e.position}`).join("; ") || "none"}`);
  lines.push("top containers (selector [x,y,w,h] display, tracks/direction, gap, children):");
  for (const c of d.containers.slice(0, 10)) {
    const shape = "columns" in c ? `cols ${c.columns}` : `${c.direction}${c.wrap === "nowrap" ? "" : " " + c.wrap}`;
    lines.push(`  ${c.selector} [${c.rect}] ${c.display} ${shape.slice(0, 70)} gap ${c.gap} n=${c.children}`);
  }
  lines.push(`left edges: ${d.leftEdges.map((e) => `${e.x}px x${e.count}`).join(", ") || "none"}`);
  lines.push(`paragraphs: ${d.paragraphs.slice(0, 4).map((e) => `${e.widthPx}px ~${e.charsPerLine}ch`).join(", ") || "none"}`);
  lines.push(`sticky/fixed: ${d.pinned.slice(0, 5).map((e) => `${e.selector} ${e.position} [${e.rect}]`).join("; ") || "none"}`);
  return lines.join("\n");
}
