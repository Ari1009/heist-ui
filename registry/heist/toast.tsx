"use client";

import {
  createContext,
  useCallback,
  useContext,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { Toast as ToastPrimitive } from "radix-ui";

export interface ToastOptions {
  title: string;
  description?: ReactNode;
  /** How long it stays, in milliseconds. */
  duration?: number;
}

type ShowToast = (options: ToastOptions) => void;

const ToastContext = createContext<ShowToast | null>(null);

// Older ones drop off, so a burst never fills the screen.
const LIMIT = 3;

/** Put this once around your app. */
export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<(ToastOptions & { id: number })[]>([]);
  const nextId = useRef(0);

  const show = useCallback<ShowToast>((options) => {
    const id = nextId.current++;
    setToasts((all) => [...all, { ...options, id }].slice(-LIMIT));
  }, []);

  return (
    <ToastContext value={show}>
      <ToastPrimitive.Provider swipeDirection="right">
        {children}
        {toasts.map(({ id, title, description, duration = 5000 }) => (
          <ToastPrimitive.Root
            key={id}
            duration={duration}
            onOpenChange={(open) => {
              if (!open) setToasts((all) => all.filter((toast) => toast.id !== id));
            }}
            className="heist-focus relative isolate flex items-start gap-4 py-4 pr-3 pl-6 text-heist-paper before:absolute before:inset-0 before:-z-10 before:bg-heist-ink before:[clip-path:polygon(0_8px,calc(100%-8px)_0,100%_calc(100%-6px),12px_100%)] after:absolute after:-inset-1.5 after:-z-20 after:bg-heist-paper after:[clip-path:polygon(0_6px,calc(100%-4px)_0,100%_calc(100%-4px),10px_100%)] data-[swipe=move]:translate-x-(--radix-toast-swipe-move-x) motion-safe:data-[state=open]:animate-[heist-slash_200ms_ease-out_both]"
          >
            <div className="min-w-0 flex-1">
              <ToastPrimitive.Title className="w-fit max-w-full -rotate-1 bg-heist-accent px-2.5 py-0.5 font-heist text-xl leading-tight tracking-wide break-words text-heist-on-accent uppercase">
                {title}
              </ToastPrimitive.Title>
              {description && (
                <ToastPrimitive.Description className="mt-2 leading-snug break-words">
                  {description}
                </ToastPrimitive.Description>
              )}
            </div>
            <ToastPrimitive.Close
              aria-label="Close"
              className="heist-focus grid size-9 shrink-0 cursor-pointer place-items-center hover:bg-heist-accent hover:text-heist-on-accent"
            >
              <svg viewBox="0 0 20 20" className="size-4 fill-current" aria-hidden="true">
                <path d="M3 5 5 3l5 5 6-6 2 2-6 6 5 5-2 2-5-5-5 6-3-2 6-6z" />
              </svg>
            </ToastPrimitive.Close>
          </ToastPrimitive.Root>
        ))}
        <ToastPrimitive.Viewport className="fixed right-0 bottom-0 z-90 flex w-full max-w-md flex-col gap-5 p-6 outline-none" />
      </ToastPrimitive.Provider>
    </ToastContext>
  );
}

/** Gives you a function that shows a message: `toast({ title: "Saved" })`. */
export function useToast() {
  const show = useContext(ToastContext);
  if (!show) throw new Error("useToast needs a <ToastProvider> around your app");
  return show;
}
