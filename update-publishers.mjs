import fs from 'node:fs';
import * as icons from 'simple-icons';
const entries={
 acm:['ACM Digital Library',['dl.acm.org','dlnext.acm.org'],'siAcm'],
 ieee:['IEEE Xplore',['ieeexplore.ieee.org'],'siIeee'],
 doi:['DOI',['doi.org','dx.doi.org'],'siDoi'],
 springer:['Springer Nature',['link.springer.com','nature.com','www.nature.com'],'publication'],
 elsevier:['ScienceDirect',['sciencedirect.com','www.sciencedirect.com'],'siElsevier'],
 wiley:['Wiley Online Library',['onlinelibrary.wiley.com'],'publication'],
 openreview:['OpenReview',['openreview.net'],'paper'],
 cvf:['CVF Open Access',['openaccess.thecvf.com'],'paper'],
 acl:['ACL Anthology',['aclanthology.org'],'publication'],
 pmlr:['PMLR',['proceedings.mlr.press'],'publication'],
 neurips:['NeurIPS Proceedings',['proceedings.neurips.cc','papers.neurips.cc','papers.nips.cc'],'publication'],
 eurographics:['Eurographics Digital Library',['diglib.eg.org'],'publication'],
 aaai:['AAAI Proceedings',['ojs.aaai.org'],'publication'],
 jmlr:['JMLR',['jmlr.org','www.jmlr.org'],'publication'],
 dblp:['DBLP',['dblp.org','dblp.uni-trier.de'],'siDblp'],
 semantic_scholar:['Semantic Scholar',['semanticscholar.org','www.semanticscholar.org'],'siSemanticscholar'],
 wechat:['微信公众号',['mp.weixin.qq.com'],'siWechat'],
 vcc:['VCC',['vcc.tech','vcc.szu.edu.cn'],'publication']
};
const generic={paper:'<path d="M6 2h8l4 4v16H6z"/><path d="M14 2v5h4M9 11h6M9 15h6M9 18h4"/>',publication:'<path d="M12 5c-3-2-7-2-10-1v15c3-1 7-1 10 1 3-2 7-2 10-1V4c-3-1-7-1-10 1Z"/><path d="M12 5v15M5 8h4M15 8h4M5 12h4M15 12h4"/>'};
for(const [name,body] of Object.entries(generic))fs.writeFileSync(`public/assets/icons/${name}.svg`,`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="black" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${body}</svg>`);
for(const file of ['src/data/access_type.json','C:/Users/user/Documents/ChatGPT/VCC-GITHUB/outputs/vcc_taxonomy/access_type.json']){
 const data=JSON.parse(fs.readFileSync(file,'utf8').replace(/^\uFEFF/,''));
 for(const [id,[name,hosts,key]] of Object.entries(entries)){const icon=icons[key];if(icon)fs.writeFileSync(`public/assets/icons/${icon.slug}.svg`,icon.svg);data[id]={name,description:`${name}平台链接；平台识别不表示链接已验证。`,link_prefix:hosts.flatMap(h=>['https://'+h+'/','http://'+h+'/']),icon_id:icon?'simple-icons:'+icon.slug:'local:'+key};}
 fs.writeFileSync(file,JSON.stringify(data,null,2)+'\n');
}
let s=fs.readFileSync('src/Papers.jsx','utf8');s=s.replace("item.icon_id?.startsWith('simple-icons:')", "item.icon_id && (item.icon_id.startsWith('simple-icons:') || item.icon_id.startsWith('local:'))");fs.writeFileSync('src/Papers.jsx',s);
// All configured SVG IDs must resolve to local files.
const data=JSON.parse(fs.readFileSync('src/data/access_type.json','utf8'));
for(const item of Object.values(data)){if(item.icon_id?.includes(':')&&!fs.existsSync(`public/assets/icons/${item.icon_id.split(':')[1]}.svg`))throw Error('Missing icon '+item.icon_id)}
console.log('Publisher mappings and local icon files verified.');
