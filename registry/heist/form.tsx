"use client";

import { useId, useState, type ComponentProps, type ReactNode } from "react";
import { Slider as SliderPrimitive, Switch as SwitchPrimitive } from "radix-ui";

import { cn } from "@/lib/utils";

const labelStyle = "font-heist text-xl leading-tight tracking-wide uppercase";

export interface InputProps extends ComponentProps<"input"> {
  label: string;
  hint?: ReactNode;
  /** Shows a message and marks the field as wrong. */
  error?: ReactNode;
}

export function Input({ label, hint, error, id, className, ...props }: InputProps) {
  const ownId = useId();
  const inputId = id ?? ownId;
  const note = error || hint;
  return (
    <div data-slot="heist-input" className={cn("grid min-w-0 gap-2", className)}>
      <label htmlFor={inputId} className={cn(labelStyle, "w-fit")}>
        {label}
      </label>
      <input
        id={inputId}
        aria-invalid={error ? true : undefined}
        aria-describedby={note ? `${inputId}-note` : undefined}
        className="heist-focus min-h-12 w-full min-w-0 border-4 border-heist-ink bg-heist-paper px-3 text-base text-heist-ink placeholder:text-heist-ink/60 disabled:opacity-50 aria-invalid:border-dashed"
        {...props}
      />
      {note && (
        <p id={`${inputId}-note`} className={cn("text-base", error && "font-bold")}>
          {error && <span aria-hidden="true">! </span>}
          {note}
        </p>
      )}
    </div>
  );
}

export interface SliderProps
  extends Omit<
    ComponentProps<typeof SliderPrimitive.Root>,
    "value" | "defaultValue" | "onValueChange" | "onValueCommit" | "children"
  > {
  label: string;
  value?: number;
  defaultValue?: number;
  onValueChange?: (value: number) => void;
}

export function Slider({
  label,
  value,
  defaultValue = 50,
  onValueChange,
  className,
  ...props
}: SliderProps) {
  const labelId = useId();
  const [inner, setInner] = useState(defaultValue);
  const shown = value ?? inner;
  return (
    <div data-slot="heist-slider" className={cn("grid min-w-0 gap-1", className)}>
      <div className="flex items-end justify-between gap-4">
        <span id={labelId} className={labelStyle}>
          {label}
        </span>
        <span aria-hidden="true" className="font-heist text-4xl leading-none tabular-nums">
          {shown}
        </span>
      </div>
      <SliderPrimitive.Root
        value={[shown]}
        onValueChange={([next]) => {
          setInner(next);
          onValueChange?.(next);
        }}
        className="relative flex h-11 cursor-pointer touch-none items-center select-none data-[disabled]:pointer-events-none data-[disabled]:opacity-50"
        {...props}
      >
        <SliderPrimitive.Track className="relative h-4 grow -skew-x-12 bg-heist-ink outline-3 outline-heist-paper">
          <SliderPrimitive.Range className="absolute h-full bg-heist-accent" />
        </SliderPrimitive.Track>
        <SliderPrimitive.Thumb
          aria-labelledby={labelId}
          className="heist-focus block h-10 w-6 -skew-x-12 border-4 border-heist-ink bg-heist-paper"
        />
      </SliderPrimitive.Root>
    </div>
  );
}

export interface SwitchProps
  extends Omit<ComponentProps<typeof SwitchPrimitive.Root>, "children" | "asChild"> {
  label: string;
  hint?: ReactNode;
  onLabel?: string;
  offLabel?: string;
}

export function Switch({
  label,
  hint,
  onLabel = "On",
  offLabel = "Off",
  id,
  className,
  ...props
}: SwitchProps) {
  const ownId = useId();
  const switchId = id ?? ownId;
  return (
    <div
      data-slot="heist-switch"
      className={cn("flex min-w-0 items-center justify-between gap-6", className)}
    >
      <div className="min-w-0">
        <label htmlFor={switchId} className={cn(labelStyle, "cursor-pointer")}>
          {label}
        </label>
        {hint && (
          <p id={`${switchId}-hint`} className="text-base">
            {hint}
          </p>
        )}
      </div>
      <SwitchPrimitive.Root
        id={switchId}
        aria-describedby={hint ? `${switchId}-hint` : undefined}
        className="heist-focus group relative h-11 w-24 shrink-0 -skew-x-6 cursor-pointer bg-heist-ink p-1 font-heist text-lg uppercase outline-3 outline-heist-paper disabled:pointer-events-none disabled:opacity-50"
        {...props}
      >
        <SwitchPrimitive.Thumb className="grid h-full w-12 place-items-center bg-heist-paper text-heist-ink data-[state=checked]:translate-x-10 data-[state=checked]:bg-heist-accent data-[state=checked]:text-heist-on-accent motion-safe:transition-transform motion-safe:duration-100">
          <span aria-hidden="true" className="group-data-[state=checked]:hidden">
            {offLabel}
          </span>
          <span aria-hidden="true" className="hidden group-data-[state=checked]:inline">
            {onLabel}
          </span>
        </SwitchPrimitive.Thumb>
      </SwitchPrimitive.Root>
    </div>
  );
}
