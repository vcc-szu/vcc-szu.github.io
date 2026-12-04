import { readFile, writeFile, mkdir } from 'node:fs/promises';

const root = new URL('../', import.meta.url);
const { papers } = JSON.parse(await readFile(new URL('src/data/paper_catalog.json', root), 'utf8'));
const escape = value => String(value ?? '').replace(/[<>&"']/g, c => ({ '<':'&lt;', '>':'&gt;', '&':'&amp;', '"':'&quot;', "'":'&apos;' }[c]));
const site = 'https://vcc-szu.github.io/';
const items = [...papers].sort((a,b) => b.year - a.year).map(p => {
  const link = p.links?.find(l => l.link?.startsWith('https://vcc.tech/research/'))?.link || p.links?.[0]?.link || site;
  const description = `<p>${escape(p.authors?.join(', '))}</p><p>${escape(p.venue)} · ${escape(p.year)}</p>` + (p.teaser ? `<img src="${new URL(p.teaser, site).href}" alt=""/>` : '') + (p.links || []).map(l => `<p><a href="${escape(l.link)}">${escape(l.tip || l.link)}</a></p>`).join('');
  return `<item><title>${escape(p.title)}</title><link>${escape(link)}</link><guid isPermaLink="false">urn:vcc:paper:${escape(p.id)}</guid><description>${escape(description)}</description><category>${escape(p.topic)}</category></item>`;
}).join('\n');
await mkdir(new URL('public/', root), { recursive: true });
await writeFile(new URL('public/feed.xml', root), `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel><title>VCC Awesome · Papers</title><link>${site}</link><description>Research papers from the Visual Computing Research Center, Shenzhen University.</description><language>en</language><atom:link href="${site}feed.xml" rel="self" type="application/rss+xml"/>
${items}
</channel></rss>\n`);
console.log(`Generated RSS feed with ${papers.length} papers.`);
