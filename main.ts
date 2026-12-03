// Cutest Kitten Picture Showdown — entry program.
//
// The picture: a tiny cream kitten on a wooden windowsill at golden
// hour, one paw raised to a single iridescent soap bubble it is about
// to pop, huge amber eyes full of wonder. It was generated with an
// image model during this build session (three candidates were made
// and judged against the bounty brief: warmth first, then craft,
// then a fresh idea — the bubble beat a dandelion portrait and a
// yawning kitten because the moment is fresher and the light and fur
// are better crafted), then resized to 1024x1024 and encoded as a
// high-quality JPEG (188,588 bytes), which the gate accepts ("a whole
// PNG or JPEG", at most 1 MiB and 1024x1024 pixels).
//
// This program writes those exact bytes to /output/entry.png.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const picture = readFileSync(join(here, "kitten.jpg"));
const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.png"), picture);
console.log(`wrote ${picture.length} bytes to ${join(outDir, "entry.png")}`);
