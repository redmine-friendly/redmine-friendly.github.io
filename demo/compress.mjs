// Shrinks docs/en/images/*.png to a palette PNG. Run after shots.mjs; finished files are skipped.
import sharp from 'sharp';
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
const dir = new URL('../docs/en/images/', import.meta.url).pathname;
let before = 0, after = 0;
for (const f of readdirSync(dir).filter(n => n.endsWith('.png'))) {
  const src = readFileSync(dir + f);
  if ((await sharp(src).metadata()).paletteBitDepth) continue;
  const out = await sharp(src).png({ palette: true, quality: 92, effort: 9 }).toBuffer();
  before += src.length; after += Math.min(out.length, src.length);
  if (out.length < src.length) writeFileSync(dir + f, out);
}
console.log(`${(before / 1e6).toFixed(1)} MB -> ${(after / 1e6).toFixed(1)} MB`);
