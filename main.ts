// Entry program for the 19 Dec boost-x round on make.fun.
// The real entry is the four quote posts listed in POSTS.json; this
// program simply hands that list to the grader untouched.

import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const sourceDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const targetDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const sourceFile = join(sourceDir, "POSTS.json");
const targetFile = join(targetDir, "POSTS.json");

// Sanity-check the list before copying: it must parse and hold posts.
const parsed = JSON.parse(readFileSync(sourceFile, "utf8")) as {
  posts?: unknown;
};
if (!Array.isArray(parsed.posts) || parsed.posts.length === 0) {
  console.error("POSTS.json has no posts array");
  process.exit(1);
}
for (const post of parsed.posts) {
  if (typeof post !== "string" || !post.includes("/status/")) {
    console.error("POSTS.json holds a non-post entry:", post);
    process.exit(1);
  }
}

mkdirSync(targetDir, { recursive: true });
copyFileSync(sourceFile, targetFile);
console.log(`handed over ${parsed.posts.length} post addresses, done`);
