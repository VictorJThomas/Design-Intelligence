/**
 * Every story is checked for accessibility, runtime errors and horizontal overflow.
 * Screenshots: every story in quiet light, plus each component's and pattern's first story in every look.
 */
import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { DIRECTIONS, isPattern, openStory, stories, type Look } from "./stories.ts";

const firsts = [...new Map(stories.toReversed().map((s) => [s.title, s])).values()].toReversed();
const LOOKS: Look[] = [
  ...DIRECTIONS.flatMap((direction) => ["light", "dark"].map((theme) => ({ direction, theme }))),
  { direction: "quiet", theme: "light", contrast: "high" },
  { direction: "quiet", theme: "dark", contrast: "high" },
];
const nameOf = (l: Look) => [l.direction, l.theme, l.contrast].filter(Boolean).join("-");

async function violations(page: import("@playwright/test").Page) {
  const { violations: found } = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
    // A story is a fragment, not a page with a language or title of its own.
    .disableRules(["document-title", "html-has-lang"])
    .analyze();
  return found.map((v) => `${v.id}: ${v.nodes.map((n) => `${n.target.join(" ")} ${n.any[0]?.message ?? ""}`).join(" | ")}`);
}

for (const story of stories) {
  test(`story ${story.id}`, async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("console", (m) => { if (m.type() === "error") errors.push(m.text()); });
    await page.setViewportSize({ width: isPattern(story) ? 1280 : 720, height: isPattern(story) ? 800 : 480 });
    await openStory(page, story.id);
    expect.soft(await violations(page)).toEqual([]);
    await expect.soft(page).toHaveScreenshot(`${story.id}.png`);

    await page.setViewportSize({ width: 360, height: 740 });
    expect.soft(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth), "horizontal overflow at 360px").toBeLessThanOrEqual(0);
    if (isPattern(story)) await expect.soft(page).toHaveScreenshot(`${story.id}--mobile.png`);
    expect(errors).toEqual([]);
  });
}

for (const story of firsts) {
  for (const look of LOOKS) {
    test(`look ${story.id} ${nameOf(look)}`, async ({ page }) => {
      await page.setViewportSize({ width: isPattern(story) ? 1280 : 720, height: isPattern(story) ? 800 : 480 });
      await openStory(page, story.id, look);
      expect.soft(await violations(page)).toEqual([]);
      await expect(page).toHaveScreenshot(`${story.id}--${nameOf(look)}.png`);
    });
  }
}
