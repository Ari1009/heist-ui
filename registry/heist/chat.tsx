import type { ComponentProps, ReactNode } from "react";

import { cn } from "@/lib/utils";

/** New messages are read out by screen readers as they arrive. */
export function Chat({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      data-slot="heist-chat"
      role="log"
      aria-label="Messages"
      className={cn("flex flex-col gap-5", className)}
      {...props}
    />
  );
}

export interface ChatMessageProps extends ComponentProps<"div"> {
  name: string;
  from?: "them" | "me";
  /** An image or icon. Defaults to the first letter of the name. */
  avatar?: ReactNode;
}

export function ChatMessage({
  name,
  from = "them",
  avatar,
  className,
  children,
  ...props
}: ChatMessageProps) {
  const mine = from === "me";
  return (
    <div
      data-slot="heist-chat-message"
      className={cn(
        "flex max-w-[90%] items-end gap-5 motion-safe:animate-[heist-slash_220ms_ease-out_both]",
        mine ? "flex-row-reverse self-end" : "self-start",
        className,
      )}
      {...props}
    >
      <div
        aria-hidden="true"
        className={cn(
          "grid size-12 shrink-0 place-items-center overflow-hidden border-3 border-heist-paper font-heist text-2xl uppercase outline-3 outline-heist-ink [&_img]:size-full [&_img]:object-cover",
          mine
            ? "rotate-6 bg-heist-ink text-heist-paper"
            : "-rotate-6 bg-heist-accent text-heist-on-accent",
        )}
      >
        {avatar ?? Array.from(name)[0]}
      </div>
      <div
        className={cn(
          "relative isolate min-w-0 px-5 py-3.5",
          "before:absolute before:inset-0 before:-z-20",
          "after:absolute after:inset-[3px] after:-z-10",
          "before:[clip-path:polygon(7px_5px,calc(100%-3px)_0,100%_calc(100%-8px),0_100%)] after:[clip-path:polygon(7px_5px,calc(100%-3px)_0,100%_calc(100%-8px),0_100%)]",
          mine
            ? "text-heist-ink before:bg-heist-ink after:bg-heist-paper"
            : "text-heist-paper before:bg-heist-paper after:bg-heist-ink",
        )}
      >
        {/* The tail that points at the avatar. */}
        <svg
          aria-hidden="true"
          viewBox="0 0 24 20"
          className={cn(
            "absolute bottom-3 -z-10 h-5 w-6",
            mine
              ? "-right-[17px] -scale-x-100 fill-heist-paper stroke-heist-ink"
              : "-left-[17px] fill-heist-ink stroke-heist-paper",
          )}
        >
          <path d="M24 2 10 6l2 4L1 18l23-3" strokeWidth="3" />
        </svg>
        <p
          className={cn(
            "font-heist text-sm tracking-wide uppercase",
            mine ? "text-heist-ink/70" : "text-heist-paper/75",
          )}
        >
          {name}
        </p>
        <div className="leading-snug break-words [overflow-wrap:anywhere]">{children}</div>
      </div>
    </div>
  );
}

export function ChatTyping({ name, ...props }: Omit<ChatMessageProps, "children">) {
  return (
    <ChatMessage name={name} {...props}>
      <span className="sr-only">{name} is typing</span>
      <span aria-hidden="true" className="flex gap-1.5 py-1.5">
        {[0, 1, 2].map((dot) => (
          <span
            key={dot}
            className="size-2.5 rotate-12 bg-current motion-safe:animate-[heist-hop_1s_ease-in-out_infinite]"
            style={{ animationDelay: `${dot * 140}ms` }}
          />
        ))}
      </span>
    </ChatMessage>
  );
}
