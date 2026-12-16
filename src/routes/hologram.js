import * as T from 'three';
import {miniature} from './miniatures.js';
import {dispose, group} from './geometry.js';
import {cameraFor} from './diorama.js';

// The projection is a small transparent layer. Only this layer is redrawn during motion.
function glass(kind) {
 return new T.ShaderMaterial({
  vertexColors: true, transparent: true, side: T.DoubleSide, forceSinglePass: true,
  uniforms: {phase: {value: 0}, palette: {value: ['style','image','gallery'].includes(kind)}},
  vertexShader: `
   varying vec3 facing;
   varying vec3 pigment;
   varying vec3 surface;
   void main() {
    facing = normalize(normalMatrix * normal);
    pigment = color;
    vec4 vertex = modelViewMatrix * vec4(position, 1.0);
    surface = vertex.xyz;
    gl_Position = projectionMatrix * vertex;
   }`,
  fragmentShader: `
   uniform float phase;
   uniform bool palette;
   varying vec3 facing;
   varying vec3 pigment;
   varying vec3 surface;
   void main() {
    vec3 n = normalize(facing);
    float edge = pow(1.0 - abs(n.z), 2.5);
    float brightness = dot(pigment,vec3(.28,.56,.16));
    float lambert = max(0.,dot(n,normalize(vec3(-.5,.8,.68))));
    float scan = .5 + .5*sin(surface.y*2.6+phase*2.);
    float band = exp(-abs(surface.y-mod(phase*67.,170.))*.32);
    vec3 color = mix(vec3(.001,.035,.15),vec3(.005,.47,.72),.04+.65*lambert+.30*brightness);
    color += .095*pigment + vec3(.16,.40,.43)*(edge+band*.88+scan*.12);
    if (palette) {
     float wash = smoothstep(-.15,.15,phase*.62-.4-surface.x*.006);
     color = mix(color, pigment*.77+color*.20, wash);
    }
    gl_FragColor = vec4(color,.84 + edge*.10+scan*.06);
    #include <colorspace_fragment>
   }`
 });
}

function illuminatedSurface(scene, kind, material, outline) {
 const holder = group(scene);
 const {model, sample} = miniature(holder, kind);
 const detail = ['image', 'style', 'sketch', 'icons', 'gallery', 'network', 'embedding'].includes(kind);
 const angle = detail ? -.18 : -.59;
 holder.rotation.y = angle;
 const bounds = new T.Box3().setFromObject(holder);
 const extent = bounds.getSize(new T.Vector3());
 const scale = Math.min(2.15, 130/extent.x, 113/(extent.y*.77+extent.z*.33));
 const meshes = [];
 model.traverse(m => {
  if (m.isMesh) meshes.push(m);
  if (m.isPoints) m.material.size = 3.5;
 });
 for (const mesh of meshes) {
  mesh.material = material;
  if (['SphereGeometry','TubeGeometry'].includes(mesh.geometry.type) || meshes.length > 100) continue;
  const edges = new T.LineSegments(new T.EdgesGeometry(mesh.geometry, 29), outline);
  edges.renderOrder = 2;
  mesh.add(edges);
 }
 return (t, s) => {
  sample(t, s);
  const rise = 1-(1-Math.min(1,s*2.6))**3;
  holder.position.y = (43 + Math.min(14, extent.z*.18))*rise;
  holder.rotation.y = angle + (detail ? .22 : .66)*(t - .5);
  holder.scale.setScalar(scale*(.12+rise*.88));
  material.uniforms.phase.value = s;
 };
}

function projector(scene) {
 const halo = document.createElement('canvas');
 halo.width = halo.height = 128;
 const ctx = halo.getContext('2d');
 const gradient = ctx.createRadialGradient(64,64,0,64,64,64);
 gradient.addColorStop(0,'#ffffff');
 gradient.addColorStop(.52,'#e5fbfff0');
 gradient.addColorStop(.81,'#aff9ff47');
 gradient.addColorStop(1,'#d8feff00');
 ctx.fillStyle = gradient;
 ctx.fillRect(0,0,128,128);
 const sprite = new T.Sprite(new T.SpriteMaterial({map:new T.CanvasTexture(halo), transparent:true, depthWrite:false}));
 sprite.position.y = 86;
 sprite.scale.set(193,157,1);
 sprite.renderOrder = -3;
 scene.add(sprite);
 const beam = new T.Mesh(new T.CylinderGeometry(47, 6, 51, 48, 1, true),
  new T.MeshBasicMaterial({color: '#00c9ef', opacity:.12, transparent:true, depthWrite:false, side:T.DoubleSide}));
 beam.position.y = 25;
 beam.renderOrder = -2;
 scene.add(beam);
 const rings = [];
 for (const [r,h,color] of [[10,0,'#960048'],[16,0,'#0dbbd0'],[45,45,'#11bcd7'],[50,45,'#4fcddd']]) {
  const ring = new T.Mesh(new T.TorusGeometry(r, r > 20 ? .58 : 1.4, 6, 80, r === 50 ? 4.4 : Math.PI*2),
   new T.MeshBasicMaterial({color, transparent:true, opacity:r > 20 ? .74 : 1}));
  ring.rotation.x = -Math.PI/2;
  ring.position.y = h;
  ring.renderOrder = -1;
  scene.add(ring);
  rings.push(ring);
 }
 const baseVertices = beam.geometry.attributes.position.clone();
 return (seconds,offset) => {
  const f = Math.min(seconds*3,1);
  rings[3].rotation.z = seconds*.96;
  for (const ring of rings.slice(0,2)) ring.position.x = offset;
  for (const ring of rings.slice(2)) ring.scale.setScalar(f);
  const pos = beam.geometry.attributes.position;
  for (let i = 0; i < pos.count; i++) {
   pos.setX(i,baseVertices.getX(i)*f+(pos.getY(i)<0 ? offset : 0));
  }
  pos.needsUpdate = true;
  beam.scale.z = f;
 };
}

export function createProjector(canvas) {
 const renderer = new T.WebGLRenderer({canvas, alpha:true, antialias:true, powerPreference:'low-power'});
 renderer.setSize(440, 336, false);
 const camera = cameraFor(220,168);
 Object.assign(camera, {left:-110, right:110, top:154, bottom:-14});
 camera.updateProjectionMatrix();
 const scene = new T.Scene();
 const base = projector(scene);
 const motion = matchMedia('(prefers-reduced-motion: reduce)');
 let frame, sculpture, inView = true;
 const stop = () => cancelAnimationFrame(frame);
 const observer = new IntersectionObserver(entries => {
  inView = entries[0].isIntersecting;
  if (!inView) stop();
  else draw(performance.now());
 });
 observer.observe(canvas);
 let start, update, offset;
 function draw(now) {
  stop();
  if (!inView || !sculpture) return;
  const s = motion.matches ? 2.8 : Math.min(2.8, Math.max(0,(now-start)/1000));
  base(s,offset);
  update(Math.min(1,s/2.2),s);
  renderer.render(scene,camera);
  if (s < 2.8) frame = requestAnimationFrame(draw);
 }
 return {
  show(node,shift) {
   stop();
   if (sculpture) dispose(sculpture);
   sculpture = null;
   if (!node) return;
   offset = shift*220;
   sculpture = group(scene);
   const outline = new T.LineBasicMaterial({color:'#bcffff',transparent:true,opacity:.68});
   update = illuminatedSurface(sculpture,node.model,glass(node.model),outline);
   start = performance.now();
   draw(start);
  },
  destroy() {
   stop();
   observer.disconnect();
   dispose(scene);
   renderer.getContext().pixelStorei(renderer.getContext().UNPACK_FLIP_Y_WEBGL, false);
   renderer.dispose();
  }
 };
}
