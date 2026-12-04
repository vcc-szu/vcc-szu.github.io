import {cp} from 'node:fs/promises';
await cp('data','public/data',{recursive:true});