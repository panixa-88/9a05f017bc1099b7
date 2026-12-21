// Shard the game-flood mutation sweep across N worker processes.
//
// Each worker runs the SAME harness on its OWN copy of the reconstruction: the gate reads that copy via the
// GAME_FLOOD_SRC env override, and the kit applies exactly one mutation at a time to it. No two workers touch the
// same file, so the verdict is identical to a serial run - this is pure parallelism.
//
//   node work/tmp/shard-game-flood.mjs [shards]      (default: min(6, cpus-2))
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawn } from "node:child_process";

const ROOT = process.cwd();
const SRC = process.env.FLOOD_SRC || path.join(ROOT, "reconstructed", "game-flood.js");
const HARNESS = path.join(ROOT, "work", "tmp", "mutate-game-flood.mjs");
const COUNT = Math.max(1, Number(process.argv[2]) || Math.min(6, Math.max(2, os.cpus().length - 2)));

const copies = [];
for (let i = 0; i < COUNT; i += 1) {
  const p = path.join(ROOT, "work", "tmp", "shard-src-" + i + ".js");
  fs.copyFileSync(SRC, p);
  copies.push(p);
}

const runShard = (i) => new Promise((resolve) => {
  const child = spawn(process.execPath, [HARNESS], {
    cwd: ROOT,
    env: { ...process.env, FLOOD_SRC: copies[i], SHARD_INDEX: String(i), SHARD_COUNT: String(COUNT) },
  });
  let out = "", err = "";
  child.stdout.on("data", (d) => { out += d; });
  child.stderr.on("data", (d) => { err += d; });
  child.on("close", (code) => resolve({ i, code, out, err }));
});

const started = Date.now();
const results = await Promise.all(copies.map((_, i) => runShard(i)));

let crashed = 0, problems = 0, total = 0, failed = 0, restoredBad = 0, preflight = 0;
for (const { i, code, out, err } of results) {
  if (/ANCHOR PRE-FLIGHT FAILED/.test(out)) {
    preflight += 1;
    console.log("shard " + i + ": " + out.trim().split("\n").slice(0, 8).join("\n  "));
    continue;
  }
  const summary = out.match(/---- (\d+) failed as they must, (\d+) problem\(s\); restored: exit (\d+); (\d+) total/);
  if (!summary) { crashed += 1; console.error("shard " + i + ": NO SUMMARY (exit " + code + ")\n  " + (out + err).trim().split("\n").slice(-6).join("\n  ")); continue; }
  const ok = Number(summary[1]), bad = Number(summary[2]), restored = Number(summary[3]), tot = Number(summary[4]);
  problems += bad; total += tot; failed += ok;
  if (restored !== 0) restoredBad += 1;
  const flagged = out.split("\n").filter((l) => /SURVIVOR |^FAIL |WRONGLY/.test(l));
  for (const line of flagged) console.log("shard " + i + ": " + line);
  if (bad || code !== 0) console.error("shard " + i + ": exit " + code + ", " + bad + " problem(s)");
}

const seconds = Math.round((Date.now() - started) / 1000);
console.log("---- SHARDED (" + COUNT + " shards, " + seconds + "s): " + total + " total, " + failed + " failed as they must, " + problems + " problem(s)"
  + (preflight ? ", " + preflight + " preflight-failed" : "") + (restoredBad ? ", " + restoredBad + " restore-bad" : "") + (crashed ? ", " + crashed + " crashed" : ""));

for (const p of copies) { try { fs.unlinkSync(p); } catch { /* left for inspection */ } }

const bad = problems + preflight + restoredBad + crashed;
process.exitCode = bad ? 1 : 0;
