import { Popover as PopoverPrimitive } from "radix-ui";
import { useId, type ComponentProps } from "react";
import { cn } from "../lib/cn.ts";

export const Popover = PopoverPrimitive.Root;
export const PopoverTrigger = PopoverPrimitive.Trigger;
export const PopoverAnchor = PopoverPrimitive.Anchor;
export const PopoverClose = PopoverPrimitive.Close;

type Name = { title: string; "aria-label"?: undefined } | { title?: undefined; "aria-label": string };
export type PopoverContentProps = Omit<ComponentProps<typeof PopoverPrimitive.Content>, "title" | "aria-label"> &
  Name & { container?: HTMLElement | null | undefined };

/** Needs a visible `title` or an `aria-label`: the panel is a dialog and must have a name. */
export function PopoverContent({ title, container, className, children, sideOffset = 6, align = "start", collisionPadding = 8, ...props }: PopoverContentProps) {
  const titleId = useId();
  return (
    <PopoverPrimitive.Portal container={container}>
      <PopoverPrimitive.Content
        data-motion="pop"
        sideOffset={sideOffset}
        align={align}
        collisionPadding={collisionPadding}
        aria-labelledby={title ? titleId : undefined}
        className={cn(
          // design-lint-allow focus-removed: popover content is only a programmatic focus target, never tabbable
          "z-50 w-72 max-w-[calc(100vw-1rem)] rounded-overlay border border-subtle bg-overlay-bg p-4 text-body text-primary shadow-overlay outline-none",
          "max-h-(--radix-popover-content-available-height) overflow-y-auto",
          className,
        )}
        {...props}
      >
        {title && <h2 id={titleId} className="mb-3 text-label font-semibold text-primary">{title}</h2>}
        {children}
      </PopoverPrimitive.Content>
    </PopoverPrimitive.Portal>
  );
}
