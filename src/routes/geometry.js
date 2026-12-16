import * as T from 'three';
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js';

export const white = '#f7f9fb';
export const steel = '#4b657e';
export const mint = '#37c6b3';
export const ocean = '#268ac2';
export const amber = '#ffb54e';
export const rose = '#d64e74';

export function group(parent, x = 0, y = 0, z = 0) {
 const object = new T.Group();
 object.position.set(x, y, z);
 parent.add(object);
 return object;
}

// Keep color in the geometry so all the pieces of a miniature can share one draw call.
const solid = new T.MeshStandardMaterial({vertexColors: true, roughness: .73, metalness: .03});
export function part(parent, geometry, color, x, y, z) {
 const rgb = new T.Color(color);
 const colors = new T.BufferAttribute(new Float32Array(geometry.attributes.position.count * 3), 3);
 for (let i = 0; i < colors.count; i++) colors.setXYZ(i, rgb.r, rgb.g, rgb.b);
 geometry.setAttribute('color', colors);
 const mesh = new T.Mesh(geometry, solid);
 mesh.position.set(x, y, z);
 parent.add(mesh);
 return mesh;
}

export function box(g, color, x, y, z, w, h, d, bevel = 0) {
 const shape = bevel ? new RoundedBoxGeometry(w, h, d, 1, bevel) : new T.BoxGeometry(w, h, d);
 return part(g, shape, color, x, y, z);
}

export function cylinder(g, color, x, y, z, radius, h, top = radius, sides = 28) {
 return part(g, new T.CylinderGeometry(top, radius, h, sides), color, x, y, z);
}

export function ball(g, color, x, y, z, radius, detail = 12) {
 return part(g, new T.SphereGeometry(radius, detail, Math.max(5, detail * .65)), color, x, y, z);
}

export function rod(g, color, from, to, radius, top = radius, sides = 8) {
 const a = new T.Vector3(...from);
 const b = new T.Vector3(...to);
 const center = a.clone().lerp(b, .5);
 const mesh = cylinder(g, color, ...center.toArray(), radius, a.distanceTo(b), top, sides);
 mesh.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), b.sub(a).normalize());
 return mesh;
}

export function hoop(g, color, x, y, z, radius, thickness, arc = 2 * Math.PI) {
 const ring = part(g, new T.TorusGeometry(radius, thickness, 8, 48, arc), color, x, y, z);
 ring.rotation.x = -Math.PI / 2;
 return ring;
}

export function combine(root) {
 root.updateWorldMatrix(true, true);
 const inverse = root.matrixWorld.clone().invert();
 const parts = [];
 root.traverse(child => {
  if (!child.isMesh) return;
  const raw = child.geometry;
  const shape = raw.index ? raw.toNonIndexed() : raw;
  shape.deleteAttribute('uv');
  shape.applyMatrix4(new T.Matrix4().multiplyMatrices(inverse, child.matrixWorld));
  parts.push(shape);
  if (shape !== raw) raw.dispose();
 });
 if (!parts.length) return;
 const merged = mergeGeometries(parts);
 for (const shape of parts) shape.dispose();
 root.clear();
 const mesh = new T.Mesh(merged, solid.clone());
 mesh.castShadow = true;
 mesh.receiveShadow = true;
 root.add(mesh);
 return mesh;
}

export function dispose(root) {
 const materials = new Set();
 root.traverse(object => {
  object.geometry?.dispose();
  if (object.material && object.material !== solid) materials.add(object.material);
 });
 for (const mat of materials) {
  mat.map?.dispose();
  mat.dispose();
 }
 root.removeFromParent();
}
