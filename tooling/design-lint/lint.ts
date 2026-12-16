/**
 * Design lint: finds visual values that bypass the token system.
 *
 *   node tooling/design-lint/lint.ts <dir-or-file>... [--json]
 *
 * Works on any project that uses the tokens, not only this repository.
 * To allow an exception, put a comment on the same line or the line above:
 *   // design-lint-allow <rule>: <reason>
 * An exception without a reason is itself a violation.
 */
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { pathToFileURL } from "node:url";

export interface Violation { file: string; line: number; rule: string; match: string; fix: string }

const PALETTE = "slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose";
const COLOR_UTILITY = "bg|text|border|ring|fill|stroke|outline|from|via|to|shadow|decoration|divide|accent|caret|placeholder";

const RULES: { id: string; pattern: RegExp; fix: string }[] = [
  { id: "raw-color", pattern: /#(?:[0-9a-f]{8}|[0-9a-f]{6}|[0-9a-f]{3,4})\b(?![\w-])|\b(?:rgba?|hsla?|oklch|oklab|lch|lab)\(\s*[\d.]/gi, fix: "Use a semantic token such as bg-surface, text-secondary or var(--border-subtle)." },
  { id: "palette-class", pattern: new RegExp(`\\b(?:${COLOR_UTILITY})-(?:(?:${PALETTE})-\\d{2,3}|black|white)\\b`, "g"), fix: "Tailwind palette classes bypass theming. Use a semantic colour utility." },
  { id: "arbitrary-type", pattern: /\b(?:text|leading|tracking|font)-\[[^\]]*\d[^\]]*\]/g, fix: "Use a type role: text-caption, label, body, reading, title, heading, section, display or hero." },
  { id: "default-type", pattern: /\btext-(?:xs|sm|base|lg|[2-9]?xl)\b/g, fix: "Tailwind's default type scale is not part of this system. Use a type role." },
  { id: "arbitrary-radius", pattern: /\brounded(?:-[a-z]{1,2})?-(?:\[[^\]]+\]|xs|sm|md|lg|[2-4]?xl)(?![\w-])/g, fix: "Use rounded-mark, badge, item, control, card, overlay or full." },
  { id: "off-grid-space", pattern: /\b(?:p|px|py|pt|pr|pb|pl|ps|pe|m|mx|my|mt|mr|mb|ml|gap|gap-x|gap-y|space-x|space-y)-\[\d+(?:\.\d+)?(?:px|rem)\]/g, fix: "Use the numeric 4px scale, for example p-3 for 12px." },
  { id: "dark-variant", pattern: /(?<![\w-])dark:[a-z]/g, fix: "Themes swap token values. A component should not know which theme is active." },
  { id: "crossed-utility", pattern: /\b(?:bg-(?:border|text)|text-(?:bg|border)|border-(?:bg|text))-[a-z]+/g, fix: "This class does not exist, so it renders nothing. The role is already in the prefix: border-subtle, text-muted, bg-surface." },
  { id: "focus-removed", pattern: /\b(?:focus(?:-visible)?:)?outline-(?:none|hidden)\b/g, fix: "Use focus-ring or focus-ring-inset so every control has the same visible focus." },
  { id: "backdrop-blur", pattern: /\bbackdrop-blur(?:-\w+)?\b/g, fix: "Use an opaque surface. Blur behind text harms legibility." },
  { id: "gradient", pattern: /\bbg-(?:linear|radial|conic|gradient)-[\w[(-]+/g, fix: "Decorative gradients need a documented reason." },
];
const ALLOW = /design-lint-allow\s+([\w-]+)(?::\s*(\S.*))?/;

export function lintText(file: string, text: string): Violation[] {
  const lines = text.split(/\r?\n/);
  const found: Violation[] = [];
  lines.forEach((line, index) => {
    const allow = ALLOW.exec(line) ?? ALLOW.exec(lines[index - 1] ?? "");
    if (ALLOW.test(line) && !ALLOW.exec(line)![2]) found.push({ file, line: index + 1, rule: "unexplained-exception", match: line.trim(), fix: "State the reason after the colon." });
    if (/^\s*(?:\/\/|\*|\/\*)/.test(line)) return;
    for (const rule of RULES) {
      if (allow?.[1] === rule.id) continue;
      for (const match of line.matchAll(rule.pattern)) found.push({ file, line: index + 1, rule: rule.id, match: match[0], fix: rule.fix });
    }
  });
  return found;
}

const SKIP = /node_modules|[\\/](?:dist|generated|storybook-static|\.next|\.git)(?:[\\/]|$)/;
export function lintPaths(paths: string[]): { violations: Violation[]; files: number } {
  const files = paths.flatMap((p) =>
    statSync(p).isFile()
      ? [p]
      : readdirSync(p, { recursive: true, withFileTypes: true })
          .filter((e) => e.isFile() && /\.(?:tsx|jsx|css)$/.test(e.name) && !e.name.endsWith(".test.tsx"))
          .map((e) => join(e.parentPath, e.name))
          .filter((f) => !SKIP.test(f)),
  );
  return { violations: files.flatMap((f) => lintText(f.replaceAll("\\", "/"), readFileSync(f, "utf8"))), files: files.length };
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href) {
  const args = process.argv.slice(2);
  const { violations, files } = lintPaths(args.filter((a) => !a.startsWith("--")));
  if (args.includes("--json")) console.log(JSON.stringify(violations, null, 2));
  else {
    for (const v of violations) console.log(`${v.file}:${v.line}  ${v.rule}  ${v.match}\n    ${v.fix}`);
    console.log(violations.length ? `${violations.length} violation(s) in ${files} files` : `design lint ok: ${files} files`);
  }
  process.exit(violations.length ? 1 : 0);
}
