// Post-X nine-seconds — entry runner (resubmit #3).
// Copies POST.json (the X post that carries our video) into the
// directory the grader names via MAKEFUN_OUTPUT_DIR, so the entry
// can be scored from the live post. Node 22, standard library only.

import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const sourcePath = join(here, "POST.json");
const outDir = process.env.MAKEFUN_OUTPUT_DIR || join(here, "output");
const outPath = join(outDir, "POST.json");

function fail(message) {
  console.error(`main.ts: ${message}`);
  process.exit(1);
}

// A post address is a status page on x.com or twitter.com:
// https://x.com/<handle>/status/<digits> (query strings allowed).
function isStatusAddress(value) {
  if (typeof value !== "string" || value.length === 0) return false;
  let parsed;
  try {
    parsed = new URL(value);
  } catch {
    return false;
  }
  const host = parsed.hostname.toLowerCase();
  const onX = host === "x.com" || host.endsWith(".x.com");
  const onTwitter = host === "twitter.com" || host.endsWith(".twitter.com");
  if (!onX && !onTwitter) return false;
  return /^\/[^/]+\/status\/[0-9]+/.test(parsed.pathname);
}

let raw;
try {
  raw = readFileSync(sourcePath);
} catch {
  fail(`cannot read ${sourcePath}`);
}

let doc;
try {
  doc = JSON.parse(raw.toString("utf8"));
} catch {
  fail("POST.json is not valid JSON");
}
if (!doc || typeof doc !== "object" || Array.isArray(doc)) {
  fail("POST.json must be a JSON object with a url field");
}
if (!isStatusAddress(doc.url)) {
  fail(`url is not an x.com/twitter.com status address: ${String(doc.url)}`);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, raw);

// Read-back self-check: the copy must be byte-identical to the source,
// and the copied file must re-parse to the same status address.
const copied = readFileSync(outPath);
if (!copied.equals(raw)) {
  fail("read-back mismatch: copied POST.json differs from the source");
}
let copiedDoc;
try {
  copiedDoc = JSON.parse(copied.toString("utf8"));
} catch {
  fail("read-back mismatch: copied POST.json does not parse");
}
if (!copiedDoc || copiedDoc.url !== doc.url || !isStatusAddress(copiedDoc.url)) {
  fail("read-back mismatch: copied POST.json url differs or is not a status address");
}

console.log(`wrote ${outPath} (${raw.length} bytes) for ${doc.url}`);
