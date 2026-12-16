import * as THREE from 'three';

export const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
export const lerp = (a, b, t) => a + (b - a) * t;
export const damp = (a, b, lambda, dt) => lerp(a, b, 1 - Math.exp(-lambda * dt));
export const rand = (a = 0, b = 1) => a + Math.random() * (b - a);
export const randi = (a, b) => Math.floor(rand(a, b + 1));
export const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
export const dist2 = (ax, az, bx, bz) => (ax - bx) ** 2 + (az - bz) ** 2;
export const easeOutBack = (t) => {
  const c1 = 1.70158, c3 = c1 + 1;
  return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
};
export const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);
export const easeInOut = (t) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);

// Angle helpers
export function angleLerp(a, b, t) {
  let d = ((b - a + Math.PI) % (Math.PI * 2)) - Math.PI;
  if (d < -Math.PI) d += Math.PI * 2;
  return a + d * t;
}

export function fmt(n) {
  n = Math.floor(n);
  if (n < 1000) return String(n);
  if (n < 1e6) return (n / 1000).toFixed(n < 1e4 ? 1 : 0).replace(/\.0$/, '') + 'k';
  if (n < 1e9) return (n / 1e6).toFixed(n < 1e7 ? 2 : 1).replace(/\.?0+$/, '') + 'M';
  if (n < 1e12) return (n / 1e9).toFixed(n < 1e10 ? 2 : 1).replace(/\.?0+$/, '') + 'B';
  return (n / 1e12).toFixed(n < 1e13 ? 2 : 1).replace(/\.?0+$/, '') + 'T';
}

const _c = new THREE.Color();
export function col(hex) {
  return new THREE.Color(hex);
}
export function shade(hex, f) {
  _c.set(hex);
  const hsl = {};
  _c.getHSL(hsl);
  _c.setHSL(hsl.h, hsl.s, clamp(hsl.l * f, 0, 1));
  return _c.getHex();
}

// --- Geometry builder: merges primitives into one vertex-coloured, flat-shaded geometry ---
const _m = new THREE.Matrix4();
const _q = new THREE.Quaternion();
const _e = new THREE.Euler();
const _p = new THREE.Vector3();
const _s = new THREE.Vector3();

export class Builder {
  constructor() {
    this.parts = [];
  }
  add(geo, color, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, sx = 1, sy = 1, sz = 1) {
    _e.set(rx, ry, rz);
    _q.setFromEuler(_e);
    _p.set(x, y, z);
    _s.set(sx, sy, sz);
    _m.compose(_p, _q, _s);
    const g = geo.index ? geo.toNonIndexed() : geo.clone();
    g.applyMatrix4(_m);
    this.parts.push({ g, c: new THREE.Color(color) });
    geo.dispose();
    return this;
  }
  box(w, h, d, color, x, y, z, rx, ry, rz) {
    return this.add(new THREE.BoxGeometry(w, h, d), color, x, y, z, rx, ry, rz);
  }
  cyl(rt, rb, h, seg, color, x, y, z, rx, ry, rz, sx = 1, sy = 1, sz = 1) {
    return this.add(new THREE.CylinderGeometry(rt, rb, h, seg), color, x, y, z, rx, ry, rz, sx, sy, sz);
  }
  cone(r, h, seg, color, x, y, z, rx, ry, rz, sx = 1, sy = 1, sz = 1) {
    return this.add(new THREE.ConeGeometry(r, h, seg), color, x, y, z, rx, ry, rz, sx, sy, sz);
  }
  // an eight-sided crystal; stretch it with sy for tall spires
  gem(r, color, x, y, z, sx = 1, sy = 1, sz = 1, ry = 0, rx = 0, rz = 0) {
    return this.add(new THREE.OctahedronGeometry(r, 0), color, x, y, z, rx, ry, rz, sx, sy, sz);
  }
  ball(r, detail, color, x, y, z, sx = 1, sy = 1, sz = 1, rx = 0, ry = 0, rz = 0) {
    return this.add(new THREE.IcosahedronGeometry(r, detail), color, x, y, z, rx, ry, rz, sx, sy, sz);
  }
  sphere(r, ws, hs, color, x, y, z, sx = 1, sy = 1, sz = 1) {
    return this.add(new THREE.SphereGeometry(r, ws, hs), color, x, y, z, 0, 0, 0, sx, sy, sz);
  }
  dodeca(r, color, x, y, z, sx = 1, sy = 1, sz = 1, ry = 0) {
    return this.add(new THREE.DodecahedronGeometry(r, 0), color, x, y, z, 0, ry, 0, sx, sy, sz);
  }
  torus(r, t, rs, ts, color, x, y, z, rx, ry, rz) {
    return this.add(new THREE.TorusGeometry(r, t, rs, ts), color, x, y, z, rx, ry, rz);
  }
  merge(other, x = 0, y = 0, z = 0, ry = 0, s = 1) {
    _e.set(0, ry, 0);
    _q.setFromEuler(_e);
    _m.compose(_p.set(x, y, z), _q, _s.set(s, s, s));
    for (const part of other.parts) {
      const g = part.g.clone();
      g.applyMatrix4(_m);
      this.parts.push({ g, c: part.c });
    }
    return this;
  }
  build() {
    let count = 0;
    for (const p of this.parts) count += p.g.attributes.position.count;
    const pos = new Float32Array(count * 3);
    const colr = new Float32Array(count * 3);
    let o = 0;
    for (const p of this.parts) {
      const a = p.g.attributes.position;
      pos.set(a.array, o * 3);
      for (let i = 0; i < a.count; i++) {
        const k = (o + i) * 3;
        colr[k] = p.c.r;
        colr[k + 1] = p.c.g;
        colr[k + 2] = p.c.b;
      }
      o += a.count;
      p.g.dispose();
    }
    this.parts = [];
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(colr, 3));
    geo.computeVertexNormals();
    geo.computeBoundingSphere();
    geo.computeBoundingBox();
    return geo;
  }
}

// vc: things you interact with (crops, items, characters).
// scene: ground, buildings and scenery; picks up seasonal snow, autumn colour and blossom.
// tree: like scene, plus a gentle sway in the wind.
export const MAT = {
  vc: new THREE.MeshLambertMaterial({ vertexColors: true }),
  scene: new THREE.MeshLambertMaterial({ vertexColors: true }),
  tree: new THREE.MeshLambertMaterial({ vertexColors: true }),
};

export function vmesh(geo, cast = true, receive = false, mat = MAT.vc) {
  const m = new THREE.Mesh(geo, mat);
  m.castShadow = cast;
  m.receiveShadow = receive;
  return m;
}
export const smesh = (geo, cast = true, receive = false) => vmesh(geo, cast, receive, MAT.scene);
export const tmesh = (geo, cast = true, receive = false) => vmesh(geo, cast, receive, MAT.tree);

// Rounded rectangle path on a 2D canvas
export function rrect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}
