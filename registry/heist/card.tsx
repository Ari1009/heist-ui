import type { ComponentProps } from "react";

import { cn } from "@/lib/utils";

const tones = {
  paper: "text-heist-ink before:bg-heist-paper after:bg-heist-ink",
  ink: "text-heist-paper before:bg-heist-ink after:bg-heist-accent",
  accent: "text-heist-on-accent before:bg-heist-accent after:bg-heist-ink",
};

export interface CardProps extends ComponentProps<"div"> {
  tone?: keyof typeof tones;
}

/** A cut out panel with a hard shadow. The content inside stays straight. */
export function Card({ tone = "paper", className, ...props }: CardProps) {
  return (
    <div
      data-slot="heist-card"
      className={cn(
        "relative isolate grid min-w-0 content-start gap-3 p-6",
        "before:absolute before:inset-0 before:-z-10 before:[clip-path:polygon(0_10px,calc(100%-12px)_0,100%_calc(100%-8px),10px_100%)]",
        "after:absolute after:inset-0 after:-z-20 after:translate-x-2 after:translate-y-2.5 after:[clip-path:polygon(6px_0,100%_8px,calc(100%-10px)_100%,0_calc(100%-6px))]",
        tones[tone],
        className,
      )}
      {...props}
    />
  );
}

export function CardTitle({ className, children, ...props }: ComponentProps<"h3">) {
  return (
    <h3
      className={cn(
        "w-fit max-w-full -rotate-2 font-heist text-3xl leading-tight break-words uppercase",
        className,
      )}
      {...props}
    >
      {children}
    </h3>
  );
}
