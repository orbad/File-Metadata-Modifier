// Stacks carried by characters and piles sitting on stalls/stations.
import * as THREE from 'three';
import { itemMesh } from './models.js';
import { PRODUCTS } from './data.js';
import { clamp, easeInOut, rand } from './util.js';

const pools = {};
export function getItem(type) {
  const p = pools[type] || (pools[type] = []);
  const m = p.pop() || itemMesh(type);
  m.visible = true;
  m.scale.setScalar(1);
  m.rotation.set(0, 0, 0);
  return m;
}
export function releaseItem(m) {
  if (m.parent) m.parent.remove(m);
  (pools[m.userData.type] || (pools[m.userData.type] = [])).push(m);
}

const _v = new THREE.Vector3();
const ARC = 0.3;

function arcStep(it, target, dt, lift) {
  if (it.t < 1) {
    it.t = Math.min(1, it.t + dt / it.dur);
    const e = easeInOut(it.t);
    const m = it.mesh;
    m.position.lerpVectors(it.from, target, e);
    m.position.y += Math.sin(Math.PI * it.t) * lift;
    const s = 0.75 + 0.25 * e;
    m.scale.setScalar(it.t < 1 ? s : 1);
    if (it.t >= 1) it.land = 0.18;
    return true;
  }
  return false;
}

export class Stack {
  // anchor: Object3D on the character. cols: 1 or 2 (auto by capacity)
  constructor(anchor, cap = 6) {
    this.anchor = anchor;
    this.cap = cap;
    this.items = [];
    this.lean = new THREE.Vector2();
    this.leanV = new THREE.Vector2();
  }
  get count() {
    return this.items.length;
  }
  get full() {
    return this.items.length >= this.cap;
  }
  countOf(type) {
    let n = 0;
    for (const it of this.items) if (it.type === type) n++;
    return n;
  }
  add(type, mesh, fromWorld) {
    this.anchor.add(mesh);
    const from = fromWorld ? this.anchor.worldToLocal(_v.copy(fromWorld)).clone() : new THREE.Vector3(0, 0, 0);
    mesh.position.copy(from);
    this.items.push({ type, mesh, t: 0, dur: ARC, from, land: 0, yaw: rand(-0.12, 0.12) });
  }
  // Removes the top-most item of `type` (or any if null). Returns {type, mesh, world}.
  take(type = null) {
    for (let i = this.items.length - 1; i >= 0; i--) {
      const it = this.items[i];
      if (type === null || it.type === type) {
        this.items.splice(i, 1);
        const world = it.mesh.getWorldPosition(new THREE.Vector3());
        return { type: it.type, mesh: it.mesh, world };
      }
    }
    return null;
  }
  types() {
    return this.items.map((i) => i.type);
  }
  clear(release) {
    for (const it of this.items) release(it.mesh);
    this.items = [];
  }
  update(dt, velLocalX = 0, velLocalZ = 0) {
    // spring-y lean that makes tall stacks sway behind the carrier
    const tx = clamp(-velLocalX * 0.03, -0.25, 0.25);
    const tz = clamp(-velLocalZ * 0.03, -0.25, 0.25);
    const k = 140, c = 9;
    this.leanV.x += ((tx - this.lean.x) * k - this.leanV.x * c) * dt;
    this.leanV.y += ((tz - this.lean.y) * k - this.leanV.y * c) * dt;
    this.lean.x += this.leanV.x * dt;
    this.lean.y += this.leanV.y * dt;
    const cols = this.cap > 16 ? 2 : 1;
    const hcol = [0, 0];
    for (let i = 0; i < this.items.length; i++) {
      const it = this.items[i];
      const col = i % cols;
      const h = PRODUCTS[it.type].h;
      const y = hcol[col];
      hcol[col] += h;
      const bend = Math.pow(y, 1.25) * 0.55;
      _v.set((cols === 2 ? (col ? 0.2 : -0.2) : 0) + this.lean.x * bend, y, this.lean.y * bend);
      if (!arcStep(it, _v, dt, 0.9)) {
        it.mesh.position.lerp(_v, clamp(dt * 22, 0, 1));
        if (it.land > 0) {
          it.land -= dt;
          const s = 1 + Math.sin((it.land / 0.18) * Math.PI) * 0.18;
          it.mesh.scale.set(s, 2 - s, s);
        } else it.mesh.scale.setScalar(1);
      }
      it.mesh.rotation.set(this.lean.y * bend * 0.6, it.yaw, -this.lean.x * bend * 0.6);
    }
  }
}

export class Pile {
  // parent: Object3D (static). origin: local position of slot 0 centre.
  constructor(parent, origin, { cols = 3, rows = 2, sx = 0.42, sz = 0.36, cap = 12 } = {}) {
    this.parent = parent;
    this.origin = origin.clone();
    this.cols = cols;
    this.rows = rows;
    this.sx = sx;
    this.sz = sz;
    this.cap = cap;
    this.items = [];
    this.incoming = 0;
  }
  get count() {
    return this.items.length;
  }
  get full() {
    return this.items.length >= this.cap;
  }
  slot(i, type, out) {
    const per = this.cols * this.rows;
    const layer = Math.floor(i / per);
    const r = i % per;
    const c = r % this.cols;
    const row = Math.floor(r / this.cols);
    const h = PRODUCTS[type].h;
    return out.set(
      this.origin.x + (c - (this.cols - 1) / 2) * this.sx,
      this.origin.y + layer * h * 1.02,
      this.origin.z + (row - (this.rows - 1) / 2) * this.sz,
    );
  }
  add(type, mesh, fromWorld, dur = ARC) {
    this.parent.add(mesh);
    const from = fromWorld ? this.parent.worldToLocal(_v.copy(fromWorld)).clone() : this.slot(this.items.length, type, new THREE.Vector3());
    mesh.position.copy(from);
    mesh.rotation.set(0, rand(-0.12, 0.12), 0);
    this.items.push({ type, mesh, t: fromWorld ? 0 : 1, dur, from, land: 0 });
  }
  take() {
    const it = this.items.pop();
    if (!it) return null;
    const world = it.mesh.getWorldPosition(new THREE.Vector3());
    return { type: it.type, mesh: it.mesh, world };
  }
  worldPos(out = new THREE.Vector3()) {
    return this.parent.localToWorld(out.copy(this.origin));
  }
  topWorld(out = new THREE.Vector3()) {
    const i = Math.max(0, this.items.length - 1);
    const t = this.items.length ? this.items[i].type : 'tomato';
    this.slot(i, t, out);
    return this.parent.localToWorld(out);
  }
  update(dt) {
    for (let i = 0; i < this.items.length; i++) {
      const it = this.items[i];
      this.slot(i, it.type, _v);
      if (!arcStep(it, _v, dt, 0.8)) {
        if (it.land > 0) {
          it.land -= dt;
          const s = 1 + Math.sin((it.land / 0.18) * Math.PI) * 0.2;
          it.mesh.scale.set(s, 2 - s, s);
        } else if (it.mesh.scale.x !== 1) it.mesh.scale.setScalar(1);
        it.mesh.position.copy(_v);
      }
    }
  }
}
