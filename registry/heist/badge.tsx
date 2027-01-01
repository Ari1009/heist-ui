import type { ComponentProps } from "react";

import { cn } from "@/lib/utils";

const tones = {
  accent: "text-heist-on-accent before:bg-heist-accent",
  ink: "text-heist-paper before:bg-heist-ink",
  paper: "text-heist-ink before:bg-heist-paper",
};

export interface BadgeProps extends ComponentProps<"span"> {
  tone?: keyof typeof tones;
}

/** A small slanted label, for a status or a count. */
export function Badge({ tone = "accent", className, ...props }: BadgeProps) {
  return (
    <span
      data-slot="heist-badge"
      className={cn(
        "relative isolate inline-flex w-fit items-center gap-1.5 px-3 py-0.5 font-heist text-sm tracking-wide whitespace-nowrap uppercase",
        "before:absolute before:inset-0 before:-z-10 before:-skew-x-12",
        tones[tone],
        className,
      )}
      {...props}
    />
  );
}
