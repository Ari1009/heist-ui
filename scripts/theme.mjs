// Writes app/heist.css from the theme in registry.json, so this site uses
// exactly what `shadcn add` gives everyone else.
import { readFileSync, writeFileSync } from "node:fs";

const { items } = JSON.parse(readFileSync("registry.json", "utf8"));
const { css, cssVars } = items.find((item) => item.name === "theme");

const block = (name, body, pad = "") => {
  const lines = Object.entries(body).map(([key, value]) =>
    typeof value === "string" ? `${pad}  ${key}: ${value};` : block(key, value, `${pad}  `),
  );
  return `${pad}${name} {\n${lines.join("\n")}\n${pad}}`;
};
const vars = (group) => Object.fromEntries(Object.entries(group).map(([k, v]) => [`--${k}`, v]));
const colors = Object.fromEntries(Object.keys(cssVars.light).map((k) => [`--color-${k}`, `var(--${k})`]));

const imports = Object.keys(css).filter((key) => key.startsWith("@import"));
const rules = Object.entries(css).filter(([key]) => !key.startsWith("@import"));

writeFileSync(
  "app/heist.css",
  [
    "/* Made by scripts/theme.mjs from registry.json. Edit that instead. */",
    ...imports.map((line) => `${line};`),
    block(":root", vars(cssVars.light)),
    block("@theme inline", { ...vars(cssVars.theme), ...colors }),
    ...rules.map(([key, value]) => block(key, value)),
  ].join("\n\n") + "\n",
);
