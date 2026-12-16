import { RadioGroup as RadioGroupPrimitive } from "radix-ui";
import { useId } from "react";
import type { ComponentProps, MouseEvent, ReactNode } from "react";
import { joinIds, useFieldControl, useFieldLabelId } from "../field/field.tsx";
import { cn } from "../lib/cn.ts";

export interface RadioGroupProps extends ComponentProps<typeof RadioGroupPrimitive.Root> {
  /** Inside a Field, the Field label names the group. Otherwise pass aria-label or aria-labelledby. */
  orientation?: "vertical" | "horizontal";
}

export function RadioGroup({
  orientation = "vertical", className, id, "aria-labelledby": labelledBy, "aria-describedby": describedBy, "aria-invalid": ariaInvalid, ...props
}: RadioGroupProps) {
  const field = useFieldControl();
  const fieldLabelId = useFieldLabelId();
  return (
    <RadioGroupPrimitive.Root
      id={id ?? field.id}
      orientation={orientation}
      aria-labelledby={labelledBy ?? (props["aria-label"] ? undefined : fieldLabelId)}
      aria-describedby={joinIds(describedBy, field["aria-describedby"])}
      aria-invalid={ariaInvalid ?? field["aria-invalid"]}
      aria-required={props.required ? undefined : field["aria-required"]}
      className={cn("flex gap-3", orientation === "vertical" ? "flex-col" : "flex-row flex-wrap gap-x-6", className)}
      {...props}
    />
  );
}

export interface RadioGroupItemProps extends Omit<ComponentProps<typeof RadioGroupPrimitive.Item>, "disabled" | "children"> {
  label: ReactNode;
  description?: ReactNode;
  /** Blocks choosing this option while it stays reachable by keyboard, and explains why. */
  unavailableReason?: string | undefined;
}

export function RadioGroupItem({ label, description, unavailableReason, className, onClick, title, ...props }: RadioGroupItemProps) {
  const uid = useId();
  const labelId = `${uid}-label`;
  const descriptionId = description ? `${uid}-description` : undefined;
  const blocked = Boolean(unavailableReason);
  return (
    <label className={cn("flex cursor-pointer items-start gap-3", blocked && "cursor-not-allowed", className)}>
      <RadioGroupPrimitive.Item
        aria-labelledby={labelId}
        aria-describedby={descriptionId}
        aria-disabled={blocked || undefined}
        aria-description={unavailableReason}
        title={unavailableReason ?? title}
        onClick={(event: MouseEvent<HTMLButtonElement>) => {
          if (blocked) event.preventDefault();
          else onClick?.(event);
        }}
        className={cn(
          "hit-area mt-0.5 grid size-5 shrink-0 cursor-pointer place-items-center rounded-full border border-input-border bg-input-bg",
          "transition-state focus-ring data-[state=checked]:border-accent-interactive aria-disabled:cursor-not-allowed aria-disabled:opacity-55",
        )}
        {...props}
      >
        <RadioGroupPrimitive.Indicator className="size-2.5 rounded-full bg-accent-interactive" />
      </RadioGroupPrimitive.Item>
      <span className="grid gap-0.5">
        <span id={labelId} className={cn("text-body", blocked ? "text-muted" : "text-primary")}>{label}</span>
        {description && <span id={descriptionId} className="text-label text-secondary">{description}</span>}
      </span>
    </label>
  );
}
