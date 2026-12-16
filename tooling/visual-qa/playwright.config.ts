import { defineConfig } from "@playwright/test";

/**
 * Runs against static builds, so a result never depends on a dev server's state.
 * Build first: pnpm build
 */
export default defineConfig({
  testDir: ".",
  outputDir: "./.output/results",
  // Baselines differ per operating system because font rasterisation does.
  snapshotPathTemplate: "{testDir}/baselines/{platform}/{arg}{ext}",
  fullyParallel: true,
  // Each worker is a browser. Three keeps a laptop usable.
  workers: process.env.CI ? 2 : 3,
  forbidOnly: Boolean(process.env.CI),
  reporter: [["list"], ["html", { open: "never", outputFolder: "./.output/report" }]],
  expect: { toHaveScreenshot: { maxDiffPixelRatio: 0.002, animations: "disabled" } },
  use: { baseURL: "http://127.0.0.1:6107", contextOptions: { reducedMotion: "reduce" }, locale: "en-GB", timezoneId: "UTC" },
  webServer: [
    { command: "node serve.ts ../../apps/storybook/storybook-static 6107", port: 6107, reuseExistingServer: !process.env.CI },
    { command: "node serve.ts ../../apps/studio/dist 6108 --spa", port: 6108, reuseExistingServer: !process.env.CI },
  ],
});
