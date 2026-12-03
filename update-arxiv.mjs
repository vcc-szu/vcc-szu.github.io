import fs from 'node:fs';
import { siArxiv } from 'simple-icons';
const files=['src/data/access_type.json','C:/Users/user/Documents/ChatGPT/VCC-GITHUB/outputs/vcc_taxonomy/access_type.json'];
for(const file of files){const data=JSON.parse(fs.readFileSync(file,'utf8').replace(/^\uFEFF/,''));data.arxiv={name:'arXiv',description:'arXiv论文预印本平台。',link_prefix:['https://arxiv.org/','http://arxiv.org/','https://www.arxiv.org/','http://www.arxiv.org/'],icon_id:'simple-icons:arxiv'};fs.writeFileSync(file,JSON.stringify(data,null,2)+'\n');}
fs.writeFileSync('public/assets/icons/arxiv.svg',siArxiv.svg);
