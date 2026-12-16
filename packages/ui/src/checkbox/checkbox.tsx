import { Check, Minus } from "lucide-react";
import { Checkbox as CheckboxPrimitive } from "radix-ui";
import { useId } from "react";
import type { ComponentProps, MouseEvent, ReactNode } from "react";
import { cn } from "../lib/cn.ts";

export interface CheckboxProps extends Omit<ComponentProps<typeof CheckboxPrimitive.Root>, "disabled" | "children"> {
  /** Visible label. The whole row, including the description, toggles the box. Without it, pass aria-label. */
  label?: ReactNode;
  description?: ReactNode;
  /** Blocks toggling while staying focusable, and explains why. There is no plain disabled prop. */
  unavailableReason?: string | undefined;
}

export function Checkbox({ label, description, unavailableReason, className, onClick, id, title, ...props }: CheckboxProps) {
  const uid = useId();
  const labelId = `${uid}-label`;
  const descriptionId = description ? `${uid}-description` : undefined;
  const blocked = Boolean(unavailableReason);
  const box = (
    <CheckboxPrimitive.Root
      id={id}
      aria-labelledby={label ? labelId : undefined}
      aria-describedby={descriptionId}
      aria-disabled={blocked || undefined}
      aria-description={unavailableReason}
      title={unavailableReason ?? title}
      onClick={(event: MouseEvent<HTMLButtonElement>) => {
        if (blocked) event.preventDefault();
        else onClick?.(event);
      }}
      className={cn(
        "hit-area mt-0.5 flex size-5 shrink-0 cursor-pointer items-center justify-center rounded-mark border border-input-border bg-input-bg text-accent-on-interactive",
        "transition-state focus-ring data-[state=checked]:border-accent-interactive data-[state=checked]:bg-accent-interactive",
        "data-[state=indeterminate]:border-accent-interactive data-[state=indeterminate]:bg-accent-interactive",
        "aria-disabled:cursor-not-allowed aria-disabled:opacity-55",
        !label && className,
      )}
      {...props}
    >
      <CheckboxPrimitive.Indicator>
        {props.checked === "indeterminate" ? <Minus aria-hidden className="size-3.5" /> : <Check aria-hidden className="size-3.5" />}
      </CheckboxPrimitive.Indicator>
    </CheckboxPrimitive.Root>
  );
  if (!label) return box;
  return (
    <label className={cn("flex cursor-pointer items-start gap-3", blocked && "cursor-not-allowed", className)}>
      {box}
      <span className="grid gap-0.5">
        <span id={labelId} className={cn("text-body", blocked ? "text-muted" : "text-primary")}>{label}</span>
        {description && <span id={descriptionId} className="text-label text-secondary">{description}</span>}
      </span>
    </label>
  );
}
