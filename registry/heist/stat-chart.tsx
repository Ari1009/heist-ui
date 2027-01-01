import type { ComponentProps } from "react";

import { cn } from "@/lib/utils";

export interface Stat {
  label: string;
  value: number;
}

export interface StatChartProps extends Omit<ComponentProps<"figure">, "children"> {
  /** Works best with 3 to 8 stats. */
  stats: Stat[];
  /** What the chart shows. Read out by screen readers. */
  title: string;
  /** The value at the outer edge. */
  max?: number;
}

const RADIUS = 104;
const RINGS = [1, 0.75, 0.5, 0.25];

// Rounded so the server and the browser print the same number.
function point(index: number, count: number, radius: number) {
  const angle = (index / count) * Math.PI * 2 - Math.PI / 2;
  return [
    Math.round(Math.cos(angle) * radius * 100) / 100,
    Math.round(Math.sin(angle) * radius * 100) / 100,
  ] as const;
}

export function StatChart({ stats, title, max = 100, className, ...props }: StatChartProps) {
  const count = stats.length;
  const share = (value: number) => Math.min(Math.max(value / max, 0), 1) || 0;
  const ring = (size: number) =>
    stats.map((_, index) => point(index, count, RADIUS * size).join()).join(" ");

  return (
    <figure
      data-slot="heist-stat-chart"
      className={cn("w-full max-w-md", className)}
      {...props}
    >
      <table className="sr-only">
        <caption>{title}</caption>
        <tbody>
          {stats.map((stat) => (
            <tr key={stat.label}>
              <th scope="row">{stat.label}</th>
              <td>
                {stat.value} out of {max}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <svg viewBox="-200 -172 400 344" aria-hidden="true" className="w-full overflow-visible">
        <g className="fill-heist-ink">
          <polygon points={ring(1.16)} transform="rotate(-5)" />
        </g>
        {RINGS.map((size, index) => (
          <polygon
            key={size}
            points={ring(size)}
            className={index % 2 ? "fill-heist-ink" : "fill-heist-paper"}
          />
        ))}
        <g className="motion-safe:animate-[heist-pop_450ms_ease-out_both]">
          <polygon
            points={stats
              .map((stat, index) => point(index, count, RADIUS * share(stat.value)).join())
              .join(" ")}
            className="fill-heist-accent stroke-heist-paper"
            strokeWidth="4"
            strokeLinejoin="bevel"
          />
        </g>
        {stats.map((stat, index) => {
          const [x, y] = point(index, count, RADIUS * 1.28);
          const width = Math.max(stat.label.length * 9.5 + 20, 60);
          return (
            <g key={stat.label} transform={`translate(${x} ${y}) rotate(${index % 2 ? 3 : -4})`}>
              <rect x={-width / 2} y="-22" width={width} height="25" className="fill-heist-ink" />
              <text
                y="-4"
                textAnchor="middle"
                className="fill-heist-paper font-heist text-[16px] uppercase"
              >
                {stat.label}
              </text>
              <rect x="-20" y="2" width="40" height="22" className="fill-heist-accent" />
              <text
                y="18.5"
                textAnchor="middle"
                className="fill-heist-on-accent font-heist text-[16px]"
              >
                {stat.value}
              </text>
            </g>
          );
        })}
      </svg>
    </figure>
  );
}
