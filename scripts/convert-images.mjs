#!/usr/bin/env node
// Converts full-size illustrations in stories/<id>/art-src/*.png|jpg into the game's
// stories/<id>/images/<PAGE_ID>.webp (1200x800, quality 75). Needs `cwebp` (brew install webp).
// Only converts files that are new or newer than their WebP, unless --all is passed.
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { join, parse } from 'node:path';
import { coverPages } from '../src/reader/covers.ts';
import { stories } from '../stories/index.ts';

const all = process.argv.includes('--all');
const coversOnly = process.argv.includes('--covers-only');
const root = join(import.meta.dirname, '..', 'stories');
let converted = 0;
for (const { id: story, pages } of coversOnly ? [] : stories) {
  const src = join(root, story, 'art-src');
  if (!existsSync(src)) continue;
  const out = join(root, story, 'images');
  mkdirSync(out, { recursive: true });
  for (const file of readdirSync(src)) {
    const { name, ext } = parse(file);
    if (!/^\.(png|jpe?g)$/i.test(ext) || (name !== 'cover' && !pages.some((page) => page.id === name))) continue;
    const from = join(src, file);
    const to = name === 'cover' ? join(root, story, 'cover.webp') : join(out, `${name}.webp`);
    if (!all && existsSync(to) && statSync(to).mtimeMs >= statSync(from).mtimeMs) continue;
    execFileSync('cwebp', ['-quiet', '-q', '75', '-resize', '1200', '800', from, '-o', to]);
    console.log(`${story}: ${name}.webp`);
    converted++;
  }
}
// Library copies come from the final reviewed files, including on checkouts
// without full-size originals. Don't rewrite identical files.
for (const { id, start } of stories) {
  const dir = join(root, id);
  const cover = join(dir, 'cover.webp');
  const from = existsSync(cover) ? cover : join(dir, 'images', `${coverPages[id] ?? start}.webp`);
  if (!existsSync(from)) continue;
  const to = join(dir, 'library.webp');
  const image = execFileSync('cwebp', ['-quiet', '-q', '78', '-resize', '600', '400', from, '-o', '-']);
  if (existsSync(to) && image.equals(readFileSync(to))) continue;
  writeFileSync(to, image);
  console.log(`${id}: library.webp`);
  converted++;
}
console.log(`Converted ${converted} image(s).`);
