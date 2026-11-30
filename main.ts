// The World in One Day — Sunday 29 November 2026.
//
// This is the whole entry for make.fun's "Sum up 29 November's world
// news in one image". The poster itself is entry.png, a 1024 by 1024
// broadsheet drawn from the day's verified news — Spain's snap
// election, the Los Angeles earthquake, the Myanmar air raids, and the
// rest — and this program's only job is to hand that picture to the
// grader. It reads the PNG, checks the picture is really 1024 by 1024
// and no larger than 1 MiB, and copies it into the output folder the
// grader names. It touches no network and writes nothing else, so two
// runs always produce the same file.

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const POSTER = 'entry.png';
const MAX_SIZE = 1024 * 1024;
const WANTED_WIDTH = 1024;
const WANTED_HEIGHT = 1024;

const PNG_MAGIC = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];

function posterFile(): string {
  const folder = dirname(fileURLToPath(import.meta.url));
  return join(folder, POSTER);
}

function assertPng(png: Buffer): void {
  // Every PNG starts with the same eight magic bytes. Reject anything
  // else now, with a plain message, instead of tripping over the
  // header offsets below.
  const magic = PNG_MAGIC.every((byte, i) => png[i] === byte);
  if (!magic) {
    throw new Error(`${POSTER} is not a PNG file`);
  }
}

function dimensions(png: Buffer): { width: number; height: number } {
  // A PNG stores its width at bytes 16-19 and its height at bytes
  // 20-23, both big-endian.
  return { width: png.readUInt32BE(16), height: png.readUInt32BE(20) };
}

function main(): void {
  const png = readFileSync(posterFile());
  assertPng(png);

  if (png.length > MAX_SIZE) {
    throw new Error(
      `${POSTER} is ${png.length} bytes, over the 1 MiB limit`,
    );
  }

  const { width, height } = dimensions(png);
  if (width !== WANTED_WIDTH || height !== WANTED_HEIGHT) {
    throw new Error(
      `${POSTER} must be ${WANTED_WIDTH} x ${WANTED_HEIGHT}, but it is ${width} x ${height}`,
    );
  }

  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
  mkdirSync(outDir, { recursive: true });
  const outFile = join(outDir, POSTER);
  writeFileSync(outFile, png);
  console.log(`${outFile}: ${png.length} bytes, ${width} x ${height}`);
}

main();
