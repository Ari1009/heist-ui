"use client";

import { useRef, useState, type ReactNode } from "react";
import { Dialog } from "radix-ui";

import { cn } from "@/lib/utils";

export interface NavItem {
  label: string;
  href: string;
}

export interface NavbarProps {
  /** Your name or logo. */
  brand: ReactNode;
  brandHref?: string;
  items: NavItem[];
  /** The `href` of the page you're on. */
  current?: string;
  /** One button, on the right. */
  action?: ReactNode;
  className?: string;
}

const tilts = ["-rotate-4", "rotate-2", "-rotate-2", "rotate-3", "-rotate-3"];

/** A slanted bar on big screens, and a full screen menu on phones. */
export function Navbar({
  brand,
  brandHref = "/",
  items,
  current,
  action,
  className,
}: NavbarProps) {
  const [open, setOpen] = useState(false);
  const followed = useRef(false);
  return (
    <header
      data-slot="heist-navbar"
      className={cn("relative isolate w-full text-heist-paper", className)}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-heist-accent [clip-path:polygon(0_0,100%_0,100%_86%,0_100%)]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-heist-ink [clip-path:polygon(0_0,100%_0,100%_74%,0_91%)]"
      />
      <div className="flex min-h-20 items-center justify-between gap-5 px-5 pt-2 pb-5 sm:px-8">
        <a
          href={brandHref}
          className="heist-focus -rotate-3 bg-heist-paper px-4 py-1 font-heist text-2xl whitespace-nowrap text-heist-ink uppercase"
        >
          {brand}
        </a>
        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex flex-wrap items-center gap-2">
            {items.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  aria-current={item.href === current ? "page" : undefined}
                  className="heist-focus relative isolate inline-block px-4 py-2 font-heist text-lg tracking-wide uppercase before:absolute before:inset-0 before:-z-10 before:origin-left before:-skew-x-12 before:scale-x-0 before:bg-heist-accent before:transition-transform before:duration-150 hover:text-heist-on-accent hover:before:scale-x-100 aria-[current]:text-heist-on-accent aria-[current]:before:scale-x-100"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-4">
          {action}
          <Dialog.Root open={open} onOpenChange={setOpen}>
            <Dialog.Trigger
              aria-label="Open menu"
              className="heist-focus grid size-11 cursor-pointer place-items-center bg-heist-accent text-heist-on-accent md:hidden"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true" className="size-6 fill-current">
                <path d="m2 5 20-2v4L2 8zM2 11l20-1v4L2 14zM2 17l20-1v4L2 20z" />
              </svg>
            </Dialog.Trigger>
            <Dialog.Portal>
              <Dialog.Content
                aria-describedby={undefined}
                onCloseAutoFocus={(event) => {
                  // After a link, going back to the button would scroll away again.
                  if (followed.current) event.preventDefault();
                  followed.current = false;
                }}
                className="fixed inset-0 z-50 overflow-y-auto bg-heist-accent text-heist-on-accent outline-none data-[state=open]:animate-[heist-fade_120ms_ease-out_both]"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none fixed inset-0 bg-heist-ink [clip-path:polygon(38%_0,100%_0,100%_100%,8%_100%)]"
                />
                <Dialog.Title className="sr-only">Menu</Dialog.Title>
                <div className="relative flex min-h-full flex-col p-6">
                  <Dialog.Close
                    aria-label="Close menu"
                    className="heist-focus grid size-12 rotate-6 cursor-pointer place-items-center self-end bg-heist-paper text-heist-ink"
                  >
                    <svg viewBox="0 0 20 20" className="size-5 fill-current" aria-hidden="true">
                      <path d="M3 5 5 3l5 5 6-6 2 2-6 6 5 5-2 2-5-5-5 6-3-2 6-6z" />
                    </svg>
                  </Dialog.Close>
                  <nav aria-label="Main" className="my-auto py-8">
                    <ul className="grid justify-items-start gap-5">
                      {items.map((item, index) => (
                        <li
                          key={item.href}
                          className={cn("max-w-full", tilts[index % tilts.length])}
                        >
                          <a
                            href={item.href}
                            aria-current={item.href === current ? "page" : undefined}
                            onClick={() => {
                              followed.current = true;
                              setOpen(false);
                            }}
                            className="heist-focus inline-block max-w-full bg-heist-paper px-5 py-2 font-heist text-4xl leading-tight break-words text-heist-ink uppercase hover:bg-heist-ink hover:text-heist-paper aria-[current]:bg-heist-ink aria-[current]:text-heist-paper aria-[current]:outline-4 aria-[current]:outline-heist-paper motion-safe:animate-[heist-slash_220ms_ease-out_backwards]"
                            style={{ animationDelay: `${index * 50}ms` }}
                          >
                            {item.label}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </nav>
                </div>
              </Dialog.Content>
            </Dialog.Portal>
          </Dialog.Root>
        </div>
      </div>
    </header>
  );
}
