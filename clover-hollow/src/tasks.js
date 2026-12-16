// Daily tasks: three small goals each day, picked to fit how far you have come.
// Each pays seeds; finishing all three opens the daily chest.
import { G } from './state.js';
import { FARM_DEFS, FARM_ORDER } from './data.js';
import { owned, progress, addSeeds, ORDERS_LEVEL } from './network.js';
import { addBoost, randomBoost, boostCount } from './bonus.js';
import { TASK_LEVEL, DIG_LEVEL, TRIP_LEVEL, VIP_LEVEL } from './data4.js';
import { randi, pick, clamp, fmt } from './util.js';

const round5 = (n) => Math.round(n / 5) * 5;
const lvl = () => G.S.level || 1;
const hasDock = () => FARM_ORDER.some((id) => owned(id) && G.S.farms[id].unlocked.dock);
const stalls = (id) => FARM_DEFS[id].unlocks.filter((d) => d.kind === 'shelf' && G.S.farms[id].unlocked[d.id]).length + 1;

// kind -> how it reads, how many, its icon, and when it can come up
export const TASK_KINDS = {
  harvest: { text: (n) => `Pick ${n} crops yourself`, n: () => round5(clamp(50 + 4 * lvl(), 50, 260)), icon: 'sprout' },
  sell: { text: (n) => `Sell ${n} goods at your stalls`, n: () => round5(clamp(80 + 6 * lvl(), 80, 420)), icon: 'crate' },
  serve: { text: (n) => `Serve ${n} shoppers`, n: () => round5(clamp(25 + 2 * lvl(), 25, 140)), icon: 'heart' },
  truck: { text: (n) => (n > 1 ? `Fill ${n} truck orders` : 'Fill a truck order'), n: () => randi(2, 3), icon: 'truck', gate: hasDock },
  order: { text: (n) => (n > 1 ? `Finish ${n} valley orders` : 'Finish a valley order'), n: () => randi(1, 2), icon: 'scroll', gate: () => lvl() >= ORDERS_LEVEL },
  clover: { text: (n) => `Find ${n} lucky clovers`, n: () => randi(2, 3), icon: 'clover', gate: () => !!G.S.cloverSeen },
  dig: { text: (n) => `Dig up ${n} buried treasures`, n: () => randi(2, 3), icon: 'shovel', gate: () => lvl() >= DIG_LEVEL },
  trip: { text: (n) => (n > 1 ? `Send ${n} expeditions` : 'Send an expedition'), n: () => randi(1, 2), icon: 'balloon', gate: () => lvl() >= TRIP_LEVEL },
  boost: { text: (n) => (n > 1 ? `Use ${n} boosters` : 'Use a booster'), n: () => randi(1, 2), icon: 'b_grow', gate: () => boostCount() >= 2 },
  festival: { text: () => 'Enjoy a market day', n: () => 1, icon: 'flowers', gate: () => FARM_ORDER.some((id) => owned(id) && stalls(id) >= 3) },
  vip: { text: (n) => (n > 1 ? `Serve ${n} VIP guests` : 'Serve a VIP guest'), n: () => randi(1, 2), icon: 'crown', gate: () => lvl() >= VIP_LEVEL },
  upgrade: { text: (n) => `Buy ${n} tool shed upgrades`, n: () => randi(2, 3), icon: 'basket' },
  build: { text: (n) => `Build ${n} new things`, n: () => randi(2, 4), icon: 'tag', gate: () => FARM_ORDER.some((id) => owned(id) && progress(id) < 1) },
};
// game events that count toward a task kind
const EVENT_KIND = { harvest: 'harvest', sell: 'sell', serve: 'serve', truck: 'truck', order: 'order', clover: 'clover', dig: 'dig', trip: 'trip', boost: 'boost', festival: 'festival', vip: 'vip', upgrade: 'upgrade', unlock: 'build' };

const dayKey = (d = new Date()) => `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
export const tasksUnlocked = () => lvl() >= TASK_LEVEL;

// Makes today's list if the day has turned. Returns true when a new list was made.
export function ensureTasks() {
  const S = G.S;
  if (!tasksUnlocked()) return false;
  const today = dayKey();
  if (S.tasks && S.tasks.day === today) return false;
  const kinds = Object.keys(TASK_KINDS).filter((k) => !TASK_KINDS[k].gate || TASK_KINDS[k].gate());
  const list = [];
  // one everyday chore, then two from the rest
  const chores = ['harvest', 'sell', 'serve'];
  const first = pick(chores);
  list.push(first);
  const rest = kinds.filter((k) => k !== first && !(chores.includes(k) && Math.random() < 0.5));
  while (list.length < 3 && rest.length) list.push(rest.splice(Math.floor(Math.random() * rest.length), 1)[0]);
  while (list.length < 3) list.push(chores.find((k) => !list.includes(k)));
  S.tasks = { day: today, list: list.map((k) => ({ k, n: TASK_KINDS[k].n(), p: 0, done: false, got: false })), chest: false };
  return true;
}

export const taskText = (t) => TASK_KINDS[t.k].text(t.n);
export const taskIcon = (t) => TASK_KINDS[t.k].icon;
export const tasksReady = () => (G.S.tasks ? G.S.tasks.list.filter((t) => t.done && !t.got).length + (chestReady() ? 1 : 0) : 0);
export const tasksDone = () => (G.S.tasks ? G.S.tasks.list.filter((t) => t.done).length : 0);
export const chestReady = () => !!G.S.tasks && !G.S.tasks.chest && G.S.tasks.list.every((t) => t.got);

// Called from Game.event for everything that happens on the farm.
export function taskEvent(type, amount = 1) {
  const kind = EVENT_KIND[type];
  const T = G.S.tasks;
  if (!kind || !T || T.day !== dayKey()) return;
  for (const t of T.list) {
    if (t.k !== kind || t.done) continue;
    t.p = Math.min(t.n, t.p + amount);
    if (t.p >= t.n) {
      t.done = true;
      G.ui.toast(`Daily task done: ${taskText(t)}! Claim it under Today`, 'good');
      G.audio.quest();
    }
    if (G.ui.setTasks) G.ui.setTasks();
  }
}

export const TASK_SEEDS = 2;
export function claimTask(i) {
  const t = G.S.tasks && G.S.tasks.list[i];
  if (!t || !t.done || t.got) return false;
  t.got = true;
  addSeeds(TASK_SEEDS);
  G.game.addXP(12 + lvl());
  G.S.stats.tasks = (G.S.stats.tasks || 0) + 1;
  return true;
}
// The chest: two boosters, seeds and a purse that grows with your richest farm.
export function chestCash() {
  const rich = FARM_ORDER.filter(owned).map((id) => FARM_DEFS[id].econ).reduce((a, b) => Math.max(a, b), 1);
  return Math.round((150 + 15 * lvl()) * rich);
}
export function claimChest() {
  if (!chestReady()) return null;
  G.S.tasks.chest = true;
  const boosts = [randomBoost(), randomBoost()];
  for (const b of boosts) addBoost(b);
  addSeeds(4);
  const cash = chestCash();
  G.game.earn(cash, G.player.pos.clone().setY(2.4), 'big');
  return { boosts, seeds: 4, cash };
}
export { fmt };
