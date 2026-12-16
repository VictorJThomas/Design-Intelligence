/**
 * Layer 3: component tokens. Each aliases a semantic token, never a primitive.
 * Only values that a consumer may want to retune per component belong here.
 */
import type { SemanticColor } from "./semantic.ts";

export const COMPONENT_TOKENS = {
  "button.primary-bg": "action.primary",
  "button.primary-bg-hover": "action.primary-hover",
  "button.primary-bg-active": "action.primary-active",
  "button.primary-text": "action.on-primary",
  "input.bg": "bg.surface",
  "input.border": "border.strong",
  "input.border-invalid": "status.danger",
  "table.header-bg": "bg.surface",
  "table.row-hover": "bg.hover",
  "table.row-selected": "accent.subtle",
  "tooltip.bg": "bg.inverse",
  "tooltip.text": "text.inverse",
  "overlay.bg": "bg.surface-elevated",
} as const satisfies Record<string, SemanticColor>;
