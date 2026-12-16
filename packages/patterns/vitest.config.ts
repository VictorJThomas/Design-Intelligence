import { defineConfig } from "vitest/config";

export default defineConfig({
  // One worker: this repo is developed on a memory-constrained machine.
  test: { environment: "jsdom", globals: true, setupFiles: ["../ui/test/setup.ts"], css: false, maxWorkers: 1 },
});
