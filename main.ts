// Entry program for the make.fun "Boost make.fun's newest posts on X" bounty.
//
// The real entry is the four X posts listed in POSTS.json; make.fun reads
// that file from this repository and scores the posts' likes, reposts and
// quotes on X. This program's only job is to validate the list's shape and
// copy it to the output directory, exiting 0 on success.
//
// Local run (Node 22.18+):
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const raw = readFileSync(join(botDir, "POSTS.json"), "utf8");
const data: unknown = JSON.parse(raw);

if (typeof data !== "object" || data === null || !("posts" in data)) {
  console.error("POSTS.json must be an object with a posts list");
  process.exit(1);
}

const posts = (data as { posts: unknown }).posts;
if (!Array.isArray(posts) || posts.length < 1 || posts.length > 4) {
  console.error("POSTS.json posts must list between 1 and 4 addresses");
  process.exit(1);
}

const pattern = /^https:\/\/(x|twitter)\.com\/[A-Za-z0-9_]+\/status\/\d+$/;
for (const post of posts) {
  if (typeof post !== "string" || !pattern.test(post)) {
    console.error(`not an X post address: ${String(post)}`);
    process.exit(1);
  }
}
if (new Set(posts).size !== posts.length) {
  console.error("POSTS.json lists the same post twice");
  process.exit(1);
}

// Every post must come from the one entrant account.
const handles = new Set(
  (posts as string[]).map((post) => post.split("/")[3].toLowerCase()),
);
if (handles.size !== 1) {
  console.error("POSTS.json posts must all come from one X account");
  process.exit(1);
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "POSTS.json"), raw);
console.log(`ok: ${posts.length} posts`);
