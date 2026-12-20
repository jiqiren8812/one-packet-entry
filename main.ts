// One Packet, One Genius Upgrade — make.fun entry
// Writes exactly one English sentence (<=180 chars) to /output/entry.txt.
// Local testing: set MAKEFUN_OUTPUT_DIR to override the output directory.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const sentence =
  "Pour a spoonful of sizzling garlic oil over the seasoning powder before adding water, blooming it into a crackling, fragrant, glossy broth that coats every strand.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), sentence, "utf8");
