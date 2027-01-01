"use client";

import { useId, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { Slider } from "radix-ui";

import { cn } from "@/lib/utils";

interface Hsv {
  /** 0 to 360 */
  h: number;
  /** 0 to 1 */
  s: number;
  /** 0 to 1 */
  v: number;
}

const clamp = (value: number, max = 1) => Math.min(Math.max(value, 0), max);

function channels(hex: string) {
  return [1, 3, 5].map((at) => parseInt(hex.slice(at, at + 2), 16) / 255);
}

function toHex({ h, s, v }: Hsv) {
  const channel = (n: number) => {
    const k = (n + h / 60) % 6;
    const value = v - v * s * Math.max(0, Math.min(k, 4 - k, 1));
    return Math.round(value * 255)
      .toString(16)
      .padStart(2, "0");
  };
  return `#${channel(5)}${channel(3)}${channel(1)}`;
}

function toHsv(hex: string, last?: Hsv): Hsv {
  const [r, g, b] = channels(hex);
  const v = Math.max(r, g, b);
  const range = v - Math.min(r, g, b);
  // Gray has no hue and black has no strength, so keep the last ones.
  if (!range) return { h: last?.h ?? 0, s: v ? 0 : (last?.s ?? 0), v };
  const h =
    v === r ? ((g - b) / range + 6) % 6 : v === g ? (b - r) / range + 2 : (r - g) / range + 4;
  return { h: h * 60, s: range / v, v };
}

/**
 * Turns any solid CSS color into a hex code: `#f00`, `rgb(…)`, `hsl(…)`,
 * `oklch(…)` or a name such as `tomato`. Gives null for anything else.
 */
export function parseColor(text: string): string | null {
  const typed = text.trim();
  const color = /^([\da-f]{3}|[\da-f]{6})$/i.test(typed) ? `#${typed}` : typed;
  if (/^#[\da-f]{6}$/i.test(color)) return color.toLowerCase();
  // These pass as colors, but depend on where they are used.
  if (/current|inherit|initial|unset|revert|var\(/i.test(color)) return null;
  if (typeof document === "undefined" || !CSS.supports("color", color)) return null;
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 1;
  const context = canvas.getContext("2d");
  if (!context) return null;
  context.fillStyle = color;
  context.fillRect(0, 0, 1, 1);
  const [r, g, b, alpha] = context.getImageData(0, 0, 1, 1).data;
  if (alpha < 255) return null;
  return `#${[r, g, b].map((n) => n.toString(16).padStart(2, "0")).join("")}`;
}

/** How easy two hex colors are to tell apart, from 1 to 21. Text needs 4.5. */
export function contrast(a: string, b: string) {
  const [dark, light] = [a, b]
    .map((hex) => {
      const [r, g, bl] = channels(hex).map((n) =>
        n <= 0.04045 ? n / 12.92 : ((n + 0.055) / 1.055) ** 2.4,
      );
      return 0.2126 * r + 0.7152 * g + 0.0722 * bl;
    })
    .sort((x, y) => x - y);
  return (light + 0.05) / (dark + 0.05);
}

/** Black or white, whichever is easier to read on this hex color. */
export function readableOn(hex: string) {
  return contrast(hex, "#ffffff") >= contrast(hex, "#000000") ? "#ffffff" : "#000000";
}

export interface ColorWheelProps {
  /** A six digit hex code such as `#d80d1e`. */
  value: string;
  onValueChange: (hex: string) => void;
  label?: string;
  className?: string;
}

export function ColorWheel({
  value,
  onValueChange,
  label = "Color",
  className,
}: ColorWheelProps) {
  const id = useId();
  const wheel = useRef<HTMLDivElement>(null);
  const thumb = useRef<HTMLDivElement>(null);
  const [hsv, setHsv] = useState(() => toHsv(value));
  const [draft, setDraft] = useState<string | null>(null);

  // Follow the value when something outside changes it.
  const current = toHex(hsv) === value.toLowerCase() ? hsv : toHsv(value, hsv);

  const pick = (next: Hsv) => {
    setHsv(next);
    setDraft(null);
    onValueChange(toHex(next));
  };

  const pickAt = (event: PointerEvent) => {
    const box = wheel.current!.getBoundingClientRect();
    const x = (event.clientX - box.left) / box.width - 0.5;
    const y = (event.clientY - box.top) / box.height - 0.5;
    pick({
      // A black color has no visible hue, so picking one brings it back.
      v: current.v || 1,
      h: ((Math.atan2(y, x) * 180) / Math.PI + 360) % 360,
      s: clamp(Math.hypot(x, y) * 2),
    });
  };

  const onKeyDown = (event: KeyboardEvent) => {
    const step = event.shiftKey ? 10 : 1;
    const [turn, strength] = {
      ArrowRight: [step, 0],
      ArrowLeft: [-step, 0],
      ArrowUp: [0, step / 100],
      ArrowDown: [0, -step / 100],
    }[event.key] ?? [0, 0];
    if (!turn && !strength) return;
    event.preventDefault();
    pick({ ...current, h: (current.h + turn + 360) % 360, s: clamp(current.s + strength) });
  };

  const angle = (current.h * Math.PI) / 180;
  const wrong = draft !== null && draft.trim() !== "" && !parseColor(draft);

  return (
    <div
      data-slot="heist-color-wheel"
      role="group"
      aria-label={label}
      className={cn("grid w-full max-w-72 gap-5", className)}
    >
      <div
        ref={wheel}
        className="relative aspect-square w-full cursor-crosshair touch-none rounded-full border-6 border-heist-ink outline-4 outline-heist-paper"
        onPointerDown={(event) => {
          if (event.button) return;
          event.preventDefault();
          event.currentTarget.setPointerCapture(event.pointerId);
          thumb.current?.focus({ preventScroll: true });
          pickAt(event);
        }}
        onPointerMove={(event) => {
          if (event.currentTarget.hasPointerCapture(event.pointerId)) pickAt(event);
        }}
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 rounded-full"
          style={{
            background: `linear-gradient(rgb(0 0 0 / ${1 - current.v}) 0 0), radial-gradient(closest-side, #fff, transparent), conic-gradient(from 90deg, #f00, #ff0, #0f0, #0ff, #00f, #f0f, #f00)`,
          }}
        />
        <div
          ref={thumb}
          role="slider"
          tabIndex={0}
          aria-label={`${label}: hue`}
          aria-valuemin={0}
          aria-valuemax={360}
          aria-valuenow={Math.round(current.h)}
          aria-valuetext={`Hue ${Math.round(current.h)}, strength ${Math.round(current.s * 100)}%`}
          onKeyDown={onKeyDown}
          className="heist-focus absolute size-7 -translate-1/2 rotate-12 border-4 border-heist-ink outline-3 outline-heist-paper"
          style={{
            left: `${50 + Math.cos(angle) * current.s * 50}%`,
            top: `${50 + Math.sin(angle) * current.s * 50}%`,
            background: value,
          }}
        />
      </div>

      <Slider.Root
        value={[Math.round(current.v * 100)]}
        onValueChange={([next]) => pick({ ...current, v: next / 100 })}
        className="relative flex h-11 cursor-pointer touch-none items-center select-none"
      >
        <Slider.Track
          className="h-5 grow -skew-x-12 border-3 border-heist-ink outline-3 outline-heist-paper"
          style={{
            background: `linear-gradient(90deg, #000, ${toHex({ ...current, v: 1 })})`,
          }}
        />
        <Slider.Thumb
          aria-label={`${label}: brightness`}
          className="heist-focus block h-10 w-6 -skew-x-12 border-4 border-heist-ink bg-heist-paper"
        />
      </Slider.Root>

      <div className="grid gap-1.5">
        <label htmlFor={id} className="font-heist text-lg tracking-wide uppercase">
          Color code
        </label>
        <div className="flex">
          <span
            aria-hidden="true"
            className="w-12 shrink-0 border-4 border-r-0 border-heist-ink"
            style={{ background: value }}
          />
          <input
            id={id}
            value={draft ?? value}
            spellCheck={false}
            autoComplete="off"
            autoCapitalize="off"
            aria-invalid={wrong || undefined}
            aria-describedby={`${id}-note`}
            onChange={(event) => {
              setDraft(event.target.value);
              const hex = parseColor(event.target.value);
              if (!hex) return;
              setHsv(toHsv(hex, current));
              onValueChange(hex);
            }}
            onBlur={() => setDraft(null)}
            className="heist-focus min-h-12 w-full min-w-0 border-4 border-heist-ink bg-heist-paper px-3 font-mono text-base text-heist-ink aria-invalid:border-dashed"
          />
        </div>
        <p id={`${id}-note`} className="text-sm">
          {wrong ? "That isn't a solid color." : "Hex, rgb, hsl, oklch or a name like tomato."}
        </p>
      </div>
    </div>
  );
}
