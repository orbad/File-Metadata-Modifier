// The Grand Harvest: celebrate everything grown, hand the farms back to the wild and start
// the valley again with golden acorns. Acorns raise prices for good and buy heirlooms.
import { G } from './state.js';
import { HEIRLOOMS, heirCost, acornsFor, HARVEST_REQ } from './data4.js';
import { defaultSave, owned, KEY } from './network.js';
import { heir } from './bonus.js';
import { owns } from './store.js';

export const acornPreview = () => acornsFor((G.S.stats && G.S.stats.runEarned) || 0, heir('hoard'), owns('harvest_charm') ? 1.25 : 1);
export const harvestOpen = () => owned(HARVEST_REQ) || (G.S.harvests || 0) > 0;
export const canHarvest = () => harvestOpen() && acornPreview() >= 5;

export function buyHeir(id) {
  const h = HEIRLOOMS.find((x) => x.id === id);
  const l = heir(id);
  if (!h || l >= h.max) return false;
  const cost = heirCost(h, l);
  if ((G.S.acorns || 0) < cost) return false;
  G.S.acorns -= cost;
  G.S.heirs[id] = l + 1;
  return true;
}

// What you keep: who you are and what you have collected. What goes: the farms and their money.
const KEEP = ['level', 'xp', 'seeds', 'perks', 'stats', 'trophies', 'trophyNote', 'daily', 'settings', 'seen', 'seen3', 'clovers', 'cloverSeen', 'digSeen', 'curios', 'boosts', 'boostLeft', 'trips', 'tasks', 'acorns', 'acornsEarned', 'harvests', 'heirs', 'seen4', 'tripSeen', 'shop'];

export function grandHarvestSave() {
  const S = G.S;
  const n = acornPreview();
  const out = defaultSave();
  for (const k of KEEP) if (S[k] !== undefined) out[k] = JSON.parse(JSON.stringify(S[k]));
  out.acorns = (S.acorns || 0) + n;
  out.acornsEarned = (S.acornsEarned || 0) + n;
  out.harvests = (S.harvests || 0) + 1;
  out.stats.runEarned = 0;
  out.cash = [0, 1e3, 1e4, 1e5][heir('nest')] || 0;
  const t = heir('tools');
  out.up = { cap: 3 * t, speed: 2 * t };
  out.harvestNote = { acorns: n, n: out.harvests };
  out.t = Date.now();
  return out;
}

export function grandHarvest() {
  if (!canHarvest()) return false;
  const save = grandHarvestSave();
  G.game.resetTo = save;
  G.game.resetting = true;
  try {
    localStorage.setItem(KEY, JSON.stringify(save));
  } catch (e) {}
  setTimeout(() => location.reload(), 50);
  return true;
}
