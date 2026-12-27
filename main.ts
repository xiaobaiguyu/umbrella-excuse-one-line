// One sentence, at most 200 characters: the umbrella's excuse.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const excuse =
  "Look, I survived a hundred drizzles without complaint, but that " +
  "sideways gust hit as you sprinted through the bus-stop puddle " +
  "toward your 9 a.m. meeting, and even an umbrella has a breaking point.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), excuse, "utf8");
