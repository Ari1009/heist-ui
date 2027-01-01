"use client";

import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react";

import { cn } from "@/lib/utils";

export interface WheelItem {
  value: string;
  label: string;
  icon?: ReactNode;
  disabled?: boolean;
}

export interface CommandWheelProps {
  /** What the wheel is for. Also the text on the middle button. */
  label: string;
  /** Works best with 3 to 6 items. */
  items: WheelItem[];
  onSelect: (value: string) => void;
  className?: string;
}

/** A button that fans its choices out in a circle. */
export function CommandWheel({ label, items, onSelect, className }: CommandWheelProps) {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);

  const controls = () =>
    Array.from(
      root.current?.querySelectorAll<HTMLButtonElement>("[role=menuitem]:not(:disabled)") ?? [],
    );

  useEffect(() => {
    if (!open) return;
    controls()[0]?.focus({ preventScroll: true });
    const onPointerDown = (event: PointerEvent) => {
      if (!root.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [open]);

  const close = () => {
    setOpen(false);
    trigger.current?.focus({ preventScroll: true });
  };

  const onKeyDown = (event: KeyboardEvent) => {
    if (!open) return;
    if (event.key === "Escape") {
      event.preventDefault();
      close();
      return;
    }
    if (event.key === "Tab") {
      setOpen(false);
      return;
    }
    const all = controls();
    const at = all.indexOf(document.activeElement as HTMLButtonElement);
    const to = {
      ArrowRight: at + 1,
      ArrowDown: at + 1,
      ArrowLeft: at - 1,
      ArrowUp: at - 1,
      Home: 0,
      End: all.length - 1,
    }[event.key];
    if (to === undefined || !all.length) return;
    event.preventDefault();
    all[(to + all.length) % all.length].focus({ preventScroll: true });
  };

  return (
    <div
      ref={root}
      data-slot="heist-command-wheel"
      onKeyDown={onKeyDown}
      className={cn("relative grid aspect-square w-full max-w-80 place-items-center", className)}
    >
      <div
        aria-hidden="true"
        className={cn(
          "absolute inset-[16%] rotate-12 border-8 border-dashed border-heist-ink transition-transform duration-200",
          open ? "scale-100" : "scale-0",
        )}
      />
      <button
        ref={trigger}
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => setOpen((now) => !now)}
        className="heist-focus relative z-10 grid size-24 -rotate-6 cursor-pointer place-items-center border-4 border-heist-paper bg-heist-ink p-2 text-center font-heist text-lg leading-tight text-heist-paper uppercase outline-4 outline-heist-ink motion-safe:transition-transform motion-safe:hover:rotate-3"
      >
        {label}
      </button>
      {open && (
        <div role="menu" aria-label={label} className="absolute inset-0">
          {items.map((item, index) => {
            const angle = (index / items.length) * Math.PI * 2 - Math.PI / 2;
            return (
              <div
                key={item.value}
                role="none"
                className="absolute -translate-1/2"
                style={{
                  left: `${(50 + Math.cos(angle) * 37).toFixed(2)}%`,
                  top: `${(50 + Math.sin(angle) * 41).toFixed(2)}%`,
                }}
              >
                <button
                  type="button"
                  role="menuitem"
                  tabIndex={-1}
                  disabled={item.disabled}
                  onClick={() => {
                    close();
                    onSelect(item.value);
                  }}
                  className={cn(
                    "heist-focus flex min-h-11 cursor-pointer items-center gap-2 border-3 border-heist-ink bg-heist-paper px-3 font-heist text-lg whitespace-nowrap text-heist-ink uppercase hover:bg-heist-accent hover:text-heist-on-accent focus:bg-heist-accent focus:text-heist-on-accent disabled:pointer-events-none disabled:opacity-60 motion-safe:animate-[heist-pop_240ms_ease-out_backwards] [&_svg]:size-5",
                    index % 2 ? "-skew-x-6" : "skew-x-6",
                  )}
                  style={{ animationDelay: `${index * 35}ms` }}
                >
                  {item.icon}
                  {item.label}
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
