// How unlock prices climb, tuned with a simulated playthrough so every farm takes a little longer
// than the one before and none of them can be bought out in the first minute.
// - D makes each farther farm tougher overall (total build cost about 75k, 90k, 110k … 290k of
//   that farm's own money), since you arrive with more perks and a richer market.
// - FLAT (below 1) lifts the cheap early builds closer to the expensive ones, so a new farm
//   opens up one step at a time instead of in one burst with the money you brought along.
// - Within a farm the last builds cost up to `1 + ramp` times more on top.
export const DIFFICULTY = { hollow: 1, bay: 1.55, ridge: 1.73, grove: 1.62, station: 1.9, lumina: 3.3, bubble: 2.6, crystal: 4.8 };
export const FLAT = { hollow: 1, bay: 0.85, ridge: 0.8, grove: 0.78, station: 0.76, lumina: 0.75, bubble: 0.75, crystal: 0.75 };
export function pace(id, E, list, ramp = 1.0) {
  const D = DIFFICULTY[id] || 1;
  const p = FLAT[id] || 1;
  const n = list.length;
  const top = Math.max(...list.map((u) => u.cost));
  return list.map((u, i) => ({ ...u, cost: Math.round(top * Math.pow(u.cost / top, p) * E * D * (1 + ramp * Math.pow(i / Math.max(1, n - 1), 1.5))) }));
}
// Buying a farm costs this much more than its listed price.
export const FARM_PRICE = { bay: 2.0, ridge: 2.1, grove: 2.0, station: 2.2, lumina: 2.4, bubble: 2.6, crystal: 2.8 };
