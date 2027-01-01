"use client";

import {
  createContext,
  useCallback,
  useContext,
  useRef,
  useState,
  type ReactNode,
} from "react";

type Action = () => void | Promise<unknown>;
type Wipe = (action: Action) => Promise<void>;

const WipeContext = createContext<Wipe | null>(null);

const slabs = [
  { color: "bg-heist-accent", top: "-30%", height: "46%" },
  { color: "bg-heist-ink", top: "12%", height: "36%" },
  { color: "bg-heist-accent", top: "44%", height: "36%" },
  { color: "bg-heist-ink", top: "76%", height: "54%" },
];
const HIDDEN_LEFT = "rotate(-9deg) translateX(-130%) skewX(-18deg)";
const COVERING = "rotate(-9deg) translateX(0%) skewX(-18deg)";
const HIDDEN_RIGHT = "rotate(-9deg) translateX(130%) skewX(-18deg)";
const DURATION = 260;
const STAGGER = 50;

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

/** Put this once around your app. */
export function WipeProvider({ children }: { children: ReactNode }) {
  const overlay = useRef<HTMLDivElement>(null);
  const busy = useRef(false);
  const [active, setActive] = useState(false);

  const slide = useCallback(async (from: string, to: string) => {
    Array.from(overlay.current?.children ?? []).forEach((slab, index) => {
      slab.animate([{ transform: from }, { transform: to }], {
        duration: DURATION,
        delay: index * STAGGER,
        easing: "cubic-bezier(.7,0,.2,1)",
        fill: "both",
      });
    });
    // A timer, because animations pause in background tabs and would leave the
    // screen covered.
    await wait(DURATION + slabs.length * STAGGER);
  }, []);

  const wipe = useCallback<Wipe>(
    async (action) => {
      if (busy.current) return;
      busy.current = true;
      const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      try {
        if (!still) {
          setActive(true);
          await slide(HIDDEN_LEFT, COVERING);
        }
        await action();
      } finally {
        if (!still) {
          await wait(60);
          await slide(COVERING, HIDDEN_RIGHT);
          setActive(false);
        }
        busy.current = false;
      }
    },
    [slide],
  );

  return (
    <WipeContext value={wipe}>
      {children}
      <div
        ref={overlay}
        aria-hidden="true"
        data-slot="heist-wipe"
        className={
          active ? "fixed inset-0 z-100 overflow-hidden" : "pointer-events-none fixed inset-0 z-100 hidden"
        }
      >
        {slabs.map((slab, index) => (
          <div
            key={index}
            className={`absolute -inset-x-1/3 ${slab.color}`}
            style={{
              top: slab.top,
              height: slab.height,
              transform: HIDDEN_LEFT,
            }}
          />
        ))}
      </div>
    </WipeContext>
  );
}

/** Covers the screen, runs your action, then uncovers it. */
export function useWipe() {
  const wipe = useContext(WipeContext);
  if (!wipe) throw new Error("useWipe needs a <WipeProvider> around your app");
  return wipe;
}
