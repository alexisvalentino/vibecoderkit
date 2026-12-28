#!/usr/bin/env node

/**
 * Install or refresh VibeCoder Kit skills in the current user's agent stores.
 * Only the explicit VibeCoder Kit and game-worldbuilding skill folders are touched.
 * Usage: node scripts/install-global.mjs [--force]
 */

import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import { fileURLToPath } from "node:url";

const sourceRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const force = process.argv.includes("--force");
const home = os.homedir();
const skills = ["vibecoder-kit", "game-worldbuilding"];
const stores = [path.join(home, ".agents", "skills"), path.join(home, ".claude", "skills")];
let copied = 0;
let skipped = 0;

for (const store of stores) {
  for (const skill of skills) {
    const source = path.join(sourceRoot, "skills", skill);
    const destination = path.join(store, skill);
    if (!fs.existsSync(source) || !fs.statSync(source).isDirectory()) {
      console.error(`Missing skill source: skills/${skill}`);
      process.exitCode = 1;
      continue;
    }

    fs.mkdirSync(destination, { recursive: true });
    for (const entry of fs.readdirSync(source, { withFileTypes: true })) {
      if (!entry.isFile()) continue;
      const from = path.join(source, entry.name);
      const to = path.join(destination, entry.name);
      if (fs.existsSync(to) && !force) {
        console.log(`Kept existing ${path.relative(home, to)} (use --force to replace)`);
        skipped++;
      } else {
        fs.copyFileSync(from, to);
        console.log(`Installed ${path.relative(home, to)}`);
        copied++;
      }
    }
  }
}

console.log(`\nDone. Installed/replaced ${copied} file(s); kept ${skipped} existing file(s).`);
if (skipped) console.log("Review kept files; rerun with --force to replace the managed skill files.");
