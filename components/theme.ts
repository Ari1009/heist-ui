"use client";

import { useSyncExternalStore } from "react";

import { readableOn } from "@/registry/heist/color-wheel";

export const START = { accent: "#d80d1e", ink: "#0a0a0a", paper: "#f7f4ec" };
export type Theme = typeof START;

const KEY = "heist-ui-theme";
const keys = Object.keys(START) as (keyof Theme)[];

export const same = (a: Theme, b: Theme) => keys.every((key) => a[key] === b[key]);

function read(): Theme {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) ?? "{}");
    const ok = (hex: unknown) => typeof hex === "string" && /^#[\da-f]{6}$/i.test(hex);
    if (keys.every((key) => ok(saved[key])))
      return { accent: saved.accent, ink: saved.ink, paper: saved.paper };
  } catch {
    // Saving is blocked or the saved text is broken, so use the normal colors.
  }
  return START;
}

let current = typeof window === "undefined" ? START : read();
const listeners = new Set<() => void>();

function show(theme: Theme) {
  current = theme;
  const { style } = document.documentElement;
  const colors = { ...theme, "on-accent": readableOn(theme.accent) };
  for (const [name, hex] of Object.entries(colors)) {
    if (same(theme, START)) style.removeProperty(`--heist-${name}`);
    else style.setProperty(`--heist-${name}`, hex);
  }
  listeners.forEach((listener) => listener());
}

/** Changes the colors, and keeps them in this browser for the next visit. */
export function setTheme(theme: Theme) {
  show(theme);
  try {
    if (same(theme, START)) localStorage.removeItem(KEY);
    else
      localStorage.setItem(
        KEY,
        JSON.stringify({ ...theme, "on-accent": readableOn(theme.accent) }),
      );
  } catch {
    // The colors still work until the page is closed.
  }
}

// Other tabs, and the pages shown inside this one, follow along.
const onStorage = (event: StorageEvent) => {
  if (event.key === KEY || event.key === null) show(read());
};

function subscribe(listener: () => void) {
  if (!listeners.size) window.addEventListener("storage", onStorage);
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
    if (!listeners.size) window.removeEventListener("storage", onStorage);
  };
}

export function useTheme() {
  return useSyncExternalStore(
    subscribe,
    () => current,
    () => START,
  );
}
