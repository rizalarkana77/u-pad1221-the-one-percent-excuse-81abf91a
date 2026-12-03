// The One Percent Excuse — one-line entry program (Node 22, standard library only).
//
// The competition asks for a single line: the funniest excuse a laptop
// gives when it dies at 1% battery. This program writes that line to
// $MAKEFUN_OUTPUT_DIR/entry.txt and verifies it on disk.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry line. The laptop treats its last percent as a budget and
// spends it on the cruelest possible timing: dying just before Save.
const excuseLine = "I'm at 1% and I'm spending it all to die right before you hit Save.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
mkdirSync(outputDir, { recursive: true });
const targetPath = join(outputDir, "entry.txt");

writeFileSync(targetPath, excuseLine, "utf8");

const onDisk = readFileSync(targetPath, "utf8");
const byteCount = Buffer.byteLength(onDisk, "utf8");

// Gate checks, each one named so a failure says exactly which rule broke.
const checks: Array<[string, boolean]> = [
  ["character count within 1-200", onDisk.length >= 1 && onDisk.length <= 200],
  ["plain ASCII (bytes equal characters)", byteCount === onDisk.length],
  ["not only whitespace", onDisk.trim().length > 0],
  ["no leading or trailing whitespace", onDisk === onDisk.trim()],
  ["single line", !onDisk.includes("\n") && !onDisk.includes("\r")],
  ["on subject (mentions 1%)", /1%/.test(onDisk)],
  ["ends with a period", onDisk.endsWith(".")],
  ["matches the entry line exactly", onDisk === excuseLine],
];
for (const [rule, ok] of checks) {
  if (!ok) throw new Error(`gate failed: ${rule}`);
}

// Byte-level read-back: the last byte must be the period, never a newline.
const raw = readFileSync(targetPath);
if (raw.length !== byteCount || raw[raw.length - 1] === 0x0a) {
  throw new Error("verify: unexpected trailing byte in entry.txt");
}

console.log(
  `entry.txt written and verified: ${onDisk.length} chars, ${byteCount} bytes — ${onDisk}`,
);
