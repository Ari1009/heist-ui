"use client";

import { useEffect, useState } from "react";

/** A line of text with a copy button. */
export function Copy({ text, wrap = false }: { text: string; wrap?: boolean }) {
  const [state, setState] = useState<"idle" | "done" | "failed">("idle");

  useEffect(() => {
    if (state === "idle") return;
    const timer = setTimeout(() => setState("idle"), 1600);
    return () => clearTimeout(timer);
  }, [state]);

  return (
    <div className="flex w-full max-w-xl items-stretch bg-heist-ink text-heist-paper outline-2 outline-heist-paper">
      <code
        tabIndex={wrap ? undefined : 0}
        className={`min-w-0 flex-1 px-4 py-3 font-mono text-sm leading-relaxed ${wrap ? "" : "heist-focus overflow-x-auto whitespace-nowrap"}`}
      >
        {text}
      </code>
      <button
        type="button"
        className="heist-focus w-24 shrink-0 cursor-pointer bg-heist-accent font-heist tracking-wide text-heist-on-accent uppercase hover:bg-heist-paper hover:text-heist-ink"
        onClick={() =>
          navigator.clipboard.writeText(text).then(
            () => setState("done"),
            () => setState("failed"),
          )
        }
      >
        <span aria-live="polite">
          {{ idle: "Copy", done: "Copied", failed: "Failed" }[state]}
        </span>
      </button>
    </div>
  );
}
