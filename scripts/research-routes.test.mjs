import assert from 'node:assert/strict';
import test from 'node:test';
import {Box3, Group} from 'three';
import {readResearchDb} from './research-db.mjs';
import {exhibits, routes} from '../src/routes/catalog.js';
import {buildMap, searchWorks, timeline, trackPath} from '../src/routes/layout.js';
import {miniature} from '../src/routes/miniatures.js';
import {dispose} from '../src/routes/geometry.js';

const entries = (await readResearchDb()).filter(paper => paper.links.length);
const map = buildMap(entries);

test('every published resource has one station, including interchanges', () => {
 const ids = routes.flatMap(route => route.stops.map(([id]) => id));
 assert.equal(new Set(ids).size, ids.length, 'A shared stop needs just one primary route');
 assert.equal(map.nodes.length, entries.length);
 assert.deepEqual(new Set(map.nodes.map(n => n.id)), new Set(entries.map(p => p.id)));
 for (const node of map.nodes) {
  const lines = map.tracks.filter(line => line.stops.includes(node));
  assert.equal(lines.length, node.other ? 2 : 1, node.name);
  assert.ok(lines.every(line => line.paths.some(path => path.includes(node))), node.name);
 }
 for (const exhibit of exhibits) {
  assert.equal(map.nodes.filter(n => n.name === exhibit.station).length, 1, exhibit.station);
 }
});

test('station positions agree with the dates and the latest-work flags', () => {
 for (const line of map.tracks) {
  for (const path of line.paths) assert.doesNotMatch(trackPath(path), /NaN|Infinity/);
  let year = 0;
  for (const node of line.stops) {
   const band = timeline.find(([start, end]) => node.x >= start && node.x < end);
   assert.ok(band && node.paper.year >= band[2] && node.paper.year <= band[3], node.name);
   assert.ok(Number(node.paper.year) >= year, line.name + ' / ' + node.name);
   year = Number(node.paper.year);
  }
 }
});

test('search finds names, secondary routes and an uncurated addition', () => {
 for (const node of map.nodes) {
  assert.ok(searchWorks(map.nodes, node.name.toUpperCase()).includes(node), node.name);
  if (node.other) assert.ok(searchWorks(map.nodes, node.other.name).includes(node), node.name);
 }
 const extra = {...entries[0], id: 'new', abbreviation: 'New paper', year: map.latest + 1};
 const expanded = buildMap([...entries, extra]);
 const [found] = searchWorks(expanded.nodes, 'New paper ' + extra.authors.split(';')[0]);
 assert.equal(found.id, extra.id);
 assert.ok(expanded.tracks.some(line => line.stops.includes(found)));
});

test('every hologram has finite geometry during the animation and at rest', () => {
 for (const kind of new Set(map.nodes.map(node => node.model))) {
  const group = new Group();
  const {model, sample} = miniature(group, kind);
  for (const t of [0, .4, 1]) {
   sample(t, t * 2.8);
   const bounds = new Box3().setFromObject(model);
   assert.ok(!bounds.isEmpty(), kind);
   assert.ok([...bounds.min, ...bounds.max].every(Number.isFinite), kind);
  }
  dispose(group);
 }
});
