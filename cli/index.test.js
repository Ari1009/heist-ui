import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { chmodSync, existsSync, mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { delimiter, join } from "node:path";
import { fileURLToPath } from "node:url";
import { before, beforeEach, test } from "node:test";

const cli = fileURLToPath(new URL("index.js", import.meta.url));
let cwd;

before(() => {
  spawnSync(process.execPath, [fileURLToPath(new URL("prepack.js", import.meta.url))]);
});
beforeEach(() => {
  cwd = mkdtempSync(join(tmpdir(), "heist-"));
  // Stands in for npx and writes down what it was asked to run.
  const npx = join(cwd, "npx");
  writeFileSync(npx, `#!/bin/sh\necho "$@$npm_config_package" >> "${cwd}/calls"\n`);
  chmodSync(npx, 0o755);
});

const run = (...args) =>
  spawnSync(process.execPath, [cli, ...args], {
    cwd,
    encoding: "utf8",
    env: { ...process.env, HOME: cwd, npm_config_user_agent: "", npm_config_package: "heist-ui", PATH: cwd + delimiter + process.env.PATH },
  });
const calls = () =>
  existsSync(join(cwd, "calls")) ? readFileSync(join(cwd, "calls"), "utf8").trim().split("\n") : [];
const project = (...files) => files.forEach((file) => writeFileSync(join(cwd, file), "{}"));

test("shows help and lists every component", () => {
  assert.match(run().stdout, /npx heist-ui add/);
  assert.match(run("list").stdout, /color-wheel +Pick a color/);
});

test("adds components from the repository", () => {
  project("package.json", "components.json");
  assert.equal(run("add", "button", "card", "-o").status, 0);
  assert.deepEqual(calls(), [
    "--yes shadcn@latest add --overwrite Ari1009/heist-ui/button Ari1009/heist-ui/card",
  ]);
});

test("keeps files that were changed when nobody can answer", () => {
  project("package.json", "components.json");
  const question = (file) =>
    `printf '\\033[1mThe file ${file} already exists. Would you like to overwrite?\\033[22m (y/N)'; read a; echo "$a" >> "${cwd}/calls"`;
  writeFileSync(join(cwd, "npx"), `#!/bin/sh\n${question("button.tsx")}\n${question("form.tsx")}\necho; echo "  - form.tsx"; cat > /dev/null\n`);
  const { status, stdout } = run("add", "login-page", "--yes");
  assert.equal(status, 0);
  assert.deepEqual(calls(), ["n", "n"]);
  assert.match(stdout, /Kept your own version of button\.tsx, form\.tsx/);
});

test("refuses names and options it doesn't know", () => {
  project("package.json", "components.json");
  for (const args of [["add", "buton"], ["add", "button;ls"], ["add"], ["add", "button", "--cwd=/"], ["steal"]]) {
    const { status, stderr } = run(...args);
    assert.equal(status, 1, args.join(" "));
    assert.match(stderr, /npx heist-ui (list|help)/);
  }
  assert.deepEqual(calls(), []);
});

test("sets up a project, once", () => {
  assert.match(run("init").stderr, /no package.json/);
  project("package.json");
  assert.match(run("add", "button").stderr, /npx heist-ui init/);
  run("init", "--yes");
  assert.match(calls()[0], /shadcn@latest init --yes/);
  assert.match(calls()[1], /add --yes Ari1009\/heist-ui\/theme/);
  assert.ok(existsSync(join(cwd, ".claude/skills/heist-ui/SKILL.md")));
  project("components.json");
  run("init");
  assert.equal(calls().length, 3);
});

test("adds the skill for every project", () => {
  assert.match(run("skill", "--global").stdout, /^Added/);
  assert.match(run("skill", "--global").stdout, /^Updated/);
  assert.ok(existsSync(join(cwd, ".claude/skills/heist-ui/SKILL.md")));
});
