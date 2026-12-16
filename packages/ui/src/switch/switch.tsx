import { LoaderCircle } from "lucide-react";
import { Switch as SwitchPrimitive } from "radix-ui";
import { useId } from "react";
import type { ComponentProps, MouseEvent, ReactNode } from "react";
import { cn } from "../lib/cn.ts";

export interface SwitchProps extends Omit<ComponentProps<typeof SwitchPrimitive.Root>, "disabled" | "children"> {
  /** Visible label. The whole row toggles the switch. Without it, pass aria-label. */
  label?: ReactNode;
  description?: ReactNode;
  /** The change is being saved. Blocks further toggling and sets aria-busy. */
  pending?: boolean;
  unavailableReason?: string | undefined;
}

export function Switch({ label, description, pending = false, unavailableReason, className, onClick, id, title, ...props }: SwitchProps) {
  const uid = useId();
  const labelId = `${uid}-label`;
  const descriptionId = description ? `${uid}-description` : undefined;
  const blocked = pending || Boolean(unavailableReason);
  const control = (
    <SwitchPrimitive.Root
      id={id}
      aria-labelledby={label ? labelId : undefined}
      aria-describedby={descriptionId}
      aria-disabled={blocked || undefined}
      aria-busy={pending || undefined}
      aria-description={unavailableReason}
      title={unavailableReason ?? title}
      onClick={(event: MouseEvent<HTMLButtonElement>) => {
        if (blocked) event.preventDefault();
        else onClick?.(event);
      }}
      className={cn(
        "hit-area flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full border border-input-border bg-sunken px-0.5",
        "transition-state focus-ring data-[state=checked]:border-accent-interactive data-[state=checked]:bg-accent-interactive",
        "aria-disabled:cursor-not-allowed aria-disabled:opacity-55",
        !label && className,
      )}
      {...props}
    >
      <SwitchPrimitive.Thumb
        className={cn(
          "grid size-4 place-items-center rounded-full bg-input-border text-secondary transition-transform motion-reduce:transition-none",
          "data-[state=checked]:translate-x-5 data-[state=checked]:bg-accent-on-interactive",
        )}
      >
        {pending && <LoaderCircle aria-hidden className="size-3 animate-spin motion-reduce:animate-none" />}
      </SwitchPrimitive.Thumb>
    </SwitchPrimitive.Root>
  );
  if (!label) return control;
  return (
    <label className={cn("flex cursor-pointer items-start justify-between gap-4", blocked && "cursor-not-allowed", className)}>
      <span className="grid gap-0.5">
        <span id={labelId} className={cn("text-body", unavailableReason ? "text-muted" : "text-primary")}>{label}</span>
        {description && <span id={descriptionId} className="text-label text-secondary">{description}</span>}
      </span>
      {control}
    </label>
  );
}
