import {readFile,writeFile} from 'node:fs/promises';
import {resourceLabel} from '../src/data.js';
import {readAwesome} from './read-awesome.mjs';
const read=async path=>JSON.parse(await readFile(path,'utf8'));
const [entries,config,{posts}]=await Promise.all([readAwesome(),read('data/posts.json'),read('public/data/discussions.json')]);
const text=value=>String(value??'').replace(/\r?\n/g,' ').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/\|/g,'&#124;').replace(/([\\`*_[\]])/g,'\\$1');
const url=value=>new URL(value).href.replace(/\(/g,'%28').replace(/\)/g,'%29');
const link=(label,href)=>href?`[${text(label)}](${url(href)})`:'—';
const rows=entries.map(entry=>{
 const links=entry.links.map(resource=>link(resourceLabel(resource),resource.url)).join(' · ');
 return `| ${text(entry.title)} | ${text(entry.description)} | ${text(entry.tags.join(' · '))||'—'} | ${links} |`;
});
const postRows=config.posts.map(item=>{
 const p=posts.find(p=>p.url===item.url);if(!p)throw new Error(`Discussion not synchronized: ${item.url}`);
 return `| ${link(p.title,`https://vcc-szu.github.io/#post/${p.id}`)} | ${text(item.summary)||'—'} | ${p.author?link(p.author.login,`https://github.com/${p.author.login}`):'—'} | ${text((item.tags||[]).join(' · '))||'—'} |`;
});
const tables={
 AWESOME_TABLE:`| Title | Description | Tags | Access |
| --- | --- | --- | --- |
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
console.log(`README: ${entries.length} Awesome resources, ${postRows.length} posts`);
