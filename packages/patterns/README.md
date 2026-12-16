# @di/patterns

Whole product patterns (data view, dashboard, settings, review queue and more) built from `@di/ui`.

Set up `@di/ui` first, then let Tailwind see these files:

```css
@source "../node_modules/@di/patterns/dist";
```

```tsx
import { AppShell, DataView } from "@di/patterns";
```

## For coding agents

Each component and pattern has a contract: when to use it, when not to, props, states, keyboard and tokens. With the Design Intelligence plugin loaded, use the `di:design-intelligence` skill. Otherwise, in a copy of the library, run `node packages/cli/src/di.ts component <id>` or `pattern <id>`.

MIT licensed.
