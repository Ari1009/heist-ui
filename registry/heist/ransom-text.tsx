import type { ComponentProps } from "react";

import { cn } from "@/lib/utils";

export interface RansomTextProps extends Omit<ComponentProps<"h2">, "children"> {
  children: string;
  as?: "h1" | "h2" | "h3" | "p" | "span";
  /** Change this to get a different mix of letters. */
  seed?: number;
  /** Drop the letters in one by one. */
  animate?: boolean;
}

const papers = [
  "bg-heist-ink text-heist-paper",
  "bg-heist-paper text-heist-ink",
  "bg-heist-accent text-heist-on-accent",
  "bg-heist-paper text-heist-accent",
];
const faces = [
  "font-heist",
  "font-serif font-black",
  "font-heist",
  "font-sans font-black",
  "font-mono font-bold",
];
const cuts = [
  "polygon(0 6%, 100% 0, 94% 100%, 5% 95%)",
  "polygon(6% 0, 100% 8%, 97% 94%, 0 100%)",
  "polygon(0 0, 95% 5%, 100% 100%, 4% 92%)",
];
const graphemes = new Intl.Segmenter(undefined, { granularity: "grapheme" });

// Same text and seed always give the same letters, so the server and the
// browser agree.
function random(seed: number) {
  let t = (seed + 0x6d2b79f5) | 0;
  t = Math.imul(t ^ (t >>> 15), t | 1);
  t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
}

export function RansomText({
  children,
  as: Tag = "h2",
  seed = 1,
  animate = false,
  className,
  ...props
}: RansomTextProps) {
  let count = 0;
  let lastColor = "";
  const words = children.split(/\s+/).filter(Boolean);

  return (
    <Tag
      data-slot="heist-ransom-text"
      className={cn("text-5xl leading-none", className)}
      {...props}
    >
      <span className="sr-only">{children}</span>
      <span aria-hidden="true" className="flex flex-wrap gap-x-[0.35em] gap-y-[0.2em]">
        {words.map((word, wordIndex) => (
          <span key={wordIndex} className="flex max-w-full flex-wrap gap-y-[0.15em]">
            {Array.from(graphemes.segment(word), ({ segment }) => {
              const index = count++;
              const pick = (salt: number) => random(seed * 997 + index * 31 + salt);
              let paper = Math.floor(pick(1) * papers.length);
              // Two letters in a row on the same color look like one block.
              const color = () => papers[paper].split(" ")[0];
              while (color() === lastColor) paper = (paper + 1) % papers.length;
              lastColor = color();
              return (
                <span
                  key={index}
                  className={cn(
                    "inline-block",
                    animate && "motion-safe:animate-[heist-pop_320ms_ease-out_both]",
                  )}
                  style={animate ? { animationDelay: `${index * 45}ms` } : undefined}
                >
                  <span
                    className={cn(
                      "-mx-[0.02em] inline-grid min-w-[0.72em] place-items-center px-[0.12em] py-[0.1em] leading-none",
                      papers[paper],
                      faces[Math.floor(pick(2) * faces.length)],
                    )}
                    style={{
                      clipPath: cuts[index % cuts.length],
                      transform: `translateY(${(pick(3) * 0.14 - 0.07).toFixed(3)}em) rotate(${(pick(4) * 14 - 7).toFixed(1)}deg) scale(${(0.94 + pick(5) * 0.16).toFixed(2)})`,
                    }}
                  >
                    {pick(6) > 0.3 ? segment.toUpperCase() : segment}
                  </span>
                </span>
              );
            })}
          </span>
        ))}
      </span>
    </Tag>
  );
}
