"use client";

import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { Dialog } from "radix-ui";

import { cn } from "@/lib/utils";

export interface Command {
  value: string;
  label: string;
  /** Small text on the right, such as a shortcut or a section. */
  hint?: string;
  /** Other words that should find it. */
  keywords?: string;
}

export interface CommandPaletteProps {
  commands: Command[];
  onSelect: (value: string) => void;
  /** Opens with Ctrl or Command and this key. Set to `null` to turn it off. */
  hotkey?: string | null;
  placeholder?: string;
  /** A button that opens it, for people without the shortcut. */
  children?: ReactNode;
}

function search(commands: Command[], text: string) {
  const query = text.trim().toLowerCase();
  const words = query.split(/\s+/);
  const starts = (command: Command) => command.label.toLowerCase().startsWith(query);
  return commands
    .filter(({ label, hint = "", keywords = "" }) => {
      const all = `${label} ${hint} ${keywords}`.toLowerCase();
      return words.every((word) => all.includes(word));
    })
    .sort((a, b) => Number(starts(b)) - Number(starts(a)));
}

/** Search for a page or an action, from anywhere. */
export function CommandPalette({
  commands,
  onSelect,
  hotkey = "k",
  placeholder = "Where to?",
  children,
}: CommandPaletteProps) {
  const id = useId();
  const [open, setOpen] = useState(false);
  const [text, setText] = useState("");
  const [at, setAt] = useState(0);
  const list = useRef<HTMLUListElement>(null);
  const opener = useRef<Element | null>(null);
  const picked = useRef<string | null>(null);
  const found = search(commands, text);
  const active = Math.min(at, found.length - 1);

  const change = (next: boolean) => {
    setOpen(next);
    setText("");
    setAt(0);
  };

  useEffect(() => {
    if (!hotkey) return;
    const onKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key.toLowerCase() !== hotkey.toLowerCase()) return;
      if (!(event.metaKey || event.ctrlKey) || event.altKey || event.shiftKey) return;
      event.preventDefault();
      setOpen((now) => !now);
      setText("");
      setAt(0);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [hotkey]);

  useEffect(() => {
    if (open) list.current?.children[active]?.scrollIntoView({ block: "nearest" });
  }, [active, open]);

  const run = (command: Command) => {
    picked.current = command.value;
    change(false);
  };

  return (
    <Dialog.Root open={open} onOpenChange={change}>
      {children && <Dialog.Trigger asChild>{children}</Dialog.Trigger>}
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-heist-ink/80 data-[state=open]:animate-[heist-fade_120ms_ease-out_both]" />
        <div className="pointer-events-none fixed inset-0 z-50 flex items-start justify-center px-5 pt-[12dvh]">
          <Dialog.Content
            aria-describedby={undefined}
            data-slot="heist-command-palette"
            onOpenAutoFocus={() => {
              opener.current = document.activeElement;
            }}
            onCloseAutoFocus={(event) => {
              // Give the focus back without scrolling, and only then run the
              // command, so it can scroll or move the focus itself.
              event.preventDefault();
              if (opener.current instanceof HTMLElement)
                opener.current.focus({ preventScroll: true });
              const value = picked.current;
              picked.current = null;
              if (value !== null) onSelect(value);
            }}
            className="pointer-events-auto relative isolate grid w-full max-w-xl grid-cols-[minmax(0,1fr)] gap-3 p-4 text-heist-paper outline-none before:absolute before:inset-0 before:-z-10 before:bg-heist-ink before:[clip-path:polygon(0_8px,calc(100%-10px)_0,100%_calc(100%-8px),10px_100%)] after:absolute after:-inset-2 after:-z-20 after:bg-heist-accent after:[clip-path:polygon(8px_0,100%_10px,calc(100%-10px)_100%,0_calc(100%-8px))] motion-safe:data-[state=open]:animate-[heist-slash_160ms_ease-out_both] sm:p-6"
          >
            <Dialog.Title className="sr-only">Search</Dialog.Title>
            <input
              role="combobox"
              aria-label="Search"
              aria-expanded="true"
              aria-controls={`${id}-list`}
              aria-autocomplete="list"
              aria-activedescendant={found[active] ? `${id}-${found[active].value}` : undefined}
              autoComplete="off"
              spellCheck={false}
              placeholder={placeholder}
              value={text}
              onChange={(event) => {
                setText(event.target.value);
                setAt(0);
              }}
              onKeyDown={(event) => {
                // Enter also confirms a word in some languages.
                if (event.nativeEvent.isComposing || !found.length) return;
                const to = { ArrowDown: active + 1, ArrowUp: active - 1 }[event.key];
                if (to !== undefined) {
                  event.preventDefault();
                  setAt((to + found.length) % found.length);
                } else if (event.key === "Enter") {
                  event.preventDefault();
                  run(found[active]);
                }
              }}
              className="min-h-14 w-full min-w-0 border-4 border-heist-paper bg-heist-paper px-4 text-xl text-heist-ink outline-none placeholder:text-heist-ink/60 focus:border-heist-accent"
            />
            <ul
              ref={list}
              id={`${id}-list`}
              role="listbox"
              aria-label="Results"
              className="max-h-[50dvh] overflow-y-auto overscroll-contain"
            >
              {found.map((command, index) => (
                <li
                  key={command.value}
                  id={`${id}-${command.value}`}
                  role="option"
                  aria-selected={index === active}
                  onPointerMove={() => index !== active && setAt(index)}
                  onClick={() => run(command)}
                  className="relative isolate flex min-h-12 cursor-pointer items-center justify-between gap-4 px-5 font-heist text-xl tracking-wide uppercase before:absolute before:inset-x-1 before:inset-y-0.5 before:-z-10 before:-skew-x-12 aria-selected:text-heist-on-accent aria-selected:before:bg-heist-accent"
                >
                  <span className="min-w-0 break-words">{command.label}</span>
                  {command.hint && (
                    <span className="shrink-0 text-sm opacity-80">{command.hint}</span>
                  )}
                </li>
              ))}
            </ul>
            <p role="status" className={cn("px-5 py-3 text-lg", found.length && "sr-only")}>
              {found.length ? `${found.length} found` : "Nothing found."}
            </p>
          </Dialog.Content>
        </div>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
