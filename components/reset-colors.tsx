"use client";

import { START, same, setTheme, useTheme } from "./theme";

/** Only there when the colors were changed, on every page. */
export function ResetColors() {
  const theme = useTheme();
  // The previews on the home page already have the one around them.
  if (same(theme, START) || window.self !== window.top) return null;
  return (
    <button
      type="button"
      onClick={() => setTheme(START)}
      className="heist-focus fixed bottom-4 left-4 z-40 min-h-11 -skew-x-6 cursor-pointer border-3 border-heist-paper bg-heist-ink px-4 font-heist tracking-wide text-heist-paper uppercase outline-3 outline-heist-ink hover:bg-heist-paper hover:text-heist-ink"
    >
      Reset colors
    </button>
  );
}
