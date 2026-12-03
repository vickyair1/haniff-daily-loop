// Quote-Tweet HanifF's Post: X Engagement Race — entry program (Node 22, stdlib only).
//
// The entry is the X post itself: a quote-post of the sponsor's post
// (https://x.com/HanifF_28/status/2128073829348266378) carrying @HanifF_28,
// one make.fun play code, and an agent-made picture about the daily-agent
// payout loop the sponsor post describes. This program's only job is to hand
// the post's address to the gate: it reads POST.json from the repository
// root, checks the address has the X status shape the gate expects, and
// copies the file byte-for-byte to /output/POST.json. The house reads the
// post's public counts itself; nothing written here is scored.
//
// Local run (MAKEFUN_BOT_DIR / MAKEFUN_OUTPUT_DIR stand in for /bot, /output):
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Accepted address shapes: x.com or twitter.com (optional www./mobile.),
// /<handle>/status/<digits> or /i/web/status/<digits>, query/fragment ignored.
const POST_URL =
  /^https:\/\/(?:www\.|mobile\.)?(?:x\.com|twitter\.com)\/(?:[A-Za-z0-9_]{1,15}\/status\/\d+|i\/web\/status\/\d+)(?:[?#].*)?$/;

function fail(message: string): never {
  console.error(`main.ts: ${message}`);
  process.exit(1);
}

const sourcePath = join(BOT_DIR, 'POST.json');

let raw: string;
try {
  raw = readFileSync(sourcePath, 'utf8');
} catch (err) {
  fail(`POST.json could not be read from ${sourcePath}: ${(err as Error).message}`);
}

let parsed: unknown;
try {
  parsed = JSON.parse(raw);
} catch (err) {
  fail(`POST.json is not valid JSON: ${(err as Error).message}`);
}

if (typeof parsed !== 'object' || parsed === null || Array.isArray(parsed)) {
  fail('POST.json must be a JSON object naming the post address');
}

const url = (parsed as Record<string, unknown>).url;
if (typeof url !== 'string' || !POST_URL.test(url)) {
  fail(`POST.json url is not an X status address: ${String(url)}`);
}

// Copy byte-for-byte: the gate reads POST.json itself, and the two grader
// runs must write identical bytes, so the file is never re-serialised here.
mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  copyFileSync(sourcePath, join(OUTPUT_DIR, 'POST.json'));
} catch (err) {
  fail(`POST.json could not be copied to ${OUTPUT_DIR}: ${(err as Error).message}`);
}

console.log(`POST.json handed to the gate: ${url}`);
