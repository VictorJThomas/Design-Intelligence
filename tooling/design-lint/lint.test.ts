import assert from "node:assert/strict";
import { test } from "node:test";
import { lintText } from "./lint.ts";

const rules = (code: string) => lintText("a.tsx", code).map((v) => v.rule);

test("flags values that bypass tokens", () => {
  assert.deepEqual(rules('<p className="bg-red-500 text-sm rounded-lg p-[13px]" />'), ["palette-class", "default-type", "arbitrary-radius", "off-grid-space"]);
  assert.deepEqual(rules('const c = "#ff0000";'), ["raw-color"]);
  assert.deepEqual(rules('"outline-none dark:bg-canvas text-[15px]"'), ["arbitrary-type", "dark-variant", "focus-removed"]);
});
test("accepts semantic utilities", () => {
  assert.deepEqual(rules('<a href="#main" className="bg-surface text-primary text-body rounded-control p-3 focus-ring max-w-[70ch]" />'), []);
  assert.deepEqual(rules('<a href="#faq">Jump</a>'), []);
});
test("exceptions need a reason", () => {
  assert.deepEqual(rules('// design-lint-allow raw-color: brand asset supplied by the client\nconst c = "#ff0000";'), []);
  assert.deepEqual(rules('// design-lint-allow raw-color\nconst c = "#ff0000";'), ["unexplained-exception"]);
});
