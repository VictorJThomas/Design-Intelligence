# Design: {{PROJECT}}

Read this before changing any interface. It records this project's decisions. Where it differs from the shared library, this file wins.

## Direction

`{{DIRECTION_ID}}` ({{DIRECTION_NAME}}). Full specification: `di direction {{DIRECTION_ID}}`.

{{PHILOSOPHY}}

## Theme

- Root attributes: `data-direction="{{DIRECTION_ID}}"`, `data-theme="light|dark"`, optional `data-contrast="high"`.
- Themes supported: light, dark, high contrast. Default: system.
- `themeScript()` from `@di/tokens` is inlined in `<head>` to prevent a flash of the wrong theme.

## Typography

Sans {{SANS}}. Display {{DISPLAY}}. Mono {{MONO}}.

{{TYPE_RULES}}

## Colour and surface

{{COLOR_RULES}}
{{SURFACE_RULES}}

Density: {{DENSITY}}

## Motion

{{MOTION_RULES}}

## Components

- Library: `@di/ui`. Check `di component` before building anything.
- Existing project components that take precedence: none recorded.

## Approved patterns

{{PATTERNS}}

## Do not

{{ANTI_PATTERNS}}
- Hardcode a colour, font size or radius. Check with `di lint src`.

## Accessibility

WCAG 2.2 AA. Every control works by keyboard, shows the shared focus ring and has a target of at least 24 by 24 px. Status is never shown by colour alone.

## Project constraints

None recorded. Add framework limits, brand rules and supported browsers here.

## Exceptions

| What | Where | Why | Agreed |
|---|---|---|---|
