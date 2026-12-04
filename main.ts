import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The Headline From Crypto's Last Day — one newspaper headline, one line.
// Final: a newspaper obituary notice. The classic "in lieu of flowers"
// line, twisted: the family of crypto does not want flowers, it wants
// fiat — the one currency crypto spent 17 years insisting was dead.
// Reads like a real paper headline, dark humor, sharp, no explanation.
const headline =
  "CRYPTO DEAD AT 17: FAMILY ASKS THAT IN LIEU OF FLOWERS, YOU SEND FIAT";

// Gate the output the same way the sealed scorer does: UTF-8 text,
// 1 to 200 characters, one line, not only white space.
const line = headline.replace(/\s+/g, " ").trim();
if (line.length < 1 || line.length > 200) {
  throw new Error(`headline is ${line.length} characters, must be 1-200`);
}
if (line.includes("\n")) throw new Error("headline must be a single line");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
