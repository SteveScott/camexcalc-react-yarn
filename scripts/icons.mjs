// Draws the app icon, a lens aperture, and writes every size the website and the
// Android app need. The outputs are committed; run `yarn icons` after a change.
import { Resvg } from '@resvg/resvg-js';
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const RES = 'android/app/src/main/res';
const INK = '#1a0f0a'; // same as ic_launcher_background.xml
const BLADES = 6;

const pt = (r, deg) => {
  const a = (deg * Math.PI) / 180;
  return [r * Math.cos(a), r * Math.sin(a)].map((n) => n.toFixed(2)).join(' ');
};
const angles = Array.from({ length: BLADES }, (_, i) => (360 / BLADES) * i);

// Centered on 0,0 with radius 40. Each blade edge runs from one corner of the
// hexagonal opening, along the next side, out to the rim.
const mark = `
  <circle r="40" fill="url(#gold)"/>
  <polygon points="${angles.map((a) => pt(16, a)).join(' ')}" fill="${INK}"/>
  <g stroke="${INK}" stroke-width="2.6">
    ${angles.map((a) => `<path d="M${pt(16, a)} L${pt(41, a + 97)}"/>`).join('')}
  </g>`;

function svg({ w = 100, h = 100, scale = 1, ground = 'none' }) {
  const grounds = {
    none: '',
    square: `<rect width="${w}" height="${h}" fill="${INK}"/>`,
    rounded: `<rect width="${w}" height="${h}" rx="22" fill="${INK}"/>`,
    circle: `<circle cx="50" cy="50" r="50" fill="${INK}"/>`,
  };
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">
  <defs><linearGradient id="gold" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="#f8dd8a"/><stop offset="1" stop-color="#d9a53f"/>
  </linearGradient></defs>
  ${grounds[ground]}
  <g transform="translate(${w / 2} ${h / 2}) scale(${scale})">${mark}</g>
</svg>`;
}

const png = (options, width) =>
  new Resvg(svg(options), { fitTo: { mode: 'width', value: width } }).render().asPng();

function write(path, data) {
  const file = resolve(ROOT, path);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, data);
}

// Website
const rounded = { ground: 'rounded', scale: 0.95 };
write('public/logo192.png', png(rounded, 192));
write('public/logo512.png', png(rounded, 512));

// An .ico holding one 32px PNG
const favicon = png(rounded, 32);
const header = Buffer.alloc(22);
header.writeUInt16LE(1, 2); // icon
header.writeUInt16LE(1, 4); // one image
header.writeUInt8(32, 6);
header.writeUInt8(32, 7);
header.writeUInt16LE(1, 10); // color planes
header.writeUInt16LE(32, 12); // bits per pixel
header.writeUInt32LE(favicon.length, 14);
header.writeUInt32LE(22, 18); // offset of the image
write('public/favicon.ico', Buffer.concat([header, favicon]));

// Play listing: Play rounds the corners itself
write('docs/play-store/icon-512.png', png({ ground: 'square', scale: 0.95 }, 512));

// Android launcher. The adaptive foreground is 108dp, of which only the middle
// 66dp is safe from every launcher's mask.
const densities = { mdpi: 1, hdpi: 1.5, xhdpi: 2, xxhdpi: 3, xxxhdpi: 4 };
for (const [name, d] of Object.entries(densities)) {
  const dir = `${RES}/mipmap-${name}`;
  write(`${dir}/ic_launcher.png`, png(rounded, 48 * d));
  write(`${dir}/ic_launcher_round.png`, png({ ground: 'circle', scale: 0.95 }, 48 * d));
  write(`${dir}/ic_launcher_foreground.png`, png({ scale: 0.72 }, 108 * d));
}

// Splash screens
const splash = (w, h) => png({ w, h, ground: 'square', scale: Math.min(w, h) / 320 }, w);
const sizes = { mdpi: [320, 480], hdpi: [480, 800], xhdpi: [720, 1280], xxhdpi: [960, 1600], xxxhdpi: [1280, 1920] };
for (const [name, [short, long]] of Object.entries(sizes)) {
  write(`${RES}/drawable-port-${name}/splash.png`, splash(short, long));
  write(`${RES}/drawable-land-${name}/splash.png`, splash(long, short));
}
write(`${RES}/drawable/splash.png`, splash(480, 320));
