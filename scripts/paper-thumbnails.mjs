import {mkdir, stat} from 'node:fs/promises';
import {join} from 'node:path';
import sharp from 'sharp';
import {readResearchDb} from './research-db.mjs';

const folder = 'public/data/thumbnails';
await mkdir(folder, {recursive: true});
for (const {id, image} of await readResearchDb()) {
 if (!image.startsWith('assets/papers/') || image.includes('..')) continue;
 const source = join('public', image);
 const target = join(folder, encodeURIComponent(id) + '.webp');
 const previous = await stat(target).catch(() => null);
 if (previous && previous.mtimeMs >= (await stat(source)).mtimeMs) continue;
 await sharp(source)
  .resize(600, 360, {fit: 'inside', withoutEnlargement: true})
  .webp({quality: 82})
  .toFile(target);
}
