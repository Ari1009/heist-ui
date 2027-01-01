"use client";

import { useState } from "react";

import { cn } from "@/lib/utils";

const DAY = 86_400_000;

// Days are counted in UTC, so a time zone or a clock change never skips one.
const toTime = (date: string) => Date.parse(`${date}T00:00:00Z`);
const toDate = (time: number) => new Date(time).toISOString().slice(0, 10);

export interface CalendarStripProps {
  /** A day, written like `2027-04-09`. */
  value?: string;
  defaultValue?: string;
  onValueChange?: (date: string) => void;
  /** A short word for a day, such as the weather: `{ "2027-04-09": "Rain" }`. */
  notes?: Record<string, string>;
  /** For the names of days and months, such as `en` or `hi`. */
  locale?: string;
  label?: string;
  className?: string;
}

/** Five days in a row, with the current one in the middle. */
export function CalendarStrip({
  value,
  defaultValue = "2027-01-01",
  onValueChange,
  notes = {},
  locale = "en",
  label = "Calendar",
  className,
}: CalendarStripProps) {
  const [inner, setInner] = useState(defaultValue);
  const current = value ?? inner;
  const time = toTime(current);

  const pick = (next: number) => {
    setInner(toDate(next));
    onValueChange?.(toDate(next));
  };
  const format = (day: number, options: Intl.DateTimeFormatOptions) =>
    new Intl.DateTimeFormat(locale, { ...options, timeZone: "UTC" }).format(day);

  const arrow = (step: number, name: string) => (
    <button
      type="button"
      aria-label={name}
      onClick={() => pick(time + step * DAY)}
      className="heist-focus grid size-11 cursor-pointer place-items-center bg-heist-ink text-heist-paper hover:bg-heist-accent hover:text-heist-on-accent"
    >
      <svg
        viewBox="0 0 20 20"
        aria-hidden="true"
        className={cn("size-5 fill-current", step < 0 && "-scale-x-100")}
      >
        <path d="m5 1 12 9L6 19l3-9z" />
      </svg>
    </button>
  );

  return (
    <div
      role="group"
      aria-label={label}
      data-slot="heist-calendar-strip"
      className={cn("grid w-full max-w-2xl gap-4", className)}
    >
      <div className="flex items-center justify-between gap-4">
        <p
          aria-live="polite"
          className="-rotate-2 font-heist text-3xl leading-none uppercase sm:text-4xl"
        >
          <span className="sr-only">{format(time, { dateStyle: "full" })}</span>
          <span aria-hidden="true">{format(time, { month: "long", year: "numeric" })}</span>
        </p>
        <div className="flex gap-2">
          {arrow(-1, "Day before")}
          {arrow(1, "Day after")}
        </div>
      </div>
      <ol className="flex items-center gap-1 py-4 sm:gap-2">
        {[-2, -1, 0, 1, 2].map((offset) => {
          const day = time + offset * DAY;
          const note = notes[toDate(day)];
          const today = offset === 0;
          return (
            <li key={offset} className={today ? "min-w-0 flex-[1.7]" : "min-w-0 flex-1"}>
              <button
                key={day}
                type="button"
                aria-label={`${format(day, { dateStyle: "full" })}${note ? `, ${note}` : ""}`}
                aria-current={today ? "date" : undefined}
                onClick={() => pick(day)}
                className={cn(
                  "heist-focus grid w-full cursor-pointer justify-items-center gap-1 px-1 font-heist leading-none uppercase",
                  today
                    ? "relative isolate -rotate-3 py-5 text-heist-on-accent before:absolute before:inset-0 before:-z-10 before:-skew-x-6 before:bg-heist-accent after:absolute after:inset-0 after:-z-20 after:translate-x-1.5 after:translate-y-1.5 after:-skew-x-6 after:bg-heist-ink motion-safe:animate-[heist-pop_260ms_ease-out_both]"
                    : "-skew-x-6 bg-heist-ink py-3 text-heist-paper hover:bg-heist-paper hover:text-heist-ink",
                )}
              >
                <span className="text-sm tracking-wide">{format(day, { weekday: "short" })}</span>
                <span className={today ? "text-6xl sm:text-7xl" : "text-2xl sm:text-4xl"}>
                  {format(day, { day: "numeric" })}
                </span>
                <span className="min-h-[1em] max-w-full truncate text-xs tracking-wide sm:text-sm">
                  {note}
                </span>
              </button>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
