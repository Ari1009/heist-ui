"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

import { cn } from "@/lib/utils";

export interface Result {
  label: string;
  value: number;
  /** Shown after the number, such as `%` or ` min`. */
  unit?: string;
}

export interface ResultsProps {
  title: string;
  results: Result[];
  /** One or two characters, such as `S` or `A+`. */
  rank?: string;
  /** Buttons for what comes next. */
  children?: ReactNode;
  className?: string;
}

const COUNT = 700;
const GAP = 250;

/** Numbers count up one after another, then the rank lands. */
export function Results({ title, results, rank, children, className }: ResultsProps) {
  const box = useRef<HTMLElement>(null);
  // Starts finished, so the numbers are right without JavaScript too.
  const [elapsed, setElapsed] = useState(Infinity);
  const total = results.length * GAP + COUNT;

  useEffect(() => {
    if (!box.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const watcher = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        watcher.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const passed = Math.max(now - start, 0);
          setElapsed(passed < total ? passed : Infinity);
          if (passed < total) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.3 },
    );
    watcher.observe(box.current);
    return () => {
      watcher.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [total]);

  const numberAt = ({ value }: Result, index: number) => {
    const share = Math.min(Math.max((elapsed - index * GAP) / COUNT, 0), 1);
    const decimals = String(value).split(".")[1]?.length ?? 0;
    return (share === 1 ? value : value * (1 - (1 - share) ** 3)).toLocaleString("en", {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    });
  };

  return (
    <section
      ref={box}
      aria-label={title}
      data-slot="heist-results"
      className={cn("relative w-full max-w-lg", className)}
    >
      <p className="w-fit max-w-full -rotate-3 bg-heist-accent px-5 py-2 font-heist text-4xl leading-tight break-words text-heist-on-accent uppercase sm:text-5xl">
        {title}
      </p>
      <div className="mt-6 flex items-center gap-6">
        <dl className="grid min-w-0 flex-1 gap-2">
          {results.map((result, index) => (
            <div
              key={result.label}
              className="flex -skew-x-6 items-baseline justify-between gap-4 border-3 border-heist-ink bg-heist-paper px-4 py-2 font-heist text-heist-ink uppercase"
            >
              <dt className="min-w-0 text-lg tracking-wide break-words">{result.label}</dt>
              <dd className="text-3xl whitespace-nowrap tabular-nums">
                <span className="sr-only">
                  {result.value}
                  {result.unit}
                </span>
                <span aria-hidden="true">
                  {numberAt(result, index)}
                  {result.unit}
                </span>
              </dd>
            </div>
          ))}
        </dl>
        {rank && (
          <p
            className={cn(
              "grid size-28 shrink-0 rotate-12 place-items-center border-8 border-heist-accent bg-heist-paper font-heist text-7xl leading-none text-heist-accent uppercase outline-4 outline-heist-ink sm:size-36 sm:text-8xl",
              elapsed < Infinity
                ? "opacity-0"
                : "motion-safe:animate-[heist-stamp_350ms_ease-out_backwards]",
            )}
          >
            <span className="sr-only">Rank: </span>
            {rank}
          </p>
        )}
      </div>
      {children && <div className="mt-8 flex flex-wrap gap-5">{children}</div>}
    </section>
  );
}
