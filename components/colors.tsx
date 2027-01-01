"use client";

import { useState } from "react";

const colors = [
  { name: "Red", accent: "#d80d1e", on: "#ffffff" },
  { name: "Blue", accent: "#1247e6", on: "#ffffff" },
  { name: "Yellow", accent: "#ffd60a", on: "#0a0a0a" },
  { name: "Pink", accent: "#d6157a", on: "#ffffff" },
];

export function Colors() {
  const [current, setCurrent] = useState("Red");
  return (
    <div className="flex flex-wrap gap-5" role="group" aria-label="Accent color">
      {colors.map((color, index) => (
        <button
          key={color.name}
          type="button"
          aria-pressed={current === color.name}
          onClick={() => {
            setCurrent(color.name);
            const { style } = document.documentElement;
            style.setProperty("--heist-accent", color.accent);
            style.setProperty("--heist-on-accent", color.on);
          }}
          className={`heist-focus min-h-16 min-w-28 cursor-pointer border-4 border-heist-ink px-5 font-heist text-2xl uppercase transition-transform aria-pressed:scale-110 aria-pressed:border-heist-paper aria-pressed:outline-4 aria-pressed:outline-heist-ink motion-safe:hover:scale-110 ${index % 2 ? "rotate-3" : "-rotate-3"}`}
          style={{ background: color.accent, color: color.on }}
        >
          {color.name}
        </button>
      ))}
    </div>
  );
}
