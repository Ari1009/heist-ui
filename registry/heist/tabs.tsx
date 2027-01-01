"use client";

import type { ComponentProps } from "react";
import { Tabs as TabsPrimitive } from "radix-ui";

import { cn } from "@/lib/utils";

export const Tabs = TabsPrimitive.Root;

export function TabsList({ className, ...props }: ComponentProps<typeof TabsPrimitive.List>) {
  return (
    <TabsPrimitive.List
      data-slot="heist-tabs-list"
      className={cn(
        "flex flex-wrap items-end gap-x-2 gap-y-3 border-b-4 border-heist-ink px-3",
        className,
      )}
      {...props}
    />
  );
}

export function TabsTrigger({
  className,
  ...props
}: ComponentProps<typeof TabsPrimitive.Trigger>) {
  return (
    <TabsPrimitive.Trigger
      className={cn(
        "heist-focus relative isolate min-h-11 cursor-pointer px-5 font-heist text-lg tracking-wide text-heist-paper uppercase transition-transform duration-100",
        "before:absolute before:inset-0 before:-z-10 before:-skew-x-12 before:bg-heist-ink",
        "motion-safe:hover:-translate-y-1 data-[state=active]:-translate-y-1 data-[state=active]:-rotate-2 data-[state=active]:text-heist-on-accent data-[state=active]:before:bg-heist-accent",
        "disabled:pointer-events-none disabled:opacity-50",
        className,
      )}
      {...props}
    />
  );
}

export function TabsContent({
  className,
  ...props
}: ComponentProps<typeof TabsPrimitive.Content>) {
  return (
    <TabsPrimitive.Content
      className={cn(
        "heist-focus py-5 motion-safe:data-[state=active]:animate-[heist-slash_200ms_ease-out_both]",
        className,
      )}
      {...props}
    />
  );
}
