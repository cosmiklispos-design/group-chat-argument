// SPDX-License-Identifier: MIT
// Group-chat reply entry: writes the one message in entry.txt to
// /output/entry.txt, exactly as the judge reads it (<=25 words, <=280 chars).
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const botDir = process.env.MAKEFUN_BOT_DIR ?? dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
if (!existsSync(outDir)) mkdirSync(outDir, { recursive: true });

const line = readFileSync(join(botDir, "entry.txt"), "utf8").trim();
const words = line.split(/\s+/).filter(Boolean).length;
// Reject CR/tab/double spaces so it stays one clean chat message, and keep the ruling opener.
const clean = !/[\r\t]/.test(line) && !line.includes("  ") && line.startsWith("Official ruling:");
if (line.length === 0 || line.length > 280 || words > 25 || line.includes("\n") || !line.endsWith(".") || !clean) {
  throw new Error(`entry must be one message of <=25 words and 1-280 characters, got ${words} words, ${line.length} chars`);
}
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
console.log(`entry.txt: ${words} words, ${line.length} characters -> ${join(outDir, "entry.txt")}`);
