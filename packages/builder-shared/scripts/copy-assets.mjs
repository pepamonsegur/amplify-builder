import { promises as fs } from 'fs';
import path from 'path';

const SRC_DIR = path.resolve(process.cwd(), 'src');
const DIST_DIR = path.resolve(process.cwd(), 'dist');

async function ensureDir(p) {
  await fs.mkdir(p, { recursive: true });
}

async function copyFile(src, dest) {
  await ensureDir(path.dirname(dest));
  await fs.copyFile(src, dest);
}

async function walk(dir) {
  const entries = await fs.readdir(dir, { withFileTypes: true });
  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      await walk(fullPath);
    } else if (/\.(css)$/i.test(entry.name)) {
      const rel = path.relative(SRC_DIR, fullPath);
      const dest = path.join(DIST_DIR, rel);
      await copyFile(fullPath, dest);
    }
  }
}

await walk(SRC_DIR);
