# Design: Design Intelligence studio and Storybook

Read this before changing any interface. It records this project's decisions. Where it differs from the shared library, this file wins.

## Direction

`quiet` (Quiet Product). Full specification: `di direction quiet`.

The user's work is the interface; everything else steps back. Each element has an attention budget, and navigation, toolbars and dividers get the smallest share. Hierarchy comes from grey value and weight at one text size, so a dense screen stays calm. What this gives up: it has little brand presence, and it looks unfinished if any state is missing, because there is no decoration to hide behind.

## Theme

- Root attributes: `data-direction="quiet"`, `data-theme="light|dark"`, optional `data-contrast="high"`.
- Themes supported: light, dark, high contrast. Default: system.
- `themeScript()` from `@di/tokens` is inlined in `<head>` to prevent a flash of the wrong theme.

## Typography

Sans Geist Variable. Display Geist Variable. Mono Geist Mono Variable.

- Use 14px body and 13px label for almost everything. Step from text-primary to text-secondary to text-muted before adding a size.
- Negative tracking starts at 16px and tightens with size, to -0.034em at hero. Body text stays at 0.
- Use mono for identifiers, code and keyboard hints only.
- Use tabular-nums wherever figures align or update.

## Colour and surface

- The primary button is ink, not the accent: the highest-contrast object on the page needs no hue.
- Status colour appears as a small dot, icon or badge, never as a large fill.
- Chrome shares the canvas colour. Content panels are one step lighter.
- Try spacing first, then a divider, and a box last.
- Do not nest a card inside a card.

Density: Compact. 32px controls and 36px rows.

## Motion

- Animate colour and opacity. Content never moves on hover.
- Keyboard-triggered actions such as opening the palette feel instant: keep to the fast duration.

## Components

- Library: `@di/ui`. Check `di component` before building anything.
- Existing project components that take precedence: none recorded.

## Approved patterns

- app-shell
- command-palette
- data-table
- detail-panel
- filters
- settings

## Do not

- Coloured tiles behind icons
- A row of identical metric cards as the default home
- Grey text below 4.5:1 in the name of calm
- Hiding an action until hover with no other way to reach it
- Dark theme as the only theme
- Hardcode a colour, font size or radius. Check with `di lint src`.

## Accessibility

WCAG 2.2 AA. Every control works by keyboard, shows the shared focus ring and has a target of at least 24 by 24 px. Status is never shown by colour alone.

## Project constraints

None recorded. Add framework limits, brand rules and supported browsers here.

## Exceptions

| What | Where | Why | Agreed |
|---|---|---|---|
