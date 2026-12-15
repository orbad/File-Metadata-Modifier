// Game rules: interactions, economy, quests, unlocks, saving.
import * as THREE from 'three';
import { G } from './state.js';
import { Field, Shelf, Converter, CashPile, Pad, Truck, Coop, Decor, Apiary, padIcon, updatePops, popIn } from './entities.js';
import { Player, Helper, Customer, Dog } from './actors.js';
import { Clovers, luckMul } from './clover.js';
import { getItem, releaseItem } from './containers.js';
import { buildCharacter } from './models.js';
import * as M from './models.js';
import { rand, randi, pick, clamp, fmt, vmesh, Builder } from './util.js';
import { updateSky, updateCamera, updateAmbient } from './world.js';
import { updateNature } from './nature.js';
import {
  PRODUCTS, FIELDS, SHELF_X, CONVERTERS, CASH_POS, COMPOST_POS, COOP, DOCK, UNLOCKS, UNLOCK, QUESTS, UPGRADES,
  upgradeCost, xpForLevel, REGISTER_POS, APIARY, FESTIVAL,
} from './data.js';

const KEY = 'cloverHollow.save.v1';
const _v = new THREE.Vector3();
const d2 = (a, x, z) => (a.x - x) ** 2 + (a.z - z) ** 2;

export function defaultSave() {
  return {
    v: 1,
    cash: 0,
    xp: 0,
    level: 1,
    unlocked: {},
    padPaid: {},
    up: {},
    quest: { i: 0, prog: 0, gen: null },
    stats: { earned: 0, served: 0, harvested: 0, trucks: 0, sold: {}, play: 0 },
    world: null,
    truck: null,
    settings: { music: true, sfx: true },
    t: Date.now(),
    seen: false,
  };
}

export function loadSave(hot) {
  if (hot && hot.v === 1 && hot.unlocked) return hot;
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) {
      const s = JSON.parse(raw);
      if (s && s.v === 1) return Object.assign(defaultSave(), s);
    }
  } catch (e) {}
  return defaultSave();
}

export class Game {
  constructor() {
    this.xferT = 0;
    this.spawnT = 0.5;
    this.saveT = 5;
    this.fullHintT = 0;
    this.cashierT = 0;
    this.questTarget = null;
    this.rainT = rand(150, 260);
    this.nearSpawn = 2;
    this.rainLeft = 0;
    this.festT = rand(...FESTIVAL.first);
    this.festLeft = 0;
    G.rainK = 0;
    G.popping = [];
  }

  // ---------- setup ----------
  build() {
    const S = G.S;
    G.cash = new CashPile();
    G.fields.carrot = new Field('carrot', false);
    G.shelves.carrot = new Shelf('carrot', false);
    G.player = new Player();
    G.clovers = new Clovers();
    for (const def of UNLOCKS) if (S.unlocked[def.id]) this.applyUnlock(def, false);
    for (const def of UNLOCKS) if (!S.unlocked[def.id]) this.wildPatch(def);
    this.restoreWorld();
    this.buildGuides();
    this.refreshPads();
    this.startQuest(false);
    G.ui.setLuck(false);
    G.ui.shownCash = S.cash;
    updateCamera(0, G.player.pos, true);
  }

  buildGuides() {
    // ground chevron that points toward the current goal
    const shape = new THREE.Shape();
    shape.moveTo(0, 0.55);
    shape.lineTo(0.42, 0);
    shape.lineTo(0.2, 0);
    shape.lineTo(0.2, -0.4);
    shape.lineTo(-0.2, -0.4);
    shape.lineTo(-0.2, 0);
    shape.lineTo(-0.42, 0);
    shape.closePath();
    const geo = new THREE.ShapeGeometry(shape);
    geo.rotateX(-Math.PI / 2);
    this.arrow = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.9, depthWrite: false }));
    this.arrow.renderOrder = 3;
    G.scene.add(this.arrow);
    this.marker = new THREE.Mesh(M.markerGeo(), new THREE.MeshBasicMaterial({ color: 0xffd23f }));
    G.scene.add(this.marker);
    this.arrow.visible = this.marker.visible = false;
  }

  padPos(def) {
    if (def.pad) return def.pad;
    if (def.kind === 'field') return [FIELDS[def.type].cx, FIELDS[def.type].cz];
    if (def.kind === 'shelf') return [SHELF_X[def.type], -0.1];
    if (def.kind === 'conv') return [CONVERTERS[def.conv].x, CONVERTERS[def.conv].z + 0.6];
    if (def.kind === 'expand') {
      const f = G.fields[def.type];
      const fd = FIELDS[def.type];
      const z = fd.cz + (f ? f.localZ(f.rows - 1) : -fd.sp) - fd.sp - 0.9;
      return [fd.cx, z];
    }
    return [0, 0];
  }

  wildPatch(def) {
    const b = new Builder();
    let cx, cz, hw, hd;
    if (def.kind === 'field') {
      const f = FIELDS[def.type];
      cx = f.cx; cz = f.cz; hw = (f.cols * f.sp) / 2 + 0.3; hd = (f.rows * f.sp) / 2 + 0.3;
    } else if (def.kind === 'conv') {
      cx = CONVERTERS[def.conv].x; cz = CONVERTERS[def.conv].z + 0.4; hw = 2.6; hd = 1.9;
    } else if (def.kind === 'coop') {
      cx = COOP.x; cz = COOP.z; hw = 3.2; hd = 2.6;
    } else if (def.kind === 'hive') {
      cx = APIARY.x; cz = APIARY.z - 0.3; hw = 2.5; hd = 1.5;
    } else if (def.kind === 'decor') {
      cx = def.pad[0]; cz = def.pad[1]; hw = def.decor === 'pond' ? 3.4 : 2.2; hd = def.decor === 'pond' ? 2.6 : 2.0;
    } else return;
    const [px, pz] = this.padPos(def);
    let n = Math.round(hw * hd * 2.2);
    for (let i = 0; i < n * 3 && n > 0; i++) {
      const x = cx + rand(-hw, hw), z = cz + rand(-hd, hd);
      if (Math.abs(x - px) < 1.5 && Math.abs(z - pz) < 1.5) continue;
      n--;
      const r = Math.random();
      if (r < 0.55) {
        for (let k = 0; k < 4; k++)
          b.cone(rand(0.07, 0.11), rand(0.5, 0.95), 3, pick([0x5e9c3f, 0x6aad4c, 0x78bb55, 0x8cc65e]), x + rand(-0.2, 0.2), 0.3, z + rand(-0.2, 0.2), rand(-0.25, 0.25), rand(0, 3), rand(-0.25, 0.25));
      } else if (r < 0.85) M.bushGeo(b, x, z, rand(0.6, 1.0));
      else if (r < 0.93) M.rockGeo(b, x, z, rand(0.5, 0.9));
      else M.flowerGeo(b, x, z, pick([0xffffff, 0xf6cd45, 0x9b8bd4]));
    }
    const m = vmesh(b.build(), true, true);
    G.scene.add(m);
    G.wild = G.wild || {};
    G.wild[def.id] = m;
  }
  clearWild(id) {
    const m = G.wild && G.wild[id];
    if (!m) return;
    G.scene.remove(m);
    m.geometry.dispose();
    delete G.wild[id];
    const bb = m.geometry.boundingBox;
    if (bb) for (let i = 0; i < 6; i++) G.fx.puff(_v.set(rand(bb.min.x, bb.max.x), 0.4, rand(bb.min.z, bb.max.z)), 3, 0.5, 0xe8f5d8);
  }

  refreshPads() {
    for (const def of UNLOCKS) {
      if (G.S.unlocked[def.id] || G.pads[def.id]) continue;
      if (!def.req.every((r) => G.S.unlocked[r])) continue;
      G.pads[def.id] = new Pad(def, this.padPos(def));
    }
  }

  applyUnlock(def, animate) {
    switch (def.kind) {
      case 'field':
        G.fields[def.type] = new Field(def.type, animate);
        break;
      case 'shelf':
        G.shelves[def.type] = new Shelf(def.type, animate);
        break;
      case 'helper':
        G.helpers.push(new Helper(def, animate));
        break;
      case 'conv':
        G.convs[def.conv] = new Converter(def.conv, animate);
        break;
      case 'dock':
        G.truck = new Truck(animate);
        G.ui.addTruckBubble(G.truck);
        break;
      case 'coop':
        G.coop = new Coop(animate);
        break;
      case 'hive':
        G.apiary = new Apiary(animate);
        break;
      case 'pet':
        G.dog = new Dog(animate);
        break;
      case 'cashier': {
        const ch = buildCharacter({ shirt: 0xe76f51, pants: 0x355070, hat: 'cap', hatColor: 0xe76f51, skin: M.SKINS[2], hair: M.HAIRS[0], apron: true });
        ch.group.position.set(REGISTER_POS.x - 0.55, 0, REGISTER_POS.z - 0.85);
        ch.group.rotation.y = Math.PI * 0.1;
        G.scene.add(ch.group);
        G.cashier = { ch, anim: 0 };
        if (animate) popIn(ch.group);
        break;
      }
      case 'decor':
        G.decor[def.id] = new Decor(def, animate);
        break;
      case 'expand':
        if (animate && G.fields[def.type]) G.fields[def.type].expand();
        break;
    }
  }

  unlock(id) {
    const S = G.S;
    const def = UNLOCK[id];
    if (S.unlocked[id]) return;
    S.unlocked[id] = true;
    delete S.padPaid[id];
    const pad = G.pads[id];
    if (pad) {
      pad.remove();
      delete G.pads[id];
    }
    this.clearWild(id);
    this.applyUnlock(def, true);
    const [x, z] = this.padPos(def);
    G.fx.confetti(_v.set(x, 0.6, z), 50);
    G.audio.unlock();
    G.ui.toast(`${def.name} is ready!`, 'good');
    this.addXP(Math.round(8 + def.cost * 0.12));
    this.event('unlock', id, 1);
    this.refreshPads();
    this.save();
  }

  // ---------- economy ----------
  priceMul() {
    return (1 + 0.1 * (G.S.up.price || 0)) * luckMul();
  }
  charm() {
    let c = 0;
    for (const def of UNLOCKS) if (def.charm && G.S.unlocked[def.id]) c += def.charm;
    return c;
  }
  addXP(n) {
    const S = G.S;
    S.xp += n;
    let need = xpForLevel(S.level);
    while (S.xp >= need) {
      S.xp -= need;
      S.level++;
      need = xpForLevel(S.level);
      const bonus = 15 * S.level + 4 * S.level * S.level;
      S.cash += bonus;
      G.ui.bumpCash();
      G.ui.levelBanner(S.level, bonus);
      G.audio.level();
      G.fx.confetti(_v.set(G.player.pos.x, 1.5, G.player.pos.z), 60);
    }
  }
  earn(amount, at, cls = '') {
    G.S.cash += amount;
    G.S.stats.earned += amount;
    G.ui.bumpCash();
    if (at) G.ui.floatText('+' + fmt(amount), at, cls);
  }
  purchase(c) {
    const price = PRODUCTS[c.type].price;
    const fest = this.festLeft > 0 ? FESTIVAL.pay : 1;
    const amount = Math.max(1, Math.round(c.want * price * this.priceMul() * (1 + this.charm() * 0.05) * fest));
    const from = _v.set(c.pos.x, 1.6, c.pos.z).clone();
    G.cash.add(amount, from);
    const S = G.S;
    S.stats.served++;
    S.stats.sold[c.type] = (S.stats.sold[c.type] || 0) + c.want;
    if (d2(G.player.pos, c.pos.x, c.pos.z) < 200) G.audio.sold();
    this.addXP(Math.max(1, Math.round(amount * 0.3)));
    this.event('sell', c.type, c.want);
  }
  golden(type, at) {
    const bonus = Math.round(((PRODUCTS[type].price || 4) * 5 + 5) * this.priceMul());
    this.earn(bonus, at.clone().setY(1.4), 'gold');
    G.audio.coin();
    G.fx.burst(at, [0xffe066, 0xffd23f, 0xffffff], 14, 2.5, 4, 0.1, 1);
  }
  truckDone(reward, pos) {
    const at = pos.clone().setY(2.5);
    this.earn(reward, at, 'big');
    G.fx.confetti(at, 50);
    G.audio.coin();
    G.audio.honk();
    G.ui.toast(`Order delivered! +${fmt(reward)}`, 'good');
    G.S.stats.trucks++;
    this.addXP(Math.round(reward * 0.25));
    this.event('truck', null, 1);
  }
  buyUpgrade(id) {
    const u = UPGRADES.find((x) => x.id === id);
    const l = G.S.up[id] || 0;
    if (l >= u.max) return false;
    const cost = upgradeCost(u, l);
    if (G.S.cash < cost) return false;
    G.S.cash -= cost;
    G.S.up[id] = l + 1;
    G.audio.unlock();
    G.fx.confetti(_v.set(G.player.pos.x, 1.6, G.player.pos.z), 30);
    this.addXP(Math.round(5 + cost * 0.1));
    this.event('upgrade', id, 1);
    this.save();
    return true;
  }

  // ---------- quests ----------
  questDef(i) {
    if (i < QUESTS.length) return QUESTS[i];
    const S = G.S;
    if (S.quest.gen && S.quest.gen.i === i) return S.quest.gen;
    let q;
    const pads = Object.values(G.pads).map((p) => p.def).sort((a, b) => a.cost - b.cost);
    const shelves = Object.keys(G.shelves);
    const r = i % 3;
    if (pads.length && r !== 2) q = { t: 'unlock', id: pads[0].id };
    else if (G.truck && r === 2 && Math.random() < 0.5) q = { t: 'truck', n: randi(1, 2) };
    else {
      const t = pick(shelves);
      const n = randi(8, 14) + Math.min(30, S.level * 2);
      q = { t: 'sell', item: t, n, text: `Sell ${n} ${PRODUCTS[t].plural}` };
    }
    q.i = i;
    S.quest.gen = q;
    return q;
  }
  questText(q) {
    if (q.text) return q.text;
    if (q.t === 'unlock') {
      const d = UNLOCK[q.id];
      const n = d.name.toLowerCase();
      if (d.kind === 'helper' || d.kind === 'cashier') return `Hire a ${n}`;
      if (d.kind === 'shelf') return `Open a ${n}`;
      if (d.kind === 'expand') return `Make the ${d.type} field bigger`;
      if (d.kind === 'field') return `Unlock the ${n}`;
      if (d.kind === 'pet') return 'Adopt a farm dog';
      return `Build the ${n}`;
    }
    if (q.t === 'truck') return q.n > 1 ? `Fill ${q.n} truck orders` : 'Fill a truck order';
    return '';
  }
  questReward(q) {
    if (q.t === 'unlock') return Math.round(UNLOCK[q.id].cost * 0.25 + 5);
    if (q.t === 'sell' || q.t === 'stock' || q.t === 'harvest' || q.t === 'make')
      return Math.round(q.n * Math.max(2, PRODUCTS[q.item].price) * (q.t === 'sell' ? 1.2 : 0.8) + 5);
    if (q.t === 'truck') return 60 * q.n + G.S.level * 15;
    if (q.t === 'upgrade') return 40;
    return 15;
  }
  questIcon(q) {
    if (q.t === 'unlock') return padIcon(UNLOCK[q.id]);
    if (q.item) return q.item;
    if (q.t === 'truck') return 'truck';
    if (q.t === 'upgrade') return 'up_cap';
    return 'bill';
  }
  startQuest(fresh = true) {
    const S = G.S;
    const def = this.questDef(S.quest.i);
    this.quest = {
      ...def,
      n: def.n || 1,
      text: this.questText(def),
      reward: this.questReward(def),
      icon: this.questIcon(def),
      prog: fresh ? 0 : S.quest.prog || 0,
      done: false,
    };
    S.quest.prog = this.quest.prog;
    if (this.quest.t === 'unlock' && S.unlocked[this.quest.id]) this.quest.prog = 1;
    G.ui.setQuest(this.quest);
    G.ui.pulseUpgrades(this.quest.t === 'upgrade');
    if (this.quest.prog >= this.quest.n) this.completeQuest();
  }
  event(type, key, amount) {
    const q = this.quest;
    if (type === 'harvest') G.S.stats.harvested += amount;
    if (type === 'collect' && !q) return;
    if (!q || q.done || q.t !== type) return;
    if (type === 'unlock' && q.id !== key) return;
    if (q.item && q.item !== key) return;
    q.prog += amount;
    G.S.quest.prog = q.prog;
    G.ui.setQuestProgress(q.prog, q.n);
    if (q.prog >= q.n) this.completeQuest();
  }
  completeQuest() {
    const q = this.quest;
    if (q.done) return;
    q.done = true;
    G.ui.questDone();
    G.audio.quest();
    this.questWait = 0.9;
  }
  finishQuest() {
    const q = this.quest;
    this.earn(q.reward, _v.set(G.player.pos.x, 2.2, G.player.pos.z).clone(), 'big');
    this.addXP(10 + Math.round(q.reward * 0.2));
    G.S.quest = { i: G.S.quest.i + 1, prog: 0, gen: null };
    this.startQuest(true);
    this.save();
  }

  // Where should the guide arrow point?
  sourceOf(type) {
    if (G.fields[type]) return G.fields[type].pos;
    for (const k in G.convs) {
      const c = G.convs[k];
      if (c.def.outType === type) {
        if (c.out.count > 0 || c.busy || c.in.count > 0) return { ...c.outPos, h: 1.6 };
        if (G.player.stack.countOf(c.def.inType)) return { ...c.inPos, h: 1.6 };
        return this.sourceOf(c.def.inType);
      }
    }
    if (type === 'egg' && G.coop) return { x: COOP.nestX, z: COOP.nestZ, h: 1.6 };
    if (type === 'honey' && G.apiary) return { x: APIARY.tableX, z: APIARY.tableZ, h: 1.9 };
    return null;
  }
  findTarget() {
    const q = this.quest;
    if (!q || q.done) return null;
    const P = G.player;
    const has = (t) => P.stack.countOf(t) > 0;
    const shelfSpot = (t) => G.shelves[t] && { x: G.shelves[t].x, z: -1.3, h: 2.2 };
    switch (q.t) {
      case 'harvest':
        return P.stack.full ? shelfSpot(q.item) : this.sourceOf(q.item);
      case 'stock':
        return has(q.item) ? shelfSpot(q.item) : this.sourceOf(q.item);
      case 'sell': {
        const sh = G.shelves[q.item];
        if (!sh) return null;
        if (has(q.item)) return shelfSpot(q.item);
        if (sh.pile.count > 3) {
          if (G.cash.amount > 20) return { ...CASH_POS, h: 1.6 };
          return null;
        }
        return this.sourceOf(q.item);
      }
      case 'make': {
        const c = Object.values(G.convs).find((c) => c.def.outType === q.item);
        if (!c) return null;
        if (has(c.def.inType)) return { ...c.inPos, h: 1.6 };
        return this.sourceOf(c.def.inType);
      }
      case 'collect':
        return G.cash.amount > 0 ? { ...CASH_POS, h: 1.6 } : null;
      case 'unlock': {
        const pad = G.pads[q.id];
        if (!pad) return null;
        const remain = pad.cost - pad.paid;
        if (G.S.cash >= remain) return { x: pad.x, z: pad.z, h: 1.4 };
        if (G.cash.amount > 0 && G.S.cash + G.cash.amount >= remain * 0.5) return { ...CASH_POS, h: 1.6 };
        return null;
      }
      case 'truck': {
        const t = G.truck;
        if (!t || t.state !== 'waiting') return null;
        if (t.order.some((o) => o.have < o.need && has(o.type))) return { x: DOCK.dropX, z: DOCK.dropZ, h: 1.6 };
        return null;
      }
    }
    return null;
  }
  updateGuides(dt) {
    this.targetT = (this.targetT || 0) - dt;
    if (this.targetT <= 0) {
      this.targetT = 0.25;
      this.questTarget = G.started ? this.findTarget() : null;
    }
    const t = this.questTarget;
    const P = G.player.pos;
    if (!t) {
      this.arrow.visible = this.marker.visible = false;
      return;
    }
    this.marker.visible = true;
    this.marker.position.set(t.x, (t.h || 1.6) + 0.6 + Math.sin(G.time * 4) * 0.18, t.z);
    this.marker.rotation.y += dt * 2;
    const dx = t.x - P.x, dz = t.z - P.z;
    const d = Math.hypot(dx, dz);
    this.arrow.visible = d > 2.6;
    if (this.arrow.visible) {
      const a = Math.atan2(dx, dz);
      const r = 1.25 + Math.sin(G.time * 6) * 0.08;
      this.arrow.position.set(P.x + (dx / d) * r, 0.07, P.z + (dz / d) * r);
      this.arrow.rotation.y = a + Math.PI;
    }
  }

  // ---------- player interactions ----------
  interact(dt) {
    const P = G.player;
    const S = G.S;
    const st = P.stack;
    const pos = P.pos;
    this.xferT -= dt;
    this.harvT = (this.harvT || 0) - dt;
    this.fullHintT -= dt;

    // harvest: walk over ripe crops
    if (this.harvT <= 0) {
      for (const k in G.fields) {
        const f = G.fields[k];
        const reach = f.def.tree ? 1.35 : 0.95;
        const p = f.nearestRipe(pos.x, pos.z, reach);
        if (!p) continue;
        if (st.full) {
          if (this.fullHintT <= 0) {
            this.fullHintT = 2.5;
            G.ui.floatText('Basket full', _v.set(pos.x, 2.4, pos.z), 'warn');
            if (!this.toldUpgrade && S.quest.i > 8) {
              this.toldUpgrade = true;
              G.ui.toast('Tip: a bigger basket is in the tool shed');
            }
          }
          break;
        }
        const r = f.harvest(p);
        if (r) {
          st.add(f.type, getItem(f.type), r.world);
          G.audio.pop();
          this.event('harvest', f.type, 1);
          if (r.golden) this.golden(f.type, r.world);
          this.harvT = 0.075;
        }
        break;
      }
    }

    if (this.xferT > 0) return;
    const step = 0.07;
    // stock stalls
    for (const k in G.shelves) {
      const sh = G.shelves[k];
      if (d2(pos, sh.x, 0) > 1.85 * 1.85) continue;
      if (sh.pile.full || !st.countOf(k)) continue;
      const it = st.take(k);
      sh.pile.add(k, it.mesh, it.world);
      G.audio.drop();
      this.event('stock', k, 1);
      this.xferT = step;
      return;
    }
    // stations
    for (const k in G.convs) {
      const c = G.convs[k];
      if (d2(pos, c.inPos.x, c.inPos.z) < 1.5 * 1.5 && !c.in.full && st.countOf(c.def.inType)) {
        const it = st.take(c.def.inType);
        c.in.add(it.type, it.mesh, it.world);
        G.audio.drop();
        this.xferT = step;
        return;
      }
      if (d2(pos, c.outPos.x, c.outPos.z) < 1.5 * 1.5 && c.out.count && !st.full) {
        const it = c.out.take();
        st.add(it.type, it.mesh, it.world);
        G.audio.pop();
        this.xferT = step;
        return;
      }
    }
    if (G.coop && d2(pos, COOP.nestX, COOP.nestZ) < 1.5 * 1.5 && G.coop.nest.count && !st.full) {
      const it = G.coop.nest.take();
      st.add(it.type, it.mesh, it.world);
      G.audio.pop();
      this.xferT = step;
      return;
    }
    if (G.apiary && d2(pos, APIARY.tableX, APIARY.tableZ) < 1.6 * 1.6 && G.apiary.pile.count && !st.full) {
      const it = G.apiary.pile.take();
      st.add(it.type, it.mesh, it.world);
      G.audio.pop();
      this.xferT = step;
      return;
    }
    // truck
    const T = G.truck;
    if (T && T.state === 'waiting' && d2(pos, DOCK.dropX, DOCK.dropZ) < 2.0 * 2.0) {
      for (const o of T.order) {
        if (o.have < o.need && st.countOf(o.type)) {
          const it = st.take(o.type);
          T.deliver(o.type, it.mesh, it.world);
          G.audio.drop();
          this.xferT = step;
          return;
        }
      }
    }
    // cash
    if (G.cash.amount > 0 && d2(pos, CASH_POS.x, CASH_POS.z) < 1.5 * 1.5) {
      const amount = G.cash.collect(() => _v.set(G.player.pos.x, 1.3, G.player.pos.z), () => G.audio.coin());
      this.earn(amount, _v.set(CASH_POS.x, 1.2, CASH_POS.z).clone(), 'big');
      this.event('collect', null, 1);
      this.xferT = 0.2;
      return;
    }
    // compost bin takes anything
    if (st.count && d2(pos, COMPOST_POS.x, COMPOST_POS.z) < 1.6 * 1.6) {
      const it = st.take(null);
      G.fx.fly(it.mesh, it.world, new THREE.Vector3(COMPOST_POS.x, 0.9, COMPOST_POS.z), 0.3, 0.8, (m) => releaseItem(m), true);
      G.audio.drop();
      this.addXP(1);
      this.xferT = 0.06;
    }
  }

  // ---------- shoppers ----------
  spawnCustomers(dt) {
    this.spawnT -= dt;
    if (this.spawnT > 0) return;
    const shelves = Object.values(G.shelves);
    const n = shelves.length;
    const fest = this.festLeft > 0;
    this.spawnT = Math.max(0.65, 4.2 - 0.45 * n) * (1 - 0.05 * this.charm()) * rand(0.7, 1.3) * (fest ? 0.45 : 1);
    if (G.customers.length >= 4 + n * 3 + (fest ? 8 : 0)) return;
    let total = 0;
    const w = shelves.map((s) => {
      const q = s.queue.length;
      const v = q >= 4 ? 0 : (1 + s.pile.count / 5) / (1 + q * 0.8);
      total += v;
      return v;
    });
    if (total <= 0) return;
    let r = Math.random() * total;
    let sh = shelves[0];
    for (let i = 0; i < n; i++) {
      r -= w[i];
      if (r <= 0) {
        sh = shelves[i];
        break;
      }
    }
    const maxWant = Math.min(6, 2 + Math.floor(G.S.level / 3));
    const want = randi(1, maxWant);
    G.customers.push(new Customer(sh, want, this.nearSpawn ? rand(6, 12) : 0));
    this.nearSpawn = Math.max(0, (this.nearSpawn || 0) - 1);
  }

  // ---------- frame ----------
  update(dt) {
    const S = G.S;
    if (G.started) S.stats.play = (S.stats.play || 0) + dt;
    const input = G.started && !G.ui.modalOpen ? G.ui.readInput() : { x: 0, y: 0 };
    G.player.update(dt, input);
    if (G.started) this.interact(dt);
    for (const k in G.fields) G.fields[k].update(dt);
    for (const k in G.shelves) G.shelves[k].update(dt);
    for (const k in G.convs) G.convs[k].update(dt);
    if (G.coop) G.coop.update(dt);
    if (G.apiary) G.apiary.update(dt);
    if (G.truck) G.truck.update(dt);
    for (const k in G.decor) G.decor[k].update(dt);
    for (const h of G.helpers) h.update(dt);
    if (G.dog) G.dog.update(dt);
    G.clovers.update(dt);
    this.updateFestival(dt);
    this.spawnCustomers(dt);
    for (const c of G.customers) c.update(dt);
    G.customers = G.customers.filter((c) => !c.dead);
    if (G.started) for (const k in G.pads) if (G.pads[k]) G.pads[k].update(dt, G.player);
    this.updateCashier(dt);
    this.updateRain(dt);
    updatePops(dt);
    if (this.questWait > 0) {
      this.questWait -= dt;
      if (this.questWait <= 0) this.finishQuest();
    }
    this.updateGuides(dt);
    updateSky(dt);
    updateAmbient(dt);
    updateNature(dt);
    updateCamera(dt, G.player.pos);
    G.fx.update(dt);
    this.saveT -= dt;
    if (this.saveT <= 0) {
      this.saveT = 6;
      this.save();
    }
  }

  // ---------- market days ----------
  updateFestival(dt) {
    if (!G.started) return;
    if (this.festLeft > 0) {
      this.festLeft -= dt;
      this.festK = Math.min(1, (this.festK || 0) + dt * 1.5);
      this.festPopT = (this.festPopT || 0) - dt;
      if (this.festPopT <= 0) {
        this.festPopT = rand(1.2, 2.4);
        const sh = pick(Object.values(G.shelves));
        if (sh) G.fx.confetti(_v.set(sh.x + rand(-0.6, 0.6), 2.2, rand(0.6, 1.6)), 16);
      }
      G.ui.setFestival(true, Math.max(0, this.festLeft / FESTIVAL.length), Math.max(0, this.festLeft));
      if (this.festLeft <= 0) {
        this.festT = rand(...FESTIVAL.every);
        G.ui.setFestival(false);
        G.ui.toast('Market day is over. See you next time!');
      }
    } else {
      this.festK = Math.max(0, (this.festK || 0) - dt * 0.8);
      if (Object.keys(G.shelves).length >= 3 && !G.ui.modalOpen) this.festT -= dt;
      if (this.festT <= 0) {
        this.festLeft = FESTIVAL.length;
        this.spawnT = 0;
        G.S.stats.festivals = (G.S.stats.festivals || 0) + 1;
        G.ui.toast(`Market day! Visitors pay ${Math.round((FESTIVAL.pay - 1) * 100)}% more`, 'good');
        G.audio.fanfare();
      }
    }
    this.updateBunting(dt);
  }
  updateBunting(dt) {
    const k = this.festK || 0;
    if (!this.bunting) {
      if (k <= 0) return;
      const flag = new THREE.BufferGeometry();
      flag.setAttribute('position', new THREE.Float32BufferAttribute([-0.2, 0, 0, 0.2, 0, 0, 0, -0.42, 0], 3));
      flag.computeVertexNormals();
      const N = 46;
      const mesh = new THREE.InstancedMesh(flag, new THREE.MeshLambertMaterial({ side: THREE.DoubleSide }), N);
      const cols = [0xff6b6b, 0xffd23f, 0x4ecdc4, 0x9b8bd4, 0xff9f43, 0x7bd389];
      const c = new THREE.Color();
      for (let i = 0; i < N; i++) mesh.setColorAt(i, c.set(cols[i % cols.length]));
      mesh.frustumCulled = false;
      const b = new Builder();
      const pts = [];
      for (let i = 0; i <= 48; i++) {
        const u = i / 48;
        const x = -12 + 24 * u;
        pts.push([x, 2.3 - Math.sin(u * Math.PI) * 0.75]);
      }
      for (let i = 0; i < pts.length - 1; i++) {
        const [x1, y1] = pts[i], [x2, y2] = pts[i + 1];
        const len = Math.hypot(x2 - x1, y2 - y1);
        b.box(len, 0.025, 0.025, 0xf7f4ec, (x1 + x2) / 2, (y1 + y2) / 2, 4.5, 0, 0, Math.atan2(y2 - y1, x2 - x1));
      }
      const rope = vmesh(b.build(), false, false);
      const group = new THREE.Group();
      group.add(mesh, rope);
      G.scene.add(group);
      this.bunting = { group, mesh, N, m: new THREE.Matrix4(), q: new THREE.Quaternion(), e: new THREE.Euler(), s: new THREE.Vector3(), p: new THREE.Vector3() };
    }
    const B = this.bunting;
    B.group.visible = k > 0.001;
    if (!B.group.visible) return;
    for (let i = 0; i < B.N; i++) {
      const u = (i + 0.5) / B.N;
      const x = -12 + 24 * u;
      const y = 2.3 - Math.sin(u * Math.PI) * 0.75;
      B.p.set(x, y + (1 - k) * 0.4, 4.5);
      B.q.setFromEuler(B.e.set(Math.sin(G.time * 4 + i * 0.9) * 0.3, 0, 0));
      B.s.setScalar(Math.max(0.001, k));
      B.m.compose(B.p, B.q, B.s);
      B.mesh.setMatrixAt(i, B.m);
    }
    B.mesh.instanceMatrix.needsUpdate = true;
  }

  updateCashier(dt) {
    if (!G.cashier) return;
    const ch = G.cashier.ch;
    ch.root.position.y = Math.sin(G.time * 2.2) * 0.012;
    this.cashierT -= dt;
    if (this.cashierT <= 0 && G.cash.amount > 0) {
      this.cashierT = 2.5;
      const at = ch.group.position.clone().setY(1.3);
      const amount = G.cash.collect(() => at, null);
      this.earn(amount, at.clone().setY(2.2));
      G.audio.coin();
      ch.armL.rotation.x = -1.2;
      setTimeout(() => (ch.armL.rotation.x = 0), 250);
    }
  }

  updateRain(dt) {
    if (!this.rain) {
      const n = 500;
      const pos = new Float32Array(n * 6);
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
      this.rain = new THREE.LineSegments(geo, new THREE.LineBasicMaterial({ color: 0xcfe6ff, transparent: true, opacity: 0 }));
      this.rain.frustumCulled = false;
      this.rainDrops = Array.from({ length: n }, () => ({ x: rand(-22, 22), y: rand(0, 18), z: rand(-22, 22), s: rand(14, 20) }));
      G.scene.add(this.rain);
    }
    if (this.rainLeft > 0) {
      this.rainLeft -= dt;
      G.rainK = Math.min(1, G.rainK + dt * 0.25);
      if (this.rainLeft <= 0) {
        G.ui.toast('The sun is back');
        G.clovers.afterRain();
      }
    } else {
      G.rainK = Math.max(0, G.rainK - dt * 0.25);
      this.rainT -= dt;
      if (this.rainT <= 0 && G.started) {
        this.rainT = rand(240, 380);
        this.rainLeft = 40;
        G.ui.toast('A gentle rain: crops grow faster');
      }
    }
    this.rain.visible = G.rainK > 0.01;
    if (!this.rain.visible) return;
    this.rain.material.opacity = G.rainK * 0.55;
    const a = this.rain.geometry.attributes.position.array;
    const cx = G.camTarget.x, cz = G.camTarget.z;
    let i = 0;
    for (const d of this.rainDrops) {
      d.y -= d.s * dt;
      if (d.y < 0) {
        d.y = rand(14, 18);
        d.x = rand(-22, 22);
        d.z = rand(-22, 18);
      }
      a[i++] = cx + d.x;
      a[i++] = d.y;
      a[i++] = cz + d.z;
      a[i++] = cx + d.x + 0.05;
      a[i++] = d.y + 0.5;
      a[i++] = cz + d.z + 0.02;
    }
    this.rain.geometry.attributes.position.needsUpdate = true;
  }

  // ---------- persistence ----------
  serialize() {
    const S = G.S;
    if (this.resetting) return defaultSave();
    const world = { shelves: {}, convs: {}, nest: 0, pile: 0, stack: [] };
    for (const k in G.shelves) world.shelves[k] = G.shelves[k].pile.count;
    for (const k in G.convs) world.convs[k] = [G.convs[k].in.count, G.convs[k].out.count + (G.convs[k].busy ? 1 : 0)];
    if (G.coop) world.nest = G.coop.nest.count;
    if (G.cash) world.pile = Math.round(G.cash.amount + (G.dog ? G.dog.carry : 0));
    if (G.player) world.stack = G.player.stack.types();
    S.world = world;
    S.t = Date.now();
    return JSON.parse(JSON.stringify(S));
  }
  save() {
    try {
      localStorage.setItem(KEY, JSON.stringify(this.serialize()));
    } catch (e) {}
  }
  restoreWorld() {
    const w = G.S.world;
    if (!w) return;
    for (const k in w.shelves) {
      const sh = G.shelves[k];
      if (!sh) continue;
      for (let i = 0; i < Math.min(w.shelves[k], sh.pile.cap); i++) sh.pile.add(k, getItem(k), null);
    }
    for (const k in w.convs) {
      const c = G.convs[k];
      if (!c) continue;
      for (let i = 0; i < Math.min(w.convs[k][0], c.in.cap); i++) c.in.add(c.def.inType, getItem(c.def.inType), null);
      for (let i = 0; i < Math.min(w.convs[k][1], c.out.cap); i++) c.out.add(c.def.outType, getItem(c.def.outType), null);
    }
    if (G.coop) for (let i = 0; i < Math.min(w.nest || 0, 12); i++) G.coop.nest.add('egg', getItem('egg'), null);
    if (w.pile > 0) G.cash.add(w.pile, new THREE.Vector3(CASH_POS.x, 2, CASH_POS.z));
    for (const t of w.stack || []) if (PRODUCTS[t]) G.player.stack.add(t, getItem(t), null);
  }
  offlineEarnings() {
    const S = G.S;
    const secs = (Date.now() - (S.t || Date.now())) / 1000;
    if (secs < 90 || !G.helpers.length) return 0;
    let rate = 0;
    for (const h of G.helpers) {
      const last = h.def.route[h.def.route.length - 1][1].split(':')[1];
      rate += ((PRODUCTS[last] ? PRODUCTS[last].price : 5) * h.cap()) / 18;
    }
    rate *= this.priceMul();
    return Math.round(rate * Math.min(secs, 7200) * 0.35);
  }
  reset() {
    this.resetting = true;
    try {
      localStorage.setItem(KEY, JSON.stringify(defaultSave()));
    } catch (e) {}
    location.reload();
  }
}
