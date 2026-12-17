// Curios: keepsakes from every corner of the valley and the stars. Sparkling dig spots
// pop up on the farm you are on; expeditions bring more home. Each farm has a set of
// four, and a finished set gives a lasting bonus.
import * as THREE from 'three';
import { G } from './state.js';
import { CURIOS, CURIO_SETS, RARITY, DIG_LEVEL } from './data4.js';
import { refreshBonus, setDone, addBoost, randomBoost } from './bonus.js';
import { free } from './world.js';
import { rand, vmesh, Builder } from './util.js';
import { UNLOCKS, FARM } from './data.js';
import { addSeeds, perk } from './network.js';

const _v = new THREE.Vector3();

export const curioSet = (id) => CURIO_SETS.find((s) => s.id === id);
export const haveCurio = (id) => ((G.S.curios && G.S.curios[id]) || 0) > 0;
export const setCount = (setId) => curioSet(setId).items.filter(([id]) => haveCurio(id)).length;

// A curio from a set, rarer ones less often.
export function rollCurio(setId) {
  const items = curioSet(setId).items;
  let total = 0;
  for (let r = 0; r < items.length; r++) total += RARITY[r].w;
  let x = Math.random() * total;
  for (let r = 0; r < items.length; r++) {
    x -= RARITY[r].w;
    if (x <= 0) return items[r][0];
  }
  return items[0][0];
}

// Adds a curio to the collection. Returns what happened, for toasts and loot lists.
export function giveCurio(id) {
  const S = G.S;
  S.curios = S.curios || {};
  const fresh = !haveCurio(id);
  const set = CURIOS[id].set;
  const before = setDone(set);
  S.curios[id] = (S.curios[id] || 0) + 1;
  if (fresh) refreshBonus();
  const completed = fresh && !before && setDone(set);
  return { id, fresh, completed, set };
}

// Shows the find to the player: a banner for something new, a toast for a duplicate.
export function announceCurio(res) {
  const c = CURIOS[res.id];
  const s = curioSet(res.set);
  if (res.completed) {
    G.ui.findBanner(res.id, `${s.name} complete!`, s.bonus);
    G.audio.fanfare();
  } else if (res.fresh) {
    G.ui.findBanner(res.id, c.name, `${RARITY[c.r].name} · ${setCount(res.set)} of 4 ${s.name.toLowerCase()} · +1% prices`);
    G.audio.star();
  }
}

// Digging gives a curio from this farm's set most of the time; otherwise seeds or a booster.
export function digReward(at) {
  const S = G.S;
  S.stats.digs = (S.stats.digs || 0) + 1;
  const r = Math.random();
  if (r < 0.7) {
    const res = giveCurio(rollCurio(FARM.id));
    if (res.fresh) announceCurio(res);
    else {
      // a duplicate goes to the town museum for a finder's fee
      const fee = Math.round((20 + 6 * S.level) * FARM.econ * G.game.priceMul());
      G.game.earn(fee, at, 'gold');
      let note = `Another ${CURIOS[res.id].name.toLowerCase()}: the museum paid a finder’s fee`;
      if (Math.random() < 0.35) {
        addSeeds(1);
        note += ' and a seed';
      }
      G.ui.toast(note);
      G.ui.adOffer('dig', 'Dig deeper for another find', () => digDeeper(at));
    }
  } else if (r < 0.85) {
    const b = randomBoost();
    addBoost(b);
    G.ui.toast('You dug up a booster! Find it under Boosts', 'good');
  } else {
    addSeeds(2);
    G.ui.toast('You dug up a pouch of 2 valley seeds', 'good');
  }
  G.game.addXP(8);
  G.game.event('dig', null, 1);
}

// A second dig in the same spot, as a video reward: curios still missing from this farm's set
// are three times as likely to turn up.
export function digDeeper(at) {
  const items = curioSet(FARM.id).items;
  const w = items.map(([id], r) => RARITY[r].w * (haveCurio(id) ? 1 : 3));
  let x = Math.random() * w.reduce((a, b) => a + b, 0);
  let pickId = items[0][0];
  for (let i = 0; i < items.length; i++) {
    x -= w[i];
    if (x <= 0) {
      pickId = items[i][0];
      break;
    }
  }
  const res = giveCurio(pickId);
  if (res.fresh) announceCurio(res);
  else {
    const fee = Math.round((40 + 12 * G.S.level) * FARM.econ * G.game.priceMul());
    G.game.earn(fee, at.clone ? at.clone().setY(1.4) : G.player.pos.clone().setY(2.2), 'gold');
    G.ui.toast(`Another ${CURIOS[res.id].name.toLowerCase()}: the museum paid double this time`, 'good');
  }
  G.game.addXP(8);
}

// ---------- sparkling dig spots on the current farm ----------
let moundGeo = null;
function mound() {
  if (moundGeo) return moundGeo;
  const b = new Builder();
  b.ball(0.55, 1, 0x8b5a3c, 0, 0, 0, 1, 0.35, 1);
  b.ball(0.32, 0, 0x6f4630, 0.18, 0.1, -0.1, 1, 0.5, 1);
  b.ball(0.2, 0, 0x9c6a48, -0.25, 0.08, 0.2, 1, 0.5, 1);
  // a little cross marks the spot
  b.box(0.5, 0.05, 0.09, 0xffe066, 0, 0.21, 0.02, 0, 0.785, 0);
  b.box(0.5, 0.05, 0.09, 0xffe066, 0, 0.21, 0.02, 0, -0.785, 0);
  moundGeo = b.build();
  return moundGeo;
}

export class DigSpots {
  constructor() {
    this.list = [];
    this.t = rand(35, 60);
    this.avoid = UNLOCKS.filter((d) => d.pad).map((d) => d.pad);
    const cv = document.createElement('canvas');
    cv.width = cv.height = 64;
    const g = cv.getContext('2d');
    const grd = g.createRadialGradient(32, 32, 0, 32, 32, 32);
    grd.addColorStop(0, 'rgba(255,240,170,0.95)');
    grd.addColorStop(0.45, 'rgba(255,210,90,0.4)');
    grd.addColorStop(1, 'rgba(255,200,80,0)');
    g.fillStyle = grd;
    g.fillRect(0, 0, 64, 64);
    this.glowMat = new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(cv), blending: THREE.AdditiveBlending, depthWrite: false, transparent: true });
  }
  spot() {
    const P = G.player.pos;
    for (let i = 0; i < 200; i++) {
      const x = rand(-20, 20), z = rand(-29.5, 3);
      const d = Math.hypot(x - P.x, z - P.z);
      if (d < 5 || d > 24) continue;
      if (!free(x, z, 0.8)) continue;
      if (this.avoid.some(([ax, az]) => Math.hypot(ax - x, az - z) < 2)) continue;
      if (this.list.some((c) => Math.hypot(c.x - x, c.z - z) < 5)) continue;
      if (G.clovers && G.clovers.list.some((c) => Math.hypot(c.x - x, c.z - z) < 2)) continue;
      return [x, z];
    }
    return null;
  }
  spawn() {
    if (this.list.length >= 2) return false;
    const at = this.spot();
    if (!at) return false;
    const [x, z] = at;
    const group = new THREE.Group();
    group.position.set(x, 0, z);
    const m = vmesh(mound(), true, true);
    m.position.y = 0.04;
    group.add(m);
    const glow = new THREE.Sprite(this.glowMat);
    glow.scale.set(1.9, 1.9, 1);
    glow.position.y = 0.5;
    group.add(glow);
    group.scale.setScalar(0.001);
    G.scene.add(group);
    this.list.push({ x, z, group, glow, t: rand(0, 6), grow: 0, sparkT: rand(0.2, 0.8) });
    if (!G.S.digSeen) {
      G.S.digSeen = true;
      G.ui.toast('Something sparkles in the ground. Walk over it to dig!', 'good');
    }
    return true;
  }
  dig(c) {
    this.list.splice(this.list.indexOf(c), 1);
    const at = _v.set(c.x, 1.0, c.z).clone();
    G.fx.puff(at.clone().setY(0.4), 6, 0.5, 0xa77a55);
    G.fx.burst(at, [0xffe066, 0xffd23f, 0xffffff, 0xb48cf0], 20, 2.8, 5, 0.1, 1.1, 7);
    G.audio.lucky();
    G.scene.remove(c.group);
    digReward(at);
  }
  update(dt) {
    if (!G.started) return;
    if (G.S.level >= DIG_LEVEL) {
      this.t -= dt;
      if (this.t <= 0) {
        this.t = rand(85, 140) * (1 - 0.1 * perk('fortune'));
        this.spawn();
      }
    }
    const P = G.player.pos;
    for (let i = this.list.length - 1; i >= 0; i--) {
      const c = this.list[i];
      c.t += dt;
      if (c.grow < 1) {
        c.grow = Math.min(1, c.grow + dt / 0.6);
        const k = c.grow;
        c.group.scale.setScalar(Math.max(0.001, 1 + 2.70158 * (k - 1) ** 3 + 1.70158 * (k - 1) ** 2));
      }
      const s = 1.7 + Math.sin(c.t * 3) * 0.25;
      c.glow.scale.set(s, s, 1);
      c.sparkT -= dt;
      if (c.sparkT <= 0) {
        c.sparkT = rand(0.5, 1.1);
        G.fx.burst(_v.set(c.x + rand(-0.3, 0.3), 0.5, c.z + rand(-0.3, 0.3)), [0xfff3a6, 0xffffff, 0xffd23f], 3, 0.9, 2.4, 0.06, 0.8, 2);
      }
      if (c.grow >= 1 && Math.hypot(P.x - c.x, P.z - c.z) < 0.95) this.dig(c);
    }
  }
  nearest(x, z, maxD) {
    let best = null, bd = maxD;
    for (const c of this.list) {
      const d = Math.hypot(c.x - x, c.z - z);
      if (d < bd) {
        bd = d;
        best = c;
      }
    }
    return best;
  }
}
