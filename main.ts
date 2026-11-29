// post-x entry: copies POST.json to the grader output dir, validating its shape.
// Node 22, standard library only. That is all the program has to do: the entry
// is the X post itself, and the house reads the post from X, not from this output.
//
// Build-time placeholder: POST.json may hold {"url": "PENDING_USER_POST"} while
// the video waits for its X post. The placeholder is copied with a warning and
// exit 0; any other malformed url fails hard, so a bad address can never ship.
//
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const PLACEHOLDER = 'PENDING_USER_POST';

const POST_URL =
  /^https:\/\/(?:www\.|mobile\.)?(?:x\.com|twitter\.com)\/(?:([^/\s]+)\/status\/(\d+)|i\/web\/status\/(\d+))(?:[?#].*)?$/;

const raw = readFileSync(join(BOT_DIR, 'POST.json'), 'utf8');
let post: unknown;
try {
  post = JSON.parse(raw);
} catch (err) {
  console.error(`POST.json is not valid JSON: ${(err as Error).message}`);
  process.exit(1);
}
if (typeof post !== 'object' || post === null || Array.isArray(post)) {
  console.error('POST.json must be a JSON object');
  process.exit(1);
}
const url = (post as Record<string, unknown>).url;
if (typeof url !== 'string' || url.length === 0) {
  console.error('POST.json must carry a "url" string');
  process.exit(1);
}
if (url === PLACEHOLDER) {
  console.warn('POST.json still holds the PENDING_USER_POST placeholder; copying as-is.');
} else {
  const m = POST_URL.exec(url);
  if (m === null) {
    console.error(`POST.json url is not an x.com/twitter.com status address: ${url}`);
    process.exit(1);
  }
  const handle = m[1];
  if (handle !== undefined && !/^[A-Za-z0-9_]{1,15}$/.test(handle)) {
    console.error(`POST.json url carries an implausible X handle: ${handle}`);
    process.exit(1);
  }
}
mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'POST.json'), raw, 'utf8');
console.log(`POST.json -> ${join(OUTPUT_DIR, 'POST.json')}`);
