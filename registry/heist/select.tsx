"use client";

import { useId, type ComponentProps } from "react";
import { Select as SelectPrimitive } from "radix-ui";

import { cn } from "@/lib/utils";

export interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface SelectProps
  extends Omit<ComponentProps<typeof SelectPrimitive.Root>, "children"> {
  label: string;
  options: SelectOption[];
  placeholder?: string;
  className?: string;
}

export function Select({
  label,
  options,
  placeholder = "Pick one",
  className,
  ...props
}: SelectProps) {
  const id = useId();
  return (
    <div data-slot="heist-select" className={cn("grid min-w-0 gap-2", className)}>
      <label htmlFor={id} className="w-fit font-heist text-xl leading-tight tracking-wide uppercase">
        {label}
      </label>
      <SelectPrimitive.Root {...props}>
        <SelectPrimitive.Trigger
          id={id}
          className="heist-focus group flex min-h-12 w-full min-w-0 cursor-pointer items-center justify-between gap-3 border-4 border-heist-ink bg-heist-paper px-3 text-left text-base text-heist-ink disabled:pointer-events-none disabled:opacity-50"
        >
          <span className="truncate">
            <SelectPrimitive.Value placeholder={placeholder} />
          </span>
          <svg
            viewBox="0 0 20 20"
            aria-hidden="true"
            className="size-4 shrink-0 fill-current transition-transform group-data-[state=open]:rotate-180"
          >
            <path d="m1 4 9 4 9-5-8 15z" />
          </svg>
        </SelectPrimitive.Trigger>
        <SelectPrimitive.Portal>
          <SelectPrimitive.Content
            position="popper"
            sideOffset={8}
            collisionPadding={12}
            className="z-50 max-h-(--radix-select-content-available-height) min-w-(--radix-select-trigger-width) border-4 border-heist-paper bg-heist-ink text-heist-paper shadow-[0_0_0_3px_var(--heist-ink),8px_8px_0_3px_var(--heist-ink)] motion-safe:data-[state=open]:animate-[heist-fade_120ms_ease-out_both]"
          >
            <SelectPrimitive.Viewport>
              {options.map((option) => (
                <SelectPrimitive.Item
                  key={option.value}
                  value={option.value}
                  disabled={option.disabled}
                  className="group relative isolate flex min-h-11 cursor-pointer items-center justify-between gap-5 px-4 font-heist text-lg tracking-wide uppercase outline-none select-none before:absolute before:inset-x-1 before:inset-y-0.5 before:-z-10 before:-skew-x-12 data-[disabled]:pointer-events-none data-[disabled]:opacity-50 data-[highlighted]:text-heist-on-accent data-[highlighted]:before:bg-heist-accent"
                >
                  <SelectPrimitive.ItemText>{option.label}</SelectPrimitive.ItemText>
                  <SelectPrimitive.ItemIndicator>
                    <svg viewBox="0 0 20 20" aria-hidden="true" className="size-4 fill-current">
                      <path d="m1 11 4-3 3 4L17 1l2 2-10 16z" />
                    </svg>
                  </SelectPrimitive.ItemIndicator>
                </SelectPrimitive.Item>
              ))}
            </SelectPrimitive.Viewport>
          </SelectPrimitive.Content>
        </SelectPrimitive.Portal>
      </SelectPrimitive.Root>
    </div>
  );
}
