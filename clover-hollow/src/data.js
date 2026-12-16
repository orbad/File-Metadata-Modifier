// Shared tuning: products, common map positions, upgrades, perks and seasons.
// Each farm's own layout lives in farms.js; `useFarm()` points the live bindings
// below (FIELDS, SHELF_X, UNLOCKS, ...) at the farm being played.
import { FARM_DEFS } from './farms.js';

// `price` is absolute (later farms sell for much more). `season` gives the in-season bonus.
export const PRODUCTS = {
  // Clover Hollow
  carrot: { name: 'Carrot', plural: 'carrots', price: 3, h: 0.2, season: 0 },
  tomato: { name: 'Tomato', plural: 'tomatoes', price: 5, h: 0.25, season: 1 },
  soup: { name: 'Tomato soup', plural: 'soups', price: 13, h: 0.27, season: 3 },
  corn: { name: 'Corn', plural: 'corn cobs', price: 7, h: 0.2, season: 1 },
  egg: { name: 'Eggs', plural: 'egg boxes', price: 10, h: 0.19, season: 0 },
  wheat: { name: 'Wheat', plural: 'wheat bundles', price: 0, h: 0.19 },
  bread: { name: 'Bread', plural: 'loaves', price: 18, h: 0.21, season: 3 },
  apple: { name: 'Apple', plural: 'apples', price: 0, h: 0.24 },
  juice: { name: 'Apple juice', plural: 'juices', price: 22, h: 0.36, season: 2 },
  pumpkin: { name: 'Pumpkin', plural: 'pumpkins', price: 30, h: 0.34, season: 2 },
  honey: { name: 'Honey', plural: 'honey jars', price: 26, h: 0.3, season: 0 },
  // Saltwind Bay
  strawberry: { name: 'Strawberries', plural: 'strawberry punnets', price: 100, h: 0.17, season: 0 },
  watermelon: { name: 'Watermelon', plural: 'watermelons', price: 260, h: 0.34, season: 1 },
  jam: { name: 'Strawberry jam', plural: 'jars of jam', price: 330, h: 0.27, season: 3 },
  lemon: { name: 'Lemon', plural: 'lemons', price: 0, h: 0.2 },
  lemonade: { name: 'Lemonade', plural: 'lemonades', price: 470, h: 0.36, season: 1 },
  fish: { name: 'Fresh fish', plural: 'fish', price: 230, h: 0.15, season: 1 },
  smokedfish: { name: 'Smoked fish', plural: 'smoked fish', price: 640, h: 0.17, season: 3 },
  // Frostpine Ridge
  potato: { name: 'Potatoes', plural: 'potato sacks', price: 900, h: 0.26, season: 0 },
  blueberry: { name: 'Blueberries', plural: 'blueberry baskets', price: 1350, h: 0.2, season: 1 },
  stew: { name: 'Potato stew', plural: 'stews', price: 3300, h: 0.25, season: 3 },
  wool: { name: 'Wool', plural: 'wool bales', price: 0, h: 0.26 },
  scarf: { name: 'Wool scarf', plural: 'scarves', price: 6200, h: 0.14, season: 3 },
  milk: { name: 'Milk', plural: 'milk bottles', price: 2100, h: 0.34, season: 0 },
  cheese: { name: 'Cheese', plural: 'cheese wheels', price: 5400, h: 0.2, season: 2 },
  // Amberleaf Grove
  grape: { name: 'Grapes', plural: 'grape bunches', price: 8000, h: 0.22, season: 2 },
  sunflower: { name: 'Sunflowers', plural: 'sunflower bunches', price: 12000, h: 0.3, season: 1 },
  grapejuice: { name: 'Grape juice', plural: 'grape juices', price: 26000, h: 0.36, season: 2 },
  mushroom: { name: 'Mushrooms', plural: 'mushroom baskets', price: 15000, h: 0.22, season: 2 },
  syrup: { name: 'Maple syrup', plural: 'syrup bottles', price: 19000, h: 0.34, season: 0 },
  chestnut: { name: 'Chestnuts', plural: 'chestnuts', price: 0, h: 0.2 },
  roastnut: { name: 'Roast chestnuts', plural: 'bags of roast chestnuts', price: 31000, h: 0.28, season: 3 },
  pancake: { name: 'Pancakes', plural: 'pancake stacks', price: 42000, h: 0.2, season: 3 },
  // Starfield Station
  fizzberry: { name: 'Fizzberries', plural: 'fizzberry baskets', price: 56000, h: 0.2, season: 1 },
  squash: { name: 'Solar squash', plural: 'solar squashes', price: 84000, h: 0.3, season: 2 },
  fizzpop: { name: 'Fizzpop', plural: 'fizzpops', price: 180000, h: 0.36, season: 1 },
  moonegg: { name: 'Moon eggs', plural: 'moon egg boxes', price: 105000, h: 0.2, season: 0 },
  astropack: { name: 'Astro snacks', plural: 'astro snack packs', price: 215000, h: 0.3, season: 3 },
  starhoney: { name: 'Star honey', plural: 'star honey jars', price: 165000, h: 0.3, season: 0 },
  cupcake: { name: 'Galaxy cupcake', plural: 'galaxy cupcakes', price: 300000, h: 0.3, season: 3 },
  // Planet Lumina
  glowberry: { name: 'Glowberries', plural: 'glowberry bunches', price: 400000, h: 0.2, season: 0 },
  moonmelon: { name: 'Moonmelon', plural: 'moonmelons', price: 1050000, h: 0.34, season: 1 },
  glowjam: { name: 'Glow jam', plural: 'jars of glow jam', price: 1300000, h: 0.27, season: 3 },
  glowshroom: { name: 'Glowshrooms', plural: 'glowshroom baskets', price: 900000, h: 0.24, season: 2 },
  starfluff: { name: 'Starfluff', plural: 'starfluff puffs', price: 0, h: 0.26 },
  sweater: { name: 'Cosmic sweater', plural: 'cosmic sweaters', price: 2400000, h: 0.16, season: 3 },
  sorbet: { name: 'Moon sorbet', plural: 'cups of moon sorbet', price: 2000000, h: 0.32, season: 1 },
  // Planet Bubblon
  kelp: { name: 'Jelly kelp', plural: 'kelp bundles', price: 2800000, h: 0.2, season: 1 },
  coral: { name: 'Candy coral', plural: 'candy coral sprigs', price: 4200000, h: 0.26, season: 0 },
  bubblefruit: { name: 'Bubblefruit', plural: 'bubblefruits', price: 0, h: 0.24 },
  noodles: { name: 'Kelp noodles', plural: 'bowls of kelp noodles', price: 9000000, h: 0.26, season: 3 },
  jelly: { name: 'Lagoon jelly', plural: 'lagoon jellies', price: 6000000, h: 0.22, season: 1 },
  bubbletea: { name: 'Bubble tea', plural: 'bubble teas', price: 12500000, h: 0.38, season: 2 },
  pearl: { name: 'Bubble pearls', plural: 'pearl shells', price: 8500000, h: 0.16, season: 0 },
  parfait: { name: 'Jelly parfait', plural: 'jelly parfaits', price: 15500000, h: 0.36, season: 1 },
  // Planet Crystara
  ccarrot: { name: 'Crystal carrot', plural: 'crystal carrots', price: 20e6, h: 0.2, season: 0 },
  cometcorn: { name: 'Comet corn', plural: 'comet corn cobs', price: 31e6, h: 0.2, season: 2 },
  sunpear: { name: 'Sun pear', plural: 'sun pears', price: 0, h: 0.24 },
  candy: { name: 'Crystal candy', plural: 'bags of crystal candy', price: 62e6, h: 0.3, season: 3 },
  gem: { name: 'Raw gems', plural: 'raw gems', price: 0, h: 0.2 },
  stardust: { name: 'Stardust', plural: 'stardust vials', price: 46e6, h: 0.28, season: 3 },
  nectar: { name: 'Nebula nectar', plural: 'nebula nectars', price: 84e6, h: 0.36, season: 1 },
  jewel: { name: 'Star jewel', plural: 'star jewels', price: 115e6, h: 0.22, season: 2 },
};

export const SHELF_COLORS = {
  carrot: 0xf08a3c, tomato: 0xe2453c, soup: 0xd9534f, corn: 0xf2c53d, egg: 0x9fc6e8, bread: 0xc98a4b,
  juice: 0x8cc63f, pumpkin: 0xf29a2e, honey: 0xf2b134,
  strawberry: 0xe8455a, watermelon: 0x4fae4a, jam: 0xc7324a, lemonade: 0xf6d743, fish: 0x5fa8d3, smokedfish: 0xb5703c,
  potato: 0xb08a5a, blueberry: 0x5a6fd0, stew: 0xc8664a, scarf: 0xd0573f, milk: 0x8fc3e8, cheese: 0xf2c53d,
  grape: 0x8a4fb0, sunflower: 0xf6c12d, grapejuice: 0x7b3fa0, mushroom: 0xc9806a, syrup: 0xb5652a, roastnut: 0x8b5a3c, pancake: 0xe9a44a,
  fizzberry: 0x4aa3f0, squash: 0xf6a531, fizzpop: 0x3fc8e8, moonegg: 0xc8cde0, astropack: 0xe0e4ee, starhoney: 0xf6c12d, cupcake: 0x9b6cf0,
  glowberry: 0x4ad6f0, moonmelon: 0xe6f0a0, glowjam: 0x2fb8e0, glowshroom: 0x6fe08a, sweater: 0xf08ad0, sorbet: 0xf0e6a0,
  kelp: 0x3fd0a0, coral: 0xff8aa8, noodles: 0xf6c886, jelly: 0xf08ad0, bubbletea: 0xd9a0f0, pearl: 0xf7f4ec, parfait: 0xff6f9e,
  ccarrot: 0x6fe0e8, cometcorn: 0xf6c12d, candy: 0x7ad0f0, stardust: 0xb48cf0, nectar: 0xf6a531, jewel: 0x22b8b0, gem: 0x22b8b0,
};

// Positions shared by every farm: the market row, register, road and truck dock.
export const CASH_POS = { x: 0, z: -1.7 };
export const REGISTER_POS = { x: 0, z: 0 };
// well away from the stall row, so walking up to a stall never drops goods in the bin
export const COMPOST_POS = { x: -18.5, z: -2.0 };
export const KENNEL = { x: -12.6, z: -6.9 };
export const DOCK = { x: 15.5, z: 8.3, dropX: 15.5, dropZ: 6.0 };
export const SIDEWALK_Z = 5.4;
export const BOUNDS = { minX: -21, maxX: 21, minZ: -31, maxZ: 10.5 };

// Lucky clovers: every `step` found raises all prices by `bonus`, up to `max` times.
export const LUCK = { step: 5, bonus: 0.03, max: 12 };
// Market days: visitors come more often and pay more for a while.
export const FESTIVAL = { first: [150, 230], every: [270, 390], length: 45, pay: 1.3 };

// ---------- the farm being played (live bindings, set by useFarm) ----------
export let FARM = null;
export let FIELDS = {};
export let SHELF_X = {};
export let CONVERTERS = {};
export let PRODUCERS = {};
export let UNLOCKS = [];
export let UNLOCK = {};
export let QUESTS = [];
export let COOP = null;
export let APIARY = null;

export function useFarm(id) {
  FARM = FARM_DEFS[id];
  FIELDS = FARM.fields;
  SHELF_X = FARM.shelfX;
  CONVERTERS = FARM.convs;
  PRODUCERS = FARM.prods || {};
  UNLOCKS = FARM.unlocks;
  UNLOCK = Object.fromEntries(UNLOCKS.map((u) => [u.id, u]));
  QUESTS = FARM.quests;
  COOP = FARM.coop || null;
  APIARY = FARM.apiary || null;
  return FARM;
}
export { FARM_DEFS };
export const VALLEY = ['hollow', 'bay', 'ridge', 'grove', 'station'];
export const PLANETS = ['lumina', 'bubble', 'crystal'];
export const FARM_ORDER = [...VALLEY, ...PLANETS];
// The rocket at Starfield Station opens the way to the planets.
export const rocketBuilt = (S) => !!(S && S.farms && S.farms.station && S.farms.station.unlocked && S.farms.station.unlocked.rocket);

// ---------- upgrades ----------
// `farmer` upgrades follow you everywhere; `farm` upgrades belong to one farm and cost more in richer farms.
export const UPGRADES = [
  { id: 'cap', scope: 'farmer', name: 'Bigger basket', desc: (l) => `Carry ${6 + 2 * l} → ${8 + 2 * l} items`, base: 40, mul: 1.6, max: 20, icon: 'basket' },
  { id: 'speed', scope: 'farmer', name: 'Comfy boots', desc: (l) => `Walk ${7 * l}% → ${7 * (l + 1)}% faster`, base: 60, mul: 1.65, max: 12, icon: 'boot' },
  { id: 'grow', scope: 'farm', name: 'Rich compost', desc: (l) => `Crops and animals ${Math.round((1 - 0.92 ** l) * 100)}% → ${Math.round((1 - 0.92 ** (l + 1)) * 100)}% faster`, base: 90, mul: 1.7, max: 14, icon: 'sprout' },
  { id: 'price', scope: 'farm', name: 'Market charm', desc: (l) => `Prices +${8 * l}% → +${8 * (l + 1)}%`, base: 120, mul: 1.75, max: 25, icon: 'tag' },
  { id: 'shelf', scope: 'farm', name: 'Bigger stalls', desc: (l) => `Stalls hold ${12 + 4 * l} → ${16 + 4 * l}`, base: 150, mul: 1.8, max: 8, icon: 'crate' },
  { id: 'helper', scope: 'farm', name: 'Farmhand training', desc: (l) => `Helpers carry ${4 + l} → ${5 + l}, walk faster`, base: 220, mul: 1.75, max: 14, icon: 'hat' },
  { id: 'station', scope: 'farm', name: 'Quick stations', desc: (l) => `Kitchens and presses ${Math.round((1 - 0.9 ** l) * 100)}% → ${Math.round((1 - 0.9 ** (l + 1)) * 100)}% faster`, base: 260, mul: 1.8, max: 12, icon: 'gear' },
];
export const upgradeCost = (u, lvl, econ = 1) => Math.round(u.base * Math.pow(u.mul, lvl) * (u.scope === 'farm' ? econ : 1));
// steep early on, then gentler after level 15 so levels keep coming on the far farms and planets
export const xpForLevel = (lvl) => Math.round(lvl <= 15 ? 40 * Math.pow(1.42, lvl - 1) : 40 * Math.pow(1.42, 14) * Math.pow(1.04, lvl - 15));

// ---------- valley perks, bought with valley seeds ----------
export const PERKS = [
  { id: 'swift', name: 'Swift helpers', desc: 'Helpers walk and work 12% faster', max: 5, base: 3, icon: 'hat' },
  { id: 'green', name: 'Greenhouse glass', desc: 'Crops and animals in every farm 6% faster', max: 5, base: 3, icon: 'sprout' },
  { id: 'crowd', name: 'Friendly faces', desc: 'Shoppers arrive 8% more often', max: 5, base: 3, icon: 'heart' },
  { id: 'golden', name: 'Golden touch', desc: 'Golden crops 50% more common', max: 4, base: 4, icon: 'goldstar' },
  { id: 'idle', name: 'Night shift', desc: 'Farms earn 15% more while you are away', max: 5, base: 3, icon: 'moon' },
  { id: 'pockets', name: 'Deep pockets', desc: 'Farms save up 1 more hour while you are away', max: 6, base: 4, icon: 'bill' },
  { id: 'courier', name: 'Valley courier', desc: 'Collect every farm’s savings from the valley map', max: 1, base: 10, icon: 'truck' },
  { id: 'bigbuy', name: 'Big appetites', desc: 'Shoppers buy up to 1 more item', max: 3, base: 5, icon: 'basket' },
  { id: 'fortune', name: 'Four-leaf fortune', desc: 'Clovers sprout more often and pay more', max: 3, base: 4, icon: 'clover' },
  { id: 'trucker', name: 'Express orders', desc: 'Truck orders pay 15% more', max: 4, base: 3, icon: 'truck' },
  { id: 'quester', name: 'Seed money', desc: 'Quest rewards 20% bigger', max: 5, base: 3, icon: 'scroll' },
  { id: 'rain', name: 'Rain dance', desc: 'Growing showers come more often', max: 3, base: 4, icon: 'drop' },
  { id: 'fame', name: 'Star fame', desc: 'Goods sell for 4% more on every farm', max: 10, base: 6, icon: 'goldstar' },
  { id: 'carry', name: 'Hover backpack', desc: 'Carry 3 more items', max: 4, base: 5, icon: 'basket' },
  { id: 'warp', name: 'Warp savings', desc: 'Planet farms save 25% more while you are away', max: 4, base: 6, icon: 'rocketship' },
];

// ---------- trophies: lifetime goals in tiers, each tier pays valley seeds ----------
export const TROPHIES = [
  { id: 'earned', name: 'Money maker', unit: 'earned in all', tiers: [1e5, 1e7, 1e9, 1e11, 1e13], icon: 'bill' },
  { id: 'served', name: 'Crowd pleaser', unit: 'shoppers served', tiers: [100, 1000, 5000, 20000, 60000], icon: 'heart' },
  { id: 'harvested', name: 'Green thumb', unit: 'crops picked', tiers: [300, 3000, 15000, 60000, 200000], icon: 'sprout' },
  { id: 'trucks', name: 'Road runner', unit: 'truck orders filled', tiers: [10, 50, 200, 600, 1500], icon: 'truck' },
  { id: 'requests', name: 'Town hero', unit: 'valley orders finished', tiers: [3, 15, 50, 150], icon: 'scroll' },
  { id: 'festivals', name: 'Party planner', unit: 'market days', tiers: [2, 10, 30, 80], icon: 'flowers' },
  { id: 'stars', name: 'Star collector', unit: 'farm stars', tiers: [3, 9, 15, 21, 24], icon: 'goldstar' },
  { id: 'farms', name: 'Land baron', unit: 'farms owned', tiers: [2, 4, 6, 8], icon: 'map' },
  { id: 'planets', name: 'Space farmer', unit: 'planet farms owned', tiers: [1, 2, 3], icon: 'planet' },
  { id: 'mastery', name: 'Master grower', unit: 'mastery tiers', tiers: [5, 20, 50, 100, 160], icon: 'seeds' },
  { id: 'clovers', name: 'Lucky streak', unit: 'lucky clovers found', tiers: [10, 50, 200, 600], icon: 'clover' },
  { id: 'level', name: 'Seasoned farmer', unit: 'farmer level', tiers: [10, 20, 30, 40, 50], icon: 'hat' },
  { id: 'curios', name: 'Collector', unit: 'curios found', tiers: [4, 10, 18, 26, 32], icon: 'museum' },
  { id: 'trips', name: 'Explorer', unit: 'expeditions sent', tiers: [3, 15, 50, 150, 400], icon: 'balloon' },
  { id: 'tasks', name: 'Busy bee', unit: 'daily tasks done', tiers: [5, 25, 75, 200, 500], icon: 'clipboard' },
  { id: 'vips', name: 'Star host', unit: 'VIP guests served', tiers: [3, 15, 50, 150, 400], icon: 'crown' },
  { id: 'digs', name: 'Treasure hunter', unit: 'spots dug', tiers: [5, 30, 100, 300, 800], icon: 'shovel' },
  { id: 'legacy', name: 'Grand harvester', unit: 'Grand Harvests', tiers: [1, 3, 6, 10], icon: 'acorn' },
];
export const TROPHY_SEEDS = [3, 5, 8, 12, 20];
export const MEDALS = ['Bronze', 'Silver', 'Gold', 'Platinum', 'Starlight'];
export const perkCost = (p, lvl) => Math.round(p.base * (1 + lvl * 1.5));

// ---------- seasons ----------
export const SEASON_LEN = 840; // seconds of play per season (two in-game days)
export const SEASONS = [
  { id: 'spring', name: 'Spring', bonus: 0.25 },
  { id: 'summer', name: 'Summer', bonus: 0.25 },
  { id: 'autumn', name: 'Autumn', bonus: 0.25 },
  { id: 'winter', name: 'Winter', bonus: 0.25 },
];

// ---------- product mastery: selling lots of one thing raises its price ----------
export const MASTERY = { steps: [40, 150, 500, 1500, 5000, 15000], bonus: 0.06 };
