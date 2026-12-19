// The shared mutation harness runner. Encodes the E9m lesson: a SURVIVOR is usually a bad mutation, not a weak
// fixture, so the kit refuses to pass quietly and prints an ESCALATION HINT for every survivor.
//
//   import { runMutations } from "../../_meta/tools/mutation-kit.mjs";
//   runMutations({
//     file: "reconstructed/city-x.js",
//     gate: "_meta/tools/verify-city-x.mjs",
//     mutations: [[name, from, to], ...],
//     withdrawn: [[name, from, to, reason], ...],
//   });
//
// It asserts the baseline is GREEN, applies each mutation (exactly one textual match required), runs the gate, and
// restores. Exit code is non-zero unless: every mutation FAILS the gate, and every withdrawal SURVIVES it.
//
// A survivor that is not withdrawn is reported with a hint:
//   - if `from`/`to` differ only in a number, the delta is printed and a COARSE change is suggested (x2, +100),
//   - if the change is a comparison/logical operator, flipping it is suggested,
//   - otherwise it says the site may be genuinely pinned - check before blaming the fixture.
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";

// Windows occasionally returns a transient UNKNOWN/EPERM/EBUSY from writeFileSync while another process
// (antivirus, an editor, a still-closing gate) holds the file. Retry briefly instead of aborting the run.
// Write through a sibling temp file and rename, so a hard kill (server restart) can never leave the target
// half-written or NUL-filled: the rename is atomic, so the file is always the old or the new bytes.
const RETRY = new Set(["UNKNOWN", "EPERM", "EBUSY", "EACCES"]);
const sleep = (ms) => Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, ms);
function writeFile(file, content) {
  const tmp = file + ".tmp";
  for (let attempt = 0; attempt < 40; attempt += 1) {
    try {
      fs.writeFileSync(tmp, content);
      fs.renameSync(tmp, file);
      return;
    } catch (error) {
      if (attempt === 39 || !RETRY.has(error.code)) throw error;
      sleep(50);
    }
  }
}

function runGate(gate, timeout, env) {
  try {
    execFileSync(process.execPath, [gate], { stdio: "pipe", timeout, env: env ? { ...process.env, ...env } : undefined });
    return 0;
  } catch (error) {
    return error.status ?? 1;
  }
}

function hint(from, to) {
  const nf = (from.match(/-?\d+(?:\.\d+)?/g) || []).map(Number);
  const nt = (to.match(/-?\d+(?:\.\d+)?/g) || []).map(Number);
  if (nf.length && nf.length === nt.length) {
    let idx = -1;
    for (let i = 0; i < nf.length; i += 1) if (nf[i] !== nt[i]) { idx = i; break; }
    if (idx >= 0) {
      const delta = Math.abs(nt[idx] - nf[idx]);
      if (delta > 0 && delta <= 0.5) {
        return "LIKELY NO-OP: the change is only " + delta + " on a number. Try a COARSE change at the same site (x2, or +100), or swap an operator (min<->max, <->>=).";
      }
      return "numeric change of " + delta + " - if it survived, try x2 / +100 at the same site.";
    }
  }
  const ops = ["<=", ">=", "===", "!==", "<", ">", "+", "-", "&&", "||"];
  for (const op of ops) {
    if (from.split(op).length !== to.split(op).length) {
      return "operator change (" + op + ") - if it survived, flip the comparison (min<->max, < -> >=, && -> ||).";
    }
  }
  return "no obvious no-op pattern - CHECK the change is observable before blaming the fixture.";
}

export function runMutations({ file, gate, mutations, withdrawn = [], timeout = 120000, src, fast = false, shard, caseHints = null }) {
  const original = fs.readFileSync(file, "utf8");
  // Optional env for the gate: `src` points the gate at THIS (per-shard) source copy; `fast` makes a mutation run
  // exit non-zero on the first differing case and skip the evidence write (identical signal, far less work).
  const env = {
    ...(src ? { GAME_FLOOD_SRC: path.resolve(src) } : {}),
    ...(fast ? { GATE_FAST: "1" } : {}),
  };
  // Fast anchor pre-flight (over the FULL list, before sharding): a literal reused across slices makes an earlier
  // mutation AMBIGUOUS, which would only surface after the whole (long) gate loop. Check every anchor's uniqueness
  // first so ANY shard fails in seconds. Then shard the work only after the anchors are known good.
  const anchorProblems = [];
  for (const [name, from] of [...mutations, ...withdrawn]) {
    const hits = original.split(from).length - 1;
    if (hits !== 1) anchorProblems.push(name + ": " + (hits === 0 ? "PATTERN NOT FOUND" : "PATTERN AMBIGUOUS (" + hits + ")"));
  }
  if (anchorProblems.length) {
    console.log("ANCHOR PRE-FLIGHT FAILED (" + anchorProblems.length + ") - re-anchor before the gate loop:");
    for (const problem of anchorProblems) console.log("  " + problem);
    process.exit(1);
  }
  // PREFLIGHT_ONLY=1 stops here: every anchor is unique, no gate is run. Use it before a commit so a
  // new slice that duplicates an earlier literal is caught in under a second instead of after a full sweep.
  if (process.env.PREFLIGHT_ONLY === "1") {
    console.log("PRE-FLIGHT OK: " + (mutations.length + withdrawn.length) + " anchors unique (" + mutations.length + " mutations, " + withdrawn.length + " withdrawn)");
    process.exit(0);
  }
  if (shard) {
    const [index, count] = shard;
    mutations = mutations.filter((_, i) => i % count === index);
    withdrawn = withdrawn.filter((_, i) => i % count === index);
  }
  if (runGate(gate, timeout, env) !== 0) {
    console.log("BASELINE IS RED - refusing to run mutations");
    process.exit(1);
  }
  console.log("baseline green");

  const survivors = [];
  const broken = [];
  let ok = 0;

  const apply = (from, to, name) => {
    const hits = original.split(from).length - 1;
    if (hits === 0) { broken.push(name + ": PATTERN NOT FOUND"); return false; }
    if (hits > 1) { broken.push(name + ": PATTERN AMBIGUOUS (" + hits + ")"); return false; }
    writeFile(file, original.replace(from, to));
    if (!fs.readFileSync(file, "utf8").includes(to)) { broken.push(name + ": WRITE DID NOT LAND"); return false; }
    return true;
  };

  try {
    for (const [name, from, to] of mutations) {
      if (!apply(from, to, name)) continue;
      // `caseHints[name]` is the complete set of gate cases that observed this mutation in a GATE_TRACE_CASES run.
      // Present (even empty) => run only those cases; absent => run every case (the sound default).
      const hint = caseHints && Object.prototype.hasOwnProperty.call(caseHints, name) ? caseHints[name] : null;
      const status = runGate(gate, timeout, hint ? { ...env, GATE_CASES: hint.join(",") } : env);
      writeFile(file, original);
      if (status === 1) { ok += 1; console.log(name + ": exit 1 (FAILS, as it must)"); }
      else { survivors.push([name, from, to, status]); console.log(name + ": exit " + status + "  <-- SURVIVED"); }
    }

    const badWithdrawals = [];
    for (const [name, from, to, reason] of withdrawn) {
      if (!apply(from, to, name)) continue;
      const status = runGate(gate, timeout, env);
      writeFile(file, original);
      if (status === 0) console.log(name + ": exit 0 (SURVIVES, as withdrawn: " + reason + ")");
      else badWithdrawals.push(name + ": exit " + status + " <-- WITHDRAWN WRONGLY, IT IS OBSERVABLE");
    }

    for (const b of broken) console.log("FAIL " + b);
    for (const b of badWithdrawals) console.log("FAIL " + b);
    for (const [name] of survivors) console.log("SURVIVOR " + name);
    for (const [name, from, to] of survivors) console.log("  HINT " + name + ": " + hint(from, to));

    const bad = broken.length + badWithdrawals.length + survivors.length;
    console.log("---- " + ok + " failed as they must, " + bad + " problem(s); restored: exit " + runGate(gate, timeout, env) + "; " + (mutations.length + withdrawn.length) + " total");
    if (bad) process.exitCode = 1;
  } finally {
    writeFile(file, original);
  }
}