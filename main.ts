// The One Percent Excuse — make.fun bounty entry.
// Writes exactly one line: the excuse a laptop gives as it dies at 1% battery.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The laptop's last act: it spends its final percent deleting the
// incognito tabs. Loyal to the end, and taking the secrets with it.
const line =
  "One percent left, so I'm spending it deleting your incognito tabs — some secrets die with me.";

// The gate allows 1–200 characters, one line; fail loudly instead of
// ever shipping an entry the scorer would refuse.
if (line.length < 1 || line.length > 200 || line.includes("\n")) {
  throw new Error(`entry line fails the gate (${line.length} chars)`);
}

const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), line, "utf8");
