// Copies what the command needs out of the repository, before packing.
import { copyFileSync, readFileSync, writeFileSync } from "node:fs";

const at = (path) => new URL(path, import.meta.url);

const { items } = JSON.parse(readFileSync(at("../registry.json"), "utf8"));
const list = items.map(({ name, description }) => ({ name, description }));
writeFileSync(at("items.json"), `${JSON.stringify(list, null, 2)}\n`);
copyFileSync(at("../plugin/skills/heist-ui/SKILL.md"), at("SKILL.md"));
copyFileSync(at("../LICENSE"), at("LICENSE"));
