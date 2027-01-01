"use client";

import { useState } from "react";

import { Button } from "@/registry/heist/button";
import { ColorWheel, contrast, readableOn } from "@/registry/heist/color-wheel";
import { Copy } from "./copy";

const START = { accent: "#d80d1e", ink: "#0a0a0a", paper: "#f7f4ec" };
type Theme = typeof START;

const parts: { key: keyof Theme; name: string }[] = [
  { key: "accent", name: "Main" },
  { key: "ink", name: "Dark" },
  { key: "paper", name: "Light" },
];

const presets: { name: string; theme: Theme }[] = [
  { name: "Red", theme: START },
  { name: "Blue", theme: { ...START, accent: "#1247e6" } },
  { name: "Yellow", theme: { ...START, accent: "#ffd60a" } },
  { name: "Pink", theme: { ...START, accent: "#d6157a" } },
];

const same = (a: Theme, b: Theme) => parts.every(({ key }) => a[key] === b[key]);

function warning({ accent, ink, paper }: Theme) {
  if (contrast(ink, paper) < 4.5)
    return "Dark and light are too close, so text will be hard to read.";
  if (contrast(accent, ink) < 1.6) return "Main is close to dark, so some shapes will blend in.";
  if (contrast(accent, paper) < 1.25)
    return "Main is close to light, so some shapes will blend in.";
  return null;
}

export function Colors() {
  const [theme, setTheme] = useState(START);
  const [part, setPart] = useState<keyof Theme>("accent");

  const apply = (next: Theme) => {
    setTheme(next);
    const { style } = document.documentElement;
    for (const { key } of parts) style.setProperty(`--heist-${key}`, next[key]);
    style.setProperty("--heist-on-accent", readableOn(next.accent));
  };

  const surprise = () => {
    const hue = Math.floor(Math.random() * 360);
    const channel = (n: number) => {
      const k = (n + hue / 30) % 12;
      const value = 0.5 - 0.45 * Math.max(-1, Math.min(k - 3, 9 - k, 1));
      return Math.round(value * 255)
        .toString(16)
        .padStart(2, "0");
    };
    setPart("accent");
    apply({ ...START, accent: `#${channel(0)}${channel(8)}${channel(4)}` });
  };

  const note = warning(theme);
  const css = [
    ":root {",
    `  --heist-accent: ${theme.accent};`,
    `  --heist-on-accent: ${readableOn(theme.accent)};`,
    ...(theme.ink === START.ink ? [] : [`  --heist-ink: ${theme.ink};`]),
    ...(theme.paper === START.paper ? [] : [`  --heist-paper: ${theme.paper};`]),
    "}",
  ].join("\n");

  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-10 sm:grid-cols-[minmax(0,17rem)_minmax(0,1fr)] sm:gap-10">
      <div className="grid content-start gap-6">
        <div role="group" aria-label="Color to change" className="flex gap-2">
          {parts.map(({ key, name }) => (
            <button
              key={key}
              type="button"
              aria-pressed={part === key}
              onClick={() => setPart(key)}
              className="heist-focus flex min-h-11 flex-1 cursor-pointer items-center justify-center gap-2 border-4 border-heist-ink font-heist tracking-wide uppercase aria-pressed:bg-heist-ink aria-pressed:text-heist-paper"
            >
              <span
                aria-hidden="true"
                className="size-4 border-2 border-current"
                style={{ background: theme[key] }}
              />
              {name}
            </button>
          ))}
        </div>
        <ColorWheel
          label={`${parts.find(({ key }) => key === part)!.name} color`}
          value={theme[part]}
          onValueChange={(hex) => apply({ ...theme, [part]: hex })}
        />
      </div>

      <div className="grid grid-cols-[minmax(0,1fr)] content-start gap-7">
        <div className="flex flex-wrap gap-4" role="group" aria-label="Ready made themes">
          {presets.map(({ name, theme: preset }, index) => (
            <button
              key={name}
              type="button"
              aria-pressed={same(theme, preset)}
              onClick={() => apply(preset)}
              className={`heist-focus min-h-12 min-w-20 cursor-pointer border-4 border-heist-ink px-4 font-heist text-lg uppercase transition-transform aria-pressed:border-heist-paper aria-pressed:outline-4 aria-pressed:outline-heist-ink motion-safe:hover:scale-110 ${index % 2 ? "rotate-3" : "-rotate-3"}`}
              style={{ background: preset.accent, color: readableOn(preset.accent) }}
            >
              {name}
            </button>
          ))}
        </div>
        <div className="flex flex-wrap gap-5">
          <Button variant="ink" onClick={surprise}>
            Surprise me
          </Button>
          <Button variant="paper" onClick={() => apply(START)} disabled={same(theme, START)}>
            Reset
          </Button>
        </div>
        <p role="status" className="min-h-12 max-w-md font-semibold">
          {note}
        </p>
        <div className="grid grid-cols-[minmax(0,1fr)] gap-3">
          <p className="font-semibold">Your theme. Paste it at the end of your CSS file.</p>
          <Copy text={css} />
        </div>
      </div>
    </div>
  );
}
