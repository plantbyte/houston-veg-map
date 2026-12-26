// Makes the icons for the home screen of a phone from public/favicon.svg. Run it again after you change the logo:
// node scripts/build-icons.mjs
// It uses the image library "sharp", which is installed together with Astro.
import { readFile } from 'node:fs/promises';
import sharp from 'sharp';

const GREEN = '#157a3e';
const logo = await readFile('public/favicon.svg');

await drawLogo(192).toFile('public/icon-192.png');
await drawLogo(512).toFile('public/icon-512.png');

// Phones cut this one into their own shape, so the green fills it, and the logo stays inside the part that is never cut.
await sharp({ create: { width: 512, height: 512, channels: 4, background: GREEN } })
  .composite([{ input: await drawLogo(440).toBuffer() }])
  .png()
  .toFile('public/icon-maskable.png');

function drawLogo(size) {
  const svgUnits = 32;
  const defaultDensity = 72;
  return sharp(logo, { density: (defaultDensity * size) / svgUnits })
    .resize(size, size)
    .png();
}
