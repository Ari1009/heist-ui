#!/usr/bin/env node
import { spawnSync } from "node:child_process";
import { cpSync, existsSync, mkdirSync, readFileSync } from "node:fs";
import { homedir } from "node:os";
import { dirname, join } from "node:path";

const REPO = "Ari1009/heist-ui";
const read = (name) => readFileSync(new URL(name, import.meta.url), "utf8");

const HELP = `
  Heist UI: loud, slanted React components.

  npx heist-ui init               set up shadcn if needed, then add the theme
                                  and the Claude Code skill
  npx heist-ui add button card    add components
  npx heist-ui add all            add everything
  npx heist-ui list               show every component
  npx heist-ui skill              add the Claude Code skill to this project
  npx heist-ui skill --global     add it for all your projects

  Options
    -y, --yes          don't ask questions
    -o, --overwrite    replace files you already have

  https://github.com/${REPO}
`;

class Problem extends Error {}

// Use whatever they ran this with: npx, pnpm dlx, yarn dlx or bunx.
function runner() {
  const agent = process.env.npm_config_user_agent ?? "";
  if (agent.startsWith("pnpm")) return ["pnpm", "dlx"];
  if (agent.startsWith("bun")) return ["bunx"];
  if (/^yarn\/[2-9]/.test(agent)) return ["yarn", "dlx"];
  return ["npx", "--yes"];
}

function shadcn(...args) {
  const [command, ...first] = runner();
  // npx hands its own --package down to us. Left in, the npx below would use
  // it too and never fetch shadcn.
  const { npm_config_package: _, ...env } = process.env;
  const { status, error } = spawnSync(command, [...first, "shadcn@latest", ...args], {
    stdio: "inherit",
    env,
    // Windows can't start npx without a shell. Everything in args is either
    // written in this file or checked against the list of components.
    shell: process.platform === "win32",
  });
  if (error) throw new Problem(`Couldn't start ${command}: ${error.message}`);
  if (status !== 0) throw new Problem("shadcn stopped before it was done. See the message above.");
}

function addSkill(isGlobal) {
  const folder = join(isGlobal ? homedir() : ".", ".claude", "skills", "heist-ui");
  const file = join(folder, "SKILL.md");
  const had = existsSync(file);
  mkdirSync(dirname(file), { recursive: true });
  cpSync(new URL("SKILL.md", import.meta.url), file);
  console.log(`${had ? "Updated" : "Added"} the Claude Code skill: ${file}`);
}

function needProject() {
  if (!existsSync("package.json"))
    throw new Problem("There's no package.json here. Run this inside your React project.");
}

function main(argv) {
  const known = { "-y": "--yes", "-o": "--overwrite" };
  const all = argv.map((arg) => known[arg] ?? arg);
  const flags = all.filter((arg) => arg.startsWith("-"));
  const [command, ...names] = all.filter((arg) => !arg.startsWith("-"));
  const items = JSON.parse(read("items.json"));

  if (flags.includes("--version") || flags.includes("-v"))
    return console.log(JSON.parse(read("package.json")).version);
  if (!command || command === "help" || flags.includes("--help") || flags.includes("-h"))
    return console.log(HELP);

  const allowed = command === "skill" ? ["--global", "-g"] : ["--yes", "--overwrite"];
  const odd = flags.find((flag) => !allowed.includes(flag));
  if (odd) throw new Problem(`I don't know the option ${odd}. Try: npx heist-ui help`);

  switch (command) {
    case "list": {
      const width = Math.max(...items.map(({ name }) => name.length));
      for (const { name, description } of items)
        console.log(`  ${name.padEnd(width)}  ${description}`);
      return;
    }
    case "skill":
      return addSkill(flags.length > 0);
    case "init": {
      needProject();
      const yes = flags.filter((flag) => flag === "--yes");
      if (!existsSync("components.json"))
        shadcn("init", ...(yes.length ? ["--yes", "--base", "radix", "--preset", "nova"] : []));
      shadcn("add", ...flags, `${REPO}/theme`);
      addSkill(false);
      console.log("\nReady. Add something: npx heist-ui add button");
      return;
    }
    case "add": {
      needProject();
      if (!names.length) throw new Problem("Add what? See the names with: npx heist-ui list");
      const wrong = names.filter((name) => !items.some((item) => item.name === name));
      if (wrong.length)
        throw new Problem(
          `There's no ${wrong.join(" or ")}. See the names with: npx heist-ui list`,
        );
      if (!existsSync("components.json"))
        throw new Problem("This project isn't set up yet. Run this first: npx heist-ui init");
      return shadcn("add", ...flags, ...names.map((name) => `${REPO}/${name}`));
    }
    default:
      throw new Problem(`I don't know "${command}". Try: npx heist-ui help`);
  }
}

try {
  main(process.argv.slice(2));
} catch (error) {
  if (!(error instanceof Problem)) throw error;
  console.error(error.message);
  process.exitCode = 1;
}
