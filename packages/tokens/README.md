# @di/tokens

Design tokens for four directions (`quiet`, `editorial`, `fintech`, `expressive`), each in light, dark and high contrast.

```html
<html data-direction="fintech" data-theme="dark">
```

| Import | Content |
|---|---|
| `@di/tokens/tokens.css` | CSS custom properties |
| `@di/tokens/tailwind.css` | Tailwind 4 theme. Already included by `@di/ui/theme.css` |
| `@di/tokens/fonts.css` | Open-licence fonts |
| `@di/tokens/dtcg/*` | DTCG JSON |

`themeScript()` returns a small script for `<head>` that applies the saved theme before first paint.

## For coding agents

Each component and pattern has a contract: when to use it, when not to, props, states, keyboard and tokens. With the Design Intelligence plugin loaded, use the `di:design-intelligence` skill. Otherwise, in a copy of the library, run `node packages/cli/src/di.ts component <id>` or `pattern <id>`.

MIT licensed.
