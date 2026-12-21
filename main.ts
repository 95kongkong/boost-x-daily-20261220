// SPDX-License-Identifier: MIT
// Entry program for the make.fun Boost X daily bounty
// (slug: boost-x-daily-20261220-2000).
//
// Copies POSTS.json (next to this file) to /output/POSTS.json,
// creating the output directory if needed. If /output is not
// writable, falls back to ./output/POSTS.json relative to the
// current working directory.
//
// Node 22+, standard library only, no network access.
// Deterministic: prints exactly one line on success, exits 0.

import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "POSTS.json");

// Validate the shape before copying: POSTS.json must be an object
// with a "posts" array of 1-4 non-empty strings. Fail loudly with a
// non-zero exit instead of copying a malformed entry.
function validatePosts(path: string): void {
  const parsed: unknown = JSON.parse(readFileSync(path, "utf8"));
  if (typeof parsed !== "object" || parsed === null) {
    throw new Error("POSTS.json must contain a JSON object");
  }
  const posts = (parsed as { posts?: unknown }).posts;
  if (!Array.isArray(posts) || posts.length < 1 || posts.length > 4) {
    throw new Error('POSTS.json "posts" must be an array of 1-4 entries');
  }
  for (const post of posts) {
    if (typeof post !== "string" || post.trim() === "") {
      throw new Error('every entry in "posts" must be a non-empty string');
    }
  }
}

validatePosts(source);

function copyTo(dir: string): void {
  mkdirSync(dir, { recursive: true });
  copyFileSync(source, join(dir, "POSTS.json"));
}

try {
  copyTo("/output");
} catch {
  copyTo(join(process.cwd(), "output"));
}

console.log("wrote POSTS.json");
