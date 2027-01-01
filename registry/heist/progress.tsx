import type { ComponentProps } from "react";

import { cn } from "@/lib/utils";

export interface ProgressProps extends Omit<ComponentProps<"div">, "children"> {
  label: string;
  value: number;
  max?: number;
  /** Shown beside the label. Defaults to a percentage. */
  valueText?: string;
}

/** A health bar style progress bar. */
export function Progress({
  label,
  value,
  max = 100,
  valueText,
  className,
  ...props
}: ProgressProps) {
  const share = Math.min(Math.max(value / max, 0), 1) || 0;
  const text = valueText ?? `${Math.round(share * 100)}%`;
  return (
    <div data-slot="heist-progress" className={cn("grid min-w-0 gap-2", className)} {...props}>
      <div aria-hidden="true" className="flex items-end justify-between gap-4 font-heist uppercase">
        <span className="text-xl leading-tight tracking-wide">{label}</span>
        <span className="text-3xl leading-none tabular-nums">{text}</span>
      </div>
      <div
        role="progressbar"
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(share * 100)}
        aria-valuetext={text}
        className="mx-1.5 h-7 -skew-x-12 overflow-hidden border-4 border-heist-ink bg-heist-ink outline-3 outline-heist-paper"
      >
        <div
          className="size-full origin-left bg-heist-accent motion-safe:transition-transform motion-safe:duration-300"
          style={{ transform: `scaleX(${share})` }}
        />
      </div>
    </div>
  );
}
