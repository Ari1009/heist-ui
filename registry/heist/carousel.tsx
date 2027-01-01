"use client";

import { Children, useRef, useState, type ReactNode } from "react";

import { cn } from "@/lib/utils";

export interface CarouselProps {
  /** What's in it, such as "Projects". */
  label: string;
  /** Each child is one slide. */
  children: ReactNode;
  className?: string;
}

/** Tilted slides to swipe through. The one in front stands straight. */
export function Carousel({ label, children, className }: CarouselProps) {
  const track = useRef<HTMLUListElement>(null);
  const [at, setAt] = useState(0);
  const slides = Children.toArray(children);

  const goTo = (index: number) => {
    const list = track.current;
    const slide = list?.children[index] as HTMLElement | undefined;
    if (!list || !slide) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    list.scrollTo({
      left: slide.offsetLeft - (list.clientWidth - slide.offsetWidth) / 2,
      behavior: still ? "instant" : "smooth",
    });
  };

  const onScroll = () => {
    const list = track.current;
    if (!list) return;
    const middle = list.scrollLeft + list.clientWidth / 2;
    const gaps = Array.from(list.children, (child) => {
      const slide = child as HTMLElement;
      return Math.abs(slide.offsetLeft + slide.offsetWidth / 2 - middle);
    });
    setAt(gaps.indexOf(Math.min(...gaps)));
  };

  const arrow = (step: number, name: string) => {
    const blocked = !slides[at + step];
    return (
      <button
        type="button"
        aria-label={name}
        // Not `disabled`, which would drop the keyboard focus at the last slide.
        aria-disabled={blocked}
        onClick={() => !blocked && goTo(at + step)}
        className="heist-focus grid size-12 -skew-x-6 cursor-pointer place-items-center bg-heist-ink text-heist-paper outline-3 outline-heist-paper hover:bg-heist-accent hover:text-heist-on-accent aria-disabled:cursor-default aria-disabled:opacity-40"
      >
        <svg
          viewBox="0 0 20 20"
          aria-hidden="true"
          className={cn("size-5 fill-current", step < 0 && "-scale-x-100")}
        >
          <path d="m5 1 12 9L6 19l3-9z" />
        </svg>
      </button>
    );
  };

  return (
    <section
      aria-label={label}
      aria-roledescription="carousel"
      data-slot="heist-carousel"
      className={cn("grid w-full min-w-0 grid-cols-[minmax(0,1fr)] gap-3", className)}
    >
      {/* The padding lets the first and last slide reach the middle. */}
      <ul
        ref={track}
        tabIndex={0}
        aria-label={`${label}, slides`}
        onScroll={onScroll}
        className="heist-focus relative flex snap-x snap-mandatory gap-5 overflow-x-auto px-[calc(50%-min(39%,9rem))] py-8 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {slides.map((slide, index) => (
          <li
            key={index}
            aria-label={`${index + 1} of ${slides.length}`}
            className={cn(
              "grid w-[min(78%,18rem)] shrink-0 snap-center transition-transform duration-200",
              index === at ? "z-10 scale-105" : index % 2 ? "scale-95 rotate-3" : "scale-95 -rotate-3",
            )}
          >
            {slide}
          </li>
        ))}
      </ul>
      <div className="flex items-center justify-center gap-5">
        {arrow(-1, "Previous")}
        <p aria-live="polite" className="font-heist text-2xl tabular-nums">
          <span className="sr-only">Slide </span>
          {at + 1}
          <span aria-hidden="true"> / </span>
          <span className="sr-only"> of </span>
          {slides.length}
        </p>
        {arrow(1, "Next")}
      </div>
    </section>
  );
}
