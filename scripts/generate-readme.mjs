import {readFile,writeFile} from 'node:fs/promises';
import {resourceLabel} from '../src/data.js';
import {readAwesome} from './read-awesome.mjs';

const read=async path=>JSON.parse(await readFile(path,'utf8'));
const [entries,config,{posts}]=await Promise.all([readAwesome(),read('data/posts.json'),read('public/data/discussions.json')]);
const text=value=>String(value??'').replace(/\r?\n/g,' ').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/\|/g,'&#124;').replace(/([\\`*_[\]])/g,'\\$1');
const attr=value=>String(value??'').replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const url=value=>new URL(value).href.replace(/\(/g,'%28').replace(/\)/g,'%29');
const split=value=>String(value??'').split(';').map(item=>item.trim()).filter(Boolean);
const link=(label,href)=>`[${text(label)}](${url(href)})`;
const domainOrder=['Computer Graphics','Computer Vision','Visualization','Human Computer Interaction','Robotics','System & Control','Machine Learning'];
const previewWidth=180;

function slug(domain){
 return `awesome-${domain.toLowerCase().replace(/&/g,'and').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')}`;
}

function namedLinks(type,value){
 const urls=split(value);
 if(!urls.length)return [];
 if(urls.length===1)return [{type,url:urls[0]}];
 return urls.map((href,index)=>({type,url:href,label:String(index+1)}));
}

function readmeLinks(entry){
 const items=[
  ...namedLinks('paper',entry.paper_link),
  ...entry.links.filter(item=>item.type==='code'),
  ...entry.links.filter(item=>item.type==='dataset'),
  ...namedLinks('demo',entry.demo_link)
 ];
 if(!items.length)return '—';
 return items.map(item=>{
  if(item.type==='paper')return link(item.label?`Paper · ${item.label}`:'Paper',item.url);
  if(item.type==='demo')return link(item.label?`Demo · ${item.label}`:'Demo',item.url);
  return link(resourceLabel(item),item.url);
 }).join(' <br> ');
}

function preview(entry){
 const src=`public/${entry.image}`.replace(/\\/g,'/');
 return `<img src="${attr(src)}" width="${previewWidth}" alt="${attr(entry.title)}">`;
}

function awesomeTable(papers){
 const rows=papers.map(entry=>`| ${preview(entry)} | ${text(entry.title)} | ${text(entry.description)||'—'} | ${readmeLinks(entry)} |`);
 return `| Preview | Title | Publication | Links |
|:---:|:---|:---:|:---:|
${rows.join('\n')}`;
}

const domains=[...domainOrder,...new Set(entries.map(entry=>entry.domain).filter(domain=>domain&&!domainOrder.includes(domain)))];
const sections=domains.flatMap(domain=>{
 const papers=entries.filter(entry=>entry.domain===domain);
 if(!papers.length)return [];
 return [`<a id="${slug(domain)}"></a>\n### ${domain}\n\n${awesomeTable(papers)}`];
});
const toc=domains.filter(domain=>entries.some(entry=>entry.domain===domain)).map(domain=>`[${domain}](#${slug(domain)})`).join(' · ');

const postRows=config.posts.map(item=>{
 const p=posts.find(p=>p.url===item.url);if(!p)throw new Error(`Discussion not synchronized: ${item.url}`);
 return `| ${link(p.title,`https://vcc-szu.github.io/#post/${p.id}`)} | ${text(item.summary)||'—'} | ${p.author?link(p.author.login,`https://github.com/${p.author.login}`):'—'} | ${text((item.tags||[]).join(' · '))||'—'} |`;
});
const tables={
 AWESOME_TABLE:`${toc}\n\n${sections.join('\n\n')}`,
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
console.log(`README: ${entries.length} Awesome resources, ${postRows.length} posts`);
