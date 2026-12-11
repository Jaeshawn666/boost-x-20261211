// Entry program for the make.fun bounty boost-x-daily-20261210-2000 (Node 22,
// standard library only). It copies POSTS.json from the repository root to
// /output/POSTS.json and exits 0. That is all it has to do: the entry is the
// posts themselves — four quote posts of your own on X, each answering a
// different @makefunai pool post, each carrying make.fun or @makefunai and
// your play code, with each answered post liked from the same account. The
// house reads POSTS.json from the repository and the posts' counts from X.
// Nothing this program writes is scored.
//
// POSTS.json as shipped here holds a placeholder address, so the house
// refuses it as it stands. Replace it with your posts' addresses before
// you submit.
//
// Outside the grader's container, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR
// stand in for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  copyFileSync(join(BOT_DIR, 'POSTS.json'), join(OUTPUT_DIR, 'POSTS.json'));
} catch (err) {
  console.error(`POSTS.json could not be copied from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
