import * as T from 'three';
import {group, box, cylinder, ball, rod, hoop, part, white, steel, mint, ocean, amber, rose} from './geometry.js';

// Models are illustrative miniatures, independent of the published result in the reader.
// Every animation can also be sampled at its finished pose for reduced motion and map landmarks.
const ease = t => 1 - (1 - T.MathUtils.clamp(t, 0, 1)) ** 3;

function floor(g, animate) {
 const walls = group(g);
 const links = group(g);
 const rooms = [[-22, -13, 21, 21], [0, -13, 20, 21], [22, -13, 20, 21], [-17, 11, 31, 24], [16, 11, 32, 24]];
 const surface = box(g, white, 0, 0, 0, 69, 2, 51, .7);
 const markers = rooms.map(([x,z]) => [x, 5, z]);
 for (const [a,b] of [[0,3],[1,3],[1,4],[2,4],[3,4]]) rod(links, ocean, markers[a], markers[b], .92);
 for (const [i, [x, z, w, d]] of rooms.entries()) {
  const color = [ocean, mint, rose, amber, '#9ad6fb'][i];
  const room = box(g, color, x, 1.1, z, w, .8, d);
  ball(links, color, ...markers[i], 3.4);
  animate(t => room.scale.setScalar(.001+ease((t-.24-i*.03)*4)));
 }
 // Exterior walls, door openings and a window across the living room.
 for (const [x, z, w, d, h = 17] of [[0,-24,67,1.8],[-33,0,1.8,50],[33,0,1.8,50],
  [-19,24,29,1.8],[29,24,8,1.8],[9,24,28,1.8,5],[-11,-13,1.6,22],[11,-13,1.6,22],
  [-25,-2,16,1.6],[0,-2,19,1.6],[26,-2,14,1.6],[-1,15,1.6,19]]) {
  box(walls, white, x, h/2+1, z, w, h, d);
 }
 for (const [x,z] of [[-24,-15],[23,-15]]) {
  box(walls, '#bfdaf4', x, 4, z, 12, 5, 15, .6);
  box(walls, white, x, 7, z-5, 10, 2, 4, .5);
 }
 box(walls, ocean, 27, 4, 11, 6, 6, 16, 1);
 box(walls, white, 17, 4, 11, 6, 5, 10, .5);
 cylinder(walls, white, -17, 4, 11, 6, 5);
 animate(t => {
  links.visible = t < .48;
  surface.scale.setScalar(.001+ease((t-.34)*5));
  walls.visible = t > .45;
  walls.scale.y = .001+ease((t-.45)*1.85);
 });
}

function house(g, animate) {
 const building = group(g);
 box(building, white, 0, 13, 0, 48, 26, 36);
 for (const side of [-1, 1]) {
  const roof = box(building, ocean, side*12, 33, 0, 31, 2, 41);
  roof.rotation.z = -side * .56;
  for (let i = 0; i < 4; i++) {
   box(building, mint, side*24.4, 14, -13+i*8.5, 1, 12, 5);
  }
  for (const z of [-18,18]) rod(building, steel, [0,41,z], [side*25,25,z], .8);
 }
 box(building, steel, -10, 9, 18.6, 9, 18, 1);
 box(building, amber, 9, 14, 18.6, 13, 10, 1);
 box(building, white, -14, 34, -8, 6, 17, 7);
 animate(t => building.scale.y = .01 + ease(t * 1.2));
}

function city(g, animate) {
 const towers = [[-20,-17,28],[-4,-16,49],[14,-16,36],[26,-16,17],[-20,0,17],[-4,0,28],[14,0,12],
  [26,0,21],[-20,17,9],[0,17,15],[20,17,9]];
 for (const [i, [x,z,h]] of towers.entries()) {
  const block = group(g, x, 0, z);
  const w = x === 26 ? 9 : 12;
  box(block, white, 0, h/2, 0, w, h, 12, .45);
  box(block, i%3 ? '#bbddeb' : ocean, 0, h+.4, 0, w-2, 1, 10);
  box(block, white, -1, h+1.5, 0, w*.48, 2, 5);
  for (let y = 4; y < h-1; y+=4) {
   box(block, '#6695b7', 0, y, 6.02, w-2, 1.45, .2);
   box(block, '#8baabf', w/2, y, 0, .2, 1.45, 10);
  }
  animate(t => block.scale.y = .001 + ease((t - i*.043)*2));
 }
}

function chair(g, animate) {
 box(g, amber, 0, 21, 0, 33, 4, 31, 1);
 for (const x of [-13,13]) {
  for (const z of [-12,12]) rod(g, steel, [x*1.15,0,z*1.15],[x,20,z],1.45,1.9);
  rod(g, ocean, [x,20,-12],[x,44,-16],1.7);
 }
 const back = box(g, ocean, 0, 42, -15, 32, 15, 4, 1.5);
 back.rotation.x = -.15;
 animate(t => back.position.y = 42 + 12*(1-ease(t)));
}

function cabinet(g, animate) {
 box(g, steel, 0, 22, -12, 47, 44, 2);
 for (const x of [-23, 23]) box(g, white, x, 22, 0, 2, 44, 26);
 for (const y of [1, 22, 43]) box(g, white, 0, y, 0, 47, 2, 26);
 for (const s of [-1, 1]) {
  const hinge = group(g, s*23, 0, 13);
  box(hinge, mint, -s*11.4, 22, 0, 22, 43, 2, .6);
  box(hinge, white, -s*18, 22, 2, 1, 8, 2);
  animate(t => hinge.rotation.y = s*ease(t)*1.14);
 }
}

function cad(g, animate) {
 // Machined mounting plate with through holes and a second, upright flange.
 const flange = new T.Shape();
 flange.moveTo(-22, 0);
 flange.lineTo(-22, 25);
 flange.absarc(0, 25, 22, Math.PI, 0, true);
 flange.lineTo(22, 0);
 flange.closePath();
 const hole = new T.Path();
 hole.absarc(0, 25, 11, 0, 2*Math.PI);
 flange.holes.push(hole);
 const bracket = part(g, new T.ExtrudeGeometry(flange, {depth: 9, bevelThickness: .7, bevelSize: .8, bevelSegments: 2}), ocean, 0, 6, -11);
 box(g, white, 0, 3, 0, 63, 6, 39, 1);
 for (const x of [-24,24]) {
  hoop(g, steel, x, 6, 12, 3, 1.2);
  cylinder(g, steel, x, 6.1, 12, 2, .3);
 }
 animate(t => bracket.position.y = 6 + 15*(1-ease(t)));
}

function wire(g, animate) {
 for (const y of [3, 22, 42]) {
  const cage = group(g, 0, y, 0);
  const r = y === 22 ? 13 : 23;
  hoop(cage, mint, 0, 0, 0, r, .85);
  if (y === 42) continue;
  for (let i = 0; i < 12; i++) {
   const a = 2 * Math.PI * i / 12;
   const b = a + .36;
   rod(cage, ocean, [Math.cos(a)*r,0,Math.sin(a)*r], [Math.cos(b)*(36-r),20,Math.sin(b)*(36-r)], .62);
  }
  animate(t => cage.rotation.y = (1-ease(t)) * 1.2);
 }
}

function vessel(g, animate) {
 const profile = [[0,0],[14,0],[14,4],[18,8],[20,18],[16,24],[8,31],[9,39],[12,42],[10,43],[8,40],[7,32]];
 const mesh = part(g, new T.LatheGeometry(profile.map(v => new T.Vector2(...v)), 24), mint, 0, 0, 0);
 for (const [y,r] of [[5,15],[20,19],[22,18],[35,8.5],[42,12]]) hoop(g, ocean, 0, y, 0, r, .85);
 animate(t => mesh.scale.y = .01 + ease(t));
}

function tree(g, animate) {
 // Recursively fork a trunk into tapered limbs, with sparse leaves at the tips.
 function branch(parent, depth, length, radius, index) {
  rod(parent, depth > 1 ? steel : '#4f9577', [0,0,0], [0,length,0], radius, radius*.66, 6);
  const tip = group(parent, 0, length, 0);
  if (!depth) {
   const leaf = part(tip, new T.IcosahedronGeometry(3.8 + index%3), [mint, '#8bbf6a', '#add87b'][index%3], 0, 0, 0);
   leaf.scale.y = 1.3;
   return;
  }
  for (let i = 0; i < 3; i++) {
   const child = group(tip);
   child.rotation.order = 'YXZ';
   child.rotation.y = 2.094*i + index*.61;
   child.rotation.x = .22 + .37*i;
   branch(child, depth-1, length*(.76 - .031*i), radius*.53, index*3+i);
  }
  animate(t => tip.scale.setScalar(.01 + ease((t - (3-depth)*.14)*1.8)));
 }
 branch(g, 3, 20, 2.35, 1);
}

function treeCloud(g, animate) {
 const plant = group(g);
 tree(plant, animate);
 plant.updateMatrixWorld(true);
 const point = new T.Vector3();
 const samples = [];
 plant.traverse(object => {
  if (!object.isMesh) return;
  const position = object.geometry.attributes.position;
  for (let i = 0; i < position.count; i += 2) {
   point.fromBufferAttribute(position, i).applyMatrix4(object.matrixWorld);
   samples.push(point.x, point.y, point.z);
  }
 });
 const shape = new T.BufferGeometry();
 shape.setAttribute('position', new T.Float32BufferAttribute(samples,3));
 const cloud = new T.Points(shape, new T.PointsMaterial({color:'#188c9c',transparent:true}));
 g.add(cloud);
 animate(t => {
  plant.visible = t > .21;
  cloud.material.opacity = 1-ease((t-.4)*1.7);
  cloud.visible = t < .95;
 });
}

function cloud(g, animate) {
 // Point samples on a chair converge from a dispersed cloud.
 const positions = [];
 const scatters = [];
 for (const [x, y, z, w, h, d] of [[0,19,0,34,4,32],[0,38,-15,34,17,3],[-14,24,-14,3,41,3],
  [14,24,-14,3,41,3],[14,9,14,3,18,3],[-14,9,14,3,18,3]]) {
  for (let i = 0; i < (w*h + d*w + d*h)/2; i++) {
   const k = positions.length + 1;
   positions.push(x+w*((k*.61803)%1-.5),y+h*((k*.713715)%1-.5),z+d*((k*.876543)%1-.5));
   scatters.push(Math.sin(k)*19, Math.cos(k*3)*18, Math.sin(k*7)*21);
  }
 }
 const shape = new T.BufferGeometry();
 const vertices = new T.Float32BufferAttribute(positions, 3);
 shape.setAttribute('position', vertices);
 const points = new T.Points(shape, new T.PointsMaterial({size: 2.3, color: '#008da3', sizeAttenuation: false}));
 g.add(points);
 animate(t => {
  const mix = 1-ease(t);
  for (let i = 0; i < positions.length; i++) vertices.array[i] = positions[i]+scatters[i]*mix;
  vertices.needsUpdate = true;
 });
}

function packing(g, animate) {
 const w = 27, h = 14, d = 21;
 box(g, steel, 0, .5, 0, 2*w, 1, 2*d);
 for (const x of [-w,w]) {
  for (const z of [-d,d]) rod(g, steel, [x,0,z], [x,3*h,z], .55);
  rod(g, steel, [x,h*3,-d], [x,h*3,d], .6);
 }
 for (const z of [-d,d]) rod(g, steel, [-w,h*3,z], [w,h*3,z], .6);
 const pieces = [[-1,-1,0,2],[1,-1,0,1],[-1,1,0,1],[1,1,0,2],[1,-1,1,2],[-1,1,1,2],[-1,-1,2,1]];
 pieces.forEach(([a,b,c,n],i) => {
  const y = (c+n/2)*h+1;
  const piece = box(g, [mint, amber, ocean, rose][i%4], a*w/2, y, b*d/2, w-1.4, h*n-1.3, d-1, 1);
  animate(t => {
   const s = (t-.1*i)*3;
   piece.visible = s >= 0;
   piece.position.y = y + 24*(1-ease(s));
  });
 });
}

function scanner(g, animate) {
 for (const side of [-1,1]) {
  for (const z of [-9,9]) {
   const wheel = cylinder(g, steel, side*15, 6, z, 6, 5);
   wheel.rotation.z = Math.PI/2;
   const hub = cylinder(g, mint, side*18, 6, z, 3, 1);
   hub.rotation.z = Math.PI/2;
  }
 }
 box(g, white, 0, 12, 0, 30, 12, 36, 3);
 box(g, mint, 0, 13, 0, 31, 4, 37, 1);
 cylinder(g, steel, 0, 26, -5, 2, 22);
 const head = group(g, 0, 37, -5);
 box(head, white, 0, 0, 0, 26, 11, 12, 3);
 box(head, steel, 0, 0, 6, 22, 8, 2, 1);
 for (const x of [-7,7]) ball(head, mint, x, 0, 7, 2.3);
 cylinder(head, ocean, 0, 8, 0, 6, 5);
 const samples = [];
 for (let i=0; i<48; i++) {
  const angle = i/47*2.1-1.05;
  for (let j=0; j<8; j++) {
   const radius = 21+j*2;
   samples.push(Math.sin(angle)*radius, .2, Math.cos(angle)*radius-5);
  }
 }
 const cloud = new T.BufferGeometry();
 cloud.setAttribute('position', new T.Float32BufferAttribute(samples,3));
 const scanned = new T.Points(cloud, new T.PointsMaterial({color:'#04adc2'}));
 g.add(scanned);
 for (const z of [21,28,35]) rod(head, mint, [0,-1,8], [0,-36,z], .38);
 animate(t => {
  const sweep = Math.min(1,t*1.35);
  head.rotation.y = -1.05+2.1*sweep-1.05*ease((t-.75)*4);
  cloud.setDrawRange(0,Math.floor(384*sweep));
 });
}

function arm(g, animate) {
 cylinder(g, steel, 0, 3, 0, 14, 6, 12);
 const base = group(g, 0, 6, 0);
 rod(base, amber, [0,0,0], [-11,30,0], 6, 4);
 ball(base, steel, -11, 30, 0, 6);
 const elbow = group(base, -11, 30, 0);
 rod(elbow, amber, [0,0,0], [33,3,0], 5, 3);
 ball(elbow, steel, 33, 3, 0, 4.8);
 for (const s of [-1,1]) {
  rod(elbow, ocean, [33,3,0], [33,-5,s*6], 1.6);
  rod(elbow, steel, [33,-5,s*6], [33,-12,s*4], 1.5);
 }
 animate(t => {
  base.rotation.y = .9*(1-ease(t));
  elbow.rotation.z = -.65*Math.sin(t*Math.PI);
 });
}

// A small relief landscape serves as a visible subject for palette and image operations.
function image(g, animate) {
 box(g, white, 0, 24, 0, 61, 46, 3, .8);
 box(g, '#b5def4', 0, 24, 1.6, 56, 41, .6);
 const sun = cylinder(g, amber, 14, 34, 2.3, 6.2, .8);
 sun.rotation.x = Math.PI/2;
 for (const [x,w,h,z,color] of [[-9,18,27,3,ocean],[8,19,20,4,mint],[-18,10,13,5,steel]]) {
  const mountain = new T.Shape();
  mountain.moveTo(x-w,4);
  mountain.lineTo(x,4+h);
  mountain.lineTo(x+w,4);
  mountain.closePath();
  part(g, new T.ExtrudeGeometry(mountain, {depth: .5, bevelEnabled: false}), color, 0, 0, z);
 }
 animate(t => {
  sun.position.y = 13+21*ease(t);
  g.rotation.y = -.5*(1-ease(t));
 });
}

function style(g, animate) {
 // Layer the skyline and its reflection in relief, then sweep a new palette across it.
 box(g, white, 0, 24, 0, 69, 48, 3, 1);
 box(g, '#f8bb93', 0, 24, 1.8, 64, 43, 1);
 cylinder(g, amber, 14, 34, 2.8, 7, .7).rotation.x = Math.PI/2;
 box(g, ocean, 0, 11, 3, 64, 17, 1);
 const heights = [11,16,21,14,7,12,9,17];
 heights.forEach((h,i) => {
  const x = i*8-28;
  box(g, [ocean,steel,rose][i%3], x, 18+h/2, 5, 7, h, 4);
  for (let j=0; j<h/4; j++) box(g, amber, x, 20+j*4, 7.25, 4.5, 1.7, .5);
  const reflection = box(g, [mint,rose,amber][i%3], x, 18-h*.34, 4, 4, h*.68, 1);
  animate(t => reflection.position.x = x+Math.sin(t*12+i)*1.65);
 });
}

function gallery(g, animate) {
 for (let i = -1; i <= 1; i++) {
  const panel = group(g, i*24, 0, -Math.abs(i)*10);
  const picture = group(panel);
  image(picture, animate);
  picture.scale.setScalar(i ? .55 : .78);
  panel.rotation.y = -i*.6;
  animate(t => panel.position.x = i*29*ease(t));
 }
}

function layers(g, animate) {
 for (let i = 0; i < 3; i++) {
  const layer = group(g, 0, 4, 0);
  box(layer, [ocean,mint,white][i], 0, 0, 0, 50, 2, 40, .5);
  for (const angle of [0,1.4,3,4.9]) {
   cylinder(layer, [white,rose,amber][i], Math.cos(angle)*12, 1, Math.sin(angle)*11, 5, 1);
  }
  animate(t => layer.position.y = 2+i*(3+14*ease(t)));
 }
}

function sketch(g, animate) {
 // A continuous vector stroke reveals the profile of a cat.
 const path = [[-26,20],[-28,47],[-14,37],[0,39],[12,36],[26,47],[24,20],[21,11],
  [14,5],[0,2],[-16,6],[-23,12],[-26,20]].map(([x,y]) => new T.Vector3(x,y,0));
 const spline = new T.CatmullRomCurve3(path);
 const outline = part(g, new T.TubeGeometry(spline, 116, 1.3, 7), ocean, 0, 0, 0);
 const pen = group(g);
 rod(pen, steel, [0,0,0], [3,5,0], .12, 2);
 rod(pen, amber, [3,5,0], [13,21,0], 2);
 for (const i of [-1,1]) {
  ball(g, mint, i*12, 23, 0, 2);
  for (let j = -1; j <= 1; j++) rod(g, steel, [i*12,14+j,0], [i*32,13+5*j,0], .6);
  rod(g, steel, [0,12,0], [i*4,10,0], 1);
 }
 animate(t => {
  const s = Math.min(1, t*1.24);
  outline.geometry.setDrawRange(0, Math.ceil(s*116)*7*6);
  pen.position.copy(spline.getPointAt(s));
  pen.visible = s < 1;
 });
}

function icons(g, animate) {
 for (let i = 0; i < 9; i++) {
  const node = group(g, ((i%3)-1)*19, Math.floor(i/3)*19 + 9, 0);
  const color = [mint, ocean, rose, amber][i%4];
  box(node, white, 0, 0, 0, 17, 17, 3, 1.4);
  if (i%3 === 0) ball(node, color, 0, 0, 2, 5);
  if (i%3 === 1) box(node, color, 0, 0, 3, 8, 8, 3, .7).rotation.z = .78;
  if (i%3 === 2) hoop(node, color, 0, 0, 2, 4, 1.5).rotation.x = 0;
  animate(t => node.scale.setScalar(.01 + ease((t - i*.06)*2)));
 }
}

function tiles(g, animate) {
 for (let x = -3; x <= 3; x++) {
  for (let z = -3; z <= 3; z++) {
   const v = Math.cos(x+z*1.5);
   const tile = box(g, v < -.38 ? ocean : v < .6 ? mint : amber, x*8, 0, z*8, 7.4, 10, 7.4);
   animate(t => {
    const h = 4 + 20*(Math.sin(x+z*1.5-t*6.28)*.5+.5)*ease(t);
    tile.scale.y = h/10;
    tile.position.y = h*.5;
   });
  }
 }
}

function points(g, animate) {
 for (let i = 0; i < 80; i++) {
  const theta = i*2.39996;
  const r = Math.sqrt(i)*3.6;
  const dot = ball(g, i%4 ? ocean : rose, Math.cos(theta)*r, 4, Math.sin(theta)*r, 1.9, 6);
  animate(t => dot.position.y = 2+ease(t)*(4+Math.abs(Math.sin(theta*1.5))*19));
 }
}

function chart(g, animate) {
 const bars = [11,26,19,37,46];
 for (const [i,h] of bars.entries()) {
  const bar = box(g, [ocean,mint,amber,rose,ocean][i], i*11-22, h/2, 0, 9, h, 16, .5);
  animate(t => {
   bar.scale.y = .01+ease((t-i*.09)*1.6);
   bar.position.y = h*bar.scale.y/2;
  });
  ball(g, rose, i*11-22, h+7, 0, 1.8);
  if (i) rod(g, steel, [i*11-33,bars[i-1]+7,0], [i*11-22,h+7,0], .6);
 }
}

function graph(g, animate) {
 const positions = [[-18,44,4],[6,54,-8],[28,29,5],[-22,9,14],[7,6,-8],[0,25,10],[-25,22,-12]];
 for (const [i,pos] of positions.entries()) {
  const sphere = ball(g, [ocean,mint,amber,rose][i%4], ...pos, i === 5 ? 6.5 : 4.7);
  animate(t => sphere.scale.setScalar(.01+ease((t-i*.05)*2)));
  if (i !== 5) rod(g, steel, pos, positions[5], 1.2);
  if (i < 4) rod(g, ocean, pos, positions[i+1], .7);
 }
}

function network(g, animate) {
 const layers = [3,5,4,2];
 let prev = [];
 layers.forEach((n, i) => {
  const row = [];
  for (let j = 0; j < n; j++) {
   const pos = [-28+i*18, 28+(j-(n-1)/2)*11, Math.sin(i*2)*5];
   const sphere = ball(g, [ocean, mint, rose, amber][i], ...pos, 3);
   animate(t => sphere.scale.setScalar(1 + .6*Math.exp(-((t*5-i)**2))));
   for (const from of prev) rod(g, steel, from, pos, .37, .37, 5);
   row.push(pos);
  }
  prev = row;
 });
}

function embedding(g, animate) {
 const centers = [[-16,13,9], [19,20,3], [-7,39,-7]];
 centers.forEach(([x,y,z], i) => {
  for (let j = 0; j < 19; j++) {
   const a = j*2.4+i;
   const p = ball(g, [ocean,mint,rose][i], 0, 0, 0, 1.8, 6);
   animate(t => {
    const f = ease(t);
    p.position.set(f*x+Math.sin(a)*(28-17*f), f*y+25*(1-f)+Math.cos(a)*9, f*z+Math.sin(a*5)*10);
   });
  }
 });
}

// Joint pivots and opposed arm swings keep the steps and weight transfer coherent.
function person(g, animate, color, seated = false, phase = 0) {
 const hips = group(g, 0, 27, 0);
 cylinder(hips, color, 0, 9, 0, 5, 16, 6.5).scale.z = .64;
 cylinder(hips, steel, 0, 0, 0, 4.6, 4).scale.z = .75;
 ball(hips, white, 0, 22, 0, 4.5);
 cylinder(hips, steel, 0, 17.6, 0, 1.9, 4);
 for (const s of [-1,1]) {
  const thigh = group(hips, s*2.8, 0, 0);
  const shin = group(thigh, 0, -12.6, 0);
  const arm = group(hips, s*6.5, 14, 0);
  const forearm = group(arm, 0, -9.5, 0);
  for (const [joint, length, width, shade] of [[thigh,12.6,2.35,steel],[shin,12,2,steel],[arm,9.5,1.9,color],[forearm,8.5,1.55,white]]) {
   ball(joint, shade, 0, 0, 0, width);
   cylinder(joint, shade, 0, -length/2, 0, width*.72, length, width);
  }
  ball(forearm, white, 0, -9.3, 0, 1.7);
  const foot = box(shin, ocean, 0, -12.8, 1.4, 3.7, 2.8, 7, .65);
  animate((t, seconds) => {
   const a = seconds*5+phase;
   const step = Math.sin(a)*s;
   const swing = Math.max(0, Math.cos(a)*s);
   const sit = seated ? ease(t) : 0;
   thigh.rotation.x = seated ? -1.49*sit : -.46*step-.15;
   shin.rotation.x = seated ? 1.49*sit : .16+.74*swing;
   foot.rotation.x = -thigh.rotation.x-shin.rotation.x;
   arm.rotation.x = seated ? -.35*sit : .45*step;
   forearm.rotation.x = -.38-(seated ? .91*sit : swing*.42);
   hips.position.y = seated ? 27-12*sit : 26.8-2.1*Math.sin(a)**2;
   hips.position.z = seated ? 12.4*(1-sit) : 0;
  });
 }
}

function walking(g, animate) {
 person(g, animate, mint);
 g.rotation.y = .72;
}

function sitting(g, animate) {
 const seat = group(g, 0, 0, -3);
 seat.scale.setScalar(.58);
 chair(seat, animate);
 person(g, animate, rose, true);
 g.rotation.y = .64;
}

function crowd(g, animate) {
 cylinder(g, amber, 0, 5, 0, 6, 10);
 for (let i = 0; i < 10; i++) {
  const walker = group(g);
  const direction = i%2 ? 1 : -1;
  walker.rotation.y = direction*1.56;
  walker.scale.setScalar(.34);
  person(walker, animate, [rose, ocean, amber, mint][i%4], false, i*1.7);
  animate(t => {
   const x = (Math.floor(i/2)-2)*12+(t-.5)*28*direction;
   const detour = Math.exp(-x*x/150);
   walker.position.x = x;
   walker.position.z = direction*(4+(i%4>1 ? 8 : 0)+detour*8);
   walker.rotation.y = direction*Math.PI/2+direction*detour*x*.11;
  });
 }
}

function views(g, animate) {
 for (const s of [-1,1]) {
  const camera = group(g, s*31, 39, -17);
  camera.rotation.y = -s*.89;
  camera.rotation.x = .6;
  box(camera, steel, 0, 0, 0, 15, 9, 12, 1);
  cylinder(camera, ocean, 0, 0, 8, 4, 6, 5).rotation.x = Math.PI/2;
  for (const x of [-11,11]) {
   for (const z of [-9,9]) rod(g, mint, [s*28,37,-14], [x,1,z], .37);
  }
 }
 const target = group(g);
 target.scale.setScalar(.48);
 chair(target, animate);
 animate(t => target.rotation.y = .5 + t*1.8);
}

function tracking(g, animate) {
 for (let i = -1; i <= 1; i++) {
  const target = group(g, 0, 0, i*18);
  target.scale.setScalar(.52);
  const figure = group(target);
  figure.rotation.y = i === 0 ? -1.5 : 1.5;
  const color = [ocean, rose, mint][i+1];
  person(figure, animate, color, false, i);
  hoop(target, color, 0, 1, 0, 15, 1.45);
  for (const x of [-13,13]) {
   for (const z of [-10,10]) {
    rod(target, color, [x,1,z], [x,57,z], .58);
    rod(target, color, [x,57,z], [-x,57,z], .42);
    rod(target, color, [x,57,z], [x,57,-z], .42);
   }
  }
  animate(t => target.position.x = (i === 0 ? -1 : 1)*(t-.5)*35 + i*12);
 }
}

const builders = {floor, house, city, chair, cabinet, cad, wire, vessel, tree, treeCloud, cloud, packing, scanner, arm,
 image, style, gallery, layers, sketch, icons, tiles, points, chart, graph, network, embedding, walking, sitting, crowd, views, tracking};

export function miniature(parent, kind) {
 const model = group(parent);
 const animations = [];
 builders[kind](model, fn => animations.push(fn));
 const sample = (progress, seconds) => animations.forEach(fn => fn(progress, seconds));
 sample(1, 1.53);
 return {model, sample};
}
