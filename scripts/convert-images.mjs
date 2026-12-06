import { promises as fs } from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const root = path.resolve('public');
const sourceRoot = path.resolve('src');
const quality = 80;
const skip = new Set(['logo yaha.png']);
const converted = [];

async function walk(dir) {
  const entries = await fs.readdir(dir, { withFileTypes: true });
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      await walk(full);
      continue;
    }
    const ext = path.extname(entry.name).toLowerCase();
    if (!['.png', '.jpg', '.jpeg'].includes(ext) || skip.has(entry.name)) continue;
    const output = full.slice(0, -ext.length) + '.webp';
    await sharp(full).webp({ quality }).toFile(output);
    converted.push({ from: path.basename(full), to: path.basename(output) });
    await fs.unlink(full);
  }
}

async function rewrite(dir) {
  const entries = await fs.readdir(dir, { withFileTypes: true });
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      await rewrite(full);
      continue;
    }
    if (!/\.(ts|tsx)$/.test(entry.name)) continue;
    let text = await fs.readFile(full, 'utf8');
    let changed = false;
    for (const item of converted) {
      if (text.includes(item.from)) {
        text = text.split(item.from).join(item.to);
        changed = true;
      }
    }
    if (changed) await fs.writeFile(full, text);
  }
}

await walk(root);
await rewrite(sourceRoot);
console.log(`${converted.length} imágenes convertidas a WebP (calidad ${quality}) y referencias actualizadas.`);
