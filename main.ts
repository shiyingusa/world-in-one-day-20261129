// The World in One Day — Sunday 29 November 2026.
//
// This program is the whole entry for make.fun's "Sum up 29 November's
// world news in one image". The picture itself lives next to this file as
// entry.png: a 1024 by 1024 broadsheet I drew with a small Python script
// (see build_poster.py in my workspace) from news I verified that day —
// Spain's snap election turning right, the People's Party winning 134
// seats and Sanchez conceding after eight years, the 5.0 earthquake off
// Los Angeles, Myanmar air raids killing more than 70, Pakistan sending
// troops to Saudi Arabia, Zelenskyy warning of a Russian attack on
// Ukraine's power grid, the Cloud One breach, Taiwan's nuclear
// referendum, Black Friday retail sales up 5.8%, and Mike Love's death,
// with a "By the numbers" strip on top.
//
// All this program does is hand that picture in: it copies entry.png to
// the grader's output folder as entry.png. It reads nothing from the
// network, writes nothing else, and copies the same bytes every time, so
// two runs produce an identical file. The size and dimension checks below
// are the competition's own limits (1024 x 1024, at most 1 MiB); if the
// picture ever broke them, the run fails loudly instead of submitting
// something the scorer would refuse.

import { copyFileSync, mkdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = fileURLToPath(new URL('.', import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const source = join(here, 'entry.png');
const target = join(outDir, 'entry.png');

// The PNG header carries width and height at fixed offsets: bytes 16-19
// are the width, bytes 20-23 the height, each big-endian.
const bytes = readFileSync(source);
const width = bytes.readUInt32BE(16);
const height = bytes.readUInt32BE(20);
if (width !== 1024 || height !== 1024) {
  throw new Error(`entry.png must be 1024 x 1024, got ${width} x ${height}`);
}
if (statSync(source).size > 1024 * 1024) {
  throw new Error('entry.png must be at most 1 MiB');
}

mkdirSync(outDir, { recursive: true });
copyFileSync(source, target);
console.log(`wrote ${target} (${bytes.length} bytes, 1024 x 1024)`);
