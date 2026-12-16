import { DIRECTION_TOKENS, LIGHTNESS, SEMANTIC_COLORS, semanticColors, TYPE_ROLES, type DirectionName } from "@di/tokens";
import { useEffect, useState } from "react";
import { Page } from "../parts/bits.tsx";

const groups = Object.groupBy(SEMANTIC_COLORS, (t) => t.split(".")[0]!);

/** Follows the root attributes, so the aliases shown always match the theme on screen. */
function useRootTheme() {
  const read = () => {
    const { direction = "quiet", theme = "light", contrast } = document.documentElement.dataset;
    return { direction: direction as DirectionName, theme: theme as "light" | "dark", contrast: contrast === "high" ? "high" as const : "normal" as const };
  };
  const [state, setState] = useState(read);
  useEffect(() => {
    const observer = new MutationObserver(() => setState(read()));
    observer.observe(document.documentElement, { attributes: true });
    return () => observer.disconnect();
  }, []);
  return state;
}

export default function TokensPage() {
  const { direction, theme, contrast } = useRootTheme();
  const aliases = semanticColors(DIRECTION_TOKENS[direction].colors, theme, contrast);
  const type = DIRECTION_TOKENS[direction].type;
  return (
    <Page title="Tokens" intro="Values shown are for the appearance selected in the top bar. Components read the names; only the values change.">
      <h2 className="text-heading">Colour</h2>
      <div className="mt-4 grid gap-x-12 gap-y-8 lg:grid-cols-2">
        {Object.entries(groups).map(([group, tokens]) => (
          <section key={group}>
            <h3 className="pb-2 text-label text-muted">{group}</h3>
            <ul>
              {tokens?.map((token) => (
                <li key={token} className="flex items-center gap-3 border-t border-subtle py-2">
                  <span aria-hidden className="size-7 shrink-0 rounded-mark border border-default" style={{ backgroundColor: `var(--${token.replaceAll(".", "-")})` }} />
                  <span className="min-w-0 flex-1 truncate font-mono text-label">{token}</span>
                  <span className="text-label tabular-nums text-muted">{aliases[token].ramp} {aliases[token].step}, L {LIGHTNESS[aliases[token].step]}</span>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
      <h2 className="mt-14 text-heading">Type</h2>
      <ul className="mt-4">
        {TYPE_ROLES.toReversed().map((role) => (
          <li key={role} className="border-t border-subtle py-4">
            <p className="mb-1 text-label text-muted">text-{role}, {type[role].size}, {type[role].leading}, {type[role].tracking}, {type[role].weight}</p>
            <p className="truncate" style={{
              fontFamily: ["section", "display", "hero"].includes(role) ? "var(--font-family-display)" : undefined,
              fontSize: `var(--type-${role}-size)`, lineHeight: `max(1.15, var(--type-${role}-leading))`, letterSpacing: `var(--type-${role}-tracking)`, fontWeight: `var(--type-${role}-weight)`,
            }}>Balance due 4,208.50</p>
          </li>
        ))}
      </ul>
    </Page>
  );
}
