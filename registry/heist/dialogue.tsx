"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

import { cn } from "@/lib/utils";

export interface DialogueChoice {
  label: string;
  /** The index of the line to jump to. Without it, the next line follows. */
  goTo?: number;
}

export interface DialogueLine {
  name: string;
  text: string;
  /** An image or icon of the person talking. */
  portrait?: ReactNode;
  /** Answers to pick from, shown when the line is done. */
  choices?: DialogueChoice[];
  /** Stop after this line, even if more follow. */
  end?: boolean;
}

export interface DialogueProps {
  lines: DialogueLine[];
  onChoice?: (choice: DialogueChoice, line: number) => void;
  onEnd?: () => void;
  /** Milliseconds per letter. */
  speed?: number;
  className?: string;
}

/** A game style talking box. Give it a new `key` to start over. */
export function Dialogue({ lines, onChoice, onEnd, speed = 28, className }: DialogueProps) {
  const [at, setAt] = useState(0);
  const [shown, setShown] = useState(0);
  const [ended, setEnded] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const line = lines[at];
  const letters = Array.from(line?.text ?? "");
  const done = shown >= letters.length;

  useEffect(() => {
    if (done) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const timer = setTimeout(
      () => setShown((count) => (still ? Infinity : count + 1)),
      still ? 0 : speed,
    );
    return () => clearTimeout(timer);
  }, [done, shown, speed]);

  if (!line) return null;

  const last = line.end || at === lines.length - 1;

  const go = (next: number) => {
    setAt(next);
    setShown(0);
    // The button that was pressed may be gone, so keep the keyboard here.
    box.current?.focus({ preventScroll: true });
  };

  const finish = () => {
    setEnded(true);
    onEnd?.();
  };

  const choose = (choice: DialogueChoice) => {
    onChoice?.(choice, at);
    const next = choice.goTo ?? at + 1;
    if (lines[next]) go(next);
    else finish();
  };

  return (
    <div
      ref={box}
      tabIndex={-1}
      role="group"
      aria-label="Conversation"
      data-slot="heist-dialogue"
      className={cn("relative w-full max-w-2xl pt-7 outline-none", className)}
    >
      <div className="relative isolate flex gap-5 p-5 pt-9 text-heist-paper before:absolute before:inset-1 before:-z-10 before:bg-heist-ink before:[clip-path:polygon(0_12px,calc(100%-10px)_0,100%_calc(100%-14px),14px_100%)] after:absolute after:inset-0 after:-z-20 after:bg-heist-paper after:[clip-path:polygon(0_12px,calc(100%-10px)_0,100%_calc(100%-14px),14px_100%)] sm:p-7 sm:pt-10">
        {line.portrait && (
          <div
            aria-hidden="true"
            className="grid size-20 shrink-0 -rotate-3 place-items-center overflow-hidden border-4 border-heist-paper bg-heist-accent text-heist-on-accent sm:size-28 [&_img]:size-full [&_img]:object-cover [&_svg]:size-3/4"
          >
            {line.portrait}
          </div>
        )}
        <div className="min-w-0 flex-1">
          <p className="absolute -top-5 left-5 -rotate-2 border-3 border-heist-paper bg-heist-accent px-4 py-1 font-heist text-xl tracking-wide text-heist-on-accent uppercase">
            {line.name}
          </p>
          <div aria-live="polite">
            <p key={at} className="sr-only">
              {line.name}: {line.text}
            </p>
          </div>
          {/* The rest of the text is there but hidden, so the box never grows. */}
          <p aria-hidden="true" className="min-h-[3em] text-lg leading-relaxed break-words">
            {letters.slice(0, shown).join("")}
            <span className="invisible">{letters.slice(shown).join("")}</span>
          </p>
          <div className="mt-3 flex min-h-11 flex-wrap items-center justify-end gap-3">
            {done && line.choices ? (
              <ul className="grid w-full gap-2">
                {line.choices.map((choice) => (
                  <li key={choice.label}>
                    <button
                      type="button"
                      onClick={() => choose(choice)}
                      className="heist-focus min-h-11 w-full -skew-x-6 cursor-pointer bg-heist-paper px-4 py-1.5 text-left font-semibold text-heist-ink hover:bg-heist-accent hover:text-heist-on-accent focus-visible:bg-heist-accent focus-visible:text-heist-on-accent"
                    >
                      {choice.label}
                    </button>
                  </li>
                ))}
              </ul>
            ) : (
              !(ended || (done && last && !onEnd)) && (
                <button
                  type="button"
                  onClick={() => (!done ? setShown(Infinity) : last ? finish() : go(at + 1))}
                  className="heist-focus flex min-h-11 cursor-pointer items-center gap-2 px-3 font-heist text-lg tracking-wide uppercase hover:bg-heist-accent hover:text-heist-on-accent"
                >
                  {!done ? "Skip" : last ? "Done" : "Next"}
                  <svg viewBox="0 0 20 20" aria-hidden="true" className="size-4 fill-current">
                    <path d="m3 1 15 9L4 19l4-9z" />
                  </svg>
                </button>
              )
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
