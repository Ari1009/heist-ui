"use client";

import { useState } from "react";

import { RansomText } from "@/registry/heist/ransom-text";
import { SlantMenu } from "@/registry/heist/slant-menu";
import { useWipe } from "@/registry/heist/wipe";
import { Copy } from "./copy";

const items = [
  { value: "components", label: "Components", hint: "8 pieces" },
  { value: "claude", label: "Claude Code", hint: "the skill" },
  { value: "colors", label: "Colors", hint: "pick one" },
  { value: "github", label: "GitHub", href: "https://github.com/Ari1009/heist-ui" },
];

export function Hero() {
  const wipe = useWipe();
  const [current, setCurrent] = useState("components");

  const go = (value: string) => {
    if (value === "github") return;
    setCurrent(value);
    void wipe(() => {
      const section = document.getElementById(value);
      section?.scrollIntoView({ behavior: "instant" });
      section?.focus({ preventScroll: true });
    });
  };

  return (
    <header className="relative isolate grid min-h-svh overflow-clip bg-heist-accent text-heist-on-accent lg:grid-cols-[1.1fr_1fr]">
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <div className="heist-halftone absolute -top-10 -left-10 h-2/3 w-3/4 -rotate-12 text-heist-ink/25 [mask-image:linear-gradient(120deg,black,transparent_70%)]" />
        {/* Mobile: the slab sits at the bottom. Desktop: it cuts in from the right. */}
        <div className="absolute inset-0 bg-heist-paper [clip-path:polygon(0_57%,100%_46%,100%_100%,0_100%)] lg:[clip-path:polygon(60%_0,100%_0,100%_100%,41%_100%)]" />
        <div className="absolute inset-0 bg-heist-ink [clip-path:polygon(0_60%,100%_48%,100%_100%,0_100%)] lg:[clip-path:polygon(62%_0,100%_0,100%_100%,44%_100%)]" />
      </div>

      <div className="flex flex-col justify-center gap-8 px-6 pt-14 pb-10 sm:px-12 lg:pr-0">
        <RansomText as="h1" seed={7} animate className="text-[clamp(4.5rem,12vw,10.5rem)]">
          Heist UI
        </RansomText>
        <p className="max-w-md text-lg leading-relaxed font-semibold lg:max-w-sm xl:max-w-md">
          Loud, slanted components for React. Install them with shadcn, or let Claude Code do it
          with the skill that comes along.
        </p>
      </div>

      <div className="flex flex-col justify-center gap-10 px-6 pt-10 pb-16 text-heist-paper sm:px-12 lg:pl-20 xl:pl-28">
        <SlantMenu
          items={items}
          value={current}
          onSelect={go}
          className="text-[clamp(2.6rem,5.2vw,5rem)]"
        />
        <Copy text="npx shadcn@latest add Ari1009/heist-ui/all" />
      </div>
    </header>
  );
}
