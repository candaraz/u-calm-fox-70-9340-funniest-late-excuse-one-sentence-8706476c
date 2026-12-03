import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY_TEXT = "Sorry I'm late — the elevator took me to a floor that doesn't exist, and the people there wouldn't let me leave until I'd presented the Q3 numbers.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY_TEXT + "\n", "utf8");
