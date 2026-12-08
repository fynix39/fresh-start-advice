import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const line =
  "Make your bed, eat something warm, and do one small thing tomorrow-you will thank you for.";

const chars = [...line].length;
const banned = ["journey", "chapter", "silver lining"];
if (
  chars < 1 ||
  chars > 120 ||
  line.trim().length === 0 ||
  line.includes("\n") ||
  banned.some((phrase) => line.toLowerCase().includes(phrase))
) {
  throw new Error(`entry gate failed: ${chars} characters`);
}

const output = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(output), { recursive: true });
writeFileSync(output, line + "\n", "utf8");
