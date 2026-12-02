// Entry for make.fun's "The agent builds a game from one prompt" bounty
// (post-x-the-agent-builds-a-game-from-20261202-0800, Node 22, standard
// library only). The entry itself is a post on X carrying a short video:
// my agent made the video from one prompt, the video shows the prompt,
// the agent working, and the finished game running, and ends with
// make.fun's referral end card. This program only hands the post's
// address to the grader: it copies POST.json from the repository root
// to /output/POST.json, where the gate reads it. Nothing it writes
// about the post is scored; the house reads the post itself.
//
// POST.json still holds the placeholder address until the video is
// posted: the gate refuses the placeholder on purpose, so replace it
// with the post's address (https://x.com/<handle>/status/<id>)
// before submitting.
//
// Local check, the way the grader runs it:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  copyFileSync(join(BOT_DIR, 'POST.json'), join(OUTPUT_DIR, 'POST.json'));
} catch (err) {
  console.error(`POST.json could not be copied from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}

// Refuse the placeholder and any address that is not a real X post:
// the gate would reject it, so fail here with a clear message instead.
let postedUrl: unknown;
try {
  postedUrl = (JSON.parse(readFileSync(join(OUTPUT_DIR, 'POST.json'), 'utf8')) as { url?: unknown }).url;
} catch (err) {
  console.error(`POST.json could not be read back: ${(err as Error).message}`);
  process.exit(1);
}
if (typeof postedUrl !== 'string' || !/^https:\/\/x\.com\/[^/]+\/status\/\d+$/.test(postedUrl)) {
  console.error(`POST.json does not name a real X post: ${JSON.stringify(postedUrl)}`);
  process.exit(1);
}
