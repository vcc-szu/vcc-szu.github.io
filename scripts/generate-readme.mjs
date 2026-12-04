import {readFile,writeFile} from 'node:fs/promises';
const read=async path=>JSON.parse(await readFile(path,'utf8'));
const [{papers},topics,config,{posts}]=await Promise.all([read('data/paper_catalog.json'),read('data/topic.json'),read('data/posts.json'),read('public/data/discussions.json')]);
const text=value=>String(value??'').replace(/\r?\n/g,' ').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/\|/g,'&#124;').replace(/([\\`*_[\]])/g,'\\$1');
const url=value=>encodeURI(value).replace(/\(/g,'%28').replace(/\)/g,'%29');
const link=(label,href)=>href?`[${text(label)}](${url(href)})`:'—';
function isPaper(value){try{const u=new URL(value),host=u.hostname.replace(/^www\./,'');return /^https?:$/.test(u.protocol)&&((host==='arxiv.org'&&/^\/(abs|pdf)\//.test(u.pathname))||host==='doi.org'||(['dl.acm.org','ieeexplore.ieee.org','link.springer.com','openaccess.thecvf.com','proceedings.mlr.press','aclanthology.org','openreview.net','onlinelibrary.wiley.com','sciencedirect.com'].includes(host)&&u.pathname!=='/')||/\.pdf$/i.test(u.pathname))}catch{return false}}
function isCode(value){try{const u=new URL(value);return /^https?:$/.test(u.protocol)&&u.hostname==='github.com'&&/^\/[^/]+\/[^/]+\/?$/.test(u.pathname)&&!['orgs','users','topics','settings','login','apps','features','collections','marketplace'].includes(u.pathname.split('/')[1])}catch{return false}}
const rows=[...papers].sort((a,b)=>b.year-a.year).map(p=>{
 const paper=p.links.find(l=>isPaper(l.link))?.link;
 const code=p.links.find(l=>isCode(l.link))?.link;
 const home=p.links.find(l=>l.link.startsWith('https://vcc.tech/research/'))?.link||paper;
 return `| ${home?link(p.title,home):text(p.title)} | ${text(p.venue||p.year)} | ${text(p.authors.join(', '))} | ${text(topics[p.topic]?.name||p.topic)} | ${link('Paper',paper)} | ${link('Code',code)} |`;
});
const postRows=config.posts.map(item=>{
 const p=posts.find(p=>p.url===item.url);if(!p)throw new Error(`Discussion not synchronized: ${item.url}`);
 return `| ${link(p.title,`https://vcc-szu.github.io/#post/${p.id}`)} | ${text(item.summary)||'—'} | ${p.author?link(p.author.login,`https://github.com/${p.author.login}`):'—'} | ${text((item.tags||[]).join(' · '))||'—'} |`;
});
const tables={
 PAPERS_TABLE:`| Title | Venue | Authors | Topic | Paper | Code |
| --- | --- | --- | --- | --- | --- |
${rows.join('\n')}`,
 POSTS_TABLE:`| Title | Summary | Author | Tags |
| --- | --- | --- | --- |
${postRows.join('\n')}`
};
const template=await readFile('README_HANDCRAFT.md','utf8');
// Ignore authoring instructions in comments when validating placeholder counts.
const content=template.replace(/<!--[\s\S]*?-->/g,'').trim();
for(const name of Object.keys(tables)){
 if(content.split(`{{${name}}}`).length!==2)throw new Error(`Template must contain exactly one {{${name}}}`);
}
const readme=content.replace(/\{\{([A-Z_]+)\}\}/g,(_,name)=>{
 if(!(name in tables))throw new Error(`Unknown README placeholder: ${name}`);
 return tables[name];
});
await writeFile('README.md','<!-- Generated from README_HANDCRAFT.md. Do not edit directly. -->\n'+readme+'\n');
console.log(`README: ${papers.length} papers, ${postRows.length} posts`);
