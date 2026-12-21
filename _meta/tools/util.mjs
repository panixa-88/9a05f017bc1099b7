import { fileURLToPath } from "node:url";
import path from "node:path";
import fs from "node:fs";

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..");

/** Parse --flag value pairs into an object. */
export function args(argv = process.argv.slice(2)) {
  const out = {};
  for (let index = 0; index < argv.length; index += 1) {
    const token = argv[index];
    if (!token.startsWith("--")) continue;
    const key = token.slice(2);
    const next = argv[index + 1];
    if (next === undefined || next.startsWith("--")) out[key] = true;
    else { out[key] = next; index += 1; }
  }
  return out;
}

export function phaseDir(phase) {
  const number = String(phase).replace(/^P/i, "").padStart(2, "0");
  const hit = fs.readdirSync(ROOT).find((name) => name.startsWith(`phase-${number}-`));
  if (!hit) throw new Error(`no phase dir for ${phase}`);
  return path.join(ROOT, hit);
}

export function readJson(file, fallback) {
  try { return JSON.parse(fs.readFileSync(file, "utf8")); } catch { return fallback; }
}

export function writeJson(file, value) {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, `${JSON.stringify(value, null, 2)}\n`, "utf8");
}

export function now() { return new Date().toISOString().replace(/\.\d+Z$/, "Z"); }

export function evidencePath(phase, task) {
  return path.join(phaseDir(phase), "evidence", `${task}.json`);
}

/**
 * Project-relative raw destination for a remote path. Code, CSS and HTML
 * flatten to their basename under raw/js, raw/css and raw/html; manifests keep
 * their remote directories because two of them share a basename. Everything
 * else keeps its full remote path, because art basenames collide 534 times
 * between art/ and textures/art-textures/.
 */
export function rawFor(remotePath) {
  const rest = String(remotePath).replace(/^\.\//, "");
  const ext = path.extname(rest).toLowerCase();
  const base = path.basename(rest);
  if (ext === ".html") return path.join("raw", "html", base);
  if (ext === ".css") return path.join("raw", "css", base);
  if (ext === ".js") return path.join("raw", "js", base);
  if (ext === ".json") return path.join("raw", "manifests", rest);
  if (ext === ".wasm") return path.join("raw", "wasm", base);
  return path.join("raw", rest);
}