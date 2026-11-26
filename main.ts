// post-x-promote-make-your-own-bounty-01 — entry program (Node 22, stdlib only).
//
// The scored thing is a post on X: one quote of make.fun's make-your-own-bounty
// announcement (https://x.com/makefunai/status/2124915864336236646), carrying its
// own photo, a make.fun link, the @makefunai tag and the play code. POST.json in
// this repository's root names that post's address; all this program does is
// carry that file into the grader's output directory, byte for byte.
//
// When run outside the grader, point the two directories at local paths:
//   MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const source = join(botDir, 'POST.json');
const target = join(outDir, 'POST.json');

mkdirSync(outDir, { recursive: true });

try {
  const post = readFileSync(source, 'utf8');
  const parsed: unknown = JSON.parse(post);
  if (typeof parsed !== 'object' || parsed === null || Array.isArray(parsed)) {
    throw new Error('POST.json must contain a JSON object');
  }
  const url = (parsed as { url?: unknown }).url;
  if (typeof url !== 'string' || url.length === 0) {
    throw new Error('POST.json must contain a non-empty "url" string');
  }
  if (!/^https:\/\/x\.com\/[^/]+\/status\/\d+\/?$/.test(url)) {
    throw new Error(`POST.json "url" is not an X status address: ${url}`);
  }
  writeFileSync(target, post);
} catch (error) {
  console.error(`POST.json could not be copied from ${source}: ${(error as Error).message}`);
  process.exit(1);
}
