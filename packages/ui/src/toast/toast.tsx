import { Toaster as Sonner, toast as sonner, type ExternalToast, type ToasterProps } from "sonner";
import type { CSSProperties, ReactNode } from "react";

const style = {
  zIndex: 60,
  "--normal-bg": "var(--bg-surface-elevated)",
  "--normal-text": "var(--text-primary)",
  "--normal-border": "var(--border-subtle)",
  "--border-radius": "var(--corner-overlay)",
} as CSSProperties;

const classNames = {
  toast: "flex w-full items-center gap-3 rounded-overlay border border-subtle bg-overlay-bg p-4 text-body text-primary shadow-overlay",
  title: "text-body font-medium text-primary",
  description: "text-label text-secondary",
  actionButton: "focus-ring transition-state ml-auto h-control-sm shrink-0 cursor-pointer rounded-control border border-default bg-surface px-3 text-label font-medium text-primary hover:bg-hover",
  closeButton: "focus-ring transition-state order-last inline-flex size-6 shrink-0 cursor-pointer items-center justify-center rounded-control text-secondary hover:bg-hover hover:text-primary",
  error: "border-status-danger!",
};

/** Mount once near the root, inside the theme scope. Announced politely through a labelled live region (Alt+T focuses it). */
export function Toaster(props: ToasterProps) {
  return <Sonner style={style} closeButton toastOptions={{ unstyled: true, classNames }} {...props} />;
}

/** Errors stay until dismissed. Everything else times out. */
export const toast = {
  message: (message: ReactNode, options?: ExternalToast) => sonner(message, options),
  success: (message: ReactNode, options?: ExternalToast) => sonner.success(message, options),
  info: (message: ReactNode, options?: ExternalToast) => sonner.info(message, options),
  warning: (message: ReactNode, options?: ExternalToast) => sonner.warning(message, options),
  error: (message: ReactNode, options?: ExternalToast) => sonner.error(message, { duration: Infinity, closeButton: true, ...options }),
  /** For reversible actions: gives the user a few seconds to take it back. */
  undo: (message: ReactNode, onUndo: () => void, options?: ExternalToast) =>
    sonner(message, { duration: 10_000, ...options, action: { label: "Undo", onClick: () => onUndo() } }),
  /** Follows a promise: loading, then the result. */
  promise: <T,>(work: Promise<T> | (() => Promise<T>), messages: { loading: ReactNode; success: ReactNode | ((value: T) => ReactNode); error: ReactNode | ((reason: unknown) => ReactNode) }): void => {
    sonner.promise(work, messages);
  },
  loading: (message: ReactNode, options?: ExternalToast) => sonner.loading(message, options),
  dismiss: (id?: string | number) => sonner.dismiss(id),
};
