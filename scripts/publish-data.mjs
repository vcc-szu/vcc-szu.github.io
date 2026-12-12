import {cp,mkdir} from 'node:fs/promises';
import {basename} from 'node:path';

await mkdir('dist/data',{recursive:true});
await cp('data','dist/data',{
 recursive:true,
 filter:source=>basename(source)!=='vcc_research_db.csv'
});
