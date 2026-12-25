import {readFile} from 'node:fs/promises';

const csvAsset = 'data/vcc_research_db.csv';
const jsonAsset = 'data/vcc_research_db.json';
const sourceFile = new URL('../data/vcc_research_db.csv', import.meta.url);
const fields = ['id', 'title', 'abstract', 'year', 'authors', 'venue', 'abbreviation', 'domain', 'images', 'code_link', 'dataset_link', 'demo_link', 'paper_link'];
const venueNames = new Map([
 ['ACM Transactions on Graphics', 'ACM TOG'],
 ['Annual Meeting of the Association for Computational Linguistics', 'ACL'],
 ['Association for the Advancement of Artificial Intelligence Conference on Artificial Intelligence', 'AAAI'],
 ['Computational Visual Media', 'CVM'],
 ['Computer Aided Geometric Design', 'CAGD'],
 ['Computer Graphics Forum', 'CGF'],
 ['Conference on Computer Vision and Pattern Recognition', 'CVPR'],
 ['Conference on Empirical Methods in Natural Language Processing', 'EMNLP'],
 ['Conference on Human Factors in Computing Systems', 'ACM CHI'],
 ['Conference on Neural Information Processing Systems', 'NeurIPS'],
 ['European Conference on Artificial Intelligence', 'ECAI'],
 ['European Conference on Computer Vision', 'ECCV'],
 ['Findings of the Association for Computational Linguistics: Annual Meeting of the Association for Computational Linguistics', 'ACL Findings'],
 ['Findings of the Association for Computational Linguistics: Conference on Empirical Methods in Natural Language Processing', 'EMNLP Findings'],
 ['IEEE Transactions on Artificial Intelligence', 'IEEE TAI'],
 ['IEEE Transactions on Intelligent Transportation Systems', 'IEEE TITS'],
 ['IEEE Transactions on Visualization and Computer Graphics', 'IEEE TVCG'],
 ['International Conference on Computer Vision', 'ICCV'],
 ['International Conference on Learning Representations', 'ICLR'],
 ['International Conference on Machine Learning', 'ICML'],
 ['International Conference on Multimedia', 'ACM MM'],
 ['International Conference on Multimedia and Expo', 'ICME'],
 ['International Conference on Robotics and Automation', 'ICRA'],
 ['International Journal of Computer Vision', 'IJCV'],
 ['Pacific Conference on Computer Graphics and Applications', 'PG'],
 ['Special Interest Group on Computer Graphics and Interactive Techniques Asia Conference', 'SIGGRAPH Asia'],
 ['Special Interest Group on Computer Graphics and Interactive Techniques Conference', 'SIGGRAPH']
]);

const split = value => value.split(';').map(item => item.trim()).filter(Boolean);

function resourceLinks(type, value) {
 const urls = split(value);
 if (urls.length < 2) return urls.map(url => ({type, url}));
 const names = new Set();
 return urls.map((url, index) => {
  const path = url.split(/[?#]/, 1)[0].replace(/\/$/, '');
  const name = path.split('/').at(-1).replace(/[-_]+/g, ' ').trim();
  let label = name || String(index + 1);
  if (names.has(label.toLowerCase())) label += ` (${index + 1})`;
  names.add(label.toLowerCase());
  return {type, url, label};
 });
}

function parseCsv(text) {
 const rows = [];
 let row = [];
 let field = '';
 let quoted = false;
 for (let index = 0; index < text.length; index++) {
  const char = text[index];
  if (quoted) {
   if (char !== '"') field += char;
   else if (text[index + 1] === '"') {
    field += '"';
    index++;
   } else quoted = false;
  } else if (char === '"' && !field) quoted = true;
  else if (char === ',') {
   row.push(field);
   field = '';
  } else if (char === '\n' || char === '\r') {
   if (field || row.length) rows.push([...row, field]);
   row = [];
   field = '';
   if (char === '\r' && text[index + 1] === '\n') index++;
  } else field += char;
 }
 if (quoted) throw new Error('Unclosed quoted field in the paper roster');
 if (field || row.length) rows.push([...row, field]);
 const [rawHeader, ...records] = rows;
 const header = rawHeader?.map(key => key.trim());
 if (!fields.every(key => header?.includes(key)) || new Set(header).size !== header.length ||
   records.some(record => record.length !== header.length)) {
  throw new Error('Invalid columns in the paper roster');
 }
 const columns = [...fields, 'keywords'].filter(key => header.includes(key)).map(key => [key, header.indexOf(key)]);
 return records.map(record => Object.fromEntries(columns.map(([key, index]) => [key, record[index].trim()])));
}

function normalizeDb(source) {
 const ids = new Set();
 return parseCsv(source.replace(/^\uFEFF/, '')).map(({images, code_link, dataset_link, keywords = '', ...paper}, index) => {
  if (!paper.id || ids.has(paper.id)) throw new Error(`Missing or duplicate paper ID on row ${index + 2}`);
  if (!paper.title) throw new Error(`Missing paper title on row ${index + 2}`);
  if (paper.year && !/^[1-9]\d{3}$/.test(paper.year)) throw new Error(`Invalid year for ${paper.title}`);
  ids.add(paper.id);
  const venueAbbreviation = venueNames.get(paper.venue) ?? paper.venue;
  return {
   ...paper,
   keywords: [...new Set(keywords.split(/[;；]/).map(keyword => keyword.trim()).filter(Boolean))],
   venueAbbreviation,
   image: split(images)[0] ?? '',
   description: [venueAbbreviation, paper.year].filter(Boolean).join(' '),
   links: [...resourceLinks('code', code_link), ...resourceLinks('dataset', dataset_link)],
   topic: 'Research Work',
   tags: []
  };
 });
}

export async function readResearchDb() {
 return normalizeDb(await readFile(sourceFile, 'utf8'));
}

export function researchDb() {
 return {
  name: 'vcc-research-db',
  configureServer(server) {
   server.middlewares.use(async (request, response, next) => {
    const path = request.url?.split('?')[0];
    const raw = path === `/${csvAsset}`;
    if (!raw && path !== `/${jsonAsset}`) return next();
    if (request.method !== 'GET' && request.method !== 'HEAD') return next();
    try {
     const source = await readFile(sourceFile, 'utf8');
     const data = raw ? source : JSON.stringify(normalizeDb(source));
     response.setHeader('Content-Type', raw ? 'text/csv; charset=utf-8' : 'application/json; charset=utf-8');
     response.setHeader('Cache-Control', 'no-store');
     response.end(request.method === 'HEAD' ? undefined : data);
    } catch (error) {
     next(error);
    }
   });
  },
  async generateBundle() {
   const source = await readFile(sourceFile, 'utf8');
   this.emitFile({type: 'asset', fileName: csvAsset, source});
   this.emitFile({type: 'asset', fileName: jsonAsset, source: JSON.stringify(normalizeDb(source))});
  }
 };
}
