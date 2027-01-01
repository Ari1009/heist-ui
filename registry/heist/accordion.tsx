"use client";

import type { ComponentProps } from "react";
import { Accordion as AccordionPrimitive } from "radix-ui";

import { cn } from "@/lib/utils";

export function Accordion({
  className,
  ...props
}: ComponentProps<typeof AccordionPrimitive.Root>) {
  return (
    <AccordionPrimitive.Root
      data-slot="heist-accordion"
      className={cn("grid w-full grid-cols-[minmax(0,1fr)] gap-3", className)}
      {...props}
    />
  );
}

export const AccordionItem = AccordionPrimitive.Item;

export function AccordionTrigger({
  className,
  children,
  ...props
}: ComponentProps<typeof AccordionPrimitive.Trigger>) {
  return (
    <AccordionPrimitive.Header>
      <AccordionPrimitive.Trigger
        className={cn(
          "heist-focus group relative isolate flex min-h-12 w-full cursor-pointer items-center justify-between gap-4 px-5 py-2 text-left font-heist text-xl leading-tight tracking-wide text-heist-ink uppercase transition-transform duration-100",
          "before:absolute before:inset-0 before:-z-10 before:bg-heist-paper before:outline-3 before:outline-heist-ink before:-skew-x-6",
          "data-[state=open]:text-heist-on-accent data-[state=open]:before:bg-heist-accent motion-safe:hover:translate-x-1.5",
          "disabled:pointer-events-none disabled:opacity-50",
          className,
        )}
        {...props}
      >
        {children}
        <svg
          viewBox="0 0 20 20"
          aria-hidden="true"
          className="size-5 shrink-0 fill-current transition-transform group-data-[state=open]:rotate-90"
        >
          <path d="m5 1 12 9L6 19l3-9z" />
        </svg>
      </AccordionPrimitive.Trigger>
    </AccordionPrimitive.Header>
  );
}

export function AccordionContent({
  className,
  ...props
}: ComponentProps<typeof AccordionPrimitive.Content>) {
  return (
    <AccordionPrimitive.Content
      className={cn(
        "px-5 py-4 leading-relaxed motion-safe:data-[state=open]:animate-[heist-slash_200ms_ease-out_both]",
        className,
      )}
      {...props}
    />
  );
}
