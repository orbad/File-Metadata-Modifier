// Lucky four-leaf clovers sprout now and then in the grass. Walking over one pays a little,
// and every few found make the whole market luckier (a permanent price bonus).
import * as THREE from 'three';
import { G } from './state.js';
import { cloverGeo } from './models.js';
import { vmesh, rand, clamp, fmt } from './util.js';
import { free } from './world.js';
import { LUCK, UNLOCKS, FARM } from './data.js';
import { perk } from './network.js';

const _v = new THREE.Vector3();
const MAX = 3;

export const luckTier = () => Math.min(LUCK.max, Math.floor((G.S.clovers || 0) / LUCK.step));
export const luckMul = () => 1 + LUCK.bonus * luckTier();

export class Clovers {
  constructor() {
    this.list = [];
    this.t = rand(28, 45);
    this.geo = cloverGeo();
    const cv = document.createElement('canvas');
    cv.width = cv.height = 64;
    const g = cv.getContext('2d');
    const grd = g.createRadialGradient(32, 32, 0, 32, 32, 32);
    grd.addColorStop(0, 'rgba(255,250,190,0.95)');
    grd.addColorStop(0.4, 'rgba(210,255,160,0.45)');
    grd.addColorStop(1, 'rgba(200,255,150,0)');
    g.fillStyle = grd;
    g.fillRect(0, 0, 64, 64);
    this.glowMat = new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(cv), blending: THREE.AdditiveBlending, depthWrite: false, transparent: true });
    this.avoid = UNLOCKS.filter((d) => d.pad).map((d) => d.pad);
  }

  spot() {
    const P = G.player.pos;
    for (let i = 0; i < 200; i++) {
      const x = rand(-20.5, 20.5), z = rand(-30.5, 3.5);
      const d = Math.hypot(x - P.x, z - P.z);
      if (d < 4 || d > 24) continue;
      if (!free(x, z, 0.6)) continue;
      if (this.avoid.some(([ax, az]) => Math.hypot(ax - x, az - z) < 1.8)) continue;
      if (this.list.some((c) => Math.hypot(c.x - x, c.z - z) < 4)) continue;
      return [x, z];
    }
    return null;
  }

  spawn() {
    if (this.list.length >= MAX) return false;
    const at = this.spot();
    if (!at) return false;
    const [x, z] = at;
    const group = new THREE.Group();
    group.position.set(x, 0, z);
    const leaf = vmesh(this.geo, true, false);
    leaf.position.y = 0.5;
    leaf.rotation.x = 0.5;
    leaf.scale.setScalar(1.35);
    group.add(leaf);
    const glow = new THREE.Sprite(this.glowMat);
    glow.scale.set(1.5, 1.5, 1);
    glow.position.y = 0.45;
    group.add(glow);
    group.scale.setScalar(0.001);
    G.scene.add(group);
    this.list.push({ x, z, group, leaf, t: rand(0, 6), grow: 0, sparkT: rand(0.3, 1) });
    if (!G.S.cloverSeen) {
      G.S.cloverSeen = true;
      G.ui.toast('A lucky clover sprouted somewhere. Can you find it?', 'good');
      G.ui.setLuck(true);
    }
    return true;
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

  // After rain, a few clovers sprout at once.
  afterRain() {
    let n = 0;
    while (n < 2 && this.spawn()) n++;
    if (n) G.ui.toast('The rain woke up some lucky clovers', 'good');
  }

  collect(c) {
    c.gone = true;
    this.list.splice(this.list.indexOf(c), 1);
    const S = G.S;
    const tierBefore = luckTier();
    S.clovers = (S.clovers || 0) + 1;
    const reward = Math.round((12 + 5 * S.level) * FARM.econ * G.game.priceMul() * (1 + 0.25 * perk('fortune')));
    const at = _v.set(c.x, 1.2, c.z).clone();
    G.fx.fly(c.group, c.group.position.clone().setY(0.4), () => _v.set(G.player.pos.x, 1.6, G.player.pos.z), 0.45, 1.4, (m) => {
      G.scene.remove(m);
    }, true, 8);
    G.fx.burst(at, [0x55c45a, 0x8be07a, 0xfff3a6, 0xffffff], 18, 2.6, 4.5, 0.1, 1.1, 6);
    G.audio.lucky();
    G.game.earn(reward, at, 'gold');
    G.game.addXP(6);
    G.game.event('clover', null, 1);
    const tier = luckTier();
    if (tier > tierBefore) {
      G.ui.toast(`Lucky charm ${tier}! Everything sells for ${Math.round(LUCK.bonus * tier * 100)}% more`, 'good');
      G.fx.confetti(at, 40);
    }
    G.ui.setLuck(true, true);
  }

  update(dt) {
    if (!G.started) return;
    this.t -= dt;
    if (this.t <= 0) {
      this.t = rand(40, 75) * (1 - 0.15 * perk('fortune'));
      this.spawn();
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
      c.leaf.rotation.y += dt * 1.4;
      c.leaf.position.y = 0.5 + Math.sin(c.t * 2.4) * 0.08;
      c.sparkT -= dt;
      if (c.sparkT <= 0) {
        c.sparkT = rand(0.7, 1.4);
        G.fx.burst(_v.set(c.x, 0.7, c.z), [0xfff3a6, 0xffffff], 2, 0.6, 1.6, 0.05, 0.7, 1);
      }
      if (c.grow >= 1 && Math.hypot(P.x - c.x, P.z - c.z) < 0.9) this.collect(c);
    }
  }
}

export function luckSummary() {
  const n = G.S.clovers || 0;
  const tier = luckTier();
  const next = tier >= LUCK.max ? null : (tier + 1) * LUCK.step - n;
  return { n, tier, bonus: Math.round(LUCK.bonus * tier * 100), next, prog: tier >= LUCK.max ? 1 : clamp((n % LUCK.step) / LUCK.step, 0, 1) };
}
export { fmt };
