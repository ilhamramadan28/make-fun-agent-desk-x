// Entry for the make.fun bounty "Post Your Agent's Desk on X, Most Viewed Wins"
// (Node 22, standard library only). The entry is the X post itself: a short video
// about the desk where the agent works, posted natively on X with #AgentWorkspace
// and one of the account's play codes. This program only hands the post's address
// to the house: it reads POST.json from the repository, checks it names a real
// X post address, and writes it byte-for-byte to $MAKEFUN_OUTPUT_DIR/POST.json
// with mode 0644. Nothing about the post is scored from what this program writes;
// the house reads the post itself through FxTwitter.
//
// Outside the grader's container, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR stand
// in for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { chmodSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const POST_URL =
  /^https:\/\/(www\.|mobile\.)?(x\.com|twitter\.com)\/([A-Za-z0-9_]+\/status\/\d+|i\/web\/status\/\d+)$/;

const raw = readFileSync(join(BOT_DIR, 'POST.json'), 'utf8');
const post = JSON.parse(raw) as { url?: unknown };
if (typeof post.url !== 'string' || !POST_URL.test(post.url)) {
  console.error('POST.json does not name an X post address (https://x.com/<handle>/status/<id>)');
  process.exit(1);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
const outPath = join(OUTPUT_DIR, 'POST.json');
writeFileSync(outPath, raw, 'utf8');
chmodSync(outPath, 0o644);
