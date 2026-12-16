// The valley network: per-farm records, stars, idle savings, valley seeds and perks,
// product mastery, seasons, valley requests and the daily gift. Also owns the save format.
import { G } from './state.js';
import { FARM_DEFS, FARM_ORDER, PLANETS, PRODUCTS, PERKS, perkCost, MASTERY, SEASONS, SEASON_LEN, LUCK, TROPHIES, TROPHY_SEEDS } from './data.js';
import { rand, randi, pick } from './util.js';
import { B, uniqueCurios } from './bonus.js';

export const KEY = 'cloverHollow.save.v1';
// Whether this browser keeps the save between visits. Each browser has its own save, so every
// friend who opens the game gets their own farm. Some in-app file viewers block storage.
export function canSave() {
  try {
    const k = KEY + '.probe';
    localStorage.setItem(k, '1');
    localStorage.removeItem(k);
    return true;
  } catch (e) {
    return false;
  }
}

export function newFarmRecord(owned = false) {
  return { owned, unlocked: {}, padPaid: {}, up: {}, quest: { i: 0, prog: 0, gen: null }, world: null, truck: null, t: Date.now(), bank: 0, earned: 0 };
}

export function defaultSave() {
  return {
    v: 2,
    cash: 0,
    xp: 0,
    level: 1,
    seeds: 0,
    farm: 'hollow',
    farms: { hollow: newFarmRecord(true) },
    up: {},
    perks: {},
    stats: { earned: 0, runEarned: 0, served: 0, harvested: 0, trucks: 0, sold: {}, play: 0, festivals: 0, requests: 0, seeds: 0, trips: 0, tasks: 0, vips: 0, boosts: 0, digs: 0 },
    requests: [],
    trophies: {},
    trophyNote: {},
    // 4.0: boosters, curios, expeditions, daily tasks and the Grand Harvest
    boosts: {},
    boostLeft: {},
    curios: {},
    trips: { slots: [] },
    tasks: null,
    acorns: 0,
    acornsEarned: 0,
    harvests: 0,
    heirs: {},
    daily: { day: '', streak: 0 },
    settings: { music: true, sfx: true },
    t: Date.now(),
    seen: false,
  };
}

// Version 1 saves held a single farm; it becomes Clover Hollow.
export function migrate(s) {
  if (!s || typeof s !== 'object') return defaultSave();
  if (s.v === 2) {
    const d = defaultSave();
    const out = Object.assign(d, s);
    out.stats = Object.assign(defaultSave().stats, s.stats || {});
    // a save from before 4.0: everything earned so far counts toward the first Grand Harvest
    if (!s.stats || s.stats.runEarned === undefined) out.stats.runEarned = out.stats.earned || 0;
    if (!out.trips || !Array.isArray(out.trips.slots)) out.trips = { slots: [] };
    for (const id in out.farms) out.farms[id] = Object.assign(newFarmRecord(), out.farms[id]);
    if (!FARM_DEFS[out.farm] || !out.farms[out.farm] || !out.farms[out.farm].owned) out.farm = 'hollow';
    return out;
  }
  if (s.v !== 1) return defaultSave();
  const up = s.up || {};
  const out = defaultSave();
  Object.assign(out, {
    cash: s.cash || 0,
    xp: s.xp || 0,
    level: s.level || 1,
    clovers: s.clovers || 0,
    cloverSeen: !!s.cloverSeen,
    settings: s.settings || out.settings,
    seen: !!s.seen,
    t: s.t || Date.now(),
  });
  out.stats = Object.assign(out.stats, s.stats || {});
  out.up = { cap: up.cap || 0, speed: up.speed || 0 };
  out.farms.hollow = Object.assign(newFarmRecord(true), {
    unlocked: s.unlocked || {},
    padPaid: s.padPaid || {},
    up: { grow: up.grow || 0, price: up.price || 0, shelf: up.shelf || 0, helper: up.helper || 0 },
    quest: s.quest || { i: 0, prog: 0, gen: null },
    world: s.world || null,
    truck: s.truck || null,
    t: s.t || Date.now(),
  });
  out.migrated = true;
  return out;
}

export function loadSave(hot) {
  if (hot && (hot.v === 1 || hot.v === 2)) return migrate(hot);
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) return migrate(JSON.parse(raw));
  } catch (e) {}
  return defaultSave();
}

// what a farm costs to buy, after Land deeds
export const farmCost = (id) => Math.round(FARM_DEFS[id].cost * B.cost());
export const farmRec = (id) => G.S.farms[id] || (G.S.farms[id] = newFarmRecord());
export const owned = (id) => !!(G.S.farms[id] && G.S.farms[id].owned);
export const perk = (id) => (G.S && G.S.perks && G.S.perks[id]) || 0;

// ---------- stars: shops open, helpers hired, everything built ----------
export function starParts(id) {
  const def = FARM_DEFS[id];
  const rec = G.S.farms[id];
  if (!rec || !rec.owned) return [false, false, false];
  const u = rec.unlocked;
  const all = (f) => def.unlocks.filter(f).every((d) => u[d.id]);
  return [all((d) => d.kind === 'shelf'), all((d) => d.kind === 'helper' || d.kind === 'cashier'), all(() => true)];
}
export const stars = (id) => starParts(id).filter(Boolean).length;
export const totalStars = () => FARM_ORDER.reduce((a, id) => a + stars(id), 0);
export function progress(id) {
  const def = FARM_DEFS[id];
  const rec = G.S.farms[id];
  if (!rec) return 0;
  return def.unlocks.filter((d) => rec.unlocked[d.id]).length / def.unlocks.length;
}
// Call after unlocking: rewards newly earned stars with seeds.
export function checkStars(id) {
  const S = G.S;
  S.starSeen = S.starSeen || {};
  const n = stars(id);
  const was = S.starSeen[id] || 0;
  if (n > was) {
    S.starSeen[id] = n;
    addSeeds(5 * (n - was));
    return n;
  }
  return 0;
}

// ---------- idle savings for farms you are not standing in ----------
const luckMul = () => 1 + LUCK.bonus * Math.min(LUCK.max, Math.floor((G.S.clovers || 0) / LUCK.step));
export function idleRate(id) {
  const def = FARM_DEFS[id];
  const rec = G.S.farms[id];
  if (!rec || !rec.owned) return 0;
  const cap = 4 + (rec.up.helper || 0);
  let rate = 0;
  for (const d of def.unlocks) {
    if (d.kind !== 'helper' || !rec.unlocked[d.id]) continue;
    const last = d.route[d.route.length - 1][1].split(':')[1];
    const cl = (rec.crew && rec.crew[d.id] && rec.crew[d.id].lvl) || 1;
    rate += ((PRODUCTS[last] ? PRODUCTS[last].price * masteryMul(last) : 5 * def.econ) * (cap + B.helperCarry()) * (1 + 0.05 * (cl - 1))) / 18;
  }
  if (rec.unlocked.cashier) rate *= 1.15;
  return rate * (1 + 0.08 * (rec.up.price || 0)) * (1 + 0.04 * perk('fame')) * luckMul() * 0.2 * (1 + 0.15 * perk('idle')) * B.idle() * B.priceBase() * (FARM_DEFS[id].space ? 1 + 0.25 * perk('warp') : 1);
}
export const idleCapSecs = () => 3600 * (2 + perk('pockets'));
// Bring a farm's savings up to date. The farm you are in earns live instead.
export function settle(id, now = Date.now()) {
  const rec = G.S.farms[id];
  if (!rec || !rec.owned) return 0;
  const secs = Math.max(0, (now - (rec.t || now)) / 1000);
  rec.t = now;
  if (id === G.S.farm && G.started) return rec.bank || 0;
  const r = idleRate(id);
  rec.bank = Math.min(r * idleCapSecs(), (rec.bank || 0) + r * secs);
  return rec.bank;
}
export function settleAll() {
  const now = Date.now();
  for (const id of FARM_ORDER) if (owned(id) && id !== G.S.farm) settle(id, now);
}
// Savings of the farm you are in, after time away from the game.
export function offlineFor(id, secs) {
  if (secs < 90) return 0;
  return Math.round(idleRate(id) * Math.min(secs, idleCapSecs()));
}

// ---------- valley seeds and perks ----------
export function addSeeds(n) {
  if (!n) return;
  G.S.seeds = (G.S.seeds || 0) + n;
  G.S.stats.seeds = (G.S.stats.seeds || 0) + n;
  if (G.ui) G.ui.setSeeds(true);
}
export function buyPerk(id) {
  const p = PERKS.find((x) => x.id === id);
  const l = perk(id);
  if (!p || l >= p.max) return false;
  const cost = perkCost(p, l);
  if ((G.S.seeds || 0) < cost) return false;
  G.S.seeds -= cost;
  G.S.perks[id] = l + 1;
  if (G.ui) G.ui.setSeeds();
  return true;
}

// ---------- product mastery ----------
export function masteryTier(type) {
  const n = (G.S.stats.sold && G.S.stats.sold[type]) || 0;
  let t = 0;
  for (const s of MASTERY.steps) if (n >= s) t++;
  return t;
}
export const masteryMul = (type) => 1 + MASTERY.bonus * masteryTier(type);
export function masteryNext(type) {
  const n = (G.S.stats.sold && G.S.stats.sold[type]) || 0;
  const t = masteryTier(type);
  const lo = t ? MASTERY.steps[t - 1] : 0;
  const hi = MASTERY.steps[t];
  return { n, tier: t, max: MASTERY.steps.length, prog: hi ? (n - lo) / (hi - lo) : 1, next: hi || null };
}

// ---------- seasons (one turn of the year every SEASON_LEN * 4 seconds of play) ----------
export function season() {
  const p = (G.S && G.S.stats.play) || 0;
  const i = Math.floor(p / SEASON_LEN) % 4;
  return { i, k: (p % SEASON_LEN) / SEASON_LEN, ...SEASONS[i] };
}
export const seasonMul = (type) => (PRODUCTS[type] && PRODUCTS[type].season === season().i ? 1 + SEASONS[season().i].bonus : 1);
export const inSeason = () => Object.keys(PRODUCTS).filter((t) => PRODUCTS[t].season === season().i && PRODUCTS[t].price > 0);

// ---------- valley requests: buyers in town want goods from your farms ----------
function sellables(id) {
  const def = FARM_DEFS[id];
  const rec = G.S.farms[id];
  const out = [def.start.shelf];
  for (const d of def.unlocks) if (d.kind === 'shelf' && rec.unlocked[d.id]) out.push(d.type);
  return out;
}
function requestPool() {
  // goods from your two newest farms come up most, so orders keep pace with you
  const farms = FARM_ORDER.filter(owned);
  const pool = [];
  farms.forEach((id, i) => {
    const w = i >= farms.length - 2 ? 3 : 1;
    for (const t of sellables(id)) for (let k = 0; k < w; k++) pool.push(t);
  });
  return pool;
}
function makeRequest(want) {
  const S = G.S;
  // each order wants goods from one farm: often the one you are on, usually one of your newest
  const farms = FARM_ORDER.filter((id) => owned(id) && sellables(id).length);
  if (!farms.length) return null;
  const r = Math.random();
  const home = want && farms.includes(want) ? want : r < 0.45 && farms.includes(S.farm) ? S.farm : r < 0.8 ? pick(farms.slice(-2)) : pick(farms);
  const pool = sellables(home);
  const taken = new Set(S.requests.flatMap((q) => q.items.map((i) => i.type)));
  let cands = pool.filter((t) => !taken.has(t));
  if (cands.length < 1) cands = pool;
  const items = [];
  const kinds = new Set(cands).size;
  const k = Math.min(kinds, kinds > 3 && Math.random() < 0.5 ? 3 : 2);
  for (let i = 0; i < k; i++) {
    const t = pick(cands);
    cands = cands.filter((x) => x !== t);
    items.push({ type: t, n: randi(8, 16) + Math.min(24, Math.floor(S.level / 2)), have: 0 });
  }
  // goods from older farms are still worth the trip: each counts at least half the newest farm's going rate
  const floor = 2.5 * FARM_DEFS[FARM_ORDER.filter(owned).pop()].econ;
  let cash = 0;
  for (const it of items) cash += Math.max(PRODUCTS[it.type].price, floor) * it.n * 1.25;
  const buyers = ['the bakery in town', 'the village school', 'the harbour inn', 'the mountain lodge', 'the autumn fair', 'the town mayor', 'a wedding party', 'the train station café', 'the library picnic', 'the lighthouse keeper'];
  if (owned('station')) buyers.push('the space port café', 'the mission control crew');
  if (PLANETS.some(owned)) buyers.push('an alien wedding', 'the Lumina moon base', 'a band of space tourists');
  return { id: Math.random().toString(36).slice(2, 8), who: pick(buyers), items, cash: Math.round(cash), seeds: 1 + items.length };
}
export const ORDERS_LEVEL = 5;
export function ensureRequests() {
  const S = G.S;
  S.requests = (S.requests || []).filter((r) => r.items.every((i) => PRODUCTS[i.type]));
  if (S.level < ORDERS_LEVEL) return;
  const kinds = new Set(requestPool()).size;
  const want = kinds >= 4 ? 3 : kinds >= 2 ? 2 : 1;
  while (S.requests.length < want) {
    const r = makeRequest();
    if (!r) break;
    S.requests.push(r);
  }
}
// On arriving at a farm: if no open order wants anything sold here, swap the least-started order for one that does.
export function freshenRequests() {
  const S = G.S;
  if (S.level < ORDERS_LEVEL || !(S.requests || []).length) return;
  const here = new Set(sellables(S.farm));
  if (S.requests.some((r) => r.items.some((i) => here.has(i.type) && i.have < i.n))) return;
  const prog = (r) => r.items.reduce((a, i) => a + i.have / i.n, 0) / r.items.length;
  const worst = S.requests.reduce((a, r) => (prog(r) < prog(a) ? r : a));
  if (prog(worst) > 0.5) return;
  const fresh = makeRequest(S.farm);
  if (fresh) S.requests[S.requests.indexOf(worst)] = fresh;
}
// Returns the requests completed by this sale.
export function requestSale(type, n) {
  const S = G.S;
  const done = [];
  for (const r of S.requests || []) {
    let hit = false;
    for (const it of r.items) {
      if (it.type === type && it.have < it.n) {
        it.have = Math.min(it.n, it.have + n);
        hit = true;
      }
    }
    if (hit && r.items.every((i) => i.have >= i.n)) done.push(r);
  }
  for (const r of done) {
    S.requests.splice(S.requests.indexOf(r), 1);
    S.stats.requests = (S.stats.requests || 0) + 1;
  }
  if (done.length) ensureRequests();
  return done;
}

// ---------- daily gift ----------
const dayKey = (d) => `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
export function claimDaily() {
  const S = G.S;
  const now = new Date();
  const today = dayKey(now);
  if (S.daily.day === today) return null;
  const y = new Date(now);
  y.setDate(y.getDate() - 1);
  const streak = S.daily.day === dayKey(y) ? S.daily.streak + 1 : 1;
  S.daily = { day: today, streak };
  const rich = FARM_ORDER.filter(owned).map((id) => FARM_DEFS[id].econ).reduce((a, b) => Math.max(a, b), 1);
  const seeds = 2 + Math.min(streak, 6);
  const cash = Math.round((30 + 10 * S.level) * rich * (1 + Math.min(streak, 7) * 0.1));
  return { streak, seeds, cash };
}

export { rand };

// ---------- trophies ----------
export function trophyValue(id) {
  const S = G.S, st = S.stats;
  switch (id) {
    case 'stars':
      return totalStars();
    case 'farms':
      return FARM_ORDER.filter(owned).length;
    case 'planets':
      return PLANETS.filter(owned).length;
    case 'mastery':
      return Object.keys(st.sold || {}).reduce((a, t) => a + masteryTier(t), 0);
    case 'clovers':
      return S.clovers || 0;
    case 'level':
      return S.level || 1;
    case 'curios':
      return uniqueCurios();
    case 'legacy':
      return S.harvests || 0;
    default:
      return st[id] || 0;
  }
}
// tiers reached, tiers already claimed, and the next goal
export function trophy(t) {
  const v = trophyValue(t.id);
  let reached = 0;
  for (const g of t.tiers) if (v >= g) reached++;
  const claimed = Math.min((G.S.trophies && G.S.trophies[t.id]) || 0, reached);
  return { v, reached, claimed, next: t.tiers[claimed], done: claimed >= t.tiers.length };
}
export const trophiesReady = () => TROPHIES.filter((t) => { const s = trophy(t); return s.reached > s.claimed; });
export function claimTrophy(id) {
  const t = TROPHIES.find((x) => x.id === id);
  const s = t && trophy(t);
  if (!s || s.reached <= s.claimed) return 0;
  const seeds = TROPHY_SEEDS[s.claimed];
  G.S.trophies[id] = s.claimed + 1;
  addSeeds(seeds);
  return seeds;
}
