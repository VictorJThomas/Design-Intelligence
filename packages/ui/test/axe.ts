import axe from "axe-core";

/** Structural accessibility check. Contrast needs real rendering, so tokens:check and the Playwright suite cover it. */
export async function expectAccessible(node: Element = document.body): Promise<void> {
  const { violations } = await axe.run(node, { rules: { "color-contrast": { enabled: false }, region: { enabled: false } } });
  expect(violations.map((v) => `${v.id}: ${v.help} -> ${v.nodes.map((n) => n.html).join(" | ")}`)).toEqual([]);
}
