// All game tuning lives here: products, map layout, unlockables, quests and upgrades.

export const PRODUCTS = {
  carrot: { name: 'Carrot', plural: 'carrots', price: 3, h: 0.2 },
  tomato: { name: 'Tomato', plural: 'tomatoes', price: 5, h: 0.25 },
  soup: { name: 'Tomato soup', plural: 'soups', price: 13, h: 0.27 },
  corn: { name: 'Corn', plural: 'corn cobs', price: 7, h: 0.2 },
  egg: { name: 'Eggs', plural: 'egg boxes', price: 10, h: 0.19 },
  wheat: { name: 'Wheat', plural: 'wheat bundles', price: 0, h: 0.19 },
  bread: { name: 'Bread', plural: 'loaves', price: 18, h: 0.21 },
  apple: { name: 'Apple', plural: 'apples', price: 0, h: 0.24 },
  juice: { name: 'Apple juice', plural: 'juices', price: 22, h: 0.36 },
  pumpkin: { name: 'Pumpkin', plural: 'pumpkins', price: 30, h: 0.34 },
  honey: { name: 'Honey', plural: 'honey jars', price: 26, h: 0.3 },
};

// Market stalls sit in a row at z = 0, with the cash register in the middle.
export const SHELF_X = {
  carrot: -2.6,
  tomato: 2.6,
  soup: -4.9,
  corn: 4.9,
  egg: -7.2,
  bread: 7.2,
  juice: -9.5,
  pumpkin: 9.5,
  honey: -11.8,
};
export const SHELF_COLORS = {
  carrot: 0xf08a3c,
  tomato: 0xe2453c,
  soup: 0xd9534f,
  corn: 0xf2c53d,
  egg: 0x9fc6e8,
  bread: 0xc98a4b,
  juice: 0x8cc63f,
  pumpkin: 0xf29a2e,
  honey: 0xf2b134,
};

export const FIELDS = {
  carrot: { cx: -6.2, cz: -7.6, cols: 4, rows: 3, sp: 1.15, grow: 5, yield: 1 },
  tomato: { cx: 6.2, cz: -7.6, cols: 4, rows: 3, sp: 1.2, grow: 7, yield: 1 },
  corn: { cx: 7, cz: -15.2, cols: 4, rows: 3, sp: 1.2, grow: 8, yield: 1 },
  wheat: { cx: -7, cz: -15.2, cols: 5, rows: 3, sp: 1.05, grow: 7, yield: 1 },
  apple: { cx: -7, cz: -23.6, cols: 3, rows: 2, sp: 2.6, grow: 10, yield: 3, tree: true },
  pumpkin: { cx: 7, cz: -23.6, cols: 3, rows: 3, sp: 1.55, grow: 12, yield: 1 },
};

export const CONVERTERS = {
  kitchen: { name: 'Soup kitchen', x: 0, z: -8.2, inType: 'tomato', outType: 'soup', time: 2.2 },
  oven: { name: 'Bakery oven', x: 0, z: -16.2, inType: 'wheat', outType: 'bread', time: 2.8 },
  press: { name: 'Juice press', x: 0, z: -24.2, inType: 'apple', outType: 'juice', time: 2.5 },
};

export const CASH_POS = { x: 0, z: -1.7 };
export const REGISTER_POS = { x: 0, z: 0 };
export const COMPOST_POS = { x: -12.6, z: -2.4 };
export const COOP = { x: 16.5, z: -11, nestX: 13.6, nestZ: -6.8 };
export const KENNEL = { x: -12.6, z: -6.9 };
export const APIARY = { x: -15.8, z: -18.3, tableX: -12.9, tableZ: -19.8 };

// Lucky clovers: every `step` found raises all prices by `bonus`, up to `max` times.
export const LUCK = { step: 5, bonus: 0.03, max: 12 };
// Market days: visitors come more often and pay more for a while.
export const FESTIVAL = { first: [150, 230], every: [270, 390], length: 45, pay: 1.3 };
export const DOCK = { x: 15.5, z: 8.3, dropX: 15.5, dropZ: 6.0 };
export const SIDEWALK_Z = 5.4;
export const BOUNDS = { minX: -21, maxX: 21, minZ: -31, maxZ: 10.5 };

// Unlockables. `req` lists ids that must be unlocked before the pad appears.
// Helpers carry goods along `route` legs: [from, to] where names are
// field:<type>, shelf:<type>, in:<converter>, out:<converter>, nest.
export const UNLOCKS = [
  { id: 'f_tomato', kind: 'field', type: 'tomato', name: 'Tomato patch', cost: 30, req: [] },
  { id: 's_tomato', kind: 'shelf', type: 'tomato', name: 'Tomato stall', cost: 20, req: ['f_tomato'] },
  { id: 'h_carrot', kind: 'helper', name: 'Carrot farmhand', cost: 80, req: ['s_tomato'], pad: [-6.2, -4.7],
    route: [['field:carrot', 'shelf:carrot']], look: 'farm', shirt: 0x5aa469 },
  { id: 'k_soup', kind: 'conv', conv: 'kitchen', name: 'Soup kitchen', cost: 150, req: ['s_tomato'] },
  { id: 'dog', kind: 'pet', name: 'Farm dog', cost: 240, req: ['h_carrot'], pad: [-11.1, -5.25] },
  { id: 's_soup', kind: 'shelf', type: 'soup', name: 'Soup stall', cost: 100, req: ['k_soup'] },
  { id: 'd_flowers', kind: 'decor', decor: 'flowers', name: 'Flower garden', cost: 450, req: ['s_soup'], pad: [-14.5, -12.5], charm: 1 },
  { id: 'f_corn', kind: 'field', type: 'corn', name: 'Corn field', cost: 260, req: ['s_soup'] },
  { id: 's_corn', kind: 'shelf', type: 'corn', name: 'Corn stall', cost: 180, req: ['f_corn'] },
  { id: 'h_tomato', kind: 'helper', name: 'Tomato farmhand', cost: 320, req: ['s_soup'], pad: [6.2, -4.7],
    route: [['field:tomato', 'shelf:tomato']], look: 'farm', shirt: 0xe07a5f },
  { id: 'e_carrot', kind: 'expand', type: 'carrot', name: 'Bigger carrot patch', cost: 380, req: ['h_carrot', 's_corn'] },
  { id: 'dock', kind: 'dock', name: 'Delivery dock', cost: 350, req: ['s_corn'], pad: [DOCK.dropX, DOCK.dropZ - 0.2] },
  { id: 'coop', kind: 'coop', name: 'Chicken coop', cost: 550, req: ['s_corn'], pad: [COOP.x - 1, COOP.z + 1] },
  { id: 's_egg', kind: 'shelf', type: 'egg', name: 'Egg stall', cost: 400, req: ['coop'] },
  { id: 'h_soup', kind: 'helper', name: 'Soup cook', cost: 650, req: ['s_egg'], pad: [2.4, -10.6],
    route: [['field:tomato', 'in:kitchen'], ['out:kitchen', 'shelf:soup']], look: 'chef', shirt: 0xf4f1ea },
  { id: 'f_wheat', kind: 'field', type: 'wheat', name: 'Wheat field', cost: 900, req: ['s_egg'] },
  { id: 'oven', kind: 'conv', conv: 'oven', name: 'Bakery oven', cost: 1100, req: ['f_wheat'] },
  { id: 's_bread', kind: 'shelf', type: 'bread', name: 'Bread stall', cost: 800, req: ['oven'] },
  { id: 'h_corn', kind: 'helper', name: 'Corn farmhand', cost: 950, req: ['s_bread'], pad: [7, -12.2],
    route: [['field:corn', 'shelf:corn']], look: 'farm', shirt: 0xe9c46a },
  { id: 'h_egg', kind: 'helper', name: 'Egg collector', cost: 1100, req: ['s_bread'], pad: [12.4, -5.4],
    route: [['nest', 'shelf:egg']], look: 'farm', shirt: 0x7fb7e6 },
  { id: 'cashier', kind: 'cashier', name: 'Cashier', cost: 1400, req: ['s_bread'], pad: [2.2, -3.4] },
  { id: 'e_tomato', kind: 'expand', type: 'tomato', name: 'Bigger tomato patch', cost: 700, req: ['h_tomato', 's_egg'] },
  { id: 'd_fountain', kind: 'decor', decor: 'fountain', name: 'Village fountain', cost: 1600, req: ['s_bread'], pad: [14.2, 1.6], charm: 1 },
  { id: 'f_apple', kind: 'field', type: 'apple', name: 'Apple orchard', cost: 1800, req: ['h_corn'] },
  { id: 'press', kind: 'conv', conv: 'press', name: 'Juice press', cost: 2100, req: ['f_apple'] },
  { id: 's_juice', kind: 'shelf', type: 'juice', name: 'Juice stall', cost: 1500, req: ['press'] },
  { id: 'h_bread', kind: 'helper', name: 'Baker', cost: 1900, req: ['s_juice'], pad: [-2.4, -18.6],
    route: [['field:wheat', 'in:oven'], ['out:oven', 'shelf:bread']], look: 'chef', shirt: 0xf4f1ea },
  { id: 'e_corn', kind: 'expand', type: 'corn', name: 'Bigger corn field', cost: 1500, req: ['h_corn', 's_juice'] },
  { id: 'd_pond', kind: 'decor', decor: 'pond', name: 'Duck pond', cost: 2600, req: ['s_juice'], pad: [16, -21], charm: 1 },
  { id: 'hives', kind: 'hive', name: 'Beehives', cost: 2400, req: ['d_flowers', 's_juice'], pad: [APIARY.x + 1.4, APIARY.z + 1.9] },
  { id: 's_honey', kind: 'shelf', type: 'honey', name: 'Honey stall', cost: 1900, req: ['hives'] },
  { id: 'h_honey', kind: 'helper', name: 'Beekeeper', cost: 3000, req: ['s_honey'], pad: [APIARY.tableX - 0.2, APIARY.tableZ - 2.0],
    route: [['hive', 'shelf:honey']], look: 'farm', shirt: 0xf6cd45 },
  { id: 'f_pumpkin', kind: 'field', type: 'pumpkin', name: 'Pumpkin patch', cost: 3200, req: ['s_juice'] },
  { id: 's_pumpkin', kind: 'shelf', type: 'pumpkin', name: 'Pumpkin stall', cost: 2400, req: ['f_pumpkin'] },
  { id: 'h_juice', kind: 'helper', name: 'Juicer', cost: 2900, req: ['s_pumpkin'], pad: [-2.4, -26.8],
    route: [['field:apple', 'in:press'], ['out:press', 'shelf:juice']], look: 'chef', shirt: 0xf4f1ea },
  { id: 'h_pumpkin', kind: 'helper', name: 'Pumpkin farmhand', cost: 3600, req: ['s_pumpkin'], pad: [7, -20.2],
    route: [['field:pumpkin', 'shelf:pumpkin']], look: 'farm', shirt: 0xb56576 },
  { id: 'e_wheat', kind: 'expand', type: 'wheat', name: 'Bigger wheat field', cost: 2300, req: ['h_bread'] },
  { id: 'd_windmill', kind: 'decor', decor: 'windmill', name: 'Old windmill', cost: 5200, req: ['s_pumpkin'], pad: [-16, -25.5], charm: 2 },
];
export const UNLOCK = Object.fromEntries(UNLOCKS.map((u) => [u.id, u]));

// Guided quests; after these, quests are generated.
export const QUESTS = [
  { t: 'harvest', item: 'carrot', n: 6, text: 'Walk through the carrot patch to pick carrots' },
  { t: 'stock', item: 'carrot', n: 6, text: 'Bring the carrots to the carrot stall' },
  { t: 'sell', item: 'carrot', n: 5, text: 'Sell 5 carrots to visitors' },
  { t: 'collect', n: 1, text: 'Collect your earnings by the register' },
  { t: 'unlock', id: 'f_tomato' },
  { t: 'unlock', id: 's_tomato' },
  { t: 'sell', item: 'tomato', n: 6, text: 'Sell 6 tomatoes' },
  { t: 'unlock', id: 'h_carrot', text: 'Hire a farmhand to look after the carrots' },
  { t: 'unlock', id: 'k_soup' },
  { t: 'make', item: 'soup', n: 4, text: 'Drop tomatoes in the pot to cook 4 soups' },
  { t: 'unlock', id: 's_soup' },
  { t: 'upgrade', n: 1, text: 'Buy any upgrade from the tool shed' },
  { t: 'unlock', id: 'f_corn' },
  { t: 'unlock', id: 's_corn' },
  { t: 'unlock', id: 'h_tomato' },
  { t: 'unlock', id: 'dock' },
  { t: 'truck', n: 1, text: 'Fill an order on the delivery truck' },
  { t: 'unlock', id: 'coop' },
  { t: 'unlock', id: 's_egg' },
  { t: 'sell', item: 'egg', n: 8, text: 'Sell 8 boxes of eggs' },
  { t: 'unlock', id: 'h_soup' },
  { t: 'unlock', id: 'f_wheat' },
  { t: 'unlock', id: 'oven' },
  { t: 'unlock', id: 's_bread' },
  { t: 'make', item: 'bread', n: 6, text: 'Bake 6 loaves of bread' },
  { t: 'unlock', id: 'cashier' },
  { t: 'unlock', id: 'h_corn' },
  { t: 'unlock', id: 'f_apple' },
  { t: 'unlock', id: 'press' },
  { t: 'unlock', id: 's_juice' },
  { t: 'unlock', id: 'f_pumpkin' },
  { t: 'unlock', id: 's_pumpkin' },
  { t: 'unlock', id: 'hives', text: 'Set up beehives by the flower garden' },
  { t: 'unlock', id: 's_honey' },
  { t: 'sell', item: 'honey', n: 6, text: 'Sell 6 jars of honey' },
];

export const UPGRADES = [
  { id: 'cap', name: 'Bigger basket', desc: (l) => `Carry ${6 + 2 * l} → ${8 + 2 * l} items`, base: 40, mul: 1.6, max: 12, icon: 'basket' },
  { id: 'speed', name: 'Comfy boots', desc: (l) => `Walk ${7 * l}% → ${7 * (l + 1)}% faster`, base: 60, mul: 1.65, max: 10, icon: 'boot' },
  { id: 'grow', name: 'Rich compost', desc: (l) => `Crops grow ${Math.round((1 - 0.92 ** l) * 100)}% → ${Math.round((1 - 0.92 ** (l + 1)) * 100)}% faster`, base: 90, mul: 1.7, max: 10, icon: 'sprout' },
  { id: 'price', name: 'Market charm', desc: (l) => `Prices +${10 * l}% → +${10 * (l + 1)}%`, base: 120, mul: 1.7, max: 15, icon: 'tag' },
  { id: 'shelf', name: 'Bigger stalls', desc: (l) => `Stalls hold ${12 + 4 * l} → ${16 + 4 * l}`, base: 150, mul: 1.8, max: 6, icon: 'crate' },
  { id: 'helper', name: 'Farmhand training', desc: (l) => `Helpers carry ${4 + l} → ${5 + l}, walk faster`, base: 220, mul: 1.75, max: 10, icon: 'hat' },
];

export const upgradeCost = (u, lvl) => Math.round(u.base * Math.pow(u.mul, lvl));
export const xpForLevel = (lvl) => Math.round(40 * Math.pow(1.42, lvl - 1));
