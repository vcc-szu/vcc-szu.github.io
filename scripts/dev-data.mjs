import {cp} from 'node:fs/promises';
import {basename} from 'node:path';

await cp('data','public/data',{
 recursive:true,
 filter:source=>basename(source)!=='vcc_research_db.csv'
});
