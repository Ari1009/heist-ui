"use client";

import { useState, type ReactNode } from "react";

import { cn } from "@/lib/utils";
import { RansomText } from "./ransom-text";
import { SlantMenu } from "./slant-menu";

export interface PauseMenuItem {
  value: string;
  label: string;
  hint?: string;
  /** What shows beside the menu. Leave it out for actions such as "Quit". */
  content?: ReactNode;
}

export interface PauseMenuProps {
  title?: string;
  items: PauseMenuItem[];
  defaultValue?: string;
  /** Called with every pick, also the ones without content. */
  onSelect?: (value: string) => void;
  className?: string;
}

/** A full screen game menu. Picking an item shows its panel. */
export function PauseMenu({
  title = "Paused",
  items,
  defaultValue,
  onSelect,
  className,
}: PauseMenuProps) {
  const [value, setValue] = useState(
    defaultValue ?? items.find((item) => item.content)?.value ?? "",
  );
  const current = items.find((item) => item.value === value);

  return (
    <main
      data-slot="heist-pause-menu"
      className={cn(
        "relative isolate grid min-h-dvh grid-cols-[minmax(0,1fr)] content-start gap-x-10 gap-y-12 overflow-clip bg-heist-ink p-6 pb-16 text-heist-paper sm:p-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:content-center",
        className,
      )}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-heist-paper max-lg:[clip-path:polygon(0_0,100%_0,100%_7rem,0_11rem)] lg:[clip-path:polygon(0_0,16%_0,42%_100%,0_100%)]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-heist-accent max-lg:[clip-path:polygon(0_0,100%_0,100%_6rem,0_9.5rem)] lg:[clip-path:polygon(0_0,14%_0,39%_100%,0_100%)]"
      />
      <div className="grid grid-cols-[minmax(0,1fr)] content-start gap-10 max-lg:gap-20">
        <RansomText as="h1" seed={5} className="text-[clamp(2.5rem,11vw,5rem)] lg:text-7xl">
          {title}
        </RansomText>
        <SlantMenu
          aria-label={title}
          value={value}
          onSelect={(next) => {
            if (items.find((item) => item.value === next)?.content) setValue(next);
            onSelect?.(next);
          }}
          items={items.map(({ value, label, hint }) => ({ value, label, hint }))}
          className="text-[clamp(2.5rem,11vw,4rem)] lg:pl-[16%] lg:text-[clamp(3rem,5vw,5rem)]"
        />
      </div>
      {current?.content && (
        <section
          key={current.value}
          aria-label={current.label}
          className="min-w-0 self-center motion-safe:animate-[heist-slash_200ms_ease-out_both]"
        >
          {current.content}
        </section>
      )}
    </main>
  );
}
