# @di/ui

Accessible React components styled by `@di/tokens`.

```css
@import "tailwindcss";
@import "@di/tokens/fonts.css";
@import "@di/ui/theme.css";
@source "../node_modules/@di/ui/dist";
```

Without Tailwind, import `@di/tokens/fonts.css` and `@di/ui/styles.css`.

```tsx
import { Button, Field, Input } from "@di/ui";
```

The Tailwind default palette, type scale, radii and shadows are removed on purpose. A class such as `text-sm` or `bg-gray-100` does nothing. Use `text-body`, `bg-surface`.

## For coding agents

Each component and pattern has a contract: when to use it, when not to, props, states, keyboard and tokens. With the Design Intelligence plugin loaded, use the `di:design-intelligence` skill. Otherwise, in a copy of the library, run `node packages/cli/src/di.ts component <id>` or `pattern <id>`.

MIT licensed.
