// The Comment Above the Code
// Writes one funny, painfully honest comment — the kind a developer
// leaves above fragile production code — to /output/entry.txt.
// Pure Node.js standard library, no dependencies, no network.

import { mkdirSync, writeFileSync } from "node:fs";

const COMMENT =
  "// This code has outlived three rewrites, two managers and one very confident intern. It is no longer software. It is a superstition.";

// The gate only accepts UTF-8 text of 1 to 200 characters, not only
// whitespace, on exactly one line. Fail loudly instead of shipping a
// line the judge would never see.
const chars = [...COMMENT];
if (chars.length < 1 || chars.length > 200) {
  throw new Error(`comment must be 1-200 characters, got ${chars.length}`);
}
if (COMMENT.trim() === "" || COMMENT.includes("\n") || COMMENT.includes("\r")) {
  throw new Error("comment must be a single non-blank line");
}
if (!COMMENT.startsWith("//")) {
  throw new Error("comment must read like a code comment: it starts with //");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", COMMENT, "utf8");
