/** Whole-app checks that single stories cannot show: theme flash, navigation, the palette and focus order. */
import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test.use({ baseURL: "http://127.0.0.1:6108" });
const saved = (theme: string, direction = "quiet") => `localStorage.setItem("di-theme", '${JSON.stringify({ direction, theme, contrast: "normal" })}')`;

test("the saved theme is applied before the app code runs", async ({ page }) => {
  await page.addInitScript(saved("dark", "editorial"));
  // Without any module script, only the inline head script can have set the attributes.
  await page.route("**/*.js", (route) => route.abort());
  await page.goto("/");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await expect(page.locator("html")).toHaveAttribute("data-direction", "editorial");
});

test("the system colour scheme is used when nothing is saved", async ({ browser }) => {
  const page = await browser.newPage({ colorScheme: "dark", baseURL: "http://127.0.0.1:6108" });
  await page.goto("/");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await page.close();
});

for (const path of ["/", "/references", "/references/linear-home", "/directions", "/directions/fintech", "/components", "/components/button", "/patterns", "/tokens", "/knowledge"]) {
  for (const theme of ["light", "dark"]) {
    test(`page ${path} ${theme}`, async ({ page }) => {
      const errors: string[] = [];
      page.on("pageerror", (e) => errors.push(e.message));
      await page.addInitScript(saved(theme));
      await page.goto(path);
      await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
      const { violations } = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"]).analyze();
      expect.soft(violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(" ")).join(" | ")}`)).toEqual([]);
      await page.setViewportSize({ width: 360, height: 740 });
      expect.soft(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth), "overflow at 360px").toBeLessThanOrEqual(0);
      expect(errors).toEqual([]);
    });
  }
}

test("the palette opens from the keyboard, navigates, and Escape returns focus", async ({ page }) => {
  await page.goto("/");
  const trigger = page.getByRole("button", { name: "Search", exact: true });
  await trigger.focus();
  await page.keyboard.press("Enter");
  const dialog = page.getByRole("dialog", { name: "Search the library" });
  await expect(dialog).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  await expect(trigger).toBeFocused();
  await page.keyboard.press("Control+k");
  await page.keyboard.type("button");
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/\/components\/button$/);
});

test("the first Tab stop skips to the content", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("heading", { level: 1 }).waitFor();
  await page.keyboard.press("Tab");
  await expect(page.locator(":focus")).toHaveAttribute("href", /^#/);
});

test("the playground switches direction and keeps overlays inside its frame", async ({ page }) => {
  await page.goto("/components/dialog");
  const frame = page.frameLocator("iframe");
  await expect(frame.locator("html")).toHaveAttribute("data-direction", "quiet");
  await page.getByRole("combobox", { name: "Direction" }).click();
  await page.getByRole("option", { name: "Fintech" }).click();
  await expect(frame.locator("html")).toHaveAttribute("data-direction", "fintech");
  await expect(page.locator("html")).toHaveAttribute("data-direction", "quiet");
  await frame.getByRole("button").first().click();
  await expect(frame.getByRole("dialog")).toBeVisible();
});

test("no private capture ships in the build", async ({ request }) => {
  const response = await request.get("/captures/linear-home/desktop-light.png");
  expect(response.headers()["content-type"] ?? "").not.toContain("image");
});
