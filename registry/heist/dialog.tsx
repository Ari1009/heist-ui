"use client";

import type { ComponentProps } from "react";
import { Dialog as DialogPrimitive } from "radix-ui";

import { cn } from "@/lib/utils";

export const Dialog = DialogPrimitive.Root;
export const DialogTrigger = DialogPrimitive.Trigger;
export const DialogClose = DialogPrimitive.Close;

export interface DialogContentProps extends ComponentProps<typeof DialogPrimitive.Content> {
  /** The name of the close button, for screen readers. */
  closeLabel?: string;
}

export function DialogContent({
  className,
  children,
  closeLabel = "Close",
  ...props
}: DialogContentProps) {
  return (
    <DialogPrimitive.Portal>
      <DialogPrimitive.Overlay className="fixed inset-0 z-50 bg-heist-ink/80 data-[state=closed]:animate-[heist-fade-out_120ms_ease-in_both] data-[state=open]:animate-[heist-fade_150ms_ease-out_both]">
        <div className="heist-halftone absolute inset-0 text-heist-accent/40" />
      </DialogPrimitive.Overlay>
      {/* This centers the box, so the animation on it can use transform. */}
      <div className="pointer-events-none fixed inset-0 z-50 grid place-items-center p-6">
        <DialogPrimitive.Content
          data-slot="heist-dialog"
          className={cn(
            "pointer-events-auto relative isolate w-full max-w-lg text-heist-ink outline-none",
            "before:absolute before:-inset-2 before:-z-10 before:bg-heist-paper before:[clip-path:polygon(0_14px,calc(100%-10px)_0,100%_calc(100%-6px),12px_100%)]",
            "after:absolute after:-inset-4 after:-z-20 after:bg-heist-accent after:[clip-path:polygon(10px_0,100%_16px,calc(100%-14px)_100%,0_calc(100%-10px))]",
            "data-[state=closed]:animate-[heist-fade-out_120ms_ease-in_both] data-[state=open]:animate-[heist-fade_150ms_ease-out_both] motion-safe:data-[state=open]:animate-[heist-pop_280ms_ease-out_both]",
            className,
          )}
          {...props}
        >
          <div className="grid max-h-[calc(100dvh-5rem)] gap-4 overflow-y-auto p-5 sm:p-7">
            {children}
          </div>
          <DialogPrimitive.Close
            aria-label={closeLabel}
            className="heist-focus absolute -top-5 -right-4 grid size-11 rotate-6 cursor-pointer place-items-center bg-heist-ink text-heist-paper transition-transform hover:bg-heist-accent hover:text-heist-on-accent motion-safe:hover:rotate-12"
          >
            <svg viewBox="0 0 20 20" className="size-5" aria-hidden="true">
              <path d="M3 5 5 3l5 5 6-6 2 2-6 6 5 5-2 2-5-5-5 6-3-2 6-6z" fill="currentColor" />
            </svg>
          </DialogPrimitive.Close>
        </DialogPrimitive.Content>
      </div>
    </DialogPrimitive.Portal>
  );
}

export function DialogTitle({
  className,
  children,
  ...props
}: ComponentProps<typeof DialogPrimitive.Title>) {
  return (
    <DialogPrimitive.Title
      className={cn(
        "mr-6 w-fit max-w-full -rotate-2 bg-heist-ink px-4 py-2 font-heist text-3xl leading-tight break-words text-heist-paper uppercase",
        className,
      )}
      {...props}
    >
      {children}
    </DialogPrimitive.Title>
  );
}

export function DialogDescription({
  className,
  ...props
}: ComponentProps<typeof DialogPrimitive.Description>) {
  return (
    <DialogPrimitive.Description
      className={cn("text-base leading-relaxed", className)}
      {...props}
    />
  );
}

export function DialogFooter({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={cn("flex flex-wrap items-center justify-end gap-4 p-2", className)}
      {...props}
    />
  );
}
