// Every 4.0 multiplier in one place: active boosters, finished curio sets, curios found,
// golden acorns and heirlooms. Game code multiplies these into its own formulas.
import { G } from './state.js';
import { BOOSTS, BOOST_MAX_SECS, CURIO_SETS, ACORN_BONUS } from './data4.js';
import { pick } from './util.js';

export const heir = (id) => (G.S && G.S.heirs && G.S.heirs[id]) || 0;
export const boostLeft = (id) => (G.S && G.S.boostLeft && G.S.boostLeft[id]) || 0;
export const boostOn = (id) => boostLeft(id) > 0;

// Curio state changes rarely, so the derived numbers are cached and refreshed on change.
const C = { unique: 0, sets: {} };
export function refreshBonus() {
  const have = (G.S && G.S.curios) || {};
  C.unique = Object.keys(have).filter((k) => have[k] > 0).length;
  C.sets = {};
  for (const s of CURIO_SETS) C.sets[s.id] = s.items.every(([id]) => have[id] > 0);
}
export const setDone = (id) => !!C.sets[id];
export const uniqueCurios = () => C.unique;
const pw = (b, n) => (n ? Math.pow(b, n) : 1);

export const B = {
  // time factors (smaller is faster)
  grow: () => (boostOn('grow') ? 0.5 : 1) * (C.sets.hollow ? 0.95 : 1) * pw(0.94, heir('soil')),
  station: () => (boostOn('grow') ? 0.5 : 1) * pw(0.92, heir('recipes')),
  crowd: () => (boostOn('crowd') ? 0.5 : 1) * (C.sets.bubble ? 0.92 : 1) * pw(0.94, heir('famous')),
  // price factors: `priceBase` is what idle savings use, `price` adds the live Sale fever booster
  priceBase: () => (1 + 0.1 * heir('renown')) * (1 + ACORN_BONUS * ((G.S && G.S.acornsEarned) || 0)) * (1 + 0.01 * C.unique) * (C.sets.crystal ? 1.1 : 1),
  price: () => B.priceBase() * (boostOn('price') ? 1.5 : 1),
  golden: () => (boostOn('gold') ? 4 : 1) * (C.sets.lumina ? 1.3 : 1) * (1 + 0.25 * heir('roots')),
  walk: () => (boostOn('rush') ? 1.5 : 1),
  helperBase: () => (C.sets.ridge ? 1.08 : 1) * (1 + 0.08 * heir('crew')),
  helper: () => B.helperBase() * (boostOn('rush') ? 1.5 : 1),
  helperCarry: () => heir('crew'),
  truck: () => (C.sets.bay ? 1.15 : 1),
  idle: () => (C.sets.station ? 1.2 : 1) * (1 + 0.2 * heir('owls')),
  cost: () => pw(0.92, heir('deeds')),
  xp: () => 1 + 0.15 * heir('wise'),
  orderSeeds: () => (C.sets.grove ? 1 : 0),
};

// ---------- boosters ----------
export const boostDef = (id) => BOOSTS.find((b) => b.id === id);
export const boostCount = () => BOOSTS.reduce((a, b) => a + ((G.S.boosts && G.S.boosts[b.id]) || 0), 0);
export function addBoost(id, n = 1) {
  const S = G.S;
  S.boosts = S.boosts || {};
  S.boosts[id] = (S.boosts[id] || 0) + n;
  if (G.ui && G.ui.setBoosts) G.ui.setBoosts(true);
}
export const randomBoost = () => pick(BOOSTS).id;
export function useBoost(id) {
  const S = G.S;
  const def = boostDef(id);
  if (!def || !(S.boosts && S.boosts[id] > 0)) return false;
  if (boostLeft(id) >= BOOST_MAX_SECS - 1) return false;
  S.boosts[id]--;
  S.boostLeft = S.boostLeft || {};
  S.boostLeft[id] = Math.min(BOOST_MAX_SECS, boostLeft(id) + def.secs);
  S.stats.boosts = (S.stats.boosts || 0) + 1;
  return true;
}
// Counts boosters down while you play. Returns the ids that just ran out.
export function tickBoosts(dt) {
  const L = G.S.boostLeft;
  if (!L) return [];
  const ended = [];
  for (const id in L) {
    L[id] -= dt;
    if (L[id] <= 0) {
      delete L[id];
      ended.push(id);
    }
  }
  return ended;
}
