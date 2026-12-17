// Player, farmhands and visiting shoppers.
import * as THREE from 'three';
import { G } from './state.js';
import { buildCharacter, disposeCharacter, SKINS, HAIRS, SHIRTS, PANTS, ALIEN_SKINS, ALIEN_CLOTHES, buildDog, kennelGeo } from './models.js';
import { outfitLook, coatLook } from './store.js';
import { Stack, getItem, releaseItem } from './containers.js';
import { collide } from './world.js';
import { popIn } from './entities.js';
import { angleLerp, clamp, rand, randi, pick, damp, vmesh, MAT } from './util.js';
import { PRODUCTS, SIDEWALK_Z, COOP, KENNEL, CASH_POS, FARM } from './data.js';
import { perk } from './network.js';
import { B } from './bonus.js';
import { CREW_NAMES, CREW_MAX, crewNeed } from './data4.js';

const _v = new THREE.Vector3();

function animate(ch, st, dt, speed, carrying, front = false) {
  const moving = speed > 0.2;
  st.amt = damp(st.amt || 0, moving ? 1 : 0, 10, dt);
  st.phase = (st.phase || 0) + dt * (4 + speed * 1.7) * (moving ? 1 : 0.3);
  const s = Math.sin(st.phase);
  ch.legL.rotation.x = s * 0.7 * st.amt;
  ch.legR.rotation.x = -s * 0.7 * st.amt;
  if (front && carrying) {
    ch.armL.rotation.x = ch.armR.rotation.x = -1.1;
  } else {
    const a = carrying ? 0.25 : 0.6;
    ch.armL.rotation.x = -s * a * st.amt;
    ch.armR.rotation.x = s * a * st.amt;
  }
  ch.root.position.y = Math.abs(s) * 0.07 * st.amt + (1 - st.amt) * Math.sin(G.time * 2.2 + (st.seed || 0)) * 0.012;
  ch.root.rotation.x = st.amt * 0.06;
}

// Shared walking helper. Returns true when within `tol` of target.
function walkTo(a, tx, tz, dt, tol = 0.15, useCollide = true) {
  const dx = tx - a.pos.x, dz = tz - a.pos.z;
  const d = Math.hypot(dx, dz);
  if (d <= tol) {
    a.vel.set(0, 0, 0);
    return true;
  }
  const sp = Math.min(a.speed, d / dt);
  a.vel.set((dx / d) * sp, 0, (dz / d) * sp);
  a.pos.x += a.vel.x * dt;
  a.pos.z += a.vel.z * dt;
  if (useCollide) collide(a.pos, 0.3);
  a.facing = angleLerp(a.facing, Math.atan2(dx, dz), 1 - Math.exp(-12 * dt));
  return false;
}

// ---------------- Player ----------------
export class Player {
  constructor() {
    this.ch = buildCharacter(this.look());
    this.group = this.ch.group;
    G.scene.add(this.group);
    this.pos = new THREE.Vector3(0, 0, -4);
    this.vel = new THREE.Vector3();
    this.facing = 0;
    this.anim = { seed: 0 };
    const anchor = new THREE.Object3D();
    anchor.position.set(0, 0.6, -0.5);
    this.ch.root.add(anchor);
    this.stack = new Stack(anchor, this.cap());
    this.ring = null;
  }
  // The outfit from the wardrobe; off-world (and at the launch site) with a space helmet.
  look() {
    const space = FARM && (FARM.space || FARM.crew === 'astro');
    const o = { ...outfitLook() };
    if (space) o.hat = 'astro';
    return { hatColor: 0x58b947, backpack: true, skin: SKINS[1], hair: HAIRS[1], ...o };
  }
  // Swaps in a new outfit where the farmer stands, keeping whatever they carry.
  dress() {
    const old = this.ch;
    this.ch = buildCharacter(this.look());
    this.ch.group.position.copy(old.group.position);
    this.ch.group.rotation.copy(old.group.rotation);
    this.ch.root.add(this.stack.anchor);
    G.scene.remove(old.group);
    disposeCharacter(old);
    this.group = this.ch.group;
    G.scene.add(this.group);
    G.fx.confetti(this.pos.clone().setY(1.6), 30);
  }
  cap() {
    return 6 + 2 * (G.S.up.cap || 0) + 3 * perk('carry');
  }
  get speed() {
    return 5.4 * (1 + 0.07 * (G.S.up.speed || 0)) * B.walk();
  }
  update(dt, input) {
    this.stack.cap = this.cap();
    const tx = input.x * this.speed, tz = input.y * this.speed;
    const k = 1 - Math.exp(-14 * dt);
    this.vel.x += (tx - this.vel.x) * k;
    this.vel.z += (tz - this.vel.z) * k;
    this.pos.x += this.vel.x * dt;
    this.pos.z += this.vel.z * dt;
    collide(this.pos, 0.32);
    const sp = Math.hypot(this.vel.x, this.vel.z);
    if (Math.hypot(input.x, input.y) > 0.05) this.facing = angleLerp(this.facing, Math.atan2(input.x, input.y), 1 - Math.exp(-14 * dt));
    this.group.position.copy(this.pos);
    this.group.rotation.y = this.facing;
    animate(this.ch, this.anim, dt, sp, this.stack.count > 0);
    if (sp > 2.2) {
      this.dustT = (this.dustT || 0) - dt;
      if (this.dustT <= 0) {
        this.dustT = 0.15;
        G.fx.dust(this.pos);
      }
    }
    // velocity in local space for stack sway
    const c = Math.cos(this.facing), s = Math.sin(this.facing);
    const lx = this.vel.x * c - this.vel.z * s;
    const lz = this.vel.x * s + this.vel.z * c;
    this.stack.update(dt, lx, lz);
  }
  backWorld() {
    return this.stack.anchor.getWorldPosition(new THREE.Vector3());
  }
}

// ---------------- Farmhand ----------------
function resolve(name) {
  const [kind, key] = name.split(':');
  if (kind === 'field') {
    const f = G.fields[key];
    return f && { kind: 'field', field: f, type: key };
  }
  if (kind === 'shelf') {
    const s = G.shelves[key];
    return s && { kind: 'pile', pile: s.pile, type: key, x: s.x, z: -1.35 };
  }
  if (kind === 'in') {
    const c = G.convs[key];
    return c && { kind: 'pile', pile: c.in, type: c.def.inType, x: c.inPos.x, z: c.inPos.z + 1.0 };
  }
  if (kind === 'out') {
    const c = G.convs[key];
    return c && { kind: 'pile', pile: c.out, type: c.def.outType, x: c.outPos.x, z: c.outPos.z + 1.0 };
  }
  if (kind === 'nest') {
    const c = G.coop;
    return c && { kind: 'pile', pile: c.nest, type: 'egg', x: COOP.nestX - 0.2, z: COOP.nestZ + 1.0 };
  }
  if (kind === 'hive') {
    const a = G.apiary;
    return a && { kind: 'pile', pile: a.pile, type: 'honey', x: a.pos.x, z: a.pos.z };
  }
  if (kind === 'prod') {
    const p = G.prods[key];
    return p && { kind: 'pile', pile: p.pile, type: p.def.item, x: p.pos.x, z: p.pos.z };
  }
  return null;
}

export class Helper {
  constructor(def, animate) {
    this.def = def;
    const chef = def.look === 'chef';
    this.ch = buildCharacter(crewLook(def, chef));
    this.group = this.ch.group;
    G.scene.add(this.group);
    const start = resolve(def.route[0][0]);
    const sx = start.field ? start.field.def.cx : start.x;
    const sz = start.field ? start.field.def.cz + 2 : start.z;
    this.pos = new THREE.Vector3(def.pad[0], 0, def.pad[1]);
    this.vel = new THREE.Vector3();
    this.facing = 0;
    this.anim = { seed: rand(0, 6) };
    const anchor = new THREE.Object3D();
    anchor.position.set(0, chef ? 0.75 : 0.6, chef ? 0.4 : -0.5);
    this.ch.root.add(anchor);
    this.front = chef;
    this.stack = new Stack(anchor, this.cap());
    this.leg = 0;
    this.state = 'gather';
    this.cool = 0;
    this.wait = 0;
    this.target = null;
    this.idleSpot = { x: sx, z: sz };
    if (animate) {
      this.group.scale.setScalar(0.01);
      this.grow = 0;
    }
  }
  // This helper's record on this farm: a name, a level and experience toward the next one.
  crew() {
    const F = G.F;
    F.crew = F.crew || {};
    let c = F.crew[this.def.id];
    if (!c) {
      const kind = FARM.crew === 'alien' ? 'alien' : FARM.crew === 'astro' && this.def.look !== 'chef' ? 'astro' : 'farm';
      const used = new Set(Object.values(F.crew).map((x) => x.name));
      const free = CREW_NAMES[kind].filter((n) => !used.has(n));
      c = F.crew[this.def.id] = { name: pick(free.length ? free : CREW_NAMES[kind]), lvl: 1, xp: 0 };
    }
    return c;
  }
  crewCarry() {
    return Math.floor((this.crew().lvl - 1) / 2);
  }
  crewSpeed() {
    return 1 + 0.05 * (this.crew().lvl - 1);
  }
  // every item delivered teaches the helper a little
  learn() {
    const c = this.crew();
    if (c.lvl >= CREW_MAX) return;
    c.xp++;
    if (c.xp < crewNeed(c.lvl)) return;
    c.xp = 0;
    c.lvl++;
    G.ui.toast(`${c.name} the ${this.def.name.toLowerCase()} reached level ${c.lvl}!`, 'good');
    G.fx.burst(_v.set(this.pos.x, 2, this.pos.z), [0xffd23f, 0xffffff, 0x7ed957], 14, 2.2, 3.6, 0.09, 0.9);
  }
  cap() {
    return 4 + (G.F.up.helper || 0) + B.helperCarry() + this.crewCarry();
  }
  get speed() {
    return 3.3 * (1 + 0.1 * (G.F.up.helper || 0)) * (1 + 0.12 * perk('swift')) * B.helper() * this.crewSpeed();
  }
  update(dt) {
    this.stack.cap = this.cap();
    const leg = this.def.route[this.leg];
    const src = resolve(leg[0]);
    const dst = resolve(leg[1]);
    this.cool -= dt;
    if (!src || !dst) return;
    if (this.state === 'gather') {
      if (this.stack.full) this.state = 'deliver';
      else if (src.kind === 'field') {
        const f = src.field;
        if (this.target && (!this.target.ripe || this.target.claimed !== this)) this.target = null;
        if (!this.target) {
          this.target = f.nearestRipe(this.pos.x, this.pos.z, 1e9, this);
          if (this.target) this.target.claimed = this;
        }
        if (this.target) {
          this.wait = 0;
          if (walkTo(this, this.target.x, this.target.z + 0.35, dt, 0.25, false) && this.cool <= 0) {
            const r = f.harvest(this.target);
            if (r) {
              this.stack.add(f.type, getItem(f.type), r.world);
              this.cool = 0.22 / ((1 + 0.12 * perk('swift')) * B.helper());
              if (r.golden) G.game.golden(f.type, r.world);
            }
            if (!this.target.ripe) {
              this.target.claimed = null;
              this.target = null;
            }
          }
        } else if (this.stack.count > 0) this.state = 'deliver';
        else {
          walkTo(this, f.def.cx + (f.def.cols * f.def.sp) / 2 + 0.6, f.def.cz + 1.2, dt, 0.3);
        }
      } else {
        if (walkTo(this, src.x, src.z, dt, 0.3)) {
          if (src.pile.count > 0 && this.cool <= 0) {
            const it = src.pile.take();
            this.stack.add(it.type, it.mesh, it.world);
            this.cool = 0.14;
            this.wait = 0;
          } else if (src.pile.count === 0) {
            this.wait += dt;
            if (this.stack.count > 0 && this.wait > 1.2) this.state = 'deliver';
          }
        }
      }
    } else if (this.state === 'deliver') {
      if (this.target) {
        this.target.claimed = null;
        this.target = null;
      }
      if (walkTo(this, dst.x, dst.z, dt, 0.3)) {
        if (this.stack.countOf(dst.type) === 0) {
          // anything else we carry is not wanted here: let it vanish into the pile
          while (this.stack.count) releaseItem(this.stack.take().mesh);
          this.leg = (this.leg + 1) % this.def.route.length;
          this.state = 'gather';
          this.wait = 0;
        } else if (!dst.pile.full && this.cool <= 0) {
          const it = this.stack.take(dst.type);
          dst.pile.add(it.type, it.mesh, it.world);
          this.cool = 0.12;
          this.learn();
        }
      }
    }
    if (this.grow !== undefined && this.grow < 1) {
      this.grow = Math.min(1, this.grow + dt * 2);
      const t = this.grow;
      this.group.scale.setScalar(Math.max(0.01, 1 + 2.70158 * Math.pow(t - 1, 3) + 1.70158 * Math.pow(t - 1, 2)));
    }
    this.group.position.copy(this.pos);
    this.group.rotation.y = this.facing;
    const sp = Math.hypot(this.vel.x, this.vel.z);
    animate(this.ch, this.anim, dt, sp, this.stack.count > 0, this.front);
    const c = Math.cos(this.facing), s = Math.sin(this.facing);
    this.stack.update(dt, this.vel.x * c - this.vel.z * s, this.vel.x * s + this.vel.z * c);
    this.vel.multiplyScalar(0.5);
  }
}

// What a helper looks like on this farm: farm folk in the valley, astronauts at the
// launch site and aliens on the planets.
export function crewLook(def, chef) {
  const crew = FARM && FARM.crew;
  if (crew === 'alien') {
    const kind = randi(0, 3);
    return {
      alien: kind,
      tip: pick([0xffe066, 0x9af0ff, 0xf08ad0]),
      hat: chef ? 'chef' : null,
      shirt: def.shirt,
      pants: chef ? 0x4a4e69 : pick([0x5e548e, 0x355070, 0x3a3f6a]),
      apron: chef,
      overalls: !chef && Math.random() < 0.5,
      skin: pick(ALIEN_SKINS),
      backpack: false,
    };
  }
  if (crew === 'astro' && !chef) return { hat: 'astro', hatColor: def.shirt, shirt: 0xf3f4f8, pants: 0xdfe3ec, skin: pick(SKINS), hair: pick(HAIRS), backpack: true };
  return {
    hat: chef ? 'chef' : def.hat || 'cap',
    hatColor: def.shirt,
    shirt: def.shirt,
    pants: chef ? 0x4a4e69 : 0x6b705c,
    apron: chef,
    skin: pick(SKINS),
    hair: pick(HAIRS),
    backpack: !chef,
  };
}
function shopperLook() {
  const crew = FARM && FARM.crew;
  // on the planets most shoppers are locals, with the odd astronaut tourist
  if (crew === 'alien' && Math.random() < 0.85) return { alien: randi(0, 3), tip: pick([0xffe066, 0x9af0ff, 0xf08ad0, 0x6fe08a]), skin: pick(ALIEN_SKINS), shirt: pick(ALIEN_CLOTHES), pants: pick(ALIEN_CLOTHES), overalls: Math.random() < 0.3 };
  if (crew === 'alien' || (crew === 'astro' && Math.random() < 0.35)) return { hat: 'astro', hatColor: pick(ALIEN_CLOTHES), shirt: 0xf3f4f8, pants: 0xdfe3ec, skin: pick(SKINS), hair: pick(HAIRS) };
  return {
    skin: pick(SKINS),
    hair: pick(HAIRS),
    shirt: pick(SHIRTS),
    pants: pick(PANTS),
    hairStyle: randi(0, 3),
    hat: pick([null, null, null, 'sun', 'cap']),
    hatColor: pick([0xef8fae, 0xe9c46a, 0x2a9d8f, 0x9b8bd4]),
  };
}

// ---------------- Shopper ----------------
export class Customer {
  constructor(shelf, want, startX = 0, vip = null) {
    // VIP guests dress up and buy a lot more
    this.vip = vip;
    this.ch = buildCharacter(vip ? { skin: vip.look.alien !== undefined ? pick(ALIEN_SKINS) : pick(SKINS), hair: pick(HAIRS), ...vip.look } : shopperLook());
    this.group = this.ch.group;
    G.scene.add(this.group);
    this.fromLeft = Math.random() < 0.5;
    this.pos = new THREE.Vector3((this.fromLeft ? -1 : 1) * (startX || rand(24, 27)), 0, SIDEWALK_Z + rand(-0.35, 0.35));
    this.vel = new THREE.Vector3();
    this.facing = this.fromLeft ? Math.PI / 2 : -Math.PI / 2;
    this.speed = vip ? rand(2.4, 2.7) : rand(2.8, 3.3);
    this.anim = { seed: rand(0, 6) };
    this.shelf = shelf;
    this.type = shelf.type;
    this.want = want;
    this.got = 0;
    this.state = 'in';
    this.cool = 0;
    const anchor = new THREE.Object3D();
    anchor.position.set(0, 0.72, 0.42);
    this.ch.root.add(anchor);
    this.stack = new Stack(anchor, Math.max(12, want));
    this.dead = false;
    this.happy = 0;
    shelf.queue.push(this);
    G.ui.addBubble(this);
  }
  qIndex() {
    return this.shelf.queue.indexOf(this);
  }
  update(dt) {
    const sh = this.shelf;
    this.cool -= dt;
    if (this.state === 'in') {
      if (walkTo(this, sh.x, SIDEWALK_Z, dt, 0.3, false)) this.state = 'queue';
    } else if (this.state === 'queue') {
      const k = this.qIndex();
      const s = sh.spot(k);
      const there = walkTo(this, s.x, s.z, dt, 0.12, false);
      if (there) this.facing = angleLerp(this.facing, Math.PI, 1 - Math.exp(-10 * dt));
      if (there && k === 0) this.state = 'shop';
    } else if (this.state === 'shop') {
      this.facing = angleLerp(this.facing, Math.PI, 1 - Math.exp(-10 * dt));
      if (this.got < this.want && sh.pile.count > 0 && this.cool <= 0) {
        const it = sh.pile.take();
        this.stack.add(it.type, it.mesh, it.world);
        this.got++;
        this.cool = 0.28;
        G.ui.bubbleDirty(this);
      }
      if (this.got >= this.want && this.cool <= 0) {
        G.game.purchase(this);
        this.state = 'out1';
        this.happy = 1.4;
        sh.queue.splice(sh.queue.indexOf(this), 1);
        this.exitX = Math.random() < 0.5 ? -28 : 28;
        this.outX = this.pos.x + (this.exitX > 0 ? 0.7 : -0.7);
        G.ui.bubbleDirty(this);
      }
    } else if (this.state === 'out1') {
      if (walkTo(this, this.outX, SIDEWALK_Z + 0.5, dt, 0.3, false)) this.state = 'out2';
    } else if (this.state === 'out2') {
      if (walkTo(this, this.exitX, SIDEWALK_Z + 0.5, dt, 0.5, false)) this.remove();
    }
    if (this.happy > 0) this.happy -= dt;
    this.group.position.copy(this.pos);
    this.group.rotation.y = this.facing;
    const sp = Math.hypot(this.vel.x, this.vel.z);
    animate(this.ch, this.anim, dt, sp, this.stack.count > 0, true);
    const c = Math.cos(this.facing), s = Math.sin(this.facing);
    this.stack.update(dt, (this.vel.x * c - this.vel.z * s) * 0.5, (this.vel.x * s + this.vel.z * c) * 0.5);
    this.vel.multiplyScalar(0.5);
  }
  remove() {
    this.dead = true;
    this.stack.clear(releaseItem);
    G.scene.remove(this.group);
    disposeCharacter(this.ch);
    G.ui.removeBubble(this);
    const i = this.shelf.queue.indexOf(this);
    if (i >= 0) this.shelf.queue.splice(i, 1);
  }
}

// ---------------- Farm dog ----------------
// Trots after the farmer, fetches cash from the register and sniffs out lucky clovers.
const PI = Math.PI;

export class Dog {
  constructor(animate) {
    this.m = buildDog(coatLook());
    this.group = this.m.group;
    G.scene.add(this.group);
    const kennel = vmesh(kennelGeo(), true, true, MAT.scene);
    kennel.position.set(KENNEL.x, 0, KENNEL.z);
    kennel.rotation.y = 0.35;
    G.scene.add(kennel);
    this.kennel = kennel;
    G.colliders.push({ c: [KENNEL.x, KENNEL.z, 0.65] });
    this.pos = new THREE.Vector3(KENNEL.x + 0.9, 0, KENNEL.z + 1.0);
    this.vel = new THREE.Vector3();
    this.facing = 0;
    this.speed = 6;
    this.state = 'follow';
    this.cool = 5;
    this.carry = 0;
    this.idle = 0;
    this.phase = 0;
    this.wag = 0;
    this.barkT = 0;
    this.bill = null;
    if (animate) {
      popIn(this.group);
      popIn(kennel, 0.15);
    }
  }
  mouth() {
    return this.m.head.localToWorld(_v.set(0, -0.05, 0.36));
  }
  // A new coat from the wardrobe.
  recoat() {
    const old = this.m;
    this.m = buildDog(coatLook());
    this.m.group.position.copy(old.group.position);
    this.m.group.rotation.copy(old.group.rotation);
    if (this.bill) this.m.head.add(this.bill);
    G.scene.remove(old.group);
    old.group.traverse((o) => o.geometry && o.geometry.dispose());
    this.group = this.m.group;
    G.scene.add(this.group);
  }
  setState(s) {
    this.state = s;
    this.t = 0;
  }
  update(dt) {
    const P = G.player.pos;
    const before = this.pos.clone();
    this.t = (this.t || 0) + dt;
    this.cool -= dt;
    let target = null, tol = 0.25, excited = false;
    if (this.state === 'follow') {
      const dx = P.x - this.pos.x, dz = P.z - this.pos.z;
      const d = Math.hypot(dx, dz);
      if (d > 1.9) target = { x: P.x - (dx / d) * 1.4, z: P.z - (dz / d) * 1.4 };
      this.speed = clamp(2.5 + d * 1.3, 3, 9);
      if (this.cool <= 0 && G.started) {
        this.cool = 1.5;
        const toCash = Math.hypot(P.x - CASH_POS.x, P.z - CASH_POS.z);
        const clover = G.clovers && G.clovers.nearest(P.x, P.z, 26);
        if (G.cash.amount >= 1 && toCash > 3.5 && !G.cashier) this.setState('fetch');
        else if (clover && !clover.sniffed && Math.random() < 0.5) {
          clover.sniffed = true;
          this.clover = clover;
          this.setState('sniff');
          this.bark();
        }
      }
    } else if (this.state === 'fetch') {
      target = { x: CASH_POS.x + 0.6, z: CASH_POS.z + 0.7 };
      this.speed = 7;
      excited = true;
      if (Math.hypot(target.x - this.pos.x, target.z - this.pos.z) < 0.35) {
        const amount = G.cash.collect(() => this.mouth(), null);
        if (amount > 0) {
          this.carry += amount;
          this.bill = G.fx.bill();
          this.m.head.add(this.bill);
          this.bill.position.set(0, -0.1, 0.36);
          this.bill.rotation.set(0, PI / 2, 0);
          this.setState('return');
        } else this.setState('follow');
      }
      if (this.t > 15) this.setState('follow');
    } else if (this.state === 'return') {
      target = { x: P.x, z: P.z };
      tol = 1.1;
      this.speed = 7.5;
      excited = true;
      if (Math.hypot(P.x - this.pos.x, P.z - this.pos.z) < 1.15) {
        G.game.earn(this.carry, _v.set(this.pos.x, 1.4, this.pos.z).clone(), 'big');
        G.game.event('collect', null, 1);
        G.audio.coin();
        this.carry = 0;
        if (this.bill) {
          G.fx.freeBill(this.bill);
          this.bill = null;
        }
        G.fx.burst(_v.set(this.pos.x, 1.0, this.pos.z), [0xff7aa2, 0xffb3c6], 4, 1.2, 2.4, 0.09, 0.8, 4);
        this.cool = 6;
        this.setState('follow');
      }
    } else if (this.state === 'sniff') {
      const c = this.clover;
      if (!c || c.gone || this.t > 16) {
        this.clover = null;
        this.cool = 8;
        this.setState('follow');
      } else {
        target = { x: c.x + 0.55, z: c.z + 0.45 };
        this.speed = 6.5;
        excited = true;
        if (Math.hypot(target.x - this.pos.x, target.z - this.pos.z) < 0.4) {
          this.facing = angleLerp(this.facing, Math.atan2(c.x - this.pos.x, c.z - this.pos.z), 1 - Math.exp(-8 * dt));
          this.barkT -= dt;
          if (this.barkT <= 0) {
            this.barkT = 1.8;
            this.bark();
          }
        }
      }
    }
    let moving = false;
    if (target) moving = !walkTo(this, target.x, target.z, dt, tol);
    else this.vel.set(0, 0, 0);
    if (moving && Math.hypot(this.vel.x, this.vel.z) > 3) {
      this.dustT = (this.dustT || 0) - dt;
      if (this.dustT <= 0) {
        this.dustT = 0.2;
        G.fx.dust(this.pos);
      }
    }
    this.idle = moving ? 0 : this.idle + dt;
    // animation: trot, sit when idle, wag the tail
    const m = this.m;
    const sp = before.distanceTo(this.pos) / Math.max(dt, 1e-4);
    this.amt = damp(this.amt || 0, moving ? 1 : 0, 10, dt);
    this.phase += dt * (6 + sp * 2.2) * (moving ? 1 : 0);
    const s = Math.sin(this.phase);
    const sit = clamp((this.idle - 1.2) * 2, 0, 1) * (excited ? 0.6 : 1);
    m.legs[0].rotation.x = s * 0.8 * this.amt - sit * 0.2;
    m.legs[1].rotation.x = -s * 0.8 * this.amt - sit * 0.2;
    m.legs[2].rotation.x = -s * 0.8 * this.amt - sit * 1.2;
    m.legs[3].rotation.x = s * 0.8 * this.amt - sit * 1.2;
    m.root.rotation.x = -sit * 0.38;
    m.root.position.y = Math.abs(s) * 0.05 * this.amt - sit * 0.12;
    m.root.position.z = -sit * 0.1;
    this.wag += dt * (excited || this.state !== 'follow' ? 22 : 12);
    m.tail.rotation.z = Math.sin(this.wag) * 0.5;
    m.head.rotation.x = Math.sin(G.time * 1.3) * 0.06 + sit * 0.2 + (this.barking > 0 ? -0.25 : 0);
    m.head.rotation.y = !moving && this.state === 'follow' ? Math.sin(G.time * 0.6) * 0.35 : 0;
    this.barking = Math.max(0, (this.barking || 0) - dt);
    this.group.position.copy(this.pos);
    this.group.rotation.y = this.facing;
  }
  bark() {
    this.barking = 0.25;
    const P = G.player.pos;
    if (Math.hypot(P.x - this.pos.x, P.z - this.pos.z) < 14) G.audio.bark();
    G.ui.floatText('Woof!', _v.set(this.pos.x, 1.6, this.pos.z), 'woof');
  }
}
