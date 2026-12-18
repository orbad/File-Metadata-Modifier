// What the shop sells and where videos can be watched for a reward. Pure data.
// Product ids are the store product ids: create products with exactly these ids in Play Console
// and App Store Connect. `price` is only shown in the browser test shop and demo builds; the app
// shows the price the store reports for the player's country.

// kind 'once': bought once and kept for good (non-consumable; the store acknowledges it).
// kind 'pack': can be bought again and again (consumable; used up after the reward is saved).
export const SHOP = [
  { id: 'starter_pack', kind: 'once', group: 'special', name: 'Starter pack', desc: 'One of each booster, 30 seeds and the Sunday best outfit. One per farmer.', icon: 'gift', price: '$1.99', boostsEach: 1, seeds: 30, outfit: 'sunday' },
  { id: 'farmers_pass', kind: 'once', group: 'special', name: 'Farmer’s pass', desc: 'Every video reward is yours without watching a video, for good.', icon: 'pass', price: '$4.99' },
  { id: 'extra_balloon', kind: 'once', group: 'special', name: 'Extra balloon', desc: 'One more expedition at a time, for good.', icon: 'balloon', price: '$2.99' },
  { id: 'harvest_charm', kind: 'once', group: 'special', name: 'Harvest charm', desc: '25% more golden acorns from every Grand Harvest.', icon: 'acorn', price: '$3.99' },
  { id: 'boosters_5', kind: 'pack', group: 'boosts', name: 'Booster crate', desc: 'One of each booster', icon: 'b_grow', price: '$0.99', boostsEach: 1 },
  { id: 'boosters_15', kind: 'pack', group: 'boosts', name: 'Big booster crate', desc: 'Three of each booster', icon: 'b_crowd', price: '$2.99', boostsEach: 3 },
  { id: 'boosters_40', kind: 'pack', group: 'boosts', name: 'Giant booster crate', desc: 'Eight of each booster', icon: 'b_gold', price: '$6.99', boostsEach: 8 },
  { id: 'seeds_25', kind: 'pack', group: 'seeds', name: 'Seed pouch', desc: '25 valley seeds for perks', icon: 'seeds', price: '$0.99', seeds: 25 },
  { id: 'seeds_90', kind: 'pack', group: 'seeds', name: 'Seed sack', desc: '90 valley seeds for perks', icon: 'seeds', price: '$2.99', seeds: 90 },
  { id: 'seeds_350', kind: 'pack', group: 'seeds', name: 'Seed barrel', desc: '350 valley seeds for perks', icon: 'seeds', price: '$9.99', seeds: 350 },
  { id: 'outfit_gardener', kind: 'once', group: 'wear', outfit: 'gardener', price: '$0.99' },
  { id: 'outfit_beekeeper', kind: 'once', group: 'wear', outfit: 'beekeeper', price: '$0.99' },
  { id: 'outfit_starry', kind: 'once', group: 'wear', outfit: 'starry', price: '$1.99' },
  { id: 'outfit_royal', kind: 'once', group: 'wear', outfit: 'royal', price: '$2.99' },
  { id: 'coat_midnight', kind: 'once', group: 'wear', coat: 'midnight', price: '$0.99' },
  { id: 'coat_snowy', kind: 'once', group: 'wear', coat: 'snowy', price: '$0.99' },
  { id: 'coat_chocolate', kind: 'once', group: 'wear', coat: 'chocolate', price: '$0.99' },
];
export const SHOP_BY_ID = Object.fromEntries(SHOP.map((p) => [p.id, p]));

// Farmer outfits. Off Earth the farmer keeps the space helmet but wears the outfit's colours.
export const OUTFITS = {
  classic: { name: 'Classic overalls', look: { overalls: true, hat: 'straw', shirt: 0xf6f1e4, pants: 0x3f7cc4 } },
  sunday: { name: 'Sunday best', look: { hat: 'sun', hatColor: 0xfff6e8, shirt: 0xf2a7c3, pants: 0x6b4f8a } },
  gardener: { name: 'Green thumb', look: { overalls: true, hat: 'cap', hatColor: 0x58b947, shirt: 0xfff3c4, pants: 0x4f8f3a } },
  beekeeper: { name: 'Beekeeper', look: { apron: true, hat: 'sun', hatColor: 0xf6cd45, shirt: 0xf7f2df, pants: 0xd9a52b } },
  starry: { name: 'Starry night', look: { overalls: true, hat: 'cap', hatColor: 0x2b2d6e, shirt: 0x5b5fc7, pants: 0x1f2150 } },
  royal: { name: 'Farm royalty', look: { hat: 'crown', sash: true, shirt: 0x7b3fa0, pants: 0x3a2a5e } },
};
// Coats for the farm dog.
export const COATS = {
  golden: { name: 'Golden', fur: 0xd98b45, cream: 0xf8e7c9 },
  midnight: { name: 'Midnight', fur: 0x3a3540, cream: 0xd8d2c8 },
  snowy: { name: 'Snowy', fur: 0xf4f1ea, cream: 0xd9cbb6 },
  chocolate: { name: 'Chocolate', fur: 0x6b4430, cream: 0xe8c9a0 },
};

// Rewarded videos: watched only when the player chooses, each with a daily limit.
// `cool` is a wait in seconds between two uses.
export const AD_SPOTS = {
  away: { cap: 3, what: 'double what your helpers saved' },
  trip: { cap: 3, what: 'hurry a balloon home' },
  booster: { cap: 4, cool: 4 * 3600, what: 'a free booster' },
  chest: { cap: 1, what: 'a bonus chest' },
  dig: { cap: 5, what: 'dig deeper' },
};
