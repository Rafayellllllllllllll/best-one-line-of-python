// Writes one surprising Python one-liner to /output/entry.txt.
import { mkdirSync, writeFileSync } from 'node:fs';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(
  `${outDir}/entry.txt`,
  "{p for p in range(2,200) if all(p%d for d in range(2,int(p**0.5)+1))}",
);
