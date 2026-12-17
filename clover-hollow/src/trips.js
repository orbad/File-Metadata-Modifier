// Expeditions: send a vessel on a real-time trip. It keeps going while the game is
// closed and comes home with curios, boosters, seeds and a little cash.
import { G } from './state.js';
import { owns } from './store.js';
import { TRIPS, TRIP_LEVEL, VESSELS } from './data4.js';
import { FARM_DEFS, rocketBuilt } from './data.js';
import { owned, addSeeds } from './network.js';
import { heir, addBoost, randomBoost } from './bonus.js';
import { rollCurio, giveCurio } from './curios.js';
import { rand, randi } from './util.js';

export const tripsUnlocked = () => (G.S.level || 1) >= TRIP_LEVEL;
// One balloon to start; a sailboat with Saltwind Bay; a shuttle once the rocket flies.
export const slotCount = () => (owns('extra_balloon') ? 1 : 0) + 1 + (owned('bay') ? 1 : 0) + (rocketBuilt(G.S) ? 1 : 0) + heir('explorer');
export const vesselName = (i) => VESSELS[Math.min(i, VESSELS.length - 1)];
export const tripDef = (id) => TRIPS.find((t) => t.id === id);
export const tripOpen = (t) => owned(t.gate) && (t.gate !== 'station' || rocketBuilt(G.S));
export const tripCost = (t) => Math.round(t.mins * 40 * FARM_DEFS[t.gate].econ);
export const tripMins = (t) => t.mins * Math.pow(0.9, heir('explorer'));

function slots() {
  const T = G.S.trips || (G.S.trips = { slots: [] });
  const n = slotCount();
  while (T.slots.length < n) T.slots.push(null);
  return T.slots;
}
export const tripSlots = () => slots().slice(0, slotCount());
export const freeSlot = () => tripSlots().findIndex((s) => !s);
export const tripReady = (s) => !!s && Date.now() >= s.end;
export const readyCount = () => tripSlots().filter(tripReady).length;
export const busyCount = () => tripSlots().filter((s) => s && !tripReady(s)).length;

export function sendTrip(id) {
  const t = tripDef(id);
  const i = freeSlot();
  if (!t || i < 0 || !tripOpen(t)) return false;
  const cost = tripCost(t);
  if (G.S.cash < cost) return false;
  G.S.cash -= cost;
  const now = Date.now();
  slots()[i] = { id, start: now, end: now + tripMins(t) * 60000, cost };
  G.S.stats.trips = (G.S.stats.trips || 0) + 1;
  G.game.event('trip', id, 1);
  G.game.save();
  return true;
}

// A video reward: trips of an hour or less come home at once, longer ones cut their time left in half.
export function hurryTrip(i) {
  const s = slots()[i];
  if (!s || tripReady(s)) return false;
  const now = Date.now();
  if (s.end - s.start <= 3600e3) s.end = now;
  else s.end = now + (s.end - now) / 2;
  G.game.save();
  return true;
}

// Opens the loot of a vessel that has come home. Returns the list of finds.
export function claimTrip(i) {
  const s = slots()[i];
  if (!tripReady(s)) return null;
  const t = tripDef(s.id);
  slots()[i] = null;
  const loot = [];
  const cash = Math.round((s.cost || tripCost(t)) * rand(1.6, 2.2));
  loot.push({ kind: 'cash', n: cash });
  const seeds = 1 + Math.floor(t.mins / 45) + (Math.random() < 0.3 ? 1 : 0);
  loot.push({ kind: 'seeds', n: seeds });
  const rolls = 1 + Math.floor(t.mins / 60);
  for (let k = 0; k < rolls; k++) if (Math.random() < 0.75 || k === 0) loot.push({ kind: 'curio', ...giveCurio(rollCurio(t.set)) });
  const boosts = (t.mins >= 30 || Math.random() < 0.5 ? 1 : 0) + (t.mins >= 120 ? 1 : 0) + (Math.random() < 0.2 ? 1 : 0);
  for (let k = 0; k < boosts; k++) {
    const b = randomBoost();
    addBoost(b);
    loot.push({ kind: 'boost', id: b });
  }
  G.game.earn(cash, G.player.pos.clone().setY(2.4), 'big');
  addSeeds(seeds);
  G.game.addXP(randi(10, 16) + Math.round(t.mins / 4));
  G.game.save();
  return { trip: t, loot };
}

export function timeLeft(s) {
  const ms = Math.max(0, s.end - Date.now());
  const m = Math.floor(ms / 60000), sec = Math.floor((ms % 60000) / 1000);
  if (m >= 60) return `${Math.floor(m / 60)}h ${m % 60}m`;
  return m > 0 ? `${m}m ${String(sec).padStart(2, '0')}s` : `${sec}s`;
}
