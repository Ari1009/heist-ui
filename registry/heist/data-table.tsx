"use client";

import { useState, type ReactNode } from "react";

import { cn } from "@/lib/utils";

type Value = string | number | null | undefined;

export interface Column<Row> {
  /** The field this column reads, and sorts by. */
  key: Extract<keyof Row, string>;
  label: string;
  align?: "left" | "right";
  sortable?: boolean;
  /** Shows something other than the plain value. */
  render?: (row: Row) => ReactNode;
}

export interface DataTableProps<Row> {
  /** What the table shows. */
  caption: string;
  columns: Column<Row>[];
  rows: Row[];
  /** The field that is different for every row. */
  rowKey: Extract<keyof Row, string>;
  /** Shown when there are no rows. */
  empty?: ReactNode;
  className?: string;
}

function compare(a: Value, b: Value) {
  if (typeof a === "number" && typeof b === "number") return a - b;
  return String(a).localeCompare(String(b), undefined, { numeric: true });
}

/** A table you can sort. On phones, each row becomes a card. */
export function DataTable<Row extends object>({
  caption,
  columns,
  rows,
  rowKey,
  empty = "Nothing here yet.",
  className,
}: DataTableProps<Row>) {
  const [sort, setSort] = useState<{ key: string; down: boolean } | null>(null);
  const read = (row: Row, key: string) => (row as Record<string, Value>)[key];

  const sorted = sort
    ? [...rows].sort((a, b) => {
        const [x, y] = [read(a, sort.key), read(b, sort.key)];
        // Empty ones go last, whichever way it's sorted.
        if (x == null || y == null) return Number(x == null) - Number(y == null);
        return sort.down ? compare(y, x) : compare(x, y);
      })
    : rows;

  // Roles are written out because changing `display` on phones would
  // otherwise make browsers forget that this is a table.
  return (
    <table
      role="table"
      data-slot="heist-data-table"
      className={cn("w-full border-separate border-spacing-y-1.5 max-sm:block", className)}
    >
      <caption className="mb-3 w-fit -rotate-1 text-left font-heist text-3xl leading-tight uppercase max-sm:block">
        {caption}
      </caption>
      <thead role="rowgroup" className="max-sm:block">
        <tr role="row" className="max-sm:mb-3 max-sm:flex max-sm:flex-wrap max-sm:gap-1.5">
          {columns.map(({ key, label, align, sortable = true }) => {
            const on = sort?.key === key;
            return (
              <th
                key={key}
                role="columnheader"
                scope="col"
                aria-sort={on ? (sort.down ? "descending" : "ascending") : undefined}
                className={cn(
                  "bg-heist-ink p-0 font-heist text-base font-normal tracking-wide text-heist-paper uppercase",
                  align === "right" ? "text-right" : "text-left",
                  !sortable && "px-4 max-sm:hidden",
                )}
              >
                {sortable ? (
                  <button
                    type="button"
                    onClick={() => setSort({ key, down: on ? !sort.down : false })}
                    className={cn(
                      "heist-focus inline-flex min-h-11 w-full cursor-pointer items-center gap-2 px-4 uppercase hover:bg-heist-accent hover:text-heist-on-accent",
                      align === "right" && "sm:justify-end",
                      on && "bg-heist-accent text-heist-on-accent",
                    )}
                  >
                    {label}
                    <svg
                      viewBox="0 0 20 20"
                      aria-hidden="true"
                      className={cn(
                        "size-3 shrink-0 fill-current",
                        !on && "opacity-40",
                        on && sort.down && "rotate-180",
                      )}
                    >
                      <path d="m10 2 9 16-9-4-9 4z" />
                    </svg>
                  </button>
                ) : (
                  label
                )}
              </th>
            );
          })}
        </tr>
      </thead>
      <tbody role="rowgroup" className="max-sm:grid max-sm:gap-3">
        {sorted.map((row) => (
          <tr
            key={String(row[rowKey])}
            role="row"
            className="group max-sm:block max-sm:border-4 max-sm:border-heist-ink"
          >
            {columns.map((column) => (
              <td
                key={column.key}
                role="cell"
                className={cn(
                  "border-y-3 border-heist-ink bg-heist-paper px-4 py-2.5 text-heist-ink first:border-l-3 last:border-r-3 sm:group-hover:bg-heist-accent sm:group-hover:text-heist-on-accent",
                  "max-sm:flex max-sm:justify-between max-sm:gap-4 max-sm:border-none max-sm:py-1.5",
                  column.align === "right" && "text-right tabular-nums",
                )}
              >
                <span
                  aria-hidden="true"
                  className="shrink-0 font-heist tracking-wide uppercase sm:hidden"
                >
                  {column.label}
                </span>
                <span className="min-w-0 [overflow-wrap:anywhere] max-sm:text-right">
                  {column.render ? column.render(row) : (read(row, column.key) ?? "–")}
                </span>
              </td>
            ))}
          </tr>
        ))}
        {!rows.length && (
          <tr role="row" className="max-sm:block">
            <td
              role="cell"
              colSpan={columns.length}
              className="border-3 border-heist-ink bg-heist-paper px-4 py-8 text-center text-heist-ink max-sm:block"
            >
              {empty}
            </td>
          </tr>
        )}
      </tbody>
    </table>
  );
}
