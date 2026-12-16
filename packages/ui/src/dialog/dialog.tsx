/*
 * Layering policy (one place, used by every overlay):
 *   z-40  dialog, drawer and their scrim
 *   z-50  popover, dropdown menu, tooltip (they must open above a dialog they live in)
 *   z-60  toast (never hidden by anything)
 * Overlays portal to `container` when given, so they keep the nearest theme scope (data-direction, data-theme).
 */
import { AlertDialog as AlertDialogPrimitive, Dialog as DialogPrimitive } from "radix-ui";
import { type ComponentProps, type ReactElement, type ReactNode, type RefObject } from "react";
import { Button } from "../button/button.tsx";
import { cn } from "../lib/cn.ts";
import { useReturnFocus } from "../lib/use-return-focus.ts";
import { OverlayBody, OverlayClose, OverlayFooter, OverlayHeader } from "./parts.tsx";

export const Dialog = DialogPrimitive.Root;
export const DialogTrigger = DialogPrimitive.Trigger;
export const DialogClose = DialogPrimitive.Close;
export const DialogBody = OverlayBody;
export const DialogFooter = OverlayFooter;

const sizes = { sm: "max-w-[24rem]", md: "max-w-[32rem]", lg: "max-w-[44rem]" } as const;

export interface DialogContentProps extends Omit<ComponentProps<typeof DialogPrimitive.Content>, "title"> {
  /** Required: it is the dialog's accessible name. */
  title: string;
  /** Strongly encouraged: it becomes the accessible description. */
  description?: string | undefined;
  size?: keyof typeof sizes;
  /** Portal target, normally the nearest theme scope element. */
  container?: HTMLElement | null | undefined;
  /** Element to focus on open. Default is the first focusable element in the body or footer. */
  initialFocus?: RefObject<HTMLElement | null>;
}

export function DialogContent({
  title, description, size = "md", container, initialFocus, className, children, onOpenAutoFocus, onCloseAutoFocus, ...props
}: DialogContentProps) {
  const focus = useReturnFocus();
  return (
    <DialogPrimitive.Portal container={container}>
      <DialogPrimitive.Overlay data-motion="fade" className="fixed inset-0 z-40 bg-scrim" />
      <DialogPrimitive.Content
        data-motion="dialog"
        {...(description ? {} : { "aria-describedby": undefined })}
        onOpenAutoFocus={(event) => {
          focus.remember();
          if (initialFocus?.current) {
            event.preventDefault();
            initialFocus.current.focus();
          }
          onOpenAutoFocus?.(event);
        }}
        onCloseAutoFocus={(event) => {
          onCloseAutoFocus?.(event);
          focus.restore(event);
        }}
        className={cn(
          // design-lint-allow focus-removed: dialog content is only a programmatic focus target, never tabbable
          "fixed inset-0 z-40 m-auto flex h-fit max-h-[calc(100dvh-2rem)] w-[calc(100vw-2rem)] flex-col rounded-overlay border border-subtle bg-overlay-bg text-primary shadow-overlay outline-none",
          sizes[size],
          className,
        )}
        {...props}
      >
        <OverlayHeader title={title} description={description} />
        {children}
        <OverlayClose />
      </DialogPrimitive.Content>
    </DialogPrimitive.Portal>
  );
}

export interface ConfirmDialogProps {
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** The element that opens the dialog. Omit when controlling `open`. */
  trigger?: ReactElement;
  title: string;
  description: ReactNode;
  /** Names the action ("Delete project"), never "OK" or "Yes". */
  confirmLabel: string;
  cancelLabel?: string;
  /** danger for destructive actions. */
  tone?: "danger" | "default";
  /** The action is running: the dialog cannot be dismissed and the button shows progress. */
  pending?: boolean;
  /** The caller closes the dialog when the work is done. */
  onConfirm: () => void;
  container?: HTMLElement | null | undefined;
}

/** For irreversible actions. Focus starts on Cancel, and a click outside does not dismiss. */
export function ConfirmDialog({
  open, defaultOpen, onOpenChange, trigger, title, description, confirmLabel, cancelLabel = "Cancel",
  tone = "danger", pending = false, onConfirm, container,
}: ConfirmDialogProps) {
  const focus = useReturnFocus();
  return (
    <AlertDialogPrimitive.Root open={open} defaultOpen={defaultOpen} onOpenChange={onOpenChange}>
      {trigger && <AlertDialogPrimitive.Trigger asChild>{trigger}</AlertDialogPrimitive.Trigger>}
      <AlertDialogPrimitive.Portal container={container}>
        <AlertDialogPrimitive.Overlay data-motion="fade" className="fixed inset-0 z-40 bg-scrim" />
        <AlertDialogPrimitive.Content
          data-motion="dialog"
          onEscapeKeyDown={(event) => pending && event.preventDefault()}
          onOpenAutoFocus={focus.remember}
          onCloseAutoFocus={focus.restore}
          // design-lint-allow focus-removed: dialog content is only a programmatic focus target, never tabbable
          className="fixed inset-0 z-40 m-auto flex h-fit w-[calc(100vw-2rem)] max-w-[28rem] flex-col rounded-overlay border border-subtle bg-overlay-bg text-primary shadow-overlay outline-none"
        >
          <div className="flex flex-col gap-1 px-6 pb-4 pt-5">
            <AlertDialogPrimitive.Title className="text-title text-primary">{title}</AlertDialogPrimitive.Title>
            <AlertDialogPrimitive.Description className="text-body text-secondary">{description}</AlertDialogPrimitive.Description>
          </div>
          <OverlayFooter>
            <AlertDialogPrimitive.Cancel asChild>
              <Button unavailableReason={pending ? "Wait until this finishes" : undefined}>{cancelLabel}</Button>
            </AlertDialogPrimitive.Cancel>
            <Button variant={tone === "danger" ? "danger" : "primary"} loading={pending} onClick={onConfirm}>
              {confirmLabel}
            </Button>
          </OverlayFooter>
        </AlertDialogPrimitive.Content>
      </AlertDialogPrimitive.Portal>
    </AlertDialogPrimitive.Root>
  );
}
