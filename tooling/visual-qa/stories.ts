import { existsSync, readFileSync } from "node:fs";
import type { Page } from "@playwright/test";

export interface Story { id: string; title: string; name: string; type: string }
export interface Look { direction?: string; theme?: string; contrast?: string }

const index = new URL("../../apps/storybook/storybook-static/index.json", import.meta.url);
/** Playwright loads this file before it starts the servers, so the list is read from disk. */
export const stories: Story[] = existsSync(index)
  ? Object.values((JSON.parse(readFileSync(index, "utf8")) as { entries: Record<string, Story> }).entries).filter((s) => s.type === "story")
  : [];
if (!stories.length) throw new Error("No Storybook build found. Run: pnpm build");

export const DIRECTIONS = ["quiet", "editorial", "fintech", "expressive"];
export const isPattern = (s: Story) => s.title.startsWith("Patterns/");

/** a11y.manual stops Storybook's own axe run, which would collide with ours. */
export async function openStory(page: Page, id: string, { direction = "quiet", theme = "light", contrast = "normal" }: Look = {}) {
  // Stories show relative dates, so the clock is fixed. Timers still run.
  await page.clock.setFixedTime("2026-12-16T10:00:00Z");
  await page.goto(`/iframe.html?id=${id}&viewMode=story&globals=direction:${direction};theme:${theme};contrast:${contrast};a11y.manual:!true`);
  // Overlays mount outside #storybook-root, so wait for Storybook's own rendered flag.
  await page.waitForFunction(() => document.body.classList.contains("sb-show-main") && Boolean(document.querySelector("#storybook-root")?.hasChildNodes() || document.querySelector("[role=dialog], [role=alertdialog]")));
  await page.evaluate(() => document.fonts.ready);
}
