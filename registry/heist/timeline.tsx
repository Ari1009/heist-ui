import type { ComponentProps, ReactNode } from "react";

import { cn } from "@/lib/utils";

/** Steps in order, such as jobs or a roadmap. */
export function Timeline({ className, ...props }: ComponentProps<"ol">) {
  return (
    <ol
      data-slot="heist-timeline"
      className={cn("grid w-full max-w-xl grid-cols-[minmax(0,1fr)]", className)}
      {...props}
    />
  );
}

export interface TimelineItemProps extends Omit<ComponentProps<"li">, "title"> {
  title: ReactNode;
  /** When it happened, in your own words. */
  date: string;
  /** Makes this step stand out. */
  current?: boolean;
}

// The line leans left, then right, so it looks torn.
const zigzag =
  "polygon(20% 0, 80% 0, 100% 25%, 45% 50%, 100% 75%, 80% 100%, 20% 100%, 40% 75%, 0 50%, 45% 25%)";

export function TimelineItem({
  title,
  date,
  current = false,
  className,
  children,
  ...props
}: TimelineItemProps) {
  return (
    <li
      aria-current={current ? "step" : undefined}
      className={cn("group relative grid grid-cols-[2.5rem_minmax(0,1fr)] gap-5 pb-9", className)}
      {...props}
    >
      <span
        aria-hidden="true"
        className="absolute top-9 bottom-0 left-3.5 w-3 bg-current group-last:hidden"
        style={{ clipPath: zigzag }}
      />
      <span
        aria-hidden="true"
        className={cn(
          "size-10 border-4 border-heist-ink outline-3 outline-heist-paper",
          current ? "rotate-45 bg-heist-accent" : "rotate-12 bg-heist-paper",
        )}
      />
      <div className="min-w-0">
        <p className="w-fit max-w-full -skew-x-12 bg-heist-ink px-3 py-0.5 font-heist text-sm tracking-wide break-words text-heist-paper uppercase outline-2 outline-heist-paper">
          {date}
        </p>
        <h3 className="mt-3 font-heist text-2xl leading-tight break-words uppercase">{title}</h3>
        {children && <div className="mt-1.5 leading-relaxed">{children}</div>}
      </div>
    </li>
  );
}
