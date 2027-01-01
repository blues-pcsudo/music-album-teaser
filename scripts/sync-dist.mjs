import { cpSync, existsSync, rmSync } from "node:fs";
import path from "node:path";

const rootDir = process.cwd();
const outDir = path.join(rootDir, "out");
const distDir = path.join(rootDir, "dist");

if (!existsSync(outDir)) {
  console.error("Error: Next.js static export directory 'out/' was not found.");
  process.exit(1);
}

rmSync(distDir, { recursive: true, force: true });
cpSync(outDir, distDir, { recursive: true });
console.log(`Synced static export from ${outDir} -> ${distDir}`);
