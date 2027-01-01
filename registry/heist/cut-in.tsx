"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";

export interface CutInOptions {
  title: string;
  /** A short line under the title. */
  text?: string;
  /** A picture or icon on the left. It's decoration, so keep the meaning in the title. */
  image?: ReactNode;
  /** How long it stays, in milliseconds. */
  duration?: number;
}

type ShowCutIn = (options: CutInOptions) => void;

const CutInContext = createContext<ShowCutIn | null>(null);

/** Put this once around your app. */
export function CutInProvider({ children }: { children: ReactNode }) {
  const [current, setCurrent] = useState<(CutInOptions & { id: number }) | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const nextId = useRef(0);

  useEffect(() => () => clearTimeout(timer.current), []);

  const show = useCallback<ShowCutIn>((options) => {
    clearTimeout(timer.current);
    setCurrent({ ...options, id: nextId.current++ });
    timer.current = setTimeout(() => setCurrent(null), options.duration ?? 2000);
  }, []);

  const animation = { animationDuration: `${current?.duration ?? 2000}ms` };

  return (
    <CutInContext value={show}>
      {children}
      {/* Always on the page, so screen readers notice when the words change. */}
      <p role="status" className="sr-only">
        {current && `${current.title}. ${current.text ?? ""}`}
      </p>
      {current && (
        <div
          key={current.id}
          aria-hidden="true"
          data-slot="heist-cut-in"
          className="pointer-events-none fixed inset-0 z-90 grid place-items-center overflow-hidden"
        >
          <div className="relative w-[120vw] -rotate-6">
            <div
              className="absolute -inset-y-4 inset-x-0 bg-heist-paper motion-safe:animate-[heist-strike_2s_cubic-bezier(.2,.9,.3,1)_both]"
              style={animation}
            />
            <div
              className="relative flex items-center justify-center gap-6 overflow-hidden border-y-8 border-heist-ink bg-heist-accent px-[12vw] py-5 text-heist-on-accent motion-safe:animate-[heist-strike_2s_cubic-bezier(.1,.9,.2,1)_both] sm:gap-10"
              style={animation}
            >
              <div className="heist-halftone absolute inset-0 text-heist-ink/25 [mask-image:linear-gradient(90deg,black,transparent_60%)]" />
              {current.image && (
                <div className="relative grid size-24 shrink-0 place-items-center overflow-hidden border-4 border-heist-ink bg-heist-paper text-heist-ink sm:size-36 [&_img]:size-full [&_img]:object-cover [&_svg]:size-3/4">
                  {current.image}
                </div>
              )}
              <div className="relative min-w-0 font-heist uppercase">
                <p className="text-[clamp(2.25rem,8vw,6rem)] leading-none break-words">
                  {current.title}
                </p>
                {current.text && (
                  <p className="mt-2 w-fit -skew-x-12 bg-heist-ink px-4 py-1 text-lg tracking-wide text-heist-paper sm:text-2xl">
                    {current.text}
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </CutInContext>
  );
}

/** Gives you a function for big moments: `cutIn({ title: "Order placed" })`. */
export function useCutIn() {
  const show = useContext(CutInContext);
  if (!show) throw new Error("useCutIn needs a <CutInProvider> around your app");
  return show;
}
