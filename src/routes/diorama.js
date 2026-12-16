import * as T from 'three';
import {box, cylinder, rod, hoop, group, part, combine, dispose, white, mint, steel, ocean} from './geometry.js';
import {miniature} from './miniatures.js';
import {timeline} from './layout.js';
import {exhibits} from './catalog.js';

// Tilt the ground towards the reader. The projector and the labels use the same
// orthographic coordinates, even when the map scales to a differently sized viewport.
const tilt = 39 * Math.PI / 180;
const sin = Math.sin(tilt);
const cos = Math.cos(tilt);
const world = (x, y, h = 0) => [x, h, (y + cos*h)/sin];

export function cameraFor(w, h) {
 const camera = new T.OrthographicCamera(0, w, 0, -h, 1, 6000);
 camera.position.set(0, 2800*sin, 2800*cos);
 camera.lookAt(0, 0, 0);
 return camera;
}

function boardSurface(scene, map) {
 const {width, height, compact} = map;
 const ground = document.createElement('canvas');
 ground.width = width*2;
 ground.height = height*2;
 const ctx = ground.getContext('2d');
 ctx.scale(2,2);
 const finish = ctx.createLinearGradient(0, 0, width*.4, height);
 finish.addColorStop(0, '#fbfcfd');
 finish.addColorStop(.45, '#f2f5f8');
 finish.addColorStop(1, '#eaf0f4');
 ctx.fillStyle = finish;
 ctx.fillRect(0,0,width,height);
 if (!compact) {
  // Light survey marks and engraved contour lines leave the colored tracks prominent.
  ctx.strokeStyle = '#bbccda69';
  ctx.lineWidth = 1;
  for (const [x] of timeline) {
   ctx.beginPath();
   ctx.setLineDash([2.5, 7]);
   ctx.moveTo(x,19);
   ctx.lineTo(x,height-12);
   ctx.stroke();
  }
  ctx.setLineDash([]);
  ctx.beginPath();
  ctx.moveTo(146,40);
  ctx.lineTo(1122,40);
  ctx.stroke();
  for (const [x,y,r] of [[292,82,52],[960,87,104],[237,390,70],[855,300,56],[419,502,113],[320,729,97],[925,593,50]]) {
   for (let level=1;level<8;level++) {
    ctx.beginPath();
    for (let step=0;step<=100;step++) {
     const a = step*.02*Math.PI;
     const radius = r*(.31+level*.16+.06*Math.cos(3*a+level*.14)+.09*Math.sin(a*5));
     ctx.lineTo(x+Math.cos(a)*radius, y+Math.sin(a)*radius*.43);
    }
    ctx.closePath();
    ctx.strokeStyle = '#b1c8da49';
    ctx.stroke();
   }
  }
 }
 for (const track of map.tracks) {
  if (compact) continue;
  const first = track.stops[0];
  ctx.beginPath();
  ctx.strokeStyle = track.color+'77';
  ctx.setLineDash([3,5]);
  ctx.lineWidth = 1.8;
  ctx.moveTo(136,track.y);
  ctx.lineTo(first.x,first.y);
  ctx.stroke();
 }
 const contact = (x,y,r) => {
  ctx.save();
  ctx.translate(x+1.5,y+4);
  ctx.scale(1,.67);
  const shade = ctx.createRadialGradient(0,0,0,0,0,r);
  shade.addColorStop(0,'#18344762');
  shade.addColorStop(.6,'#253d5233');
  shade.addColorStop(1,'#35506700');
  ctx.fillStyle = shade;
  ctx.fillRect(-r,-r,2*r,2*r);
  ctx.restore();
 };
 for (const n of map.nodes) contact(n.x,n.y,n.other ? 21 : 16);
 const texture = new T.CanvasTexture(ground);
 texture.colorSpace = T.SRGBColorSpace;
 const plane = new T.PlaneGeometry(width,height/sin);
 for (const material of [new T.MeshBasicMaterial({map: texture}), new T.ShadowMaterial({opacity: .19, color: '#1b3953'})]) {
  const surface = new T.Mesh(plane, material);
  surface.position.set(...world(width/2,height/2));
  surface.rotation.x = -Math.PI/2;
  surface.receiveShadow = true;
  scene.add(surface);
 }
}

function station(parent, node) {
 const g = group(parent, ...world(node.x, node.y, 4.8));
 const color = node.route.color;
 const r = node.other ? 13.6 : node.label ? 11.5 : 9;
 cylinder(g, '#b8c9d4', 0, -2.9, 0, r, 2.7, r+.35);
 cylinder(g, white, 0, -.75, 0, r+.35, 2.8, r-.6);
 hoop(g, color, 0, .85, 0, r-2.3, 1.65);
 cylinder(g, '#ffffff', 0, 1.1, 0, r-4, 1.35, r-4.3);
 if (node.other) hoop(g, node.other.color, 0, 2.1, 0, 6.2, 1.65);
 else if (node.label) cylinder(g, color, 0, 2.1, 0, 3.8, 1, 3.2);
 return combine(g);
}

function rail(g, points, color) {
 const line = [];
 for (let i=1; i<points.length; i++) {
  const {x: ax,y: ay} = points[i-1], {x: bx,y: by} = points[i];
  const turn = bx === ax ? (bx > 30 ? 17 : -17) : Math.min(24,(bx-ax)*.43);
  const p = (x,y) => new T.Vector3(...world(x,y,2.2));
  const curve = new T.CubicBezierCurve3(p(ax,ay), p(ax+turn,ay), p(bx === ax ? bx+turn : bx-turn,by), p(bx,by));
  line.push(...curve.getPoints(14).slice(i === 1 ? 0 : 1));
 }
 if (line.length < 2) return;
 const tube = new T.TubeGeometry(new T.CatmullRomCurve3(line), line.length, 3.55, 10);
 part(g, tube, color, 0, 0, 0);
}

function flag(parent, node) {
 const g = group(parent, ...world(node.x, node.y, 6));
 rod(g, steel, [0,0,0],[0,30,0],1);
 const pennant = new T.Shape();
 pennant.moveTo(0,30);
 pennant.lineTo(18,30);
 pennant.lineTo(14,23);
 pennant.lineTo(18,16);
 pennant.lineTo(0,16);
 pennant.closePath();
 part(g, new T.ExtrudeGeometry(pennant, {depth: 1, bevelEnabled: false}), '#a00548', 0, 0, 0);
}

// Small physical exhibits occupy the open parts of the map. Their moving versions
// use the same geometry in the floating hologram.
function landmarks(scene, nodes) {
 const features = [];
 const finish = (root, station) => features.push({
  mesh: combine(root), node: nodes.find(n => n.name === station)
 });
 for (const {x,y,model,size,yaw = -.5,station} of exhibits) {
  if (model === 'campus') continue;
  const root = group(scene, ...world(x,y));
  root.rotation.y = yaw;
  root.scale.setScalar(size);
  cylinder(root, '#c1d0da', 0, 1.5, 0, 44, 3, 43, 48);
  cylinder(root, '#f2f5fb', 0, 4.5, 0, 43, 4, 40, 48);
  hoop(root, '#dde5ec', 0, 6.52, 0, 37, .65);
  const item = group(root, 0, 6.5, 0);
  miniature(item, model);
  finish(root, station);
 }
 const site = exhibits.find(e => e.model === 'campus');
 const campus = group(scene, ...world(site.x,site.y,3));
 campus.rotation.y = -.36;
 box(campus, '#cedae4', 0, -1, 0, 194, 5, 80, 2);
 box(campus, white, 0, 1, 0, 192, 3, 78, 1.5);
 box(campus, '#d4e3e9', 0, 2.65, 28, 192, .4, 11);
 for (let i = -9; i <= 9; i++) box(campus, white, i*10, 3, 28, 5, .25, .8);
 for (const x of [-15,30,73]) {
  box(campus, x===30 ? ocean : '#d98034', x, 4.4, 27, 9, 3, 4, .6);
  box(campus, white, x, 6.1, 27, 5, 1.5, 4, .5);
 }
 const city = group(campus, 0, 2, 0);
 city.scale.setScalar(1.26);
 miniature(city, 'city');
 for (let i = 0; i < 2; i++) {
  const wing = group(campus, i === 0 ? -56 : 55, 2, 0);
  wing.scale.setScalar(.65);
  miniature(wing, 'house');
 }
 const pine = (g,x,z,h) => {
  cylinder(g, steel, x, 4, z, 1.1, 8, 1.1, 6);
  cylinder(g, '#299f90', x, h*.47+6, z, h*.34, h*.94, 0, 7);
  cylinder(g, mint, x, h*.72+6, z, h*.27, h*.75, 0, 7);
 };
 for (const [x,z,h] of [[-85,5,17],[-75,16,24],[-52,-26,20],[-30,34,15],[7,35,14],[37,34,19],[62,17,16],[80,10,26],[89,-9,18]]) {
  pine(campus,x,z,h);
 }
 finish(campus, site.station);
 const base = group(scene);
 for (const [x,y,h] of [[262,116,13],[245,121,18],[253,126,10],[526,370,20],[514,364,13],
  [891,355,12],[905,359,23],[919,352,16],[360,515,17],[347,519,11],[318,691,23],[332,696,16]]) {
  pine(group(base,...world(x,y)),0,0,h);
 }
 finish(base);
 return features;
}

function light(scene, width, height) {
 scene.add(new T.HemisphereLight('#f3f9ff', '#b4c3d3', 1.8));
 const sun = new T.DirectionalLight('#fff8ef', 2.08);
 const [x,,z] = world(width/2,height/2);
 sun.position.set(x-470, 990, z-360);
 sun.target.position.set(x,0,z);
 sun.castShadow = true;
 const r = Math.max(width,height/sin)*.72;
 Object.assign(sun.shadow.camera, {left:-r, right:r, top:r, bottom:-r, far:3000});
 sun.shadow.mapSize.set(2048,2048);
 sun.shadow.bias = -.00016;
 sun.shadow.normalBias = .45;
 sun.shadow.radius = 2.3;
 scene.add(sun, sun.target);
 return sun;
}

export function createMap(canvas, map) {
 const renderer = new T.WebGLRenderer({canvas, antialias:true, alpha:true, powerPreference:'low-power'});
 const scene = new T.Scene();
 const camera = cameraFor(map.width, map.height);
 renderer.shadowMap.enabled = true;
 renderer.shadowMap.type = T.PCFSoftShadowMap;
 renderer.shadowMap.autoUpdate = false;
 renderer.shadowMap.needsUpdate = true;
 const sun = light(scene,map.width,map.height);
 boardSurface(scene, map);
 const features = map.compact ? [] : landmarks(scene, map.nodes);
 const rails = map.tracks.map(track => {
  const g = group(scene);
  for (const path of track.paths) rail(g,path,track.color);
  if (!map.compact) flag(g,track.stops.at(-1));
  return combine(g);
 });
 const hubs = map.nodes.map(n => station(scene,n));
 const draw = () => renderer.render(scene,camera);
 const resize = () => {
  const pixelRatio = Math.min(2.5, Math.max(1.5, devicePixelRatio));
  renderer.setSize(canvas.clientWidth*pixelRatio, canvas.clientHeight*pixelRatio, false);
  draw();
 };
 const observer = new ResizeObserver(resize);
 observer.observe(canvas);
 resize();
 return {
  highlight(selected, matches) {
   const fade = (mesh, hide) => {
    if (mesh) mesh.material.emissive.setScalar(hide ? .66 : 0);
   };
   map.tracks.forEach((r,i) => fade(rails[i], selected && r.id !== selected || matches && !r.stops.some(n => matches.has(n.id))));
   const dim = n => matches ? !matches.has(n?.id) :
    selected && n?.route.id !== selected && n?.other?.id !== selected;
   map.nodes.forEach((n,i) => fade(hubs[i], dim(n)));
   for (const {mesh,node} of features) fade(mesh, dim(node));
   draw();
  },
  destroy() {
   observer.disconnect();
   sun.shadow.dispose();
   dispose(scene);
   renderer.getContext().pixelStorei(renderer.getContext().UNPACK_FLIP_Y_WEBGL, false);
   renderer.dispose();
  }
 };
}
