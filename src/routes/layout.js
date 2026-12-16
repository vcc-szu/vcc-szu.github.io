import {routes} from './catalog.js';

// Screen-space coordinates shared by the WebGL scene, SVG fallback and keyboard targets.
export const width = 1140;
export const height = 814;
export const timeline = [
 [146, 240, 2009, 2016], [240, 418, 2017, 2019], [418, 603, 2020, 2022],
 [603, 786, 2023, 2024], [786, 880, 2025, 2025], [880, 1122, 2026, Infinity]
];
const bandFor = year => timeline.find(([, , , end]) => Number(year) <= end) ?? timeline.at(-1);

const byDomain = {
 'Computer Graphics': 'geometry', 'Computer Vision': 'vision',
 'Human Computer Interaction': 'design', Visualization: 'design',
 Robotics: 'robotics', 'Machine Learning': 'learning'
};

function nodeFor(paper, route, name, model, x, y, label = 0, shared) {
 const other = routes.find(r => r.id === shared);
 const text = [name, paper.abbreviation, paper.title, paper.description, paper.venue, paper.authors,
  paper.domain, route.name, other?.name, ...paper.keywords].join(' ').toLowerCase();
 return {paper, id: paper.id, route, other, name, model, x, y, label, text};
}

export function searchWorks(nodes, query) {
 const words = query.toLowerCase().trim().split(/\s+/);
 return nodes.filter(node => words.every(word => node.text.includes(word)));
}

// Show new roster entries immediately, before their placement and model are curated.
function placeNewPaper(nodes, paper) {
 const route = routes.find(r => r.id === byDomain[paper.domain]) ?? routes.at(-1);
 const [left, right] = bandFor(paper.year);
 const taken = nodes.filter(n => n.x > left && n.x < right && Math.abs(n.y - route.y) < 60);
 let best = {distance: -1};
 for (const y of [route.y, route.y - 26, route.y + 26]) {
  for (let x = left + 14; x < right - 10; x += 6) {
   const distance = Math.min(42, ...taken.map(n => Math.hypot(n.x - x, n.y - y)));
   if (distance > best.distance) best = {x, y, distance};
  }
 }
 const name = paper.abbreviation || paper.keywords[0] || paper.title;
 return nodeFor(paper, route, name, route.stops[0][2], best.x, best.y);
}

function buildTrack(route, nodes) {
 const stops = nodes.filter(n => n.route === route || n.other === route).sort((a, b) => a.x - b.x);
 const waypoints = (route.via ?? []).map(([x, y]) => ({x, y}));
 const points = [...stops, ...waypoints].sort((a, b) => a.x - b.x);
 const paths = [points];
 // Language models and learning methods fan out from the same trunk in 2026.
 if (route.id === 'learning') {
  const branch = points.filter(p => p.x > 880 && p.y > route.y);
  const trunk = points.filter(p => p.x <= 880);
  if (trunk.length && branch.length) {
   paths[0] = points.filter(p => !branch.includes(p));
   paths.push([trunk.at(-1), ...branch]);
  }
 }
 return {...route, stops, paths};
}

export function buildMap(entries) {
 const unplaced = new Map(entries.map(p => [p.id, p]));
 const nodes = [];
 for (const route of routes) {
  for (const [id, ...layout] of route.stops) {
   const paper = unplaced.get(id);
   if (!paper) continue;
   nodes.push(nodeFor(paper, route, ...layout));
   unplaced.delete(id);
  }
 }
 for (const paper of unplaced.values()) nodes.push(placeNewPaper(nodes, paper));
 const tracks = routes.map(route => buildTrack(route, nodes)).filter(track => track.stops.length);
 return {width, height, nodes, tracks, compact: false, latest: Math.max(...entries.map(p => Number(p.year)))};
}

// Wrap the longest routes on phones. Keep touch targets large without a nested scroll surface.
export function compactMap(map, available) {
 const cols = Math.max(6, Math.floor((available - 30) / 34));
 const gap = (available - 44) / (cols - 1);
 const tracks = [];
 const nodes = [];
 let top = 8;
 for (const track of map.tracks) {
  const primary = track.stops.filter(n => n.route.id === track.id);
  const stops = primary.map((n, i) => {
   const row = Math.floor(i / cols);
   const column = row % 2 ? cols - 1 - i % cols : i % cols;
   return {...n, x: 22 + column * gap, y: top + 44 + row * 33, label: 0};
  });
  tracks.push({...track, stops, paths: [stops], y: top + 14});
  nodes.push(...stops);
  top += 40 + Math.ceil(stops.length / cols) * 33;
 }
 return {width: available, height: top, tracks, nodes, compact: true, latest: map.latest};
}

export function trackPath(points) {
 return points.map(({x, y}, i) => {
  if (!i) return 'M' + x + ' ' + y;
  const last = points[i - 1];
  if (y === last.y) return 'L' + x + ' ' + y;
  const bend = x === last.x ? (x > 30 ? 17 : -17) : Math.min(24, (x - last.x) * .43);
  return 'C' + [last.x + bend, last.y, x === last.x ? x + bend : x - bend, y, x, y].join(' ');
 }).join(' ');
}
