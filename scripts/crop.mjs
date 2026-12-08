// node scripts/crop.mjs <png> <height> -> side-by-side contact strips (columns of <height>px) for quick review
import sharp from 'sharp';
const [file, hh = '1500'] = process.argv.slice(2); const H = +hh;
const m = await sharp(file).metadata(); const n = Math.ceil(m.height / H); const cols = Math.min(n, 4);
const parts = []; for (let i = 0; i < n; i++) parts.push({ input: await sharp(file).extract({ left: 0, top: i * H, width: m.width, height: Math.min(H, m.height - i * H) }).toBuffer(), left: (i % cols) * (m.width + 12), top: Math.floor(i / cols) * (H + 12) });
const out = file.replace('.png', '-strip.png');
await sharp({ create: { width: cols * (m.width + 12), height: Math.ceil(n / cols) * (H + 12), channels: 3, background: '#bbb' } }).composite(parts).png().toFile(out); console.log(out, n);
