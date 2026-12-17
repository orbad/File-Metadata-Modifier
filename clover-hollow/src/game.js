// Game rules: interactions, economy, quests, unlocks and saving, for the farm being played.
import * as THREE from 'three';
import { G } from './state.js';
import { Field, Shelf, Converter, CashPile, Pad, Truck, Coop, Decor, Apiary, Producer, padIcon, updatePops, popIn } from './entities.js';
import { Player, Helper, Customer, Dog } from './actors.js';
import { Clovers, luckMul } from './clover.js';
import { getItem, releaseItem } from './containers.js';
import { buildCharacter } from './models.js';
import * as M from './models.js';
import { rand, randi, pick, clamp, fmt, vmesh, Builder } from './util.js';
import { updateSky, updateCamera, updateAmbient } from './world.js';
import { updateNature, updateWeather } from './nature.js';
import {
  PRODUCTS, FIELDS, SHELF_X, CONVERTERS, PRODUCERS, CASH_POS, COMPOST_POS, COOP, DOCK, UNLOCKS, UNLOCK, QUESTS, UPGRADES,
  upgradeCost, xpForLevel, REGISTER_POS, APIARY, FESTIVAL, FARM,
} from './data.js';
import * as NET from './network.js';
import { B, tickBoosts, boostDef, addBoost, randomBoost } from './bonus.js';
import { DigSpots, giveCurio, rollCurio, announceCurio } from './curios.js';
import { taskEvent, ensureTasks } from './tasks.js';
import { readyCount, tripDef } from './trips.js';
import { VIPS, VIP_LEVEL } from './data4.js';

// What grows over an unbuilt spot in each biome.
const WEEDS = {
  meadow: { grass: [0x5e9c3f, 0x6aad4c, 0x78bb55, 0x8cc65e], flower: [0xffffff, 0xf6cd45, 0x9b8bd4] },
  lumina: { grass: [0x7a6fd8, 0x8a7fe0, 0x6a8ae0, 0xa88ae8], flower: [0x9af0ff, 0xf7c8f0, 0xfff0a0], gem: [0x9af0ff, 0xb48cf0] },
  bubble: { grass: [0x3fd0a0, 0x2fb08a, 0xff9ab8, 0x7ad8c0], flower: [0xffffff, 0xff8aa8, 0xffe0f0] },
  crystal: { grass: [0x6fb8a0, 0x8fc8b0, 0x7ab0c8], flower: [0xb48cf0, 0x6fe0e8, 0xf08ad0], gem: [0x22b8b0, 0xb48cf0, 0x6fe0e8] },
};

const _v = new THREE.Vector3();
const d2 = (a, x, z) => (a.x - x) ** 2 + (a.z - z) ** 2;
const E = () => FARM.econ;

export class Game {
  constructor() {
    this.xferT = 0;
    this.spawnT = 0.5;
    this.saveT = 5;
    this.fullHintT = 0;
    this.cashierT = 0;
    this.questTarget = null;
    this.rainT = rand(150, 260) * (1 - 0.2 * NET.perk('rain'));
    this.nearSpawn = 2;
    this.rainLeft = 0;
    this.festT = rand(...FESTIVAL.first);
    this.vipT = rand(80, 150);
    this.tripT = 1;
    this.festLeft = 0;
    G.rainK = 0;
    G.popping = [];
  }

  // ---------- setup ----------
  build() {
    const S = G.S;
    const F = G.F;
    G.cash = new CashPile();
    G.fields[FARM.start.field] = new Field(FARM.start.field, false);
    G.shelves[FARM.start.shelf] = new Shelf(FARM.start.shelf, false);
    G.player = new Player();
    G.clovers = new Clovers();
    G.digs = new DigSpots();
    for (const def of UNLOCKS) if (F.unlocked[def.id]) this.applyUnlock(def, false);
    for (const def of UNLOCKS) if (!F.unlocked[def.id]) this.wildPatch(def);
    // the farm dog goes wherever you go
    if (!G.dog && this.hasDog()) G.dog = new Dog(false);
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

  hasDog() {
    return !!(G.S.farms.hollow && G.S.farms.hollow.unlocked.dog);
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
    } else if (def.kind === 'prod') {
      const pd = PRODUCERS[def.prod];
      if (pd.model === 'pier') return;
      cx = pd.x; cz = pd.z; hw = pd.area[0]; hd = pd.area[1];
    } else if (def.kind === 'decor') {
      const wide = def.wide || def.decor === 'pond' || def.decor === 'rink' || def.decor === 'lanterns';
      cx = def.pad[0]; cz = def.pad[1]; hw = wide ? 3.4 : 2.2; hd = wide ? 2.6 : 2.0;
      if (def.decor === 'boat' || def.decor === 'umbrellas' || def.decor === 'lighthouse') return;
    } else return;
    const [px, pz] = this.padPos(def);
    let n = Math.round(hw * hd * 2.2);
    const weeds = WEEDS[FARM.biome] || WEEDS.meadow;
    for (let i = 0; i < n * 3 && n > 0; i++) {
      const x = cx + rand(-hw, hw), z = cz + rand(-hd, hd);
      if (Math.abs(x - px) < 1.5 && Math.abs(z - pz) < 1.5) continue;
      n--;
      const r = Math.random();
      if (r < 0.55) {
        for (let k = 0; k < 4; k++)
          b.cone(rand(0.07, 0.11), rand(0.5, 0.95), 3, pick(weeds.grass), x + rand(-0.2, 0.2), 0.3, z + rand(-0.2, 0.2), rand(-0.25, 0.25), rand(0, 3), rand(-0.25, 0.25));
      } else if (r < 0.85) {
        if (weeds.gem) b.gem(rand(0.12, 0.2), pick(weeds.gem), x, 0.25, z, 0.6, 2.2, 0.6, rand(0, 3));
        else M.bushGeo(b, x, z, rand(0.6, 1.0));
      } else if (r < 0.93) M.rockGeo(b, x, z, rand(0.5, 0.9));
      else M.flowerGeo(b, x, z, pick(weeds.flower));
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
      if (G.F.unlocked[def.id] || G.pads[def.id]) continue;
      if (!def.req.every((r) => G.F.unlocked[r])) continue;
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
        if (!G.dog) G.dog = new Dog(animate);
        break;
      case 'prod':
        G.prods[def.prod] = new Producer(def.prod, animate);
        break;
      case 'cashier': {
        const crew = FARM.crew;
        const ch = buildCharacter(
          crew === 'alien'
            ? { alien: 2, tip: 0xf6c12d, shirt: 0xf08ad0, pants: 0x3a3f6a, skin: M.ALIEN_SKINS[1], apron: true }
            : crew === 'astro'
              ? { shirt: 0xf3f4f8, pants: 0xdfe3ec, hat: 'astro', hatColor: 0x6c6cf0, skin: M.SKINS[2], hair: M.HAIRS[0], apron: true }
              : { shirt: 0xe76f51, pants: 0x355070, hat: 'cap', hatColor: 0xe76f51, skin: M.SKINS[2], hair: M.HAIRS[0], apron: true },
        );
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
    const F = G.F;
    const def = UNLOCK[id];
    if (F.unlocked[id]) return;
    F.unlocked[id] = true;
    delete F.padPaid[id];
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
    this.addXP(Math.round(8 + (def.cost / E()) * 0.12));
    this.event('unlock', id, 1);
    this.refreshPads();
    if (def.kind === 'shelf') NET.ensureRequests();
    const star = NET.checkStars(FARM.id);
    if (star) {
      setTimeout(() => {
        G.ui.starToast(FARM.name, star);
        G.audio.fanfare();
        G.fx.confetti(_v.set(G.player.pos.x, 2, G.player.pos.z), 70);
      }, 900);
    }
    this.save();
  }

  // ---------- economy ----------
  priceMul() {
    return (1 + 0.08 * (G.F.up.price || 0)) * (1 + 0.04 * NET.perk('fame')) * luckMul() * B.price();
  }
  // Per-product extras: mastery, the season and the evening golden hour.
  productMul(type) {
    return NET.masteryMul(type) * NET.seasonMul(type) * this.goldenHour();
  }
  goldenHour() {
    const t = G.dayT || 0;
    return t > 0.57 && t < 0.67 ? 1.1 : 1;
  }
  charm() {
    let c = 0;
    for (const def of UNLOCKS) if (def.charm && G.F.unlocked[def.id]) c += def.charm;
    return c;
  }
  addXP(n) {
    const S = G.S;
    S.xp += Math.max(1, Math.round(n * B.xp()));
    // one level at a time: extra XP carries over to the next action, so big jumps arrive as a string of level-ups
    const need = xpForLevel(S.level);
    if (S.xp >= need) {
      S.xp -= need;
      S.level++;
      const bonus = Math.round((15 * S.level + 4 * S.level * S.level) * Math.pow(E(), 0.8));
      S.cash += bonus;
      const seeds = S.level % 5 === 0 ? 3 : 1;
      NET.addSeeds(seeds);
      if (S.level % 5 === 0) addBoost(randomBoost());
      G.ui.bumpCash();
      G.ui.levelBanner(S.level, bonus, seeds);
      if (S.level === NET.ORDERS_LEVEL) {
        NET.ensureRequests();
        setTimeout(() => G.ui.toast('The market town sends its first orders · see the Almanac', 'good'), 2800);
      }
      G.ui.refreshHud();
      G.audio.level();
      G.fx.confetti(_v.set(G.player.pos.x, 1.5, G.player.pos.z), 60);
    }
  }
  earn(amount, at, cls = '') {
    G.S.cash += amount;
    G.S.stats.earned += amount;
    G.S.stats.runEarned = (G.S.stats.runEarned || 0) + amount;
    G.F.earned = (G.F.earned || 0) + amount;
    G.ui.bumpCash();
    if (at) G.ui.floatText('+' + fmt(amount), at, cls);
  }
  purchase(c) {
    const price = PRODUCTS[c.type].price;
    const fest = this.festLeft > 0 ? FESTIVAL.pay : 1;
    const amount = Math.max(1, Math.round(c.want * price * this.priceMul() * this.productMul(c.type) * (1 + this.charm() * 0.05) * fest * (c.vip ? 3 : 1)));
    const from = _v.set(c.pos.x, 1.6, c.pos.z).clone();
    G.cash.add(amount, from);
    const S = G.S;
    S.stats.served++;
    const tierBefore = NET.masteryTier(c.type);
    S.stats.sold[c.type] = (S.stats.sold[c.type] || 0) + c.want;
    if (d2(G.player.pos, c.pos.x, c.pos.z) < 200) G.audio.sold();
    this.addXP(Math.max(1, Math.round((amount / E()) * 0.3)));
    this.event('sell', c.type, c.want);
    this.event('serve', null, 1);
    if (c.vip) this.vipDone(c, from);
    const tier = NET.masteryTier(c.type);
    if (tier > tierBefore) {
      NET.addSeeds(2);
      G.ui.toast(`${PRODUCTS[c.type].name} mastery ${tier}! They sell for ${Math.round(tier * 6)}% more`, 'good');
    }
    for (const r of NET.requestSale(c.type, c.want)) {
      this.earn(r.cash, _v.set(G.player.pos.x, 2.4, G.player.pos.z).clone(), 'big');
      NET.addSeeds(r.seeds + B.orderSeeds());
      G.ui.toast(`Order for ${r.who} done! +${fmt(r.cash)} and ${r.seeds + B.orderSeeds()} seeds`, 'good');
      G.audio.fanfare();
      this.event('order', null, 1);
    }
  }
  golden(type, at) {
    const bonus = Math.round(((PRODUCTS[type].price || 4 * E()) * 3 + 4 * E()) * this.priceMul());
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
    this.addXP(Math.round((reward / E()) * 0.25));
    this.event('truck', null, 1);
  }
  buyUpgrade(id) {
    const u = UPGRADES.find((x) => x.id === id);
    const up = u.scope === 'farm' ? G.F.up : G.S.up;
    const l = up[id] || 0;
    if (l >= u.max) return false;
    const cost = upgradeCost(u, l, E());
    if (G.S.cash < cost) return false;
    G.S.cash -= cost;
    up[id] = l + 1;
    G.audio.unlock();
    G.fx.confetti(_v.set(G.player.pos.x, 1.6, G.player.pos.z), 30);
    this.addXP(Math.round(5 + (cost / (u.scope === 'farm' ? E() : 1)) * 0.1));
    this.event('upgrade', id, 1);
    this.save();
    return true;
  }

  // ---------- quests ----------
  questDef(i) {
    if (i < QUESTS.length) return QUESTS[i];
    const S = G.S;
    const Q = G.F.quest;
    if (Q.gen && Q.gen.i === i) return Q.gen;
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
    Q.gen = q;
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
      if (d.kind === 'prod') return `Build the ${n}`;
      return `Build the ${n}`;
    }
    if (q.t === 'truck') return q.n > 1 ? `Fill ${q.n} truck orders` : 'Fill a truck order';
    return '';
  }
  questReward(q) {
    const k = 1 + 0.2 * NET.perk('quester');
    const e = E();
    if (q.t === 'unlock') return Math.round((UNLOCK[q.id].cost * 0.25 + 5 * e) * k);
    if (q.t === 'sell' || q.t === 'stock' || q.t === 'harvest' || q.t === 'make')
      return Math.round((q.n * Math.max(2 * e, PRODUCTS[q.item].price || 3 * e) * (q.t === 'sell' ? 1.2 : 0.8) + 5 * e) * k);
    if (q.t === 'truck') return Math.round((60 * q.n + G.S.level * 15) * e * k);
    if (q.t === 'upgrade') return Math.round(40 * e * k);
    return Math.round(15 * e * k);
  }
  questIcon(q) {
    if (q.t === 'unlock') return padIcon(UNLOCK[q.id]);
    if (q.item) return q.item;
    if (q.t === 'truck') return 'truck';
    if (q.t === 'upgrade') return 'up_cap';
    return 'bill';
  }
  startQuest(fresh = true) {
    const Q = G.F.quest;
    const def = this.questDef(Q.i);
    this.quest = {
      ...def,
      n: def.n || 1,
      text: this.questText(def),
      reward: this.questReward(def),
      icon: this.questIcon(def),
      prog: fresh ? 0 : Q.prog || 0,
      done: false,
    };
    Q.prog = this.quest.prog;
    if (this.quest.t === 'unlock' && G.F.unlocked[this.quest.id]) this.quest.prog = 1;
    G.ui.setQuest(this.quest);
    G.ui.pulseUpgrades(this.quest.t === 'upgrade');
    if (this.quest.prog >= this.quest.n) this.completeQuest();
  }
  event(type, key, amount) {
    taskEvent(type, amount);
    const q = this.quest;
    if (type === 'harvest') G.S.stats.harvested += amount;
    if (type === 'collect' && !q) return;
    if (!q || q.done || q.t !== type) return;
    if (type === 'unlock' && q.id !== key) return;
    if (q.item && q.item !== key) return;
    q.prog += amount;
    G.F.quest.prog = q.prog;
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
    this.addXP(10 + Math.round((q.reward / E()) * 0.2));
    if (G.F.quest.i % 3 === 2) NET.addSeeds(1);
    G.F.quest = { i: G.F.quest.i + 1, prog: 0, gen: null };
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
    for (const k in G.prods) {
      const d = G.prods[k].def;
      if (d.item === type) return { x: d.tableX, z: d.tableZ, h: 1.9 };
    }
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
            if (!this.toldUpgrade && G.F.quest.i > 8) {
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
    for (const k in G.prods) {
      const pr = G.prods[k];
      if (pr.pile.count && !st.full && d2(pos, pr.def.tableX, pr.def.tableZ) < 1.6 * 1.6) {
        const it = pr.pile.take();
        st.add(it.type, it.mesh, it.world);
        G.audio.pop();
        this.xferT = step;
        return;
      }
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
    if (st.count && d2(pos, COMPOST_POS.x, COMPOST_POS.z) < 1.5 * 1.5) {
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
    this.spawnT = Math.max(0.65, 4.2 - 0.45 * n) * (1 - 0.05 * this.charm()) * (1 - 0.08 * NET.perk('crowd')) * rand(0.7, 1.3) * (fest ? 0.45 : 1) * B.crowd();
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
    if (this.spawnVip(shelves)) return;
    const maxWant = Math.min(6, 2 + Math.floor(G.S.level / 3)) + NET.perk('bigbuy');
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
    for (const k in G.prods) G.prods[k].update(dt);
    if (G.truck) G.truck.update(dt);
    for (const k in G.decor) G.decor[k].update(dt);
    for (const h of G.helpers) h.update(dt);
    if (G.dog) G.dog.update(dt);
    G.clovers.update(dt);
    G.digs.update(dt);
    if (G.started) this.updateExtras(dt);
    this.updateFestival(dt);
    this.spawnCustomers(dt);
    for (const c of G.customers) c.update(dt);
    G.customers = G.customers.filter((c) => !c.dead);
    if (G.started) for (const k in G.pads) if (G.pads[k]) G.pads[k].update(dt, G.player);
    this.updateCashier(dt);
    this.updateRain(dt);
    // trophies: look every few seconds for a newly reached tier
    this.trophyT = (this.trophyT || 2) - dt;
    if (this.trophyT <= 0 && G.started) {
      this.trophyT = 3;
      G.ui.checkTrophies();
    }
    updatePops(dt);
    if (this.questWait > 0) {
      this.questWait -= dt;
      if (this.questWait <= 0) this.finishQuest();
    }
    this.updateGuides(dt);
    updateSky(dt);
    updateAmbient(dt);
    updateNature(dt);
    updateWeather(dt, FARM.biome, NET.season().i);
    updateCamera(dt, G.player.pos);
    G.fx.update(dt);
    this.saveT -= dt;
    if (this.saveT <= 0) {
      this.saveT = 6;
      this.save();
    }
  }

  // ---------- 4.0: boosters, daily tasks, expeditions coming home ----------
  updateExtras(dt) {
    this.vipT -= dt;
    for (const id of tickBoosts(dt)) G.ui.toast(`${boostDef(id).name} has worn off`);
    G.ui.updateBoostChips();
    this.taskT = (this.taskT || 0) - dt;
    if (this.taskT <= 0) {
      this.taskT = 20;
      if (ensureTasks()) G.ui.toast('New daily tasks are ready under Today', 'good');
      G.ui.setTasks();
    }
    this.tripT -= dt;
    if (this.tripT <= 0) {
      this.tripT = 2;
      const n = readyCount();
      if (n > (this.tripsBack || 0)) G.ui.toast(n > 1 ? `${n} expeditions are back! Open them under Trips` : 'An expedition is back! Open it under Trips', 'good');
      this.tripsBack = n;
      G.ui.setTrips();
    }
  }

  // ---------- VIP guests: a big order, a big tip and a gift ----------
  spawnVip(shelves) {
    if (this.vipT > 0) return false;
    this.vipT = rand(150, 260);
    const S = G.S;
    const open = shelves.filter((s) => PRODUCTS[s.type].price > 0 && s.queue.length < 3);
    if (S.level < VIP_LEVEL || shelves.length < 3 || !open.length || G.customers.some((c) => c.vip)) return false;
    const sh = open.reduce((a, b) => (b.pile.count > a.pile.count ? b : a));
    const pool = VIPS[FARM.crew === 'alien' ? 'alien' : FARM.crew === 'astro' ? 'astro' : 'valley'];
    const v = pick(pool);
    const want = randi(8, 12) + Math.min(6, Math.floor(S.level / 6));
    G.customers.push(new Customer(sh, want, rand(14, 20), v));
    G.ui.toast(`${v.who} is visiting the ${PRODUCTS[sh.type].name.toLowerCase()} stall! Keep it stocked`, 'good');
    G.audio.star();
    return true;
  }
  vipDone(c, at) {
    const S = G.S;
    S.stats.vips = (S.stats.vips || 0) + 1;
    this.event('vip', null, 1);
    G.fx.confetti(at, 40);
    const r = Math.random();
    let gift;
    if (r < 0.45) {
      const b = randomBoost();
      addBoost(b);
      gift = `a ${boostDef(b).name.toLowerCase()} booster`;
    } else if (r < 0.75) {
      const res = giveCurio(rollCurio(FARM.id));
      announceCurio(res);
      gift = res.fresh ? 'a curio for your museum' : 'a curio (you have one already)';
    } else {
      NET.addSeeds(3);
      gift = '3 valley seeds';
    }
    G.ui.toast(`${c.vip.who} loved it! They paid triple and left ${gift}`, 'good');
    G.audio.fanfare();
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
        this.event('festival', null, 1);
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
        G.clovers.afterRain();
        if (!G.snowy) {
          G.rainbowLeft = 45;
          G.ui.toast('A rainbow! Golden crops are more common for a while', 'good');
        } else G.ui.toast('The snow has settled');
      }
    } else {
      G.rainK = Math.max(0, G.rainK - dt * 0.25);
      this.rainT -= dt;
      if (this.rainT <= 0 && G.started) {
        this.rainT = rand(240, 380) * (1 - 0.2 * NET.perk('rain'));
        this.rainLeft = 40;
        G.ui.toast(G.snowy ? 'A soft snowfall: everything grows faster' : 'A gentle rain: crops grow faster');
      }
    }
    if (G.rainbowLeft > 0) {
      G.rainbowLeft -= dt;
      G.rainbowK = Math.min(1, (G.rainbowK || 0) + dt);
    } else G.rainbowK = Math.max(0, (G.rainbowK || 0) - dt * 0.5);
    this.rain.visible = G.rainK > 0.01 && !G.snowy;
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
    if (this.resetting) return this.resetTo || NET.defaultSave();
    const world = { shelves: {}, convs: {}, prods: {}, nest: 0, hive: 0, pile: 0, stack: [] };
    for (const k in G.shelves) world.shelves[k] = G.shelves[k].pile.count;
    for (const k in G.convs) world.convs[k] = [G.convs[k].in.count, G.convs[k].out.count + (G.convs[k].busy ? 1 : 0)];
    if (G.coop) world.nest = G.coop.nest.count;
    if (G.apiary) world.hive = G.apiary.pile.count;
    for (const k in G.prods) world.prods[k] = G.prods[k].pile.count;
    if (G.cash) world.pile = Math.round(G.cash.amount + (G.dog ? G.dog.carry : 0));
    if (G.player) world.stack = G.player.stack.types();
    G.F.world = world;
    G.F.t = S.t = Date.now();
    return JSON.parse(JSON.stringify(S));
  }
  save() {
    try {
      localStorage.setItem(NET.KEY, JSON.stringify(this.serialize()));
    } catch (e) {}
  }
  restoreWorld() {
    const w = G.F.world;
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
    if (G.apiary) for (let i = 0; i < Math.min(w.hive || 0, G.apiary.pile.cap); i++) G.apiary.pile.add('honey', getItem('honey'), null);
    for (const k in w.prods || {}) {
      const pr = G.prods[k];
      if (pr) for (let i = 0; i < Math.min(w.prods[k], pr.pile.cap); i++) pr.pile.add(pr.def.item, getItem(pr.def.item), null);
    }
    if (w.pile > 0) G.cash.add(w.pile, new THREE.Vector3(CASH_POS.x, 2, CASH_POS.z));
    for (const t of w.stack || []) if (PRODUCTS[t]) G.player.stack.add(t, getItem(t), null);
  }
  // What the farm you are in earned while the game was closed.
  offlineEarnings() {
    const secs = (Date.now() - (G.F.t || Date.now())) / 1000;
    return NET.offlineFor(FARM.id, secs);
  }
  reset() {
    this.resetting = true;
    // a fresh valley, but whatever was bought in the shop stays bought
    const fresh = NET.defaultSave();
    if (G.S.shop) fresh.shop = G.S.shop;
    this.resetTo = fresh;
    try {
      localStorage.setItem(NET.KEY, JSON.stringify(fresh));
    } catch (e) {}
    location.reload();
  }
}
