// Usage: node faq-image-sizes.ts [--max-width 400] [--max-height 400] [--dry-run] [--check] [--force] [--help]
// Sets responsive inline CSS (width, max-width, height:auto, aspect-ratio) on every
// <img> in ../../_faq so it fits the frame and reserves its space before loading.
import fs from 'node:fs';
import path from 'node:path';
import { parseArgs } from 'node:util';

const ROOT = path.resolve(import.meta.dirname, '../..');
const FAQ_DIR = path.join(ROOT, '_faq');

const HELP = `Usage: node scripts/nodejs/faq-image-sizes.ts [options]

Sets responsive inline CSS (width, max-width, height:auto, aspect-ratio) on every
<img> in _faq so it fits the frame and reserves its space before loading.
Images that already have a width and aspect-ratio style are skipped unless --force is used.

Options:
  --max-width <px>    Maximum frame width (default: 400)
  --max-height <px>   Maximum frame height (default: 400)
  --dry-run           Report what would change without writing files
  --check             Like --dry-run, but exit with code 1 if anything is out of date
  --force             Recompute the style of all images, even those already sized
  -h, --help          Show this help
`;

const { values } = parseArgs({
  options: {
    'max-width': { type: 'string', default: '400' },
    'max-height': { type: 'string', default: '400' },
    'dry-run': { type: 'boolean', default: false },
    check: { type: 'boolean', default: false },
    force: { type: 'boolean', default: false },
    help: { type: 'boolean', short: 'h', default: false },
  },
});
if (values.help) {
  console.log(HELP);
  process.exit(0);
}
const maxW = Number(values['max-width']);
const maxH = Number(values['max-height']);
if (!(maxW > 0) || !(maxH > 0)) throw new Error('max-width and max-height must be positive numbers');

type Size = { width: number; height: number };

function readSize(buf: Buffer): Size | null {
  if (buf.length > 24 && buf.readUInt32BE(0) === 0x89504e47) {
    return { width: buf.readUInt32BE(16), height: buf.readUInt32BE(20) };
  }
  if (buf.toString('ascii', 0, 3) === 'GIF') {
    return { width: buf.readUInt16LE(6), height: buf.readUInt16LE(8) };
  }
  if (buf[0] === 0xff && buf[1] === 0xd8) {
    let i = 2;
    while (i + 9 < buf.length) {
      if (buf[i] !== 0xff) { i++; continue; }
      const marker = buf[i + 1];
      if (marker >= 0xc0 && marker <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(marker)) {
        return { height: buf.readUInt16BE(i + 5), width: buf.readUInt16BE(i + 7) };
      }
      i += 2 + buf.readUInt16BE(i + 2);
    }
  }
  if (buf.toString('ascii', 0, 4) === 'RIFF' && buf.toString('ascii', 8, 12) === 'WEBP') {
    const kind = buf.toString('ascii', 12, 16);
    if (kind === 'VP8X') return { width: 1 + buf.readUIntLE(24, 3), height: 1 + buf.readUIntLE(27, 3) };
    if (kind === 'VP8 ') return { width: buf.readUInt16LE(26) & 0x3fff, height: buf.readUInt16LE(28) & 0x3fff };
    if (kind === 'VP8L') {
      const b = buf.readUInt32LE(21);
      return { width: (b & 0x3fff) + 1, height: ((b >> 14) & 0x3fff) + 1 };
    }
  }
  return null;
}

function fit({ width, height }: Size): Size {
  const scale = Math.min(1, maxW / width, maxH / height);
  return { width: Math.floor(width * scale), height: Math.floor(height * scale) };
}

function setStyle(style: string, size: Size): string {
  const props = style
    .split(';')
    .map((s) => s.trim())
    .filter((s) => s && !/^(width|height|max-width|aspect-ratio)\s*:/i.test(s));
  props.push(
    `width: ${size.width}px`,
    'max-width: 100%',
    'height: auto',
    `aspect-ratio: ${size.width} / ${size.height}`,
  );
  return props.join('; ') + ';';
}

const dryRun = values['dry-run'] || values.check;
const problems: string[] = [];
let changed = 0;

for (const file of fs.readdirSync(FAQ_DIR).filter((f) => f.endsWith('.md'))) {
  const filePath = path.join(FAQ_DIR, file);
  const original = fs.readFileSync(filePath, 'utf8');
  const updated = original.replace(/<img\b[^>]*>/gi, (tag) => {
    const src = /\bsrc\s*=\s*(['"])(.*?)\1/i.exec(tag)?.[2];
    if (!src) { problems.push(`${file}: <img> without src`); return tag; }
    if (!src.startsWith('/assets/')) { problems.push(`${file}: image not in /assets: ${src}`); return tag; }
    const imgPath = path.join(ROOT, src.split(/[?#]/)[0]);
    if (!fs.existsSync(imgPath)) { problems.push(`${file}: missing file ${src}`); return tag; }
    const natural = readSize(fs.readFileSync(imgPath));
    if (!natural) { problems.push(`${file}: unsupported format ${src}`); return tag; }
    const size = fit(natural);

    const styleRe = /\bstyle\s*=\s*(['"])(.*?)\1/i;
    const m = styleRe.exec(tag);
    if (m && !values.force && /(^|;)\s*width\s*:/i.test(m[2]) && /(^|;)\s*aspect-ratio\s*:/i.test(m[2])) return tag;
    if (m) return tag.replace(styleRe, `style='${setStyle(m[2], size)}'`);
    return tag.replace(/\s*\/?>$/, (end) => ` style='${setStyle('', size)}'${end.trim()}`);
  });
  if (updated !== original) {
    changed++;
    if (!dryRun) fs.writeFileSync(filePath, updated);
  }
}

console.log(`${dryRun ? 'Would update' : 'Updated'} ${changed} file(s), frame ${maxW}x${maxH}`);
if (values.check && changed) {
  console.error('FAQ image sizes are out of date. Run: node scripts/nodejs/faq-image-sizes.ts');
  process.exitCode = 1;
}
if (problems.length) {
  console.error('Problems:\n' + problems.map((p) => '  ' + p).join('\n'));
  process.exitCode = 1;
}
