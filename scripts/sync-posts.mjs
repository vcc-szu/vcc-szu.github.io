import {readFile,writeFile,mkdir} from 'node:fs/promises';
import {execFileSync} from 'node:child_process';
const config=JSON.parse(await readFile('data/posts.json','utf8'));
const [owner,name]=config.repository.split('/');
const posts=[];
for(const item of config.posts){
 const match=item.url.match(/^https:\/\/github\.com\/(?:orgs\/vcc-szu|vcc-szu\/vcc-szu\.github\.io)\/discussions\/(\d+)$/);
 if(!match)throw new Error(`Invalid discussion URL: ${item.url}`);
 const query=`query($owner:String!,$name:String!,$number:Int!){repository(owner:$owner,name:$name){isPrivate discussion(number:$number){title body bodyText url createdAt updatedAt author{login avatarUrl} category{name}}}}`;
 const result=JSON.parse(execFileSync('gh',['api','graphql','-f',`query=${query}`,'-f',`owner=${owner}`,'-f',`name=${name}`,'-F',`number=${match[1]}`],{encoding:'utf8'}));
 if(result.errors||!result.data?.repository?.discussion||result.data.repository.isPrivate)throw new Error('Public discussion unavailable');
 const d=result.data.repository.discussion;
 if(item.summary!==undefined&&typeof item.summary!=='string')throw new Error('Post summary must be a string');
 posts.push({id:match[1],...d,bodyText:undefined,summary:(item.summary||'').trim(),tags:[...new Set((item.tags||[]).map(tag=>{if(typeof tag!=='string')throw new Error('Post tags must be strings');return tag.trim()}).filter(Boolean))]});
}
await mkdir('public/data',{recursive:true});
await writeFile('public/data/discussions.json',JSON.stringify({posts},null,2)+'\n');
console.log(`Synced ${posts.length} discussions`);
