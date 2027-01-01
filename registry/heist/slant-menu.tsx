"use client";

import type { ComponentProps, KeyboardEvent } from "react";

import { cn } from "@/lib/utils";

export interface SlantMenuItem {
  value: string;
  label: string;
  /** Small text beside the label. */
  hint?: string;
  /** Renders a link. Without it, the item is a button. */
  href?: string;
  disabled?: boolean;
}

export interface SlantMenuProps extends Omit<ComponentProps<"nav">, "onSelect"> {
  items: SlantMenuItem[];
  /** The value of the current item. */
  value?: string;
  onSelect?: (value: string) => void;
}

const tilts = ["-rotate-4", "-rotate-1", "-rotate-5", "rotate-1", "-rotate-3"];
const shifts = ["ml-0", "ml-5", "ml-2", "ml-8", "ml-4"];

function moveFocus(event: KeyboardEvent<HTMLElement>) {
  const controls = Array.from(
    event.currentTarget.querySelectorAll<HTMLElement>("a, button:not(:disabled)"),
  );
  const at = controls.indexOf(document.activeElement as HTMLElement);
  const to = {
    ArrowDown: (at + 1) % controls.length,
    ArrowUp: (at - 1 + controls.length) % controls.length,
    Home: 0,
    End: controls.length - 1,
  }[event.key];
  if (to === undefined || at === -1) return;
  event.preventDefault();
  controls[to].focus();
}

export function SlantMenu({
  items,
  value,
  onSelect,
  className,
  onKeyDown,
  ...props
}: SlantMenuProps) {
  return (
    <nav
      data-slot="heist-slant-menu"
      aria-label="Menu"
      className={cn("font-heist text-5xl uppercase", className)}
      onKeyDown={(event) => {
        onKeyDown?.(event);
        if (!event.defaultPrevented) moveFocus(event);
      }}
      {...props}
    >
      <ul className="flex flex-col items-start gap-[0.1em]">
        {items.map((item, index) => {
          const content = (
            <>
              {item.label}
              {item.hint && (
                <span className="text-[0.32em] tracking-wide opacity-80">{item.hint}</span>
              )}
            </>
          );
          const shared = {
            "aria-current": item.value === value ? ("page" as const) : undefined,
            onClick: () => onSelect?.(item.value),
            className: cn(
              "heist-focus relative isolate inline-flex max-w-full cursor-pointer items-baseline gap-3 px-5 py-[0.14em] text-left leading-[1.2] transition-transform duration-100",
              "before:absolute before:inset-0 before:-z-10 before:origin-left before:scale-x-0 before:bg-heist-accent before:transition-transform before:duration-150 before:[clip-path:polygon(0_10%,98%_0,100%_88%,2%_100%)]",
              "hover:text-heist-on-accent hover:before:scale-x-100 motion-safe:hover:translate-x-3",
              "focus-visible:text-heist-on-accent focus-visible:before:scale-x-100",
              "aria-[current]:text-heist-on-accent aria-[current]:before:scale-x-100",
              "disabled:pointer-events-none disabled:opacity-40",
            ),
          };
          return (
            <li
              key={item.value}
              className={cn(
                "relative isolate max-w-full origin-left",
                // The shadow sits here so it keeps the menu's own text color.
                "after:absolute after:inset-0 after:-z-10 after:origin-left after:translate-x-1.5 after:translate-y-1.5 after:scale-x-0 after:bg-current after:transition-transform after:duration-150 after:[clip-path:polygon(1%_0,100%_10%,96%_100%,0_88%)]",
                "has-[:is(a,button):is(:hover,:focus-visible,[aria-current])]:after:scale-x-100",
                tilts[index % tilts.length],
                shifts[index % shifts.length],
              )}
            >
              {item.href && !item.disabled ? (
                <a href={item.href} {...shared}>
                  {content}
                </a>
              ) : (
                <button type="button" disabled={item.disabled} {...shared}>
                  {content}
                </button>
              )}
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
