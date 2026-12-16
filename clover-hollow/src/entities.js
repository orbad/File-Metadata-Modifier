// World objects: fields, stalls, stations, cash pile, unlock pads, truck, coop and decor.
import * as THREE from 'three';
import { G } from './state.js';
import * as M from './models.js';
import { Pile, getItem, releaseItem } from './containers.js';
import { waterSurface } from './nature.js';
import * as M2 from './models2.js';
import * as M3 from './models3.js';
import { perk } from './network.js';
import { B } from './bonus.js';
import { Builder, vmesh, smesh, tmesh, rand, randi, pick, clamp, fmt, rrect, easeOutBack, lerp } from './util.js';
import { PRODUCTS, FIELDS, SHELF_X, SHELF_COLORS, CONVERTERS, PRODUCERS, CASH_POS, REGISTER_POS, COOP, DOCK, UNLOCK, APIARY, FARM } from './data.js';

const _v = new THREE.Vector3();
const PI = Math.PI;

function popIn(obj, delay = 0) {
  obj.userData.pop = -delay;
  obj.scale.setScalar(0.001);
  G.popping.push(obj);
}
export function updatePops(dt) {
  for (let i = G.popping.length - 1; i >= 0; i--) {
    const o = G.popping[i];
    o.userData.pop += dt / 0.55;
    const t = clamp(o.userData.pop, 0, 1);
    o.scale.setScalar(Math.max(0.001, easeOutBack(t)));
    if (t >= 1) {
      o.scale.setScalar(1);
      G.popping.splice(i, 1);
    }
  }
}

const PLANT_SCALE = { carrot: 1.55, tomato: 1.2, corn: 1.05, wheat: 1.25, pumpkin: 1.15, strawberry: 1.35, watermelon: 1.0, potato: 1.15, blueberry: 1.0, grape: 1.0, sunflower: 1.0 };
export const growMul = () => Math.pow(0.92, G.F.up.grow || 0) * Math.pow(0.94, perk('green')) * (G.rainK ? 1 - 0.3 * G.rainK : 1) * B.grow();
const treeCache = {};
function treeGeos(type) {
  if (!treeCache[type]) treeCache[type] = type === 'apple' ? { tree: M.appleTree(), fruit: M.appleFruit() } : { tree: M2.fruitTreeGeo(type), fruit: M2.fruitGeo(type) };
  return treeCache[type];
}
// Soil in the alien fields: [bed, furrows]
const SOIL = { lumina: [0x6a5a8a, 0x54466f], bubble: [0xd8a0a8, 0xc08890], crystal: [0xb09a84, 0x96806c], station: [0x8a6a56, 0x6f5444] };
// Height where picked goods pop out of a plant.
const pickY = (d) => (d.tree ? 1.8 : d.vine ? 0.8 : d.bush ? 0.5 : 0.4);

// ---------------- Field ----------------
export class Field {
  constructor(type, animate) {
    this.type = type;
    this.def = FIELDS[type];
    this.group = new THREE.Group();
    this.group.position.set(this.def.cx, 0, this.def.cz);
    G.scene.add(this.group);
    this.plants = [];
    this.rows = this.def.rows + (G.F.unlocked['e_' + type] ? 1 : 0);
    this.buildSoil();
    for (let r = 0; r < this.rows; r++) for (let c = 0; c < this.def.cols; c++) this.addPlant(r, c, animate ? (r * this.def.cols + c) * 0.04 : 0);
    if (animate) popIn(this.group);
  }
  get pos() {
    return { x: this.def.cx, z: this.def.cz - ((this.rows - this.def.rows) * this.def.sp) / 2 };
  }
  localZ(r) {
    return ((this.def.rows - 1) / 2 - r) * this.def.sp;
  }
  buildSoil() {
    if (this.soil) {
      this.group.remove(this.soil);
      this.soil.geometry.dispose();
    }
    const d = this.def;
    const [soil, soilDark] = SOIL[FARM.biome] || [M.C.soil, M.C.soilDark];
    if (d.tree) {
      const b = new Builder();
      for (let r = 0; r < this.rows; r++) for (let c = 0; c < d.cols; c++) b.cyl(0.9, 1.0, 0.06, 10, soil, (c - (d.cols - 1) / 2) * d.sp, 0.03, this.localZ(r));
      this.soil = vmesh(b.build(), false, true);
    } else {
      const w = d.cols * d.sp + 0.3;
      const depth = this.rows * d.sp + 0.3;
      this.soil = vmesh(M.soilGeo(w, depth, this.rows, true, soil, soilDark), false, true);
      this.soil.position.z = (this.localZ(0) + this.localZ(this.rows - 1)) / 2;
    }
    this.group.add(this.soil);
  }
  addPlant(r, c, delay = 0) {
    const d = this.def;
    const lx = (c - (d.cols - 1) / 2) * d.sp;
    const lz = this.localZ(r);
    const p = {
      field: this,
      lx,
      lz,
      x: d.cx + lx,
      z: d.cz + lz,
      ripe: false,
      t: rand(0.6, 1.0),
      golden: false,
      left: 0,
      pop: 0,
      claimed: null,
    };
    if (d.tree) {
      const tg = treeGeos(this.type);
      p.mesh = tmesh(tg.tree, true, false);
      p.fruit = vmesh(tg.fruit, true, false);
      p.mesh.add(p.fruit);
      p.mesh.rotation.y = rand(0, PI * 2);
      G.colliders.push({ c: [p.x, p.z, 0.3] });
    } else {
      p.mesh = vmesh(M.plantGeos(this.type).young, true, false);
      p.base = PLANT_SCALE[this.type] || 1;
      p.mesh.position.y = d.tree ? 0 : 0.14;
      p.mesh.rotation.y = rand(-0.4, 0.4);
    }
    p.mesh.position.x = lx;
    p.mesh.position.z = lz;
    if (!d.tree) p.mesh.position.y = 0.14;
    this.group.add(p.mesh);
    this.plants.push(p);
    this.setVisual(p);
    if (delay) popIn(p.mesh, delay);
    return p;
  }
  expand() {
    this.rows++;
    this.buildSoil();
    const r = this.rows - 1;
    for (let c = 0; c < this.def.cols; c++) this.addPlant(r, c, c * 0.06);
    G.fx.confetti(_v.set(this.def.cx, 0.5, this.def.cz + this.localZ(r)), 30);
  }
  setVisual(p) {
    const geos = this.def.tree ? null : M.plantGeos(this.type);
    if (this.def.tree) {
      const s = p.ripe ? Math.max(0.35, p.left / this.def.yield) : clamp(p.t, 0.05, 1) * 0.8;
      p.fruit.scale.setScalar(Math.max(0.001, s));
    } else if (p.ripe) {
      if (p.mesh.geometry !== geos.ripe) p.mesh.geometry = geos.ripe;
    } else {
      if (p.mesh.geometry !== geos.young) p.mesh.geometry = geos.young;
      p.mesh.scale.setScalar((0.35 + 0.65 * clamp(p.t, 0, 1)) * p.base);
    }
  }
  ripen(p) {
    p.ripe = true;
    p.t = 1;
    p.left = this.def.yield;
    p.pop = 0.35;
    p.golden = Math.random() < 0.035 * (1 + 0.5 * perk('golden')) * (G.rainbowK ? 1 + G.rainbowK * 2 : 1) * B.golden();
    if (p.golden) {
      p.spark = G.fx.sparkle();
      p.spark.position.set(p.lx, this.def.tree ? 3.2 : 1.1, p.lz);
      this.group.add(p.spark);
    }
    this.setVisual(p);
  }
  // Take one item from a ripe plant. Returns {golden} or null.
  harvest(p) {
    if (!p.ripe) return null;
    const golden = p.golden;
    p.left--;
    G.fx.burst(_v.set(p.x, pickY(this.def), p.z), [0x5dbb57, 0x8bd66b, 0x3f9a48], 5, 1.6, 2.5, 0.07, 0.6);
    if (p.left <= 0) {
      p.ripe = false;
      p.t = 0;
      p.claimed = null;
      if (p.spark) {
        this.group.remove(p.spark);
        p.spark = null;
      }
      p.golden = false;
      p.pop = 0.25;
    }
    this.setVisual(p);
    return { golden, world: _v.set(p.x, this.def.tree ? 1.9 : pickY(this.def), p.z).clone() };
  }
  nearestRipe(x, z, maxD = 1e9, who = null) {
    let best = null, bd = maxD * maxD;
    for (const p of this.plants) {
      if (!p.ripe) continue;
      if (who && p.claimed && p.claimed !== who) continue;
      const d = (p.x - x) ** 2 + (p.z - z) ** 2;
      if (d < bd) {
        bd = d;
        best = p;
      }
    }
    return best;
  }
  ripeCount() {
    let n = 0;
    for (const p of this.plants) if (p.ripe) n += p.left;
    return n;
  }
  update(dt) {
    const gm = growMul();
    const t = G.time;
    for (const p of this.plants) {
      if (!p.ripe) {
        p.t += dt / (this.def.grow * gm);
        if (p.t >= 1) this.ripen(p);
        else this.setVisual(p);
      }
      if (p.pop > 0) {
        p.pop -= dt;
        const k = Math.sin((Math.max(0, p.pop) / 0.35) * PI) * 0.22;
        if (this.def.tree) p.fruit.scale.setScalar(Math.max(0.001, (p.ripe ? Math.max(0.35, p.left / this.def.yield) : clamp(p.t, 0.05, 1) * 0.8) * (1 + k * 0.4)));
        else p.mesh.scale.setScalar((p.ripe ? 1 : 0.35 + 0.65 * p.t) * (1 + k) * p.base);
      } else if (p.ripe && !this.def.tree && p.mesh.scale.x !== p.base) p.mesh.scale.setScalar(p.base);
      if (!this.def.tree && !this.def.vine) p.mesh.rotation.z = Math.sin(t * 1.6 + p.x * 0.7 + p.z) * (this.def.bush ? 0.025 : 0.06);
      if (p.spark) {
        p.spark.rotation.y += dt * 3;
        p.spark.position.y = (this.def.tree ? 3.2 : 1.1) + Math.sin(t * 4) * 0.1;
      }
    }
  }
}

// ---------------- Market stall ----------------
function iconTexture(key, bg = true) {
  const cv = document.createElement('canvas');
  cv.width = cv.height = 128;
  const ctx = cv.getContext('2d');
  if (bg) {
    ctx.fillStyle = '#fffaf0';
    ctx.beginPath();
    ctx.arc(64, 64, 60, 0, PI * 2);
    ctx.fill();
    ctx.lineWidth = 6;
    ctx.strokeStyle = '#a66a3e';
    ctx.stroke();
  }
  if (G.icons[key]) ctx.drawImage(G.icons[key], 14, 14, 100, 100);
  const tex = new THREE.CanvasTexture(cv);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

export const shelfCap = () => 12 + 4 * (G.F.up.shelf || 0);

export class Shelf {
  constructor(type, animate) {
    this.type = type;
    this.x = SHELF_X[type];
    this.z = 0;
    this.group = new THREE.Group();
    this.group.position.set(this.x, 0, 0);
    G.scene.add(this.group);
    this.mesh = vmesh(M.stallGeo(SHELF_COLORS[type]), true, true);
    this.group.add(this.mesh);
    const sign = new THREE.Mesh(new THREE.PlaneGeometry(0.62, 0.62), new THREE.MeshBasicMaterial({ map: iconTexture(type), transparent: true }));
    sign.position.set(0.9, 1.68, 0.5);
    this.group.add(sign);
    this.pile = new Pile(this.group, new THREE.Vector3(0, 0.8, 0.02), { cols: 4, rows: 3, sx: 0.42, sz: 0.31, cap: shelfCap() });
    this.queue = [];
    this.collider = { box: [this.x - 0.98, -0.6, this.x + 0.98, 0.6] };
    G.colliders.push(this.collider);
    if (animate) popIn(this.group);
  }
  spot(k) {
    return { x: this.x, z: 1.45 + k * 0.95 };
  }
  update(dt) {
    this.pile.cap = shelfCap();
    this.pile.update(dt);
  }
}

// ---------------- Converter (kitchen / oven / press / ...) ----------------
const CONV_R = { oven: 1.25, stand: 1.1, smoker: 0.95, vat: 1.25, loom: 1.0, roaster: 0.95, griddle: 1.0, kettle: 1.0 };
export class Converter {
  constructor(id, animate) {
    this.id = id;
    this.def = CONVERTERS[id];
    this.x = this.def.x;
    this.z = this.def.z;
    this.group = new THREE.Group();
    this.group.position.set(this.x, 0, this.z);
    G.scene.add(this.group);
    const geo = id === 'kitchen' ? M.kitchenGeo() : id === 'oven' ? M.ovenGeo() : id === 'press' ? M.pressGeo() : M2.convGeo(id);
    this.model = smesh(geo, true, true);
    this.group.add(this.model);
    const fire = id === 'kitchen' ? [0, 0.02, 0] : M2.CONV_FIRE[id];
    if (fire) {
      this.flame = new THREE.Mesh(M.flameGeo(), new THREE.MeshBasicMaterial({ vertexColors: true }));
      this.flame.position.set(...fire);
      this.group.add(this.flame);
    }
    if (id === 'oven') {
      this.glowMat = new THREE.MeshBasicMaterial({ color: 0x5a2a18 });
      this.glow = new THREE.Mesh(M.ovenGlowGeo(), this.glowMat);
      this.group.add(this.glow);
    }
    const pallet = vmesh(M.palletGeo(1.3, 0.95), true, true);
    pallet.position.set(-1.7, 0, 1.75);
    const table = vmesh(M.tableGeo(1.3, 0.95), true, true);
    table.position.set(1.7, 0, 1.75);
    this.group.add(pallet, table);
    this.in = new Pile(this.group, new THREE.Vector3(-1.7, 0.11, 1.75), { cols: 3, rows: 2, sx: 0.4, sz: 0.4, cap: 12 });
    this.out = new Pile(this.group, new THREE.Vector3(1.7, 0.57, 1.75), { cols: 3, rows: 2, sx: 0.4, sz: 0.4, cap: 12 });
    this.inPos = { x: this.x - 1.7, z: this.z + 1.75 };
    this.outPos = { x: this.x + 1.7, z: this.z + 1.75 };
    this.busy = false;
    this.t = 0;
    this.puffT = 0;
    G.colliders.push({ c: [this.x, this.z, CONV_R[id] || 1.05] });
    if (animate) popIn(this.group);
  }
  update(dt) {
    this.in.update(dt);
    this.out.update(dt);
    if (!this.busy && this.in.count > 0 && this.out.count < this.out.cap) {
      const it = this.in.take();
      this.busy = true;
      this.t = 0;
      G.fx.fly(it.mesh, it.world, _v.set(this.x, 1.2, this.z).clone(), 0.35, 0.9, (m) => releaseItem(m), true);
    }
    const top = this.id === 'oven' ? 1.4 : 1.3;
    if (this.busy) {
      this.t += dt / (this.def.time * Math.pow(0.9, G.F.up.station || 0) * B.station());
      this.puffT -= dt;
      if (this.puffT <= 0) {
        this.puffT = 0.28;
        if (this.id === 'oven') G.fx.puff(_v.set(this.x + 0.3, 2.2, this.z - 0.35), 1, 0.22, 0xdddddd);
        else G.fx.puff(_v.set(this.x + rand(-0.3, 0.3), top, this.z + rand(-0.3, 0.3)), 1, 0.2, 0xffffff);
      }
      const k = Math.sin(this.t * PI * 6) * 0.03;
      this.model.scale.set(1 - k, 1 + k, 1 - k);
      if (this.t >= 1) {
        this.busy = false;
        this.model.scale.setScalar(1);
        const m = getItem(this.def.outType);
        this.out.add(this.def.outType, m, _v.set(this.x, top + 0.3, this.z).clone(), 0.45);
        G.game.event('make', this.def.outType, 1);
      }
    }
    if (this.flame) {
      const f = this.busy ? 1.15 : 0.75;
      this.flame.scale.set(f + Math.sin(G.time * 17) * 0.08, f + Math.sin(G.time * 23) * 0.15, f + Math.cos(G.time * 19) * 0.08);
    }
    if (this.glow) this.glowMat.color.setHex(this.busy ? (Math.sin(G.time * 10) > 0 ? 0xffa040 : 0xff8a30) : 0x5a2a18);
  }
}

// ---------------- Cash pile ----------------
export class CashPile {
  constructor() {
    this.group = new THREE.Group();
    this.group.position.set(CASH_POS.x, 0, CASH_POS.z);
    G.scene.add(this.group);
    const mat = vmesh(M.cashMatGeo(), false, true);
    this.group.add(mat);
    this.amount = 0;
    this.bills = [];
    this.collectT = 0;
    const reg = vmesh(M.registerGeo(), true, true);
    reg.position.set(REGISTER_POS.x, 0, REGISTER_POS.z);
    G.scene.add(reg);
    G.colliders.push({ box: [REGISTER_POS.x - 0.8, REGISTER_POS.z - 0.45, REGISTER_POS.x + 0.8, REGISTER_POS.z + 0.45] });
  }
  slot(i, out) {
    const layer = Math.floor(i / 6);
    const r = i % 6;
    return out.set(((r % 2) - 0.5) * 0.42, 0.05 + layer * 0.04, (Math.floor(r / 2) - 1) * 0.24);
  }
  add(amount, fromWorld) {
    this.amount += amount;
    const n = clamp(Math.round(amount / 8), 1, 4);
    for (let i = 0; i < n; i++) {
      const b = G.fx.bill();
      const idx = this.bills.length + i;
      const target = this.group.localToWorld(this.slot(Math.min(idx, 59), new THREE.Vector3()));
      setTimeout(() => {
        G.fx.fly(b, fromWorld, target, 0.5, 1.6, (m) => {
          if (this.bills.length < 60 && this.amount > 0) {
            this.group.add(m);
            this.slot(this.bills.length, m.position);
            m.rotation.set(0, rand(-0.15, 0.15), 0);
            this.bills.push(m);
          } else G.fx.freeBill(m);
        }, false, 6);
      }, i * 70);
    }
  }
  // Fly all bills to a moving target and pay out.
  collect(toFn, onEach) {
    if (this.amount <= 0) return 0;
    const amount = this.amount;
    this.amount = 0;
    const bills = this.bills.splice(0);
    bills.reverse().forEach((b, i) => {
      const w = b.getWorldPosition(new THREE.Vector3());
      setTimeout(() => {
        G.fx.fly(b, w, toFn, 0.32, 0.8, (m) => {
          G.fx.freeBill(m);
          if (onEach) onEach();
        }, true);
      }, Math.min(i * 18, 500));
    });
    if (!bills.length && onEach) onEach();
    return amount;
  }
}

// ---------------- Unlock pad ----------------
export class Pad {
  constructor(def, pos) {
    this.def = def;
    this.id = def.id;
    this.x = pos[0];
    this.z = pos[1];
    this.cost = Math.round(def.cost * B.cost());
    this.paid = G.F.padPaid[def.id] || 0;
    this.cv = document.createElement('canvas');
    this.cv.width = this.cv.height = 256;
    this.tex = new THREE.CanvasTexture(this.cv);
    this.tex.colorSpace = THREE.SRGBColorSpace;
    this.tex.anisotropy = G.renderer.capabilities.getMaxAnisotropy();
    const mat = new THREE.MeshBasicMaterial({ map: this.tex, transparent: true, depthWrite: false });
    this.mesh = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 2.4), mat);
    this.mesh.rotation.x = -PI / 2;
    this.mesh.position.set(this.x, 0.06, this.z);
    this.mesh.renderOrder = 2;
    G.scene.add(this.mesh);
    this.stand = 0;
    this.billT = 0;
    this.drawT = 0;
    this.affordable = null;
    this.draw();
    popIn(this.mesh);
  }
  draw() {
    const ctx = this.cv.getContext('2d');
    const S = 256;
    ctx.clearRect(0, 0, S, S);
    const remain = Math.max(0, this.cost - this.paid);
    const can = G.S.cash >= remain;
    ctx.save();
    rrect(ctx, 14, 14, S - 28, S - 28, 34);
    ctx.fillStyle = can ? 'rgba(255,255,255,0.34)' : 'rgba(255,255,255,0.2)';
    ctx.fill();
    ctx.clip();
    const f = this.paid / this.cost;
    if (f > 0) {
      ctx.fillStyle = 'rgba(126,217,87,0.75)';
      ctx.fillRect(0, S - 14 - (S - 28) * f, S, S);
    }
    ctx.restore();
    ctx.setLineDash([22, 14]);
    ctx.lineWidth = 9;
    ctx.strokeStyle = can ? '#ffffff' : 'rgba(255,255,255,0.8)';
    rrect(ctx, 14, 14, S - 28, S - 28, 34);
    ctx.stroke();
    ctx.setLineDash([]);
    const key = padIcon(this.def);
    if (G.icons[key]) ctx.drawImage(G.icons[key], 68, 22, 120, 120);
    if (this.def.kind === 'expand' || this.def.kind === 'helper') {
      ctx.fillStyle = '#ffd23f';
      ctx.beginPath();
      ctx.arc(176, 46, 22, 0, PI * 2);
      ctx.fill();
      ctx.fillStyle = '#5b3a1a';
      ctx.font = '700 34px Fredoka, system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('+', 176, 47);
    }
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.lineJoin = 'round';
    // as large as fits: long names shrink a little, short ones stay big
    let fsz = 31;
    ctx.font = `600 ${fsz}px Fredoka, system-ui, sans-serif`;
    while (fsz > 22 && ctx.measureText(this.def.name).width > 232) ctx.font = `600 ${--fsz}px Fredoka, system-ui, sans-serif`;
    ctx.lineWidth = 6;
    ctx.strokeStyle = 'rgba(40,60,30,0.55)';
    ctx.strokeText(this.def.name, S / 2, 160);
    ctx.fillStyle = '#ffffff';
    ctx.fillText(this.def.name, S / 2, 160);
    ctx.font = '700 50px Fredoka, system-ui, sans-serif';
    const txt = fmt(Math.ceil(remain));
    const w = ctx.measureText(txt).width;
    const bx = S / 2 - (w + 46) / 2;
    if (G.icons.bill) ctx.drawImage(G.icons.bill, bx - 6, 182, 50, 50);
    ctx.lineWidth = 8;
    ctx.strokeText(txt, bx + 46 + w / 2, 208);
    ctx.fillStyle = can ? '#ffffff' : '#fff1d0';
    ctx.fillText(txt, bx + 46 + w / 2, 208);
    this.tex.needsUpdate = true;
    this.affordable = can;
  }
  update(dt, player) {
    const d2 = (player.pos.x - this.x) ** 2 + (player.pos.z - this.z) ** 2;
    const on = d2 < 1.25 * 1.25;
    this.drawT -= dt;
    if (on && G.S.cash > 0) {
      this.stand += dt;
      if (this.stand > 0.25) {
        const rate = Math.max(this.cost * 0.85, 25) * (1 + this.stand * 0.6);
        const pay = Math.min(rate * dt, G.S.cash, this.cost - this.paid);
        G.S.cash -= pay;
        this.paid += pay;
        G.F.padPaid[this.id] = this.paid;
        this.billT -= dt;
        if (this.billT <= 0) {
          this.billT = 0.06;
          const b = G.fx.bill();
          G.fx.fly(b, _v.set(player.pos.x, 1.2, player.pos.z).clone(), new THREE.Vector3(this.x + rand(-0.4, 0.4), 0.1, this.z + rand(-0.4, 0.4)), 0.3, 0.9, (m) => G.fx.freeBill(m), true, 8);
          G.audio.pay((this.step = (this.step || 0) + 1));
        }
        if (this.drawT <= 0) {
          this.drawT = 0.05;
          this.draw();
        }
        if (this.paid >= this.cost - 1e-6) {
          G.game.unlock(this.id);
          return;
        }
      }
    } else {
      this.stand = 0;
      this.step = 0;
      const can = G.S.cash >= this.cost - this.paid;
      if (can !== this.affordable && this.drawT <= 0) {
        this.draw();
        this.drawT = 0.3;
      }
    }
    const s = this.affordable ? 1 + Math.sin(G.time * 4) * 0.035 : 1;
    if (!G.popping.includes(this.mesh)) this.mesh.scale.set(s, s, s);
  }
  remove() {
    G.scene.remove(this.mesh);
    this.mesh.geometry.dispose();
    this.mesh.material.dispose();
    this.tex.dispose();
    G.fx.puff(_v.set(this.x, 0.3, this.z), 10, 0.45);
  }
}

export function padIcon(def) {
  switch (def.kind) {
    case 'field':
      return FIELDS[def.type] && FIELDS[def.type].tree ? def.type + 'tree' : def.type;
    case 'shelf':
      return def.type;
    case 'expand':
      return def.type === 'wheat' ? 'wheat' : def.type;
    case 'helper':
      if (FARM.crew === 'alien') return def.look === 'chef' ? 'alienchef' : 'alien';
      if (def.look === 'astro') return 'astronaut';
      return def.look === 'chef' ? 'chef' : def.hat === 'sun' ? 'sunhand' : 'farmhand';
    case 'conv':
      return def.conv;
    case 'prod':
      return 'p_' + PRODUCERS[def.prod].model;
    case 'dock':
      return FARM.crew ? 'hovertruck' : 'truck';
    case 'coop':
      return 'chicken';
    case 'cashier':
      return 'register';
    case 'decor':
      return def.decor;
    case 'pet':
      return 'dog';
    case 'hive':
      return 'hive';
  }
  return 'bill';
}

// ---------------- Delivery truck ----------------
export class Truck {
  constructor(animate) {
    this.group = new THREE.Group();
    this.hover = !!FARM.crew;
    this.mesh = vmesh(this.hover ? M3.hoverTruckGeo() : M.truckGeo(), true, false);
    this.group.add(this.mesh);
    this.group.position.set(48, 0, DOCK.z);
    G.scene.add(this.group);
    this.bed = new Pile(this.group, new THREE.Vector3(0.75, 0.86, 0), { cols: 5, rows: 3, sx: 0.42, sz: 0.45, cap: 200 });
    this.state = 'away';
    this.timer = animate ? 0.5 : 2;
    this.order = G.F.truck && G.F.truck.order ? G.F.truck.order : null;
    this.wheelT = 0;
    // platform at the dock
    const b = new Builder();
    b.box(2.6, 0.08, 1.6, M.C.wood, 0, 0.04, 0);
    for (let i = 0; i < 6; i++) b.box(0.04, 0.085, 1.6, M.C.woodDark, -1.25 + i * 0.5, 0.045, 0);
    this.platform = smesh(b.build(), false, true);
    this.platform.position.set(DOCK.dropX, 0, DOCK.dropZ);
    G.scene.add(this.platform);
    if (animate) popIn(this.platform);
  }
  newOrder() {
    const avail = Object.keys(G.shelves).filter((t) => PRODUCTS[t].price > 0);
    const n = Math.min(avail.length, avail.length >= 4 ? randi(2, 3) : randi(1, 2));
    const pickTypes = [];
    const pool = avail.slice();
    for (let i = 0; i < n; i++) pickTypes.push(pool.splice(Math.floor(Math.random() * pool.length), 1)[0]);
    const lvl = G.S.level;
    this.order = pickTypes.map((t) => ({ type: t, need: randi(3, 5) + Math.min(6, Math.floor(lvl / 3)), have: 0 }));
    G.F.truck = { order: this.order };
  }
  reward() {
    let v = 0;
    for (const o of this.order) v += PRODUCTS[o.type].price * o.need;
    return Math.round(v * 1.8 * G.game.priceMul() * (1 + 0.15 * perk('trucker')) * B.truck());
  }
  wants(type) {
    if (this.state !== 'waiting' || !this.order) return false;
    const o = this.order.find((o) => o.type === type);
    return o && o.have < o.need;
  }
  deliver(type, mesh, from) {
    const o = this.order.find((o) => o.type === type);
    o.have++;
    this.bed.add(type, mesh, from, 0.35);
    G.F.truck = { order: this.order };
    if (this.order.every((o) => o.have >= o.need)) this.complete();
  }
  complete() {
    const r = this.reward();
    this.state = 'leaving';
    this.timer = 0.9;
    G.F.truck = null;
    G.game.truckDone(r, this.group.position);
  }
  update(dt) {
    this.bed.update(dt);
    const g = this.group.position;
    if (this.state === 'away') {
      this.timer -= dt;
      if (this.timer <= 0) {
        if (!this.order) this.newOrder();
        this.state = 'arriving';
        g.x = 48;
      }
    } else if (this.state === 'arriving') {
      const dx = DOCK.x - g.x;
      g.x += dx * (1 - Math.exp(-2.2 * dt)) - 0.02;
      if (Math.abs(dx) < 0.08) {
        g.x = DOCK.x;
        this.state = 'waiting';
        G.audio.honk();
      }
    } else if (this.state === 'leaving') {
      this.timer -= dt;
      if (this.timer <= 0) {
        this.speed = (this.speed || 0) + dt * 9;
        g.x -= this.speed * dt;
        if (g.x < -50) {
          this.state = 'away';
          this.speed = 0;
          this.timer = 16;
          this.order = null;
          while (this.bed.count) releaseItem(this.bed.take().mesh);
        }
      }
    }
    const moving = this.state === 'arriving' || (this.state === 'leaving' && this.timer <= 0);
    this.mesh.position.y = this.hover ? 0.18 + Math.sin(G.time * 2.4) * 0.07 : moving ? Math.abs(Math.sin(G.time * 18)) * 0.03 : 0;
    this.mesh.rotation.z = this.state === 'waiting' ? Math.sin(G.time * 2) * 0.005 : 0;
  }
}

// ---------------- Chicken coop ----------------
export class Coop {
  constructor(animate) {
    this.group = new THREE.Group();
    this.group.position.set(COOP.x, 0, COOP.z);
    G.scene.add(this.group);
    const house = smesh(M.coopGeo(), true, true);
    house.position.set(1.6, 0, -1.2);
    house.rotation.y = -0.3;
    this.group.add(house);
    const b = new Builder();
    M.fenceRun(b, -3.2, -2.6, 3.2, -2.6, 0xf3e6cf);
    M.fenceRun(b, -3.2, -2.6, -3.2, 2.4, 0xf3e6cf);
    M.fenceRun(b, 3.2, -2.6, 3.2, 2.4, 0xf3e6cf);
    M.fenceRun(b, 3.2, 2.4, -0.6, 2.4, 0xf3e6cf);
    b.box(6.2, 0.02, 4.8, 0xd9c48a, 0, 0.01, -0.1);
    for (let i = 0; i < 30; i++) b.box(0.25, 0.025, 0.05, 0xe9d49a, rand(-2.8, 2.8), 0.02, rand(-2.3, 2.2), 0, rand(0, PI), 0);
    const pen = smesh(b.build(), true, true);
    this.group.add(pen);
    G.colliders.push({ c: [COOP.x + 1.6, COOP.z - 1.2, 1.4] });
    const nest = smesh(M.nestGeo(), true, true);
    nest.position.set(COOP.nestX, 0, COOP.nestZ);
    G.scene.add(nest);
    this.nestMesh = nest;
    const holder = new THREE.Group();
    holder.position.set(COOP.nestX, 0, COOP.nestZ);
    G.scene.add(holder);
    this.nest = new Pile(holder, new THREE.Vector3(0, 0.3, 0), { cols: 3, rows: 2, sx: 0.4, sz: 0.3, cap: 12 });
    this.nestPos = { x: COOP.nestX, z: COOP.nestZ };
    this.chickens = [];
    const geoW = M.chickenGeo(0xffffff), geoB = M.chickenGeo(0xc98a4b);
    for (let i = 0; i < 4; i++) {
      const m = vmesh(i === 2 ? geoB : geoW, true, false);
      m.position.set(rand(-2.5, 0.5), 0, rand(-1.8, 1.8));
      this.group.add(m);
      this.chickens.push({ m, tx: m.position.x, tz: m.position.z, wait: rand(0, 2), peck: 0 });
    }
    this.layT = 2;
    if (animate) {
      popIn(this.group);
      popIn(nest, 0.2);
    }
  }
  update(dt) {
    this.nest.update(dt);
    for (const c of this.chickens) {
      const p = c.m.position;
      if (c.wait > 0) {
        c.wait -= dt;
        c.peck += dt * 9;
        c.m.rotation.x = Math.max(0, Math.sin(c.peck)) * 0.5;
      } else {
        const dx = c.tx - p.x, dz = c.tz - p.z;
        const d = Math.hypot(dx, dz);
        if (d < 0.1) {
          c.wait = rand(0.8, 3);
          c.tx = rand(-2.7, 2.7);
          c.tz = rand(-2.1, 1.9);
          if (c.tx > 0.4 && c.tz < -0.2) c.tx = rand(-2.7, 0);
        } else {
          p.x += (dx / d) * 0.9 * dt;
          p.z += (dz / d) * 0.9 * dt;
          c.m.rotation.y = Math.atan2(dx, dz);
          c.m.rotation.x = 0;
          p.y = Math.abs(Math.sin(G.time * 14)) * 0.04;
        }
      }
    }
    this.layT -= dt;
    if (this.layT <= 0) {
      this.layT = 4.5 * growMul();
      if (this.nest.count < this.nest.cap) {
        const c = pick(this.chickens);
        const from = c.m.getWorldPosition(new THREE.Vector3()).setY(0.5);
        this.nest.add('egg', getItem('egg'), from, 0.6);
        c.wait = 0.6;
        if (G.player && Math.hypot(G.player.pos.x - COOP.x, G.player.pos.z - COOP.z) < 9) G.audio.cluck();
      }
    }
  }
}

// ---------------- Apiary (beehives + honey table) ----------------
export class Apiary {
  constructor(animate) {
    this.group = new THREE.Group();
    this.group.position.set(APIARY.x, 0, APIARY.z);
    G.scene.add(this.group);
    const hg = M.hiveGeo();
    this.hives = [];
    for (const [x, z, r] of [[-1.5, -0.5, 0.15], [0, -0.9, -0.05], [1.5, -0.5, -0.2]]) {
      const h = smesh(hg, true, true);
      h.position.set(x, 0, z);
      h.rotation.y = r;
      this.group.add(h);
      this.hives.push(h);
      G.colliders.push({ c: [APIARY.x + x, APIARY.z + z, 0.55] });
    }
    const fb = new Builder();
    for (let i = 0; i < 16; i++) M.flowerGeo(fb, rand(-2.2, 2.2), rand(0.4, 1.4), pick([0xef8fae, 0xf6cd45, 0xffffff, 0x9b8bd4]));
    this.group.add(vmesh(fb.build(), true, true));
    const table = smesh(M.apiaryTableGeo(), true, true);
    table.position.set(APIARY.tableX, 0, APIARY.tableZ);
    G.scene.add(table);
    this.table = table;
    G.colliders.push({ box: [APIARY.tableX - 0.65, APIARY.tableZ - 0.48, APIARY.tableX + 0.65, APIARY.tableZ + 0.48] });
    const holder = new THREE.Group();
    holder.position.set(APIARY.tableX, 0, APIARY.tableZ);
    G.scene.add(holder);
    this.pile = new Pile(holder, new THREE.Vector3(0, 0.72, 0), { cols: 3, rows: 2, sx: 0.36, sz: 0.3, cap: 10 });
    this.pos = { x: APIARY.tableX, z: APIARY.tableZ + 0.95 };
    // a little cloud of bees around the hives
    this.bees = new THREE.InstancedMesh(M.beeGeo(), M.MAT.vc, 14);
    this.bees.frustumCulled = false;
    this.group.add(this.bees);
    this.beeData = Array.from({ length: 14 }, (_, i) => ({ h: i % 3, a: rand(0, PI * 2), r: rand(0.5, 1.2), s: rand(1.2, 2.4) * (Math.random() < 0.5 ? -1 : 1), y: rand(0.7, 1.6) }));
    this.makeT = 3;
    if (animate) {
      popIn(this.group);
      popIn(table, 0.2);
    }
  }
  update(dt) {
    this.pile.update(dt);
    const m = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), s = new THREE.Vector3(1, 1, 1);
    this.beeData.forEach((b, i) => {
      b.a += b.s * dt;
      const hv = this.hives[b.h].position;
      _v.set(hv.x + Math.cos(b.a) * b.r, b.y + Math.sin(G.time * 3 + i) * 0.15, hv.z + Math.sin(b.a) * b.r * 0.8);
      q.setFromEuler(e.set(0, -b.a + (b.s > 0 ? 0 : PI), 0));
      m.compose(_v, q, s);
      this.bees.setMatrixAt(i, m);
    });
    this.bees.instanceMatrix.needsUpdate = true;
    this.makeT -= dt;
    if (this.makeT <= 0) {
      this.makeT = 6 * growMul();
      if (this.pile.count < this.pile.cap) {
        const hive = pick(this.hives);
        const from = hive.getWorldPosition(new THREE.Vector3()).setY(1.3);
        this.pile.add('honey', getItem('honey'), from, 0.8);
      }
    }
  }
}

// ---------------- Producer: animals or a pier that fill a table with goods ----------------
const PROD_COLLIDE = {
  sheep: (x, z) => [{ c: [x - 1.7, z - 1.6, 1.15] }, { c: [x + 2.0, z - 1.8, 0.7] }],
  cows: (x, z) => [{ box: [x - 0.25, z - 2.65, x + 2.85, z - 0.2] }, { box: [x - 2.35, z - 2.5, x - 0.85, z - 1.9] }],
  logs: (x, z) => [[-1.6, -1.0], [0.9, -1.4], [-0.4, 0.9], [2.0, 0.6]].map(([dx, dz]) => ({ c: [x + dx, z + dz, 0.75] })),
  maple: (x, z) => [{ c: [x - 1.8, z - 1.2, 0.4] }, { c: [x + 0.9, z - 1.8, 0.45] }, { c: [x + 2.2, z + 0.6, 0.4] }, { box: [x - 1.95, z + 0.5, x - 0.05, z + 1.9] }],
  pier: () => [],
  ...M3.PROD_COLLIDE3,
};
export class Producer {
  constructor(id, animate) {
    this.id = id;
    const d = (this.def = PRODUCERS[id]);
    this.group = new THREE.Group();
    this.group.position.set(d.x, 0, d.z);
    G.scene.add(this.group);
    this.group.add(smesh(M2.producerGeo(d.model), true, true));
    const table = vmesh(M2.crateTableGeo(SHELF_COLORS[d.item] || 0x5fa8d3), true, true);
    table.position.set(d.tableX, 0, d.tableZ);
    G.scene.add(table);
    this.table = table;
    G.colliders.push({ box: [d.tableX - 0.65, d.tableZ - 0.48, d.tableX + 0.65, d.tableZ + 0.48] });
    for (const c of PROD_COLLIDE[d.model](d.x, d.z)) G.colliders.push(c);
    const holder = new THREE.Group();
    holder.position.set(d.tableX, 0, d.tableZ);
    G.scene.add(holder);
    this.pile = new Pile(holder, new THREE.Vector3(0, 0.72, 0), { cols: 3, rows: 2, sx: 0.36, sz: 0.3, cap: d.cap || 12 });
    this.pos = { x: d.tableX, z: d.tableZ + 0.95 };
    this.from = new THREE.Vector3(...M2.PROD_FROM[d.model]);
    this.animals = [];
    const an = M2.PROD_ANIMALS[d.model];
    if (an) {
      const make = M2.ANIMAL_GEOS[an[0]];
      const mode = an[4] || 'walk';
      const [ax, az] = an[2];
      // sheep and cows share one mesh; alien animals come in a few colours each
      const shared = mode === 'walk' && (an[0] === 'sheep' || an[0] === 'cow') ? make() : null;
      for (let i = 0; i < an[1]; i++) {
        const m = vmesh(shared || make(), true, false);
        m.rotation.order = 'YXZ';
        m.position.set(rand(-ax, ax), 0, rand(-az * 0.2, az));
        m.rotation.y = rand(0, PI * 2);
        this.group.add(m);
        this.animals.push({ m, tx: m.position.x, tz: m.position.z, wait: rand(0, 3), graze: 0, area: [ax, az], sp: an[3], mode, ph: rand(0, 6), roll: 0 });
      }
    }
    const water = M3.PROD_WATER[d.model];
    if (water) {
      const w = waterSurface(water[0], water[1], water[2], 36);
      w.position.x += water[3];
      w.position.z += water[4];
      this.group.add(w);
    }
    if (d.model === 'moths') this.group.add(new THREE.Mesh(M3.mothLanternGlass(), G.lampMat));
    if (d.model === 'pier') {
      this.boat = smesh(M2.boatGeo(0xe2453c, false), true, false);
      this.boat.position.set(7.2, -0.12, 2.2);
      this.boat.rotation.y = 0.15;
      this.group.add(this.boat);
      this.gull = vmesh(M2.seagullGeo(), true, false);
      this.gull.position.set(8.9, 0.98, -0.95);
      this.group.add(this.gull);
    }
    this.makeT = 2.5;
    if (animate) {
      popIn(this.group);
      popIn(table, 0.2);
    }
  }
  update(dt) {
    this.pile.update(dt);
    for (const a of this.animals) animalStep(a, dt);
    if (this.boat) {
      this.boat.position.y = -0.12 + Math.sin(G.time * 1.3) * 0.06;
      this.boat.rotation.z = Math.sin(G.time * 1.1) * 0.04;
      this.gull.rotation.y = Math.sin(G.time * 0.4) * 1.2;
    }
    this.makeT -= dt;
    if (this.makeT <= 0) {
      this.makeT = this.def.every * growMul();
      if (this.pile.count < this.pile.cap) {
        const src = this.animals.length ? pick(this.animals).m.position : null;
        const from = this.group.localToWorld(src ? src.clone().setY(Math.max(0.7, src.y)) : this.from.clone());
        this.pile.add(this.def.item, getItem(this.def.item), from, this.def.model === 'pier' ? 1.0 : 0.8);
        if (this.def.model === 'pier') G.fx.burst(from, [0x9fdcf5, 0xd6f2ff, 0xffffff], 6, 1.4, 2.6, 0.08, 0.6);
      }
    }
  }
}
// How the animals in a pen move about: walkers graze, hoppers bounce, floaters drift and
// bob, fliers flutter about at head height, rollers curl up and roll.
function animalStep(a, dt) {
  const p = a.m.position, t = G.time;
  const mode = a.mode;
  const moving = a.wait <= 0;
  if (!moving) {
    a.wait -= dt;
    if (mode === 'walk') {
      a.graze += dt * 2.2;
      a.m.rotation.x = Math.max(0, Math.sin(a.graze)) * 0.12;
    }
  } else {
    const dx = a.tx - p.x, dz = a.tz - p.z;
    const d = Math.hypot(dx, dz);
    if (d < 0.1) {
      a.wait = mode === 'fly' || mode === 'float' ? rand(0.3, 1.5) : rand(2, 6);
      a.tx = rand(-a.area[0], a.area[0]);
      a.tz = rand(-a.area[1] * 0.15, a.area[1]);
    } else {
      p.x += (dx / d) * a.sp * dt;
      p.z += (dz / d) * a.sp * dt;
      a.m.rotation.y = angleTo(a.m.rotation.y, Math.atan2(dx, dz), dt * 4);
      if (mode === 'walk') a.m.rotation.x = 0;
      if (mode === 'roll') a.roll += (a.sp * dt) / 0.32;
    }
  }
  if (mode === 'walk') p.y = moving ? Math.abs(Math.sin(t * 7 + a.tx)) * 0.03 : 0;
  else if (mode === 'hop') {
    const h = moving ? Math.abs(Math.sin(t * 6 + a.ph)) * 0.32 : Math.max(0, Math.sin(t * 2 + a.ph)) * 0.05;
    p.y = h;
    a.m.scale.set(1 + (0.06 - h * 0.2), 1 - (0.06 - h * 0.2), 1 + (0.06 - h * 0.2));
  } else if (mode === 'float') {
    p.y = 0.85 + Math.sin(t * 1.3 + a.ph) * 0.25;
    a.m.scale.y = 1 + Math.sin(t * 2.6 + a.ph) * 0.08;
  } else if (mode === 'bob') {
    p.y = 0.22 + Math.abs(Math.sin(t * 2.2 + a.ph)) * 0.25;
    a.m.rotation.z = Math.sin(t * 1.7 + a.ph) * 0.12;
  } else if (mode === 'fly') {
    p.y = 1.3 + Math.sin(t * 2.1 + a.ph) * 0.4;
    a.m.rotation.z = Math.sin(t * 14 + a.ph) * 0.18;
  } else if (mode === 'roll') {
    // curl up and roll while moving; unroll to look around when stopped
    if (!moving) a.roll = a.roll % (PI * 2) > PI ? Math.min(PI * 2, a.roll % (PI * 2) + dt * 4) % (PI * 2) : Math.max(0, (a.roll % (PI * 2)) - dt * 4);
    a.m.rotation.x = a.roll;
    p.y = moving ? 0.05 : 0;
  }
}
function angleTo(a, b, k) {
  let d = ((b - a + PI) % (PI * 2)) - PI;
  if (d < -PI) d += PI * 2;
  return a + d * Math.min(1, k);
}

// ---------------- Decorations ----------------
export class Decor {
  constructor(def, animate) {
    this.kind = def.decor;
    this.group = new THREE.Group();
    this.group.position.set(def.pad[0], 0, def.pad[1]);
    G.scene.add(this.group);
    if (this.kind === 'flowers') {
      this.group.add(smesh(M.flowersDecorGeo(), true, true));
    } else if (this.kind === 'fountain') {
      this.group.add(smesh(M.fountainGeo(), true, true));
      this.group.add(waterSurface(1.17, 0.497), waterSurface(0.47, 1.587));
      G.colliders.push({ c: [def.pad[0], def.pad[1], 1.5] });
      this.dropT = 0;
    } else if (this.kind === 'pond') {
      this.group.add(smesh(M.pondGeo(), false, true));
      this.group.add(waterSurface(2.82, 0.142, 1.3, 36));
      this.ducks = [];
      const dg = M.duckGeo();
      for (let i = 0; i < 3; i++) {
        const d = vmesh(dg, true, false);
        this.group.add(d);
        this.ducks.push({ m: d, a: (i / 3) * PI * 2, r: 1.2 + i * 0.5, s: 0.25 + i * 0.07 });
      }
      G.colliders.push({ c: [def.pad[0], def.pad[1], 3.2] });
    } else if (this.kind === 'windmill') {
      this.group.add(smesh(M.windmillGeo(), true, true));
      this.blades = vmesh(M.bladesGeo(), true, false);
      this.blades.position.set(0, 4.7, 1.4);
      this.group.add(this.blades);
      G.colliders.push({ c: [def.pad[0], def.pad[1], 1.6] });
    } else this.buildNew(def);
    if (animate) popIn(this.group);
  }
  buildNew(def) {
    const k = this.kind;
    const [x, z] = def.pad;
    const col = (r, dx = 0, dz = 0) => G.colliders.push({ c: [x + dx, z + dz, r] });
    if (k === 'boat') {
      this.boat = new THREE.Group();
      this.boat.add(smesh(M2.boatGeo(0x4f8fd8, true), true, true));
      this.sail = vmesh(M2.sailGeo(), true, false);
      this.sail.position.set(0.25, 0.95, 0);
      this.boat.add(this.sail);
      this.boat.rotation.y = 0.5;
      this.group.add(this.boat);
      const b = new Builder();
      for (const dx of [-0.8, 0.8]) b.box(0.25, 0.3, 1.2, M.C.woodDark, dx, 0.15, 0);
      this.boat.add(smesh(b.build(), true, true));
      this.boat.children[0].position.y = 0.2;
      this.sail.position.y += 0.2;
      col(1.4);
      return;
    }
    this.group.add(smesh(M2.decorGeo(k), true, true));
    if (k === 'umbrellas') {
      for (const [dx, dz] of [[-1.4, -0.6], [0.6, 0.2], [2.0, -1.2]]) col(0.25, dx, dz);
    } else if (k === 'lighthouse') {
      col(1.9);
      this.beamMat = new THREE.MeshBasicMaterial({ color: 0xfff3c4, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide });
      const cone = new THREE.ConeGeometry(1.6, 14, 12, 1, true);
      cone.translate(0, -7, 0);
      cone.rotateZ(Math.PI / 2);
      this.beam = new THREE.Group();
      this.beam.position.y = 7.8;
      for (const s of [1, -1]) {
        const m = new THREE.Mesh(cone, this.beamMat);
        m.scale.x = s;
        this.beam.add(m);
      }
      this.group.add(this.beam);
      const lamp = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.55, 0.7, 10), G.lampMat);
      lamp.position.y = 7.8;
      this.group.add(lamp);
    } else if (k === 'snowman') {
      col(0.5, -1.0, 0);
      col(0.4, 0.8, -0.4);
    } else if (k === 'rink') {
      col(0.4, -3.0, -2.5);
      this.skaters = [];
      for (let i = 0; i < 2; i++) {
        const ch = M.buildCharacter({ shirt: [0xd0573f, 0x4f8fd8][i], pants: 0x3d5a80, hat: 'cap', hatColor: [0xf7f4ec, 0xf6cd45][i], skin: M.SKINS[i + 1], hair: M.HAIRS[i * 2] });
        this.group.add(ch.group);
        this.skaters.push({ ch, a: i * Math.PI, r: 1.6 + i * 0.5, s: 0.55 - i * 0.12 });
      }
    } else if (k === 'cabin') {
      col(2.3, 0, 0);
      const glass = new THREE.Mesh(M2.cabinWindows(), G.winMat);
      this.group.add(glass);
      this.smokeT = 0;
    } else if (k === 'scarecrow') {
      col(0.35);
      for (const [dx, dz] of [[-1.3, 0.7], [1.2, 0.5], [0.9, -0.9]]) col(0.45, dx, dz);
    } else if (k === 'lanterns') {
      this.group.add(new THREE.Mesh(M2.lanternGlassGeo(), G.lampMat));
      for (let i = 0; i < 5; i++) col(0.15, -3.4 + i * 1.7, 0);
    } else if (k === 'gazebo') {
      for (let i = 0; i < 6; i++) col(0.2, Math.cos((i / 6) * Math.PI * 2) * 1.8, Math.sin((i / 6) * Math.PI * 2) * 1.8);
    } else this.buildSpace(def, col);
  }
  // Decorations of Starfield Station and the planets.
  buildSpace(def, col) {
    const k = this.kind;
    if (k === 'dish') {
      col(1.0);
      this.dish = vmesh(M3.dishHeadGeo(), true, false);
      this.dish.position.y = 2.05;
      this.group.add(this.dish);
    } else if (k === 'biodome') {
      col(0.5, -1.2, -0.6);
      col(0.5, 1.0, 0.8);
      const glass = new THREE.Mesh(
        new THREE.SphereGeometry(2.92, 28, 12, 0, PI * 2, 0, PI / 2),
        new THREE.MeshLambertMaterial({ color: 0xcfefff, transparent: true, opacity: 0.2, depthWrite: false }),
      );
      glass.position.y = 0.25;
      glass.renderOrder = 3;
      this.group.add(glass);
    } else if (k === 'rocket') {
      col(2.3);
      col(0.6, -1.75, -1.2);
      this.rocket = smesh(M3.rocketParts(), true, false);
      this.group.add(this.rocket);
      this.steamT = 1;
      this.blink = new THREE.Mesh(new THREE.IcosahedronGeometry(0.14, 1), G.lampMat);
      this.blink.position.set(-1.75, 8.95, -1.2);
      this.group.add(this.blink);
    } else if (k === 'moonflowers') {
      col(0.6);
    } else if (k === 'glowpond') {
      this.group.add(waterSurface(3.45, 0.13, 1.25, 36));
      this.ducks = [];
      for (let i = 0; i < 3; i++) {
        const d = vmesh(M2.ANIMAL_GEOS.jellyfish(), true, false);
        d.scale.setScalar(0.55);
        this.group.add(d);
        this.ducks.push({ m: d, a: (i / 3) * PI * 2, r: 1.0 + i * 0.6, s: 0.2 + i * 0.06, y: 0.45 });
      }
      col(3.3);
    } else if (k === 'moongate') {
      col(0.5, -1.5, 0);
      col(0.5, 1.5, 0);
      col(0.2, -2.6, 0.8);
      col(0.2, 2.6, 0.8);
    } else if (k === 'bubbler') {
      col(1.6);
      this.group.add(waterSurface(1.17, 0.43));
      this.bubbleT = 0;
    } else if (k === 'shellstage') {
      col(2.0, 0, -1.6);
      this.dancers = [];
      for (let i = 0; i < 2; i++) {
        const ch = M.buildCharacter({ alien: i * 2, tip: [0xffe066, 0x9af0ff][i], skin: M.ALIEN_SKINS[i + 2], shirt: [0xf08ad0, 0x3fd0a0][i], pants: 0x3a3f6a });
        ch.group.position.set(i ? 0.9 : -0.6, 0.42, -0.6);
        this.group.add(ch.group);
        this.dancers.push({ ch, ph: i * 1.7 });
      }
    } else if (k === 'coralarch') {
      col(0.5, -2.2, 0);
      col(0.5, 2.2, 0);
    } else if (k === 'crystalgarden') {
      col(1.2);
    } else if (k === 'ringfountain') {
      col(3.0);
      this.group.add(waterSurface(2.7, 0.46, 1.2, 36));
      this.ring = vmesh(M3.floatRingGeo(), true, false);
      this.ring.position.y = 2.6;
      this.group.add(this.ring);
      this.dropT = 0;
    } else if (k === 'observatory') {
      col(2.3);
    }
  }
  update(dt) {
    if (this.blades) this.blades.rotation.z += dt * 0.6;
    if (this.dish) this.dish.rotation.y = Math.sin(G.time * 0.25) * 1.4;
    if (this.ring) {
      this.ring.rotation.y += dt * 0.8;
      this.ring.position.y = 2.6 + Math.sin(G.time * 1.2) * 0.2;
    }
    if (this.rocket) {
      this.steamT -= dt;
      this.blink.visible = Math.sin(G.time * 3) > 0;
      if (this.steamT <= 0) {
        this.steamT = rand(0.12, 0.3);
        const p = this.group.position;
        G.fx.puff(_v.set(p.x + rand(-0.8, 0.8), 0.7, p.z + rand(0.4, 1.0)), 1, 0.35, 0xf3f4f8);
      }
      this.rocket.position.y = Math.max(0, Math.sin(G.time * 9)) * 0.01;
    }
    if (this.dancers)
      for (const d of this.dancers) {
        const k = Math.sin(G.time * 4 + d.ph);
        d.ch.root.position.y = Math.abs(k) * 0.12;
        d.ch.armL.rotation.z = 0.6 + k * 0.8;
        d.ch.armR.rotation.z = -0.6 + k * 0.8;
        d.ch.group.rotation.y = Math.sin(G.time * 1.3 + d.ph) * 0.6;
      }
    if (this.bubbleT !== undefined) {
      this.bubbleT -= dt;
      if (this.bubbleT <= 0) {
        this.bubbleT = 0.14;
        const p = this.group.position;
        G.fx.burst(_v.set(p.x, 1.6, p.z), [0xffe0f0, 0xd8f4ff, 0xffffff], 2, 0.6, 2.2, 0.1, 1.1, 2);
      }
    }
    if (this.sail) this.sail.rotation.y = Math.sin(G.time * 0.8) * 0.15;
    if (this.boat) this.boat.rotation.z = Math.sin(G.time * 1.1) * 0.015;
    if (this.beam) {
      this.beam.rotation.y += dt * 0.7;
      this.beamMat.opacity = (G.night || 0) * 0.22;
      this.beam.visible = (G.night || 0) > 0.02;
    }
    if (this.skaters)
      for (const s of this.skaters) {
        s.a += dt * s.s;
        const ch = s.ch;
        ch.group.position.set(Math.cos(s.a) * s.r * 1.25, 0.15, Math.sin(s.a) * s.r);
        ch.group.rotation.y = -s.a + (s.s > 0 ? 0 : Math.PI);
        const k = Math.sin(G.time * 3 + s.a);
        ch.legL.rotation.x = k * 0.35;
        ch.legR.rotation.x = -k * 0.35;
        ch.armL.rotation.z = 0.6;
        ch.armR.rotation.z = -0.6;
        ch.root.rotation.z = k * 0.08;
      }
    if (this.smokeT !== undefined) {
      this.smokeT -= dt;
      if (this.smokeT <= 0) {
        this.smokeT = 0.45;
        const p = this.group.position;
        G.fx.puff(_v.set(p.x + 1.3, 3.9, p.z - 0.4), 1, 0.28, 0xe8e8ec);
      }
    }
    if (this.ducks)
      for (const d of this.ducks) {
        d.a += dt * d.s;
        d.m.position.set(Math.cos(d.a) * d.r * 1.3, (d.y || 0.12) + Math.sin(G.time * 2 + d.a) * (d.y ? 0.12 : 0.03), Math.sin(d.a) * d.r);
        d.m.rotation.y = -d.a;
      }
    if (this.kind === 'fountain' || this.kind === 'ringfountain') {
      this.dropT -= dt;
      if (this.dropT <= 0) {
        this.dropT = 0.1;
        const p = this.group.position;
        G.fx.burst(_v.set(p.x, 2.0, p.z), [0x9fdcf5, 0xd6f2ff], 2, 1.1, 3.2, 0.07, 0.75, 9);
      }
    }
  }
}

export { popIn };
