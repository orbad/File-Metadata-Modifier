// Particles, flying objects and sparkles.
import * as THREE from 'three';
import { G } from './state.js';
import { easeInOut, rand } from './util.js';
import { billGeo, sparkleGeo } from './models.js';

const MAXP = 420;
const _m = new THREE.Matrix4();
const _q = new THREE.Quaternion();
const _e = new THREE.Euler();
const _s = new THREE.Vector3();
const _p = new THREE.Vector3();
const _c = new THREE.Color();

export class FX {
  constructor(scene) {
    this.scene = scene;
    const mat = new THREE.MeshLambertMaterial({ color: 0xffffff });
    this.bits = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), mat, MAXP);
    this.bits.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.bits.frustumCulled = false;
    this.bits.count = 0;
    for (let i = 0; i < MAXP; i++) this.bits.setColorAt(i, _c.set(0xffffff));
    scene.add(this.bits);
    this.parts = [];

    const pmat = new THREE.MeshLambertMaterial({ color: 0xffffff, transparent: true, opacity: 0.85 });
    this.puffs = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, 0), pmat, 120);
    this.puffs.frustumCulled = false;
    this.puffs.count = 0;
    for (let i = 0; i < 120; i++) this.puffs.setColorAt(i, _c.set(0xffffff));
    scene.add(this.puffs);
    this.puffList = [];

    this.flyers = [];
    this.billGeo = billGeo();
    this.billMat = new THREE.MeshLambertMaterial({ vertexColors: true });
    this.billPool = [];

    this.sparkMat = new THREE.MeshBasicMaterial({ color: 0xffe066 });
    this.sparkGeo = sparkleGeo();
  }

  burst(pos, colors, n = 10, speed = 3, up = 3, size = 0.09, life = 0.9, grav = 9) {
    for (let i = 0; i < n; i++) {
      if (this.parts.length >= MAXP) this.parts.shift();
      const a = Math.random() * Math.PI * 2;
      const sp = speed * rand(0.4, 1);
      this.parts.push({
        p: new THREE.Vector3(pos.x, pos.y, pos.z),
        v: new THREE.Vector3(Math.cos(a) * sp, up * rand(0.6, 1.3), Math.sin(a) * sp),
        r: new THREE.Vector3(rand(0, 6), rand(0, 6), rand(0, 6)),
        rv: new THREE.Vector3(rand(-8, 8), rand(-8, 8), rand(-8, 8)),
        life,
        max: life,
        size: size * rand(0.7, 1.3),
        c: Array.isArray(colors) ? colors[i % colors.length] : colors,
        g: grav,
        flat: size >= 0.12 ? 1 : 0,
      });
    }
  }

  confetti(pos, n = 40) {
    this.burst(pos, [0xff6b6b, 0xffd23f, 0x4ecdc4, 0x9b8bd4, 0xff9f43, 0x7bd389], n, 5, 7, 0.14, 1.6, 9);
  }

  puff(pos, n = 6, size = 0.35, color = 0xffffff) {
    for (let i = 0; i < n; i++) {
      if (this.puffList.length >= 120) this.puffList.shift();
      const a = Math.random() * Math.PI * 2;
      this.puffList.push({
        p: new THREE.Vector3(pos.x + Math.cos(a) * 0.3, pos.y + rand(0, 0.3), pos.z + Math.sin(a) * 0.3),
        v: new THREE.Vector3(Math.cos(a) * rand(0.5, 1.5), rand(0.6, 1.6), Math.sin(a) * rand(0.5, 1.5)),
        life: 0.7,
        max: 0.7,
        size: size * rand(0.7, 1.2),
        c: color,
      });
    }
  }

  // A small, low puff of dust kicked up by feet.
  dust(pos, color = 0xf1e2bf) {
    if (this.puffList.length >= 120) this.puffList.shift();
    this.puffList.push({
      p: new THREE.Vector3(pos.x + rand(-0.12, 0.12), 0.08, pos.z + rand(-0.12, 0.12)),
      v: new THREE.Vector3(rand(-0.3, 0.3), rand(0.25, 0.5), rand(-0.3, 0.3)),
      life: 0.45,
      max: 0.45,
      size: rand(0.13, 0.2),
      c: color,
    });
  }

  // Fly a mesh along an arc. `to` is a Vector3 or a function returning one.
  fly(mesh, from, to, dur = 0.4, h = 1.2, onDone = null, shrink = false, spin = 0) {
    this.scene.add(mesh);
    mesh.position.copy(from);
    this.flyers.push({ mesh, from: from.clone(), to, t: 0, dur, h, onDone, shrink, spin });
  }

  bill() {
    const m = this.billPool.pop() || new THREE.Mesh(this.billGeo, this.billMat);
    m.scale.setScalar(1);
    m.rotation.set(0, rand(-0.4, 0.4), 0);
    m.visible = true;
    return m;
  }
  freeBill(m) {
    if (m.parent) m.parent.remove(m);
    this.billPool.push(m);
  }

  sparkle() {
    const m = new THREE.Mesh(this.sparkGeo, this.sparkMat);
    return m;
  }

  update(dt) {
    // bits
    let n = 0;
    for (let i = this.parts.length - 1; i >= 0; i--) {
      const q = this.parts[i];
      q.life -= dt;
      if (q.life <= 0) {
        this.parts.splice(i, 1);
        continue;
      }
      q.v.y -= q.g * dt;
      q.v.multiplyScalar(Math.exp(-1.5 * dt));
      q.p.addScaledVector(q.v, dt);
      if (q.p.y < 0.05) {
        q.p.y = 0.05;
        q.v.y *= -0.3;
        q.v.x *= 0.6;
        q.v.z *= 0.6;
      }
      q.r.addScaledVector(q.rv, dt);
    }
    for (const q of this.parts) {
      const k = Math.min(1, q.life / (q.max * 0.35));
      _e.set(q.r.x, q.r.y, q.r.z);
      _q.setFromEuler(_e);
      _s.set(q.size * k, q.size * k * (q.flat ? 0.35 : 1), q.size * k);
      _m.compose(q.p, _q, _s);
      this.bits.setMatrixAt(n, _m);
      this.bits.setColorAt(n, _c.set(q.c));
      n++;
    }
    this.bits.count = n;
    this.bits.instanceMatrix.needsUpdate = true;
    if (this.bits.instanceColor) this.bits.instanceColor.needsUpdate = true;

    // puffs
    n = 0;
    for (let i = this.puffList.length - 1; i >= 0; i--) {
      const q = this.puffList[i];
      q.life -= dt;
      if (q.life <= 0) {
        this.puffList.splice(i, 1);
        continue;
      }
      q.p.addScaledVector(q.v, dt);
      q.v.multiplyScalar(Math.exp(-3 * dt));
    }
    for (const q of this.puffList) {
      const t = 1 - q.life / q.max;
      const s = q.size * (0.6 + t * 0.8) * (1 - t * t);
      _q.identity();
      _s.set(s, s, s);
      _m.compose(q.p, _q, _s);
      this.puffs.setMatrixAt(n, _m);
      this.puffs.setColorAt(n, _c.set(q.c));
      n++;
    }
    this.puffs.count = n;
    this.puffs.instanceMatrix.needsUpdate = true;
    if (this.puffs.instanceColor) this.puffs.instanceColor.needsUpdate = true;

    // flyers
    for (let i = this.flyers.length - 1; i >= 0; i--) {
      const f = this.flyers[i];
      f.t = Math.min(1, f.t + dt / f.dur);
      const to = typeof f.to === 'function' ? f.to() : f.to;
      const e = easeInOut(f.t);
      f.mesh.position.lerpVectors(f.from, to, e);
      f.mesh.position.y += Math.sin(Math.PI * f.t) * f.h;
      if (f.spin) f.mesh.rotation.y += f.spin * dt;
      if (f.shrink) f.mesh.scale.setScalar(Math.max(0.05, 1 - Math.pow(f.t, 3) * 0.9));
      if (f.t >= 1) {
        this.flyers.splice(i, 1);
        if (f.onDone) f.onDone(f.mesh);
        else if (f.mesh.parent) f.mesh.parent.remove(f.mesh);
      }
    }
  }
}

export function worldOf(obj, y = 0) {
  return obj.getWorldPosition(_p).clone().setY(_p.y + y);
}

export { G };
