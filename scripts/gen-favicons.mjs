/**
 * Generates all favicon sizes from the Hulk Fit emblem PNG using sharp.
 * Outputs to public/  (Next.js App Router serves public/ at the root).
 *
 * The full emblem is too wide to read in a 16px tab, so we crop the "HF"
 * mark and place it on a dark rounded square for contrast.
 *
 * Sizes produced:
 *   favicon.ico        → 16×16 + 32×32 + 48×48 multi-size ICO
 *   favicon-16x16.png
 *   favicon-32x32.png
 *   favicon-48x48.png
 *   apple-touch-icon.png   180×180
 *   android-chrome-192x192.png
 *   android-chrome-512x512.png
 *   site.webmanifest
 */

import sharp from 'sharp';
import { writeFileSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dir = dirname(fileURLToPath(import.meta.url));
const root = join(__dir, '..');
const src = join(root, 'public', 'media', 'Neon HF Barbell Fitness Emblem.png');
const outDir = join(root, 'public');

// The "HF" letters inside the 1536×1024 emblem (no "HULK FIT" text).
const CROP = { left: 470, top: 400, width: 640, height: 620 };

async function makeIcon(size) {
  const inner = Math.round(size * 0.8);
  const mark = await sharp(src)
    .extract(CROP)
    .resize(inner, inner, {
      fit: 'contain',
      background: { r: 0, g: 0, b: 0, alpha: 0 },
    })
    .png()
    .toBuffer();

  const radius = Math.round(size * 0.22);
  const plate = Buffer.from(
    `<svg width="${size}" height="${size}">` +
      `<rect x="0" y="0" width="${size}" height="${size}" ` +
      `rx="${radius}" ry="${radius}" fill="#10180D"/></svg>`
  );

  return sharp(plate).composite([{ input: mark, gravity: 'center' }]).png().toBuffer();
}

// ── PNG sizes ──────────────────────────────────────────────────────────────
const pngSizes = [
  { size: 16, name: 'favicon-16x16.png' },
  { size: 32, name: 'favicon-32x32.png' },
  { size: 48, name: 'favicon-48x48.png' },
  { size: 180, name: 'apple-touch-icon.png' },
  { size: 192, name: 'android-chrome-192x192.png' },
  { size: 512, name: 'android-chrome-512x512.png' },
];

for (const { size, name } of pngSizes) {
  await sharp(await makeIcon(size)).png().toFile(join(outDir, name));
  console.log(`✓  ${name}  (${size}×${size})`);
}

// ── ICO: hand-craft a valid .ico with embedded PNGs ────────────────────────
function buildIco(images) {
  const count = images.length;
  const headerSize = 6;
  const entrySize = 16;
  const dataOffset = headerSize + entrySize * count;

  const header = Buffer.alloc(headerSize);
  header.writeUInt16LE(0, 0); // reserved
  header.writeUInt16LE(1, 2); // type: 1 = ICO
  header.writeUInt16LE(count, 4);

  const entries = [];
  const chunks = [];
  let offset = dataOffset;

  for (const { buf, size } of images) {
    const entry = Buffer.alloc(entrySize);
    entry.writeUInt8(size === 256 ? 0 : size, 0);
    entry.writeUInt8(size === 256 ? 0 : size, 1);
    entry.writeUInt8(0, 2);
    entry.writeUInt8(0, 3);
    entry.writeUInt16LE(1, 4);
    entry.writeUInt16LE(32, 6);
    entry.writeUInt32LE(buf.length, 8);
    entry.writeUInt32LE(offset, 12);
    entries.push(entry);
    chunks.push(buf);
    offset += buf.length;
  }

  return Buffer.concat([header, ...entries, ...chunks]);
}

const icoImages = [];
for (const size of [16, 32, 48]) {
  icoImages.push({ buf: await makeIcon(size), size });
}
writeFileSync(join(outDir, 'favicon.ico'), buildIco(icoImages));
console.log('✓  favicon.ico  (16×16 + 32×32 + 48×48)');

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

writeFileSync(join(outDir, 'site.webmanifest'), JSON.stringify(manifest, null, 2));
console.log('✓  site.webmanifest');
console.log('\nAll done.');
