import { existsSync, mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "v1.2.0: Fixed the chair that became a wardrobe. It now holds one jacket, down from 14, and files a complaint if you add another.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

if (!existsSync(outputDir)) {
  mkdirSync(outputDir, { recursive: true });
}

for (const name of readdirSync(outputDir)) {
  rmSync(join(outputDir, name), { recursive: true, force: true });
}

writeFileSync(join(outputDir, "entry.txt"), ENTRY, "utf8");
