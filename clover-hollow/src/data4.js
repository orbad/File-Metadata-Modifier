// Tuning for the 4.0 systems: boosters, curios, expeditions, daily tasks, VIP guests,
// crew names and the Grand Harvest heirlooms. Pure data, no game state.

// ---------- boosters: one-off power-ups that run for a few minutes of play ----------
export const BOOSTS = [
  { id: 'grow', name: 'Growth spurt', desc: 'Crops, animals and kitchens work twice as fast', secs: 180, icon: 'b_grow' },
  { id: 'crowd', name: 'Town crier', desc: 'Shoppers come twice as often', secs: 180, icon: 'b_crowd' },
  { id: 'gold', name: 'Golden glow', desc: 'Golden crops four times as common', secs: 150, icon: 'b_gold' },
  { id: 'rush', name: 'Coffee break', desc: 'You and your helpers move 50% faster', secs: 180, icon: 'b_rush' },
  { id: 'price', name: 'Sale fever', desc: 'Everything sells for 50% more', secs: 150, icon: 'b_price' },
];
export const BOOST_MAX_SECS = 600;

// ---------- curios: keepsakes dug up on the farms or brought home from expeditions ----------
export const RARITY = [
  { name: 'Common', w: 50, color: '#8fbf6a' },
  { name: 'Uncommon', w: 30, color: '#4fa8e8' },
  { name: 'Rare', w: 15, color: '#b06ce8' },
  { name: 'Legendary', w: 5, color: '#f0a020' },
];
// One set per farm. Completing a set gives its bonus for good; every curio found adds 1% to prices.
export const CURIO_SETS = [
  { id: 'hollow', name: 'Farmstead keepsakes', bonus: 'Crops and animals grow 5% faster', items: [['horseshoe', 'Lucky horseshoe'], ['rollingpin', 'Grandma’s rolling pin'], ['cowbell', 'Brass cow bell'], ['pocketwatch', 'Old pocket watch']] },
  { id: 'bay', name: 'Seaside treasures', bonus: 'Truck orders pay 15% more', items: [['conch', 'Conch shell'], ['bottle', 'Message in a bottle'], ['doubloon', 'Pirate doubloon'], ['shipbottle', 'Ship in a bottle']] },
  { id: 'ridge', name: 'Mountain finds', bonus: 'Helpers work 8% faster', items: [['icicle', 'Never-melt icicle'], ['ammonite', 'Ammonite fossil'], ['compass', 'Explorer’s compass'], ['tusk', 'Mammoth tusk']] },
  { id: 'grove', name: 'Woodland wonders', bonus: 'Valley orders pay 1 more seed', items: [['feather', 'Owl feather'], ['lantern', 'Fairy lantern'], ['amber', 'Amber drop'], ['goldleaf', 'Golden leaf']] },
  { id: 'station', name: 'Space keepsakes', bonus: 'Farms save 20% more while you are away', items: [['moonrock', 'Moon rock'], ['patch', 'Mission patch'], ['satellite', 'Tiny satellite'], ['helmet', 'First astronaut’s helmet']] },
  { id: 'lumina', name: 'Lumina glimmers', bonus: 'Golden crops 30% more common', items: [['glowpebble', 'Glow pebble'], ['mothwing', 'Moth wing'], ['starorb', 'Star orb'], ['starseed', 'Starseed']] },
  { id: 'bubble', name: 'Bubblon pearls', bonus: 'Shoppers come 8% more often', items: [['spiral', 'Spiral shell'], ['seastar', 'Sea star'], ['rainbowpearl', 'Rainbow pearl'], ['jellycrown', 'Jelly crown']] },
  { id: 'crystal', name: 'Crystara relics', bonus: 'Everything sells for 10% more', items: [['prism', 'Prism'], ['cometshard', 'Comet shard'], ['aliencoin', 'Alien coin'], ['singing', 'Singing crystal']] },
];
// id -> { id, name, set, r (rarity index) }
export const CURIOS = {};
for (const s of CURIO_SETS) s.items.forEach(([id, name], r) => (CURIOS[id] = { id, name, set: s.id, r }));
export const CURIO_COUNT = Object.keys(CURIOS).length;
export const DIG_LEVEL = 4;

// ---------- expeditions: real-time trips that bring back curios, boosters, seeds and cash ----------
// `gate` is the farm you must own; `cost` is in that farm's money (multiplied by its econ).
export const TRIPS = [
  { id: 'woods', name: 'Whispering Woods', blurb: 'Old trails behind the hollow', mins: 5, gate: 'hollow', set: 'hollow' },
  { id: 'cove', name: 'Sunken Cove', blurb: 'Rock pools at low tide', mins: 15, gate: 'bay', set: 'bay' },
  { id: 'caves', name: 'Glacier Caves', blurb: 'Blue ice under the peaks', mins: 30, gate: 'ridge', set: 'ridge' },
  { id: 'ruins', name: 'Old Mill Ruins', blurb: 'Mossy stones deep in the grove', mins: 60, gate: 'grove', set: 'grove' },
  { id: 'craters', name: 'Moon Craters', blurb: 'Dusty dips on the near moon', mins: 90, gate: 'station', set: 'station' },
  { id: 'aurora', name: 'Aurora Rings', blurb: 'Glowing arches over Lumina', mins: 120, gate: 'lumina', set: 'lumina' },
  { id: 'reef', name: 'Nebula Reef', blurb: 'A pink cloud full of bubbles', mins: 180, gate: 'bubble', set: 'bubble' },
  { id: 'comet', name: 'Comet Tail', blurb: 'Glittering ice behind a comet', mins: 240, gate: 'crystal', set: 'crystal' },
];
export const TRIP_LEVEL = 6;
export const VESSELS = ['Hot-air balloon', 'Sailboat', 'Star shuttle', 'Sky galleon', 'Comet skiff', 'Cloud zeppelin'];

// ---------- daily tasks ----------
export const TASK_LEVEL = 3;

// ---------- VIP guests ----------
export const VIP_LEVEL = 6;
export const VIPS = {
  valley: [
    { who: 'A food critic', look: { hat: 'top', hatColor: 0x2b2d42, shirt: 0x8d2b3f, pants: 0x2b2d42 } },
    { who: 'The mayor', look: { hat: 'top', hatColor: 0x3a3f6a, shirt: 0x3a3f6a, pants: 0x2b2d42, sash: true } },
    { who: 'A travelling queen', look: { hat: 'crown', shirt: 0x7b3fa0, pants: 0x4a2a6a, sash: true } },
  ],
  astro: [{ who: 'The star admiral', look: { hat: 'astro', hatColor: 0xf6c12d, shirt: 0xf3f4f8, pants: 0xdfe3ec, sash: true } }],
  alien: [
    { who: 'Alien royalty', look: { alien: 2, hat: 'crown', shirt: 0xf08ad0, pants: 0x5e548e, sash: true } },
    { who: 'A space celebrity', look: { alien: 0, hat: 'top', hatColor: 0x2b2d42, shirt: 0x22b8b0, pants: 0x2b2d42 } },
  ],
};

// ---------- crew: helpers have names and grow more skilled with every load ----------
export const CREW_NAMES = {
  farm: ['Rosie', 'Ben', 'Mabel', 'Otis', 'Hazel', 'Juniper', 'Pip', 'Wren', 'Bramble', 'Daisy', 'Tom', 'Ivy', 'Moss', 'Fern', 'Hugo', 'Nell', 'Rufus', 'Poppy', 'Basil', 'Clem', 'Dot', 'Alfie'],
  astro: ['Nova', 'Cosmo', 'Luna', 'Orion', 'Vega', 'Skye', 'Juno', 'Comet', 'Atlas', 'Lyra'],
  alien: ['Zib', 'Blorp', 'Quix', 'Yoop', 'Mibbo', 'Zuzu', 'Plim', 'Gorp', 'Fizzle', 'Oobo', 'Tik', 'Wub', 'Glim', 'Squee'],
};
export const CREW_MAX = 10;
export const crewNeed = (lvl) => Math.round(25 * Math.pow(lvl, 1.5));

// ---------- the Grand Harvest: start the valley again for golden acorns and heirlooms ----------
export const HARVEST_REQ = 'ridge'; // the farm you must own before the first Grand Harvest
export const acornsFor = (earned, hoard = 0, mul = 1) => Math.floor(3 * Math.pow(Math.max(0, earned) / 1e6, 0.25) * (1 + 0.1 * hoard) * mul);
export const ACORN_BONUS = 0.01; // every acorn ever earned: +1% prices
export const HEIRLOOMS = [
  { id: 'renown', name: 'Valley renown', desc: 'Goods sell for 10% more', max: 10, base: 4, icon: 'tag' },
  { id: 'soil', name: 'Heirloom soil', desc: 'Crops and animals grow 6% faster', max: 10, base: 3, icon: 'sprout' },
  { id: 'crew', name: 'Loyal crew', desc: 'Helpers work 8% faster and carry 1 more', max: 5, base: 4, icon: 'hat' },
  { id: 'recipes', name: 'Family recipes', desc: 'Kitchens and presses work 8% faster', max: 5, base: 3, icon: 'gear' },
  { id: 'famous', name: 'Famous name', desc: 'Shoppers come 6% more often', max: 5, base: 4, icon: 'heart' },
  { id: 'deeds', name: 'Land deeds', desc: 'Farms and buildings cost 8% less', max: 5, base: 6, icon: 'map' },
  { id: 'nest', name: 'Nest egg', desc: 'Start each new valley with 1k, 10k or 100k', max: 3, base: 5, icon: 'bill' },
  { id: 'tools', name: 'Family tools', desc: 'Start with a bigger basket and comfier boots', max: 3, base: 4, icon: 'basket' },
  { id: 'owls', name: 'Night owls', desc: 'Farms save 20% more while you are away', max: 5, base: 3, icon: 'moon' },
  { id: 'roots', name: 'Golden roots', desc: 'Golden crops 25% more common', max: 4, base: 4, icon: 'goldstar' },
  { id: 'wise', name: 'Wise farmer', desc: 'Earn 15% more experience', max: 5, base: 3, icon: 'scroll' },
  { id: 'explorer', name: 'Explorer’s map', desc: 'One more expedition at a time, trips 10% quicker', max: 2, base: 10, icon: 'balloon' },
  { id: 'hoard', name: 'Acorn hoard', desc: '10% more acorns from each Grand Harvest', max: 5, base: 8, icon: 'acorn' },
];
export const heirCost = (h, lvl) => h.base * (lvl + 1);
