import type { ComponentProps } from "react";
import { Slot } from "radix-ui";

import { cn } from "@/lib/utils";

const variants = {
  accent: "text-heist-on-accent before:bg-heist-accent after:bg-heist-ink",
  ink: "text-heist-paper before:bg-heist-ink after:bg-heist-accent",
  paper: "text-heist-ink before:bg-heist-paper after:bg-heist-ink",
};

const sizes = {
  sm: "min-h-9 px-4 text-sm",
  md: "min-h-11 px-6 text-lg",
  lg: "min-h-14 px-9 text-2xl",
};

export interface ButtonProps extends ComponentProps<"button"> {
  variant?: keyof typeof variants;
  size?: keyof typeof sizes;
  /** Put the style on the child instead, for example a link. */
  asChild?: boolean;
}

// The shape is drawn on ::before and ::after. Clipping the button itself would
// also cut off its focus ring.
export function Button({
  className,
  variant = "accent",
  size = "md",
  asChild = false,
  type,
  ...props
}: ButtonProps) {
  const Comp = asChild ? Slot.Root : "button";
  return (
    <Comp
      data-slot="heist-button"
      type={asChild ? type : (type ?? "button")}
      className={cn(
        "heist-focus relative isolate inline-flex cursor-pointer items-center justify-center gap-2 text-center font-heist leading-tight tracking-wide uppercase select-none",
        "before:absolute before:inset-0 before:-z-10 before:[clip-path:polygon(4%_6%,100%_0,97%_90%,0_100%)]",
        "after:absolute after:inset-0 after:-z-20 after:translate-x-1.5 after:translate-y-1.5 after:[clip-path:polygon(2%_0,98%_8%,100%_100%,3%_94%)] after:transition-transform",
        "transition-transform duration-100 hover:after:translate-x-2.5 hover:after:translate-y-2 active:translate-y-0.5 active:after:translate-x-0.5 active:after:translate-y-0.5 motion-safe:hover:scale-105 motion-safe:hover:-rotate-2",
        "disabled:pointer-events-none disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50 [&_svg]:size-[1.1em] [&_svg]:shrink-0",
        variants[variant],
        sizes[size],
        className,
      )}
      {...props}
    />
  );
}
