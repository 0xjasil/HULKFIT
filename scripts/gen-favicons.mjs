/**
 * Generates all favicon sizes from the Hulk Fit logo PNG using sharp.
 * Outputs to public/  (Next.js App Router serves public/ at the root).
 *
 * Sizes produced:
 *   favicon.ico        → 16×16 + 32×32 multi-size ICO  (via sharp + manual ICO writer)
 *   favicon-16x16.png
 *   favicon-32x32.png
 *   favicon-48x48.png
 *   apple-touch-icon.png   180×180
 *   android-chrome-192x192.png
 *   android-chrome-512x512.png
 *   site.webmanifest
 */

import sharp from 'sharp';
import { readFileSync, writeFileSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dir  = dirname(fileURLToPath(import.meta.url));
const root   = join(__dir, '..');
const src    = join(root, 'public', 'media', 'Neon HF Barbell Fitness Emblem.png');
const outDir = join(root, 'public');

console.log('Source:', src);

// ── PNG sizes ──────────────────────────────────────────────────────────────
const pngSizes = [
  { size: 16,  name: 'favicon-16x16.png' },
  { size: 32,  name: 'favicon-32x32.png' },
  { size: 48,  name: 'favicon-48x48.png' },
  { size: 180, name: 'apple-touch-icon.png' },
  { size: 192, name: 'android-chrome-192x192.png' },
  { size: 512, name: 'android-chrome-512x512.png' },
];

for (const { size, name } of pngSizes) {
  const dest = join(outDir, name);
  await sharp(src)
    .resize(size, size, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .png()
    .toFile(dest);
  console.log(`✓  ${name}  (${size}×${size})`);
}

// ── ICO: hand-craft a valid .ico with two embedded PNGs (16 & 32) ──────────
// ICO format: ICONDIR header + ICONDIRENTRY[] + image data
const ico16buf = await sharp(src)
  .resize(16, 16, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
  .png()
  .toBuffer();

const ico32buf = await sharp(src)
  .resize(32, 32, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
  .png()
  .toBuffer();

function buildIco(images) {
  const count      = images.length;
  const headerSize = 6;
  const entrySize  = 16;
  const dataOffset = headerSize + entrySize * count;

  const header = Buffer.alloc(headerSize);
  header.writeUInt16LE(0,     0); // reserved
  header.writeUInt16LE(1,     2); // type: 1 = ICO
  header.writeUInt16LE(count, 4);

  const entries = [];
  const chunks  = [];
  let   offset  = dataOffset;

  for (const { buf, size } of images) {
    const entry = Buffer.alloc(entrySize);
    entry.writeUInt8(size === 256 ? 0 : size, 0); // width  (0 means 256)
    entry.writeUInt8(size === 256 ? 0 : size, 1); // height
    entry.writeUInt8(0,  2); // color count (0 = no palette)
    entry.writeUInt8(0,  3); // reserved
    entry.writeUInt16LE(1, 4); // color planes
    entry.writeUInt16LE(32, 6); // bits per pixel
    entry.writeUInt32LE(buf.length, 8);  // size of image data
    entry.writeUInt32LE(offset,     12); // offset to image data
    entries.push(entry);
    chunks.push(buf);
    offset += buf.length;
  }

  return Buffer.concat([header, ...entries, ...chunks]);
}

const icoData = buildIco([
  { buf: ico16buf, size: 16 },
  { buf: ico32buf, size: 32 },
]);

writeFileSync(join(outDir, 'favicon.ico'), icoData);
console.log('✓  favicon.ico  (16×16 + 32×32)');

// ── Web App Manifest ───────────────────────────────────────────────────────
const manifest = {
  name: 'Hulk Fit',
  short_name: 'Hulk Fit',
  description: 'High-energy fitness studio in Kottakkal, Kerala.',
  start_url: '/',
  display: 'standalone',
  background_color: '#f7f7f7',
  theme_color: '#65C900',
  icons: [
    { src: '/android-chrome-192x192.png', sizes: '192x192', type: 'image/png' },
    { src: '/android-chrome-512x512.png', sizes: '512x512', type: 'image/png', purpose: 'any maskable' },
  ],
};

writeFileSync(
  join(outDir, 'site.webmanifest'),
  JSON.stringify(manifest, null, 2),
);
console.log('✓  site.webmanifest');
console.log('\nAll done.');
