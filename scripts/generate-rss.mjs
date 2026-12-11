import { writeFile, mkdir } from 'node:fs/promises';
import {resourceLabel} from '../src/data.js';
import {readAwesome} from './read-awesome.mjs';

const root = new URL('../', import.meta.url);
const entries = await readAwesome();
const escape = value => String(value ?? '').replace(/[<>&"']/g, c => ({ '<':'&lt;', '>':'&gt;', '&':'&amp;', '"':'&quot;', "'":'&apos;' }[c]));
const site = 'https://vcc-szu.github.io/';
const items = entries.map(entry => {
  const links = entry.links.map(link => `<p><a href="${escape(link.url)}">${escape(resourceLabel(link))}</a></p>`).join('');
  const description = `<p>${escape(entry.description)}</p>${links}`;
  const categories = entry.tags.map(tag => `<category>${escape(tag)}</category>`).join('');
  // Keep existing item IDs so feed readers do not repost migrated resources.
  return `<item><title>${escape(entry.title)}</title><link>${escape(entry.links[0].url)}</link><guid isPermaLink="false">urn:vcc:paper:${escape(entry.id)}</guid><description>${escape(description)}</description>${categories}</item>`;
}).join('\n');
await mkdir(new URL('public/', root), { recursive: true });
await writeFile(new URL('public/feed.xml', root), `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel><title>VCC Awesome</title><link>${site}</link><description>Research code and datasets from the Visual Computing Research Center, Shenzhen University.</description><language>en</language><atom:link href="${site}feed.xml" rel="self" type="application/rss+xml"/>
${items}
</channel></rss>\n`);
console.log(`Generated RSS feed with ${entries.length} Awesome resources.`);
