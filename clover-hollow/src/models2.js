// Models for the newer farms: products, crops, trees, stations, animals, producers,
// decorations, houses and biome scenery. Same style as models.js: primitives merged
// into one vertex-coloured geometry per object.
import { Builder, rand, pick } from './util.js';
import { ITEM_BUILD, PLANT_BUILD, C, flowerGeo, rockGeo, bushGeo, fenceRun, pressGeo } from './models.js';

const PI = Math.PI;

// ---------------- Products ----------------
function fishShape(b, col, belly, x = 0, y = 0.075) {
  b.ball(0.1, 1, col, x, y, 0, 2.1, 0.78, 0.72);
  b.ball(0.07, 1, belly, x + 0.02, y - 0.03, 0, 2.2, 0.5, 0.8);
  b.cone(0.085, 0.14, 4, col, x - 0.26, y, 0, 0, 0, PI / 2, 1, 1, 0.35);
  b.cone(0.04, 0.09, 3, col, x - 0.02, y + 0.09, 0, 0, 0, -0.2);
  b.ball(0.018, 0, 0x222222, x + 0.16, y + 0.025, 0.055);
  b.ball(0.018, 0, 0x222222, x + 0.16, y + 0.025, -0.055);
}
function bottle(b, glass, label, cap, h = 0.26) {
  b.cyl(0.095, 0.1, h, 9, glass, 0, h / 2, 0);
  b.cyl(0.045, 0.095, 0.07, 9, glass, 0, h + 0.035, 0);
  b.cyl(0.046, 0.046, 0.05, 8, glass, 0, h + 0.09, 0);
  b.cyl(0.052, 0.052, 0.03, 8, cap, 0, h + 0.125, 0);
  b.cyl(0.103, 0.103, h * 0.4, 9, label, 0, h * 0.48, 0);
}
function basket(b, r = 0.16, h = 0.11, col = 0xc98a4b) {
  b.cyl(r, r * 0.78, h, 10, col, 0, h / 2, 0);
  b.torus(r, 0.018, 4, 12, 0xa66a3e, 0, h, 0, PI / 2, 0, 0);
}

Object.assign(ITEM_BUILD, {
  strawberry(b) {
    b.box(0.34, 0.09, 0.26, 0x7cc35c, 0, 0.045, 0);
    b.box(0.36, 0.02, 0.28, 0x5daa48, 0, 0.09, 0);
    for (const [x, z] of [[-0.1, -0.06], [0.02, -0.07], [0.12, -0.04], [-0.06, 0.06], [0.07, 0.06]]) {
      b.cone(0.06, 0.12, 6, 0xe2334a, x, 0.14, z, PI, 0, 0);
      b.cyl(0.04, 0.035, 0.015, 5, 0x3f9a48, x, 0.205, z);
    }
  },
  watermelon(b) {
    b.ball(0.19, 1, 0x4c9a3e, 0, 0.17, 0, 1.2, 0.9, 1);
    for (let i = 0; i < 4; i++) b.torus(0.17, 0.014, 3, 14, 0x2f6f2c, 0, 0.17, 0, 0, (i * PI) / 4, 0);
    b.cyl(0.012, 0.012, 0.05, 4, 0x6b4226, 0, 0.34, 0);
  },
  jam(b) {
    b.cyl(0.11, 0.11, 0.2, 9, 0xb8283f, 0, 0.1, 0);
    b.cyl(0.114, 0.114, 0.08, 9, 0xfbf1d8, 0, 0.1, 0);
    b.cyl(0.14, 0.11, 0.05, 8, 0xe8455a, 0, 0.225, 0);
    b.cyl(0.08, 0.08, 0.02, 8, 0xf7f4ec, 0, 0.255, 0);
    b.cyl(0.115, 0.115, 0.015, 9, 0xf7f4ec, 0, 0.2, 0);
  },
  lemon(b) {
    b.ball(0.11, 1, 0xf6d743, 0, 0.11, 0, 1.35, 1, 1);
    b.ball(0.03, 0, 0xf2c53d, 0.15, 0.11, 0);
    b.ball(0.05, 0, 0x5dbb57, -0.11, 0.2, 0, 1.6, 0.4, 0.8);
  },
  lemonade(b) {
    b.cyl(0.1, 0.11, 0.27, 9, 0xfff1a0, 0, 0.135, 0);
    b.cyl(0.104, 0.104, 0.06, 9, 0xf7f4ec, 0, 0.27, 0);
    b.cyl(0.065, 0.065, 0.016, 8, 0xf6d743, 0.08, 0.3, 0, PI / 2, 0, 0.2);
    b.cyl(0.012, 0.012, 0.22, 4, 0xe8455a, -0.03, 0.34, 0.02, 0, 0, 0.25);
    b.cyl(0.112, 0.112, 0.06, 9, 0xf6d743, 0, 0.09, 0);
  },
  fish(b) {
    fishShape(b, 0x6fa8d0, 0xdfeef7);
  },
  smokedfish(b) {
    b.box(0.56, 0.035, 0.2, C.wood, 0, 0.018, 0);
    fishShape(b, 0xb5703c, 0xd99a5a, 0, 0.1);
  },
  potato(b) {
    b.ball(0.16, 1, 0xd2b07a, 0, 0.14, 0, 1.1, 0.95, 1);
    b.cyl(0.07, 0.1, 0.06, 7, 0xd2b07a, 0, 0.26, 0);
    b.torus(0.07, 0.015, 3, 8, 0x8b5a3c, 0, 0.25, 0, PI / 2, 0, 0);
    b.ball(0.055, 0, 0xb08a5a, 0.06, 0.31, 0.03, 1.2, 0.9, 1);
    b.ball(0.05, 0, 0xa07a4a, -0.05, 0.3, -0.02, 1.2, 0.9, 1);
  },
  blueberry(b) {
    basket(b, 0.15, 0.1);
    for (let i = 0; i < 12; i++) {
      const a = i * 2.4, r = 0.03 + (i % 4) * 0.03;
      b.ball(0.04, 0, i % 3 ? 0x4a5ab8 : 0x5d6fd0, Math.cos(a) * r, 0.11 + (i % 2) * 0.03, Math.sin(a) * r);
    }
  },
  stew(b) {
    b.cyl(0.17, 0.1, 0.13, 10, 0xe9dcc0, 0, 0.065, 0);
    b.cyl(0.15, 0.15, 0.02, 10, 0xb5532f, 0, 0.12, 0);
    for (const [x, z, c] of [[0.05, 0.04, 0xf08a3c], [-0.06, 0.02, 0xf2e3b0], [0.01, -0.07, 0xf2e3b0], [-0.04, -0.05, 0x5daa48]]) b.box(0.05, 0.03, 0.05, c, x, 0.135, z, 0, rand(0, 3), 0);
    b.cyl(0.015, 0.015, 0.24, 4, 0xb9b4a8, 0.1, 0.2, 0, 0, 0, -0.7);
  },
  wool(b) {
    for (const [x, y, z, r] of [[0, 0.12, 0, 0.13], [0.1, 0.1, 0.05, 0.1], [-0.1, 0.1, -0.03, 0.1], [0.02, 0.2, -0.04, 0.09], [-0.03, 0.09, 0.1, 0.08]]) b.ball(r, 1, 0xf7f4ec, x, y, z);
  },
  scarf(b) {
    b.box(0.42, 0.06, 0.24, 0xd0573f, 0, 0.03, 0);
    b.box(0.4, 0.06, 0.22, 0xd0573f, 0.01, 0.09, 0, 0, 0.06, 0);
    for (const x of [-0.12, 0, 0.12]) b.box(0.04, 0.125, 0.235, 0xf7f4ec, x, 0.06, 0);
    for (let i = 0; i < 5; i++) b.box(0.015, 0.02, 0.06, 0xf7f4ec, 0.22, 0.03, -0.09 + i * 0.045);
  },
  milk(b) {
    bottle(b, 0xf7f4ec, 0x4f8fd8, 0x4f8fd8, 0.24);
  },
  cheese(b) {
    b.cyl(0.2, 0.2, 0.15, 14, 0xf2c53d, 0, 0.075, 0);
    b.cyl(0.204, 0.204, 0.03, 14, 0xd9a82a, 0, 0.015, 0);
    b.cyl(0.204, 0.204, 0.03, 14, 0xd9a82a, 0, 0.135, 0);
    for (const [x, z] of [[0.08, 0.04], [-0.06, 0.09], [-0.05, -0.08], [0.1, -0.08]]) b.cyl(0.025, 0.025, 0.012, 6, 0xd9a82a, x, 0.152, z);
  },
  grape(b) {
    const pts = [[0, 0.2, 0], [-0.06, 0.2, 0.05], [0.06, 0.2, 0.05], [-0.06, 0.2, -0.05], [0.06, 0.2, -0.05], [0, 0.14, 0.04], [-0.05, 0.14, -0.02], [0.05, 0.14, -0.02], [0, 0.08, 0], [0.03, 0.03, 0]];
    pts.forEach(([x, y, z], i) => b.ball(0.05, 1, i % 3 ? 0x7b3fa0 : 0x9a5cc0, x * 1.4, y, z * 1.4));
    b.cyl(0.012, 0.012, 0.08, 4, 0x6b4226, 0, 0.27, 0);
    b.ball(0.07, 0, 0x6aad4c, 0.06, 0.28, 0, 1.5, 0.3, 1.1);
  },
  sunflower(b) {
    for (let i = 0; i < 3; i++) b.cyl(0.014, 0.014, 0.42, 4, 0x5daa48, -0.04, 0.05 + i * 0.03, -0.06 + i * 0.06, 0, 0, PI / 2);
    for (const [y, z] of [[0.08, -0.08], [0.17, 0], [0.08, 0.08]]) {
      b.cyl(0.11, 0.11, 0.025, 12, 0xf6c12d, 0.2, y, z, 0, 0, PI / 2);
      b.cyl(0.055, 0.055, 0.03, 10, 0x6b4226, 0.215, y, z, 0, 0, PI / 2);
    }
    b.box(0.05, 0.08, 0.2, 0xe8455a, -0.05, 0.08, 0);
  },
  grapejuice(b) {
    bottle(b, 0x6a2f8a, 0xf3e6cf, 0x8b5a3c, 0.26);
    b.ball(0.03, 0, 0x7b3fa0, 0, 0.13, 0.1);
  },
  mushroom(b) {
    basket(b, 0.16, 0.09);
    for (const [x, z, s, c] of [[-0.06, 0.02, 1, 0xc9563a], [0.07, -0.03, 0.85, 0xb8734a], [0.0, 0.08, 0.7, 0xc9563a]]) {
      b.cyl(0.03 * s, 0.035 * s, 0.1 * s, 6, 0xf3e6cf, x, 0.1 + 0.05 * s, z);
      b.sphere(0.08 * s, 8, 4, c, x, 0.15 + 0.08 * s, z, 1, 0.6, 1);
      b.ball(0.015, 0, 0xffffff, x + 0.03 * s, 0.17 + 0.1 * s, z + 0.02);
    }
  },
  syrup(b) {
    b.cyl(0.1, 0.11, 0.22, 9, 0xb5652a, 0, 0.11, 0);
    b.cyl(0.04, 0.1, 0.07, 9, 0xb5652a, 0, 0.255, 0);
    b.cyl(0.042, 0.042, 0.05, 8, 0xb5652a, 0, 0.31, 0);
    b.cyl(0.048, 0.048, 0.03, 8, 0xd0573f, 0, 0.345, 0);
    b.torus(0.07, 0.018, 4, 10, 0xb5652a, 0.09, 0.2, 0, 0, 0, 0);
    b.box(0.13, 0.09, 0.01, 0xf3e6cf, 0, 0.11, 0.106);
    b.box(0.05, 0.05, 0.012, 0xd0573f, 0, 0.11, 0.11, 0, 0, PI / 4);
  },
  chestnut(b) {
    b.ball(0.1, 1, 0x7a4a2a, 0, 0.09, 0, 1, 0.85, 1);
    b.ball(0.07, 0, 0xc9a26b, 0, 0.04, 0, 1, 0.5, 1);
    b.cone(0.02, 0.05, 4, 0x5a3520, 0, 0.18, 0);
  },
  roastnut(b) {
    b.cone(0.15, 0.3, 8, 0xe9dcc0, 0, 0.15, 0, PI, 0, 0);
    b.cyl(0.152, 0.152, 0.04, 8, 0xd0573f, 0, 0.25, 0);
    for (const [x, z] of [[0, 0], [0.06, 0.04], [-0.06, 0.03], [0.02, -0.06]]) b.ball(0.05, 0, 0x7a4a2a, x, 0.3, z, 1, 0.85, 1);
  },
  pancake(b) {
    for (let i = 0; i < 3; i++) b.cyl(0.17, 0.17, 0.045, 12, i % 2 ? 0xe39a40 : 0xeaac55, 0, 0.025 + i * 0.048, 0);
    b.cyl(0.15, 0.16, 0.012, 12, 0xb5652a, 0, 0.152, 0);
    b.box(0.06, 0.03, 0.06, 0xfff1a0, 0, 0.17, 0, 0, 0.4, 0);
    b.cyl(0.025, 0.02, 0.06, 5, 0xb5652a, 0.15, 0.12, 0);
  },
});

// ---------------- Crops ----------------
function leafClump(b, n, r, col1, col2, y = 0.08, s = 1) {
  for (let i = 0; i < n; i++) {
    const a = (i / n) * PI * 2 + rand(-0.3, 0.3);
    b.ball(r, 0, i % 2 ? col1 : col2, Math.cos(a) * r * 0.9 * s, y, Math.sin(a) * r * 0.9 * s, 1.2, 0.45, 1);
  }
}
Object.assign(PLANT_BUILD, {
  strawberry: {
    young: () => {
      const b = new Builder();
      leafClump(b, 4, 0.09, 0x4fae4a, 0x6dbb4f, 0.06);
      return b.build();
    },
    ripe: () => {
      const b = new Builder();
      leafClump(b, 6, 0.12, 0x4fae4a, 0x6dbb4f, 0.09);
      for (let i = 0; i < 5; i++) {
        const a = (i / 5) * PI * 2 + 0.3;
        b.cone(0.055, 0.11, 6, 0xe2334a, Math.cos(a) * 0.16, 0.1, Math.sin(a) * 0.16, PI, 0, 0);
      }
      b.ball(0.04, 0, 0xffffff, 0, 0.16, 0);
      return b.build();
    },
  },
  watermelon: {
    young: () => {
      const b = new Builder();
      leafClump(b, 5, 0.11, 0x4fae4a, 0x6dbb4f, 0.05);
      return b.build();
    },
    ripe: () => {
      const b = new Builder();
      leafClump(b, 6, 0.14, 0x4fae4a, 0x6dbb4f, 0.05, 1.6);
      b.ball(0.3, 1, 0x4c9a3e, 0.05, 0.22, 0.05, 1.25, 0.85, 1);
      for (let i = 0; i < 4; i++) b.torus(0.27, 0.02, 3, 14, 0x2f6f2c, 0.05, 0.22, 0.05, 0, (i * PI) / 4, 0);
      return b.build();
    },
  },
  potato: {
    young: () => {
      const b = new Builder();
      leafClump(b, 4, 0.1, 0x5daa48, 0x7cc35c, 0.1);
      return b.build();
    },
    ripe: () => {
      const b = new Builder();
      b.ball(0.24, 0, 0x5daa48, 0, 0.26, 0, 1, 0.8, 1);
      b.ball(0.16, 0, 0x7cc35c, 0.1, 0.38, 0.05);
      for (let i = 0; i < 4; i++) b.ball(0.04, 0, 0xf7f4ec, Math.cos(i * 1.7) * 0.18, 0.44, Math.sin(i * 1.7) * 0.15);
      b.ball(0.09, 0, 0xc9a26b, 0.18, 0.04, 0.12, 1.2, 0.8, 1);
      b.ball(0.08, 0, 0xb08a5a, -0.16, 0.04, 0.1, 1.2, 0.8, 1);
      return b.build();
    },
  },
  blueberry: {
    young: () => {
      const b = new Builder();
      b.ball(0.24, 0, 0x3f8a4a, 0, 0.2, 0, 1, 0.85, 1);
      return b.build();
    },
    ripe: () => {
      const b = new Builder();
      b.ball(0.36, 1, 0x3f8a4a, 0, 0.32, 0, 1, 0.85, 1);
      b.ball(0.24, 1, 0x4f9a55, 0.16, 0.48, 0.08);
      for (let i = 0; i < 16; i++) {
        const a = i * 2.4, y = 0.2 + (i % 5) * 0.08;
        const r = 0.34 * Math.sqrt(1 - ((y - 0.32) / 0.4) ** 2);
        b.ball(0.05, 0, i % 3 ? 0x4a5ab8 : 0x6a7ee0, Math.cos(a) * r, y, Math.sin(a) * r);
      }
      return b.build();
    },
  },
  grape: {
    young: () => {
      const b = new Builder();
      b.box(0.08, 1.1, 0.08, C.woodDark, 0, 0.55, -0.2);
      b.box(0.04, 0.04, 1.2, 0xb9b4a8, 0, 0.95, -0.2, 0, PI / 2, 0);
      leafClump(b, 4, 0.13, 0x5daa48, 0x6dbb4f, 0.85, 1.2);
      return b.build();
    },
    ripe: () => {
      const b = new Builder();
      b.box(0.08, 1.1, 0.08, C.woodDark, 0, 0.55, -0.2);
      b.box(0.04, 0.04, 1.2, 0xb9b4a8, 0, 0.95, -0.2, 0, PI / 2, 0);
      leafClump(b, 6, 0.17, 0x5daa48, 0x7cc35c, 0.92, 1.4);
      for (const x of [-0.25, 0.22]) {
        for (let i = 0; i < 7; i++) b.ball(0.055, 0, i % 2 ? 0x7b3fa0 : 0x9a5cc0, x + ((i % 3) - 1) * 0.06, 0.78 - Math.floor(i / 3) * 0.08, 0.02 + (i % 2) * 0.04);
      }
      return b.build();
    },
  },
  sunflower: {
    young: () => {
      const b = new Builder();
      b.cyl(0.03, 0.04, 0.5, 5, 0x5daa48, 0, 0.25, 0);
      b.ball(0.1, 0, 0x6dbb4f, 0.1, 0.25, 0, 1.4, 0.4, 0.9);
      b.ball(0.1, 0, 0x4fae4a, -0.1, 0.35, 0, 1.4, 0.4, 0.9);
      return b.build();
    },
    ripe: () => {
      const b = new Builder();
      b.cyl(0.035, 0.05, 1.35, 5, 0x5daa48, 0, 0.67, 0);
      b.ball(0.13, 0, 0x6dbb4f, 0.14, 0.55, 0, 1.5, 0.35, 0.9);
      b.ball(0.13, 0, 0x4fae4a, -0.14, 0.8, 0.02, 1.5, 0.35, 0.9);
      for (let i = 0; i < 12; i++) {
        const a = (i / 12) * PI * 2;
        b.ball(0.09, 0, i % 2 ? 0xf6c12d : 0xf7d04a, Math.cos(a) * 0.26, 1.42 + Math.sin(a) * 0.26 * 0.8, 0.08 + Math.sin(a) * 0.1, 1.4, 0.7, 0.3, 0, 0, a);
      }
      b.cyl(0.17, 0.17, 0.08, 12, 0x6b4226, 0, 1.42, 0.1, PI / 2 - 0.45, 0, 0);
      return b.build();
    },
  },
});

// ---------------- Fruit trees ----------------
const FRUIT_PTS = [[0.75, 1.8, 0.35], [-0.6, 1.75, 0.55], [0.15, 2.35, 0.75], [-0.3, 2.3, -0.65], [0.55, 2.0, -0.55], [-0.85, 2.05, -0.1], [0.05, 1.55, 0.85]];
export const TREES = {
  lemon: { leaves: [0x3f9a48, 0x4fae4a, 0x2f8a3c], fruit: (b, x, y, z) => b.ball(0.13, 1, 0xf6d743, x, y, z, 1.3, 1, 1) },
  chestnut: { leaves: [0xe0a030, 0xd98a2a, 0xeab446], trunk: 0x6b4226, fruit: (b, x, y, z) => b.ball(0.14, 0, 0x9a8a3a, x, y, z) },
};
export function fruitTreeGeo(type) {
  const t = TREES[type];
  if (t.geo) return t.geo();
  const b = new Builder();
  b.cyl(0.15, 0.22, 1.3, 6, t.trunk || C.trunk, 0, 0.65, 0);
  b.cyl(0.05, 0.07, 0.6, 5, t.trunk || C.trunk, 0.25, 1.2, 0, 0, 0, -0.8);
  b.ball(0.95, 1, t.leaves[0], 0, 1.9, 0, 1, 0.85, 1);
  b.ball(0.6, 1, t.leaves[1], 0.5, 2.15, 0.25);
  b.ball(0.55, 1, t.leaves[2], -0.45, 2.05, -0.2);
  return b.build();
}
export function fruitGeo(type) {
  if (TREES[type].fruitGeo) return TREES[type].fruitGeo();
  const b = new Builder();
  for (const [x, y, z] of FRUIT_PTS) TREES[type].fruit(b, x, y, z);
  return b.build();
}

// ---------------- Stations ----------------
function stoneRing(b, r, n = 10, col = 0x9c9a92) {
  for (let i = 0; i < n; i++) {
    const a = (i / n) * PI * 2;
    b.dodeca(0.17, col, Math.cos(a) * r, 0.1, Math.sin(a) * r, 1, 0.7, 1, a);
  }
}
export const CONV_GEOS = {
  kettle() {
    const b = new Builder();
    b.box(1.6, 0.7, 1.2, 0xc8664a, 0, 0.35, 0);
    b.box(1.7, 0.08, 1.3, 0xb9b4a8, 0, 0.74, 0);
    b.box(0.5, 0.35, 0.05, 0x2a1d18, 0, 0.3, 0.61);
    b.cyl(0.5, 0.4, 0.5, 12, 0xc87a3a, 0, 1.03, 0);
    b.torus(0.5, 0.04, 4, 16, 0xa9602e, 0, 1.28, 0, PI / 2, 0, 0);
    b.cyl(0.46, 0.46, 0.03, 12, 0xc7324a, 0, 1.25, 0);
    b.cyl(0.025, 0.025, 0.9, 5, C.woodDark, 0.2, 1.5, -0.1, 0.2, 0, -0.5);
    for (let i = 0; i < 4; i++) b.cyl(0.07, 0.07, 0.14, 8, i % 2 ? 0xc7324a : 0xe8455a, -0.55 + i * 0.12, 0.85, 0.45);
    b.cyl(0.13, 0.15, 0.7, 8, 0x8a4330, 0.55, 1.1, -0.4);
    return b.build();
  },
  stand() {
    const b = new Builder();
    b.box(2.0, 0.9, 1.0, 0xf3e6cf, 0, 0.45, 0);
    for (let i = 0; i < 5; i++) b.box(0.4, 0.88, 0.03, i % 2 ? 0xf6d743 : 0xffffff, -0.8 + i * 0.4, 0.45, 0.51);
    b.box(2.1, 0.06, 1.1, C.wood, 0, 0.92, 0);
    for (const x of [-0.95, 0.95]) b.box(0.08, 1.5, 0.08, C.woodDark, x, 1.65, -0.4);
    for (let i = 0; i < 6; i++) b.box(0.37, 0.05, 1.3, i % 2 ? 0xf6d743 : 0xffffff, -0.93 + i * 0.37, 2.42, 0.1, 0.32, 0, 0);
    b.cyl(0.26, 0.26, 0.5, 10, 0xfff1a0, -0.35, 1.2, 0);
    b.cyl(0.27, 0.27, 0.05, 10, 0xb9b4a8, -0.35, 1.47, 0);
    b.cyl(0.04, 0.04, 0.1, 6, 0xb9b4a8, -0.35, 1.0, 0.25, PI / 2, 0, 0);
    for (const [x, z] of [[0.35, 0.1], [0.5, -0.1], [0.62, 0.15], [0.45, 0.25]]) b.ball(0.1, 1, 0xf6d743, x, 1.03, z, 1.3, 1, 1);
    return b.build();
  },
  smoker() {
    const b = new Builder();
    b.box(1.5, 1.4, 1.3, 0x7a5a44, 0, 0.7, 0);
    for (let i = 0; i < 5; i++) b.box(1.52, 0.04, 1.32, 0x5e4433, 0, 0.2 + i * 0.28, 0);
    b.box(1.2, 0.1, 1.6, 0x4a4e55, 0.36, 1.6, 0, 0, 0, -0.6);
    b.box(1.2, 0.1, 1.6, 0x4a4e55, -0.36, 1.6, 0, 0, 0, 0.6);
    b.box(0.5, 0.8, 0.05, 0x3a2a20, 0, 0.45, 0.66);
    b.cyl(0.14, 0.16, 0.8, 8, 0x8a4330, 0.45, 2.0, -0.3);
    for (let i = 0; i < 3; i++) {
      b.box(0.03, 0.3, 0.03, 0x5e4433, -0.4 + i * 0.4, 1.15, 0.72);
      b.ball(0.07, 0, 0xb5703c, -0.4 + i * 0.4, 0.95, 0.72, 0.8, 2.2, 0.7);
    }
    b.box(0.04, 0.04, 1.4, 0x5e4433, 0, 1.3, 0.72, 0, PI / 2, 0);
    return b.build();
  },
  stewpot() {
    const b = new Builder();
    stoneRing(b, 0.95, 10, 0xa9a7a0);
    for (let i = 0; i < 3; i++) {
      const a = (i / 3) * PI * 2 + 0.3;
      b.cyl(0.05, 0.06, 2.3, 5, C.trunk, Math.cos(a) * 0.55, 1.05, Math.sin(a) * 0.55, Math.sin(a) * 0.45, 0, -Math.cos(a) * 0.45);
    }
    b.cyl(0.02, 0.02, 0.6, 4, 0x4a4e55, 0, 1.7, 0);
    b.cyl(0.55, 0.4, 0.5, 12, 0x3b3b40, 0, 1.1, 0);
    b.torus(0.55, 0.045, 4, 16, 0x2e2e33, 0, 1.36, 0, PI / 2, 0, 0);
    b.cyl(0.5, 0.5, 0.03, 12, 0xb5532f, 0, 1.33, 0);
    b.cyl(0.07, 0.07, 1.2, 5, C.trunk, 0, 0.1, 0, 0, 0.6, PI / 2);
    b.cyl(0.07, 0.07, 1.2, 5, C.trunk, 0, 0.1, 0, 0, -0.6, PI / 2);
    return b.build();
  },
  loom() {
    const b = new Builder();
    for (const x of [-0.85, 0.85]) {
      b.box(0.12, 1.8, 0.12, C.woodDark, x, 0.9, -0.3);
      b.box(0.12, 0.9, 0.12, C.woodDark, x, 0.45, 0.5);
      b.box(0.1, 0.1, 0.9, C.wood, x, 0.85, 0.1);
    }
    b.box(1.82, 0.1, 0.1, C.wood, 0, 1.75, -0.3);
    b.box(1.82, 0.1, 0.1, C.wood, 0, 0.85, 0.5);
    b.cyl(0.07, 0.07, 1.7, 8, C.woodLight, 0, 0.88, 0.45, 0, 0, PI / 2);
    for (let i = 0; i < 9; i++) b.box(0.025, 0.9, 0.02, [0xd0573f, 0xf7f4ec, 0xf6cd45][i % 3], -0.64 + i * 0.16, 1.3, -0.3);
    for (let i = 0; i < 4; i++) b.box(1.5, 0.1, 0.03, i % 2 ? 0xd0573f : 0xf7f4ec, 0, 0.95 + i * 0.1, -0.15, 0.6, 0, 0);
    for (const [x, c] of [[-1.25, 0xd0573f], [-1.2, 0xf6cd45], [1.25, 0x5a6fd0]]) b.ball(0.13, 1, c, x, 0.13, 0.6 + (x > 0 ? 0 : (c === 0xf6cd45 ? -0.28 : 0)));
    b.cyl(0.2, 0.2, 0.42, 8, C.wood, 0, 0.21, 1.05);
    return b.build();
  },
  vat() {
    const b = new Builder();
    b.sphere(1.2, 10, 6, 0xb9b4a8, 0, 0, -0.1, 1, 0.95, 1);
    for (let i = 0; i < 14; i++) {
      const a = (i / 14) * PI;
      b.box(0.3, 0.16, 0.1, 0x9c9a92, Math.cos(a) * 0.62, 0.05 + Math.sin(a) * 0.62, 0.98, 0, 0, a + PI / 2);
    }
    b.box(0.8, 0.95, 0.12, C.woodDark, 0, 0.48, 1.02);
    b.ball(0.04, 0, 0xf6cd45, 0.25, 0.5, 1.1);
    b.cyl(0.15, 0.15, 0.5, 8, 0x9c9a92, 0.5, 1.25, -0.4);
    for (const [x, y] of [[-1.15, 0.12], [-1.0, 0.3], [1.1, 0.12]]) b.cyl(0.22, 0.22, 0.16, 12, 0xf2c53d, x, y, 0.6);
    return b.build();
  },
  gpress() {
    return pressGeo(0x7b3fa0, 0x8a5a3c, 0x9a6a48);
  },
  roaster() {
    const b = new Builder();
    for (const x of [-0.7, 0.7]) {
      b.box(0.1, 1.2, 0.1, 0x4a4e55, x, 0.6, -0.3);
      b.box(0.1, 1.2, 0.1, 0x4a4e55, x, 0.6, 0.3);
    }
    b.cyl(0.45, 0.45, 1.3, 12, 0x3b3b40, 0, 1.15, 0, 0, 0, PI / 2);
    for (const x of [-0.5, 0, 0.5]) b.torus(0.46, 0.03, 4, 14, 0x6c7278, x, 1.15, 0, 0, PI / 2, 0);
    b.cyl(0.03, 0.03, 0.4, 5, 0x6c7278, 0.85, 1.15, 0, 0, 0, PI / 2);
    b.box(0.05, 0.35, 0.05, 0x6c7278, 1.05, 1.3, 0);
    b.box(1.2, 0.25, 0.8, 0x6c7278, 0, 0.3, 0);
    b.cyl(0.1, 0.12, 0.9, 8, 0x3b3b40, -0.4, 1.95, -0.25);
    b.box(0.9, 0.6, 0.06, C.wood, 0, 0.5, 0.75);
    b.box(0.95, 0.12, 0.08, 0xd0573f, 0, 0.84, 0.75);
    return b.build();
  },
  griddle() {
    const b = new Builder();
    b.box(1.7, 0.8, 1.0, 0xe9a44a, 0, 0.55, 0);
    b.box(1.8, 0.06, 1.1, C.wood, 0, 0.98, 0);
    b.box(1.2, 0.05, 0.8, 0x2e2e33, -0.15, 1.03, 0);
    for (const x of [-0.6, 0.6]) b.cyl(0.18, 0.18, 0.08, 10, 0x3a3330, x, 0.18, 0.52, PI / 2, 0, 0);
    for (const [x, z] of [[-0.4, -0.15], [0.1, 0.15]]) b.cyl(0.2, 0.2, 0.03, 10, 0xeaac55, x, 1.07, z);
    b.box(0.05, 0.02, 0.35, 0xb9b4a8, 0.55, 1.08, 0, 0, 0.3, 0);
    for (const x of [-0.8, 0.8]) b.box(0.06, 1.2, 0.06, C.woodDark, x, 1.6, -0.45);
    for (let i = 0; i < 5; i++) b.box(0.37, 0.05, 0.9, i % 2 ? 0xd0573f : 0xf7f4ec, -0.74 + i * 0.37, 2.22, -0.2, 0.25, 0, 0);
    b.cyl(0.08, 0.08, 0.2, 6, 0xb5652a, 0.6, 1.1, -0.3);
    return b.build();
  },
};
export const convGeo = (id) => CONV_GEOS[id]();
export const CONV_FIRE = { stewpot: [0, 0.02, 0], roaster: [0, 0.35, 0.05] };

// ---------------- Producers: pier, sheep, cows, mushroom logs, maple taps ----------------
export function sheepGeo() {
  const b = new Builder();
  for (const [x, z] of [[-0.12, -0.18], [0.12, -0.18], [-0.12, 0.18], [0.12, 0.18]]) b.cyl(0.035, 0.035, 0.3, 4, 0x3a3330, x, 0.15, z);
  for (const [x, y, z, r] of [[0, 0.45, 0, 0.26], [0.1, 0.5, 0.15, 0.18], [-0.1, 0.5, -0.15, 0.18], [0, 0.58, 0, 0.18], [0.12, 0.42, -0.12, 0.16], [-0.12, 0.42, 0.13, 0.16]]) b.ball(r, 1, 0xf7f4ec, x, y, z);
  b.ball(0.12, 1, 0x3a3330, 0, 0.55, 0.32, 0.9, 1, 1.2);
  b.ball(0.06, 0, 0xf7f4ec, 0, 0.65, 0.3);
  b.box(0.12, 0.04, 0.06, 0x3a3330, 0.12, 0.58, 0.28, 0, 0, -0.5);
  b.box(0.12, 0.04, 0.06, 0x3a3330, -0.12, 0.58, 0.28, 0, 0, 0.5);
  return b.build();
}
export function cowGeo() {
  const b = new Builder();
  for (const [x, z] of [[-0.2, -0.35], [0.2, -0.35], [-0.2, 0.35], [0.2, 0.35]]) b.cyl(0.06, 0.06, 0.45, 5, 0xf7f4ec, x, 0.22, z);
  b.box(0.56, 0.45, 1.0, 0xf7f4ec, 0, 0.66, 0);
  for (const [x, y, z, w, d] of [[0.2, 0.75, 0.1, 0.2, 0.35], [-0.18, 0.6, -0.25, 0.22, 0.3], [0.05, 0.9, -0.1, 0.3, 0.25]]) b.box(w, 0.2, d, 0x3a3330, x, y, z);
  b.box(0.4, 0.38, 0.4, 0xf7f4ec, 0, 0.85, 0.62);
  b.box(0.36, 0.2, 0.16, 0xf2b8b0, 0, 0.75, 0.83);
  b.box(0.12, 0.08, 0.08, 0x3a3330, 0.22, 1.02, 0.6);
  b.box(0.12, 0.08, 0.08, 0x3a3330, -0.22, 1.02, 0.6);
  b.cone(0.03, 0.12, 4, 0xe9dcc0, 0.12, 1.08, 0.55, 0, 0, -0.4);
  b.cone(0.03, 0.12, 4, 0xe9dcc0, -0.12, 1.08, 0.55, 0, 0, 0.4);
  b.ball(0.08, 0, 0xf2b8b0, 0, 0.42, -0.1);
  b.cyl(0.02, 0.02, 0.45, 4, 0xf7f4ec, 0, 0.6, -0.55, 0.3, 0, 0);
  b.box(0.05, 0.6, 0.02, 0x4f8fd8, 0, 0.62, 0.42, 0.1, 0, 0);
  return b.build();
}
export function seagullGeo() {
  const b = new Builder();
  b.ball(0.12, 0, 0xffffff, 0, 0, 0, 0.8, 0.8, 1.6);
  b.ball(0.07, 0, 0xffffff, 0, 0.08, 0.16);
  b.cone(0.025, 0.08, 4, 0xf6c12d, 0, 0.07, 0.26, PI / 2, 0, 0);
  return b.build();
}

// Later farms register more producers, animals, decorations and houses here (see models3.js).
export const PRODUCER_GEOS = {};
export const DECOR_GEOS = {};
export const HOUSES = {};
export const ANIMAL_GEOS = { sheep: () => sheepGeo(), cow: () => cowGeo() };

export function producerGeo(model) {
  if (PRODUCER_GEOS[model]) return PRODUCER_GEOS[model]();
  const b = new Builder();
  if (model === 'pier') {
    // deck reaching east into the sea, with posts and a moored fishing boat
    b.box(9, 0.14, 1.8, C.woodLight, 4.2, 0.35, 0);
    for (let i = 0; i < 18; i++) b.box(0.05, 0.145, 1.8, C.woodDark, -0.2 + i * 0.5, 0.36, 0);
    for (let i = 0; i < 6; i++)
      for (const z of [-0.85, 0.85]) b.cyl(0.1, 0.1, 1.6, 6, C.trunk, i * 1.75, -0.35, z);
    for (const z of [-0.95, 0.95]) b.box(9, 0.06, 0.06, C.woodDark, 4.2, 0.9, z);
    for (let i = 0; i < 6; i++) for (const z of [-0.95, 0.95]) b.box(0.06, 0.55, 0.06, C.woodDark, i * 1.75, 0.65, z);
    b.cyl(0.25, 0.25, 0.4, 8, 0x5fa8d3, 1.2, 0.62, 0.5);
    b.cyl(0.25, 0.25, 0.4, 8, 0x5fa8d3, 1.7, 0.62, 0.55);
    b.torus(0.3, 0.06, 5, 12, 0xe2453c, 3.2, 0.85, -0.96, 0, 0, 0);
  } else if (model === 'sheep') {
    fenceRun(b, -3.2, -2.6, 3.2, -2.6, 0xf3e6cf);
    fenceRun(b, -3.2, -2.6, -3.2, 2.4, 0xf3e6cf);
    fenceRun(b, 3.2, -2.6, 3.2, -0.4, 0xf3e6cf);
    fenceRun(b, -3.2, 2.4, 1.2, 2.4, 0xf3e6cf);
    // little shed
    b.box(2.0, 1.2, 1.4, 0x8b5a3c, -1.7, 0.6, -1.6);
    b.box(1.3, 0.1, 1.7, 0x6b4226, -1.25, 1.42, -1.6, 0, 0, -0.55);
    b.box(1.3, 0.1, 1.7, 0x6b4226, -2.15, 1.42, -1.6, 0, 0, 0.55);
    b.box(0.6, 0.8, 0.05, 0x3a2a20, -1.7, 0.4, -0.88);
    for (let i = 0; i < 3; i++) b.cyl(0.35, 0.35, 0.5, 8, 0xe9c46a, 1.8 + (i % 2) * 0.4, 0.25 + Math.floor(i / 2) * 0.5, -1.8, PI / 2, 0, 0);
    b.box(1.0, 0.3, 0.4, C.woodDark, 0.6, 0.15, -2.1);
  } else if (model === 'cows') {
    fenceRun(b, -3.4, -2.8, 3.4, -2.8, 0xf3e6cf);
    fenceRun(b, -3.4, -2.8, -3.4, 2.6, 0xf3e6cf);
    fenceRun(b, 3.4, -2.8, 3.4, 2.6, 0xf3e6cf);
    fenceRun(b, 3.4, 2.6, -0.6, 2.6, 0xf3e6cf);
    // red barn
    b.box(3.0, 1.9, 2.4, 0xc8443a, 1.3, 0.95, -1.4);
    b.box(1.8, 0.14, 2.6, 0xf7f4ec, 0.55, 2.2, -1.4, 0, 0, 0.62);
    b.box(1.8, 0.14, 2.6, 0xf7f4ec, 2.05, 2.2, -1.4, 0, 0, -0.62);
    b.cyl(1.55, 1.55, 2.4, 3, 0xc8443a, 1.3, 2.25, -1.4, -PI / 2, 0, 0, 1, 1, 0.46);
    b.box(1.2, 1.3, 0.06, 0xf7f4ec, 1.3, 0.65, -0.17);
    b.box(1.1, 0.06, 0.07, 0xf7f4ec, 1.3, 0.65, -0.13, 0, 0, 0.83);
    b.box(1.1, 0.06, 0.07, 0xf7f4ec, 1.3, 0.65, -0.13, 0, 0, -0.83);
    b.box(0.5, 0.5, 0.05, 0xf7f4ec, 1.3, 1.75, -0.17);
    b.box(1.4, 0.35, 0.5, C.woodDark, -1.6, 0.18, -2.2);
    b.box(1.3, 0.1, 0.4, 0xe9c46a, -1.6, 0.38, -2.2);
  } else if (model === 'logs') {
    for (const [x, z, r, len] of [[-1.6, -1.0, 0.32, 2.6], [0.9, -1.4, 0.36, 3.0], [-0.4, 0.9, 0.3, 2.4], [2.0, 0.6, 0.28, 2.0]]) {
      const ry = rand(-0.4, 0.4);
      b.cyl(r, r, len, 8, 0x7a5a44, x, r, z, 0, ry, PI / 2);
      b.cyl(r * 0.8, r * 0.8, len + 0.02, 8, 0xc9a26b, x, r, z, 0, ry, PI / 2);
      b.cyl(r, r, len - 0.04, 8, 0x7a5a44, x, r, z, 0, ry, PI / 2);
      for (let i = 0; i < 4; i++) {
        const t = (i / 3 - 0.5) * len * 0.8;
        const mx = x + Math.cos(ry) * t, mz = z - Math.sin(ry) * t;
        b.cyl(0.04, 0.05, 0.14, 5, 0xf3e6cf, mx, r * 2 + 0.05, mz);
        b.sphere(0.12, 7, 4, i % 2 ? 0xc9563a : 0xb8734a, mx, r * 2 + 0.13, mz, 1, 0.55, 1);
      }
    }
    for (let i = 0; i < 6; i++) b.cone(0.18, 0.5, 4, 0x4f7a3a, rand(-2.8, 2.8), 0.25, rand(-2, 1.8), rand(-0.4, 0.4), 0, rand(-0.4, 0.4));
  } else if (model === 'maple') {
    for (const [x, z, s] of [[-1.8, -1.2, 1.0], [0.9, -1.8, 1.15], [2.2, 0.6, 0.9]]) {
      b.cyl(0.2 * s, 0.28 * s, 1.6 * s, 6, 0x6b4226, x, 0.8 * s, z);
      b.ball(1.1 * s, 1, 0xd9452a, x, 2.3 * s, z, 1, 0.85, 1);
      b.ball(0.75 * s, 1, 0xe8662f, x + 0.5 * s, 2.6 * s, z + 0.3 * s);
      b.ball(0.65 * s, 1, 0xc23a24, x - 0.5 * s, 2.5 * s, z - 0.2 * s);
      b.cyl(0.13, 0.11, 0.22, 8, 0xb9b4a8, x, 0.8, z + 0.28 * s);
      b.cyl(0.015, 0.015, 0.15, 4, 0x6c7278, x, 1.0, z + 0.22 * s, PI / 2, 0, 0);
    }
    // sugar shack: a small boiling hut
    b.box(1.8, 1.2, 1.3, 0x8b5a3c, -1.0, 0.6, 1.2);
    b.box(1.2, 0.1, 1.5, 0xc8443a, -0.6, 1.38, 1.2, 0, 0, -0.6);
    b.box(1.2, 0.1, 1.5, 0xc8443a, -1.4, 1.38, 1.2, 0, 0, 0.6);
    b.cyl(0.12, 0.14, 0.8, 8, 0x4a4e55, -0.5, 1.8, 0.9);
  }
  return b.build();
}
// Where each producer's goods appear from (local, relative to the producer).
export const PROD_FROM = { pier: [8.2, 0.6, 0], sheep: [0, 0.6, 0], cows: [0, 0.8, 0], logs: [0, 0.7, 0], maple: [0, 1.0, 0] };
// Animals that wander inside a producer: [geo, count, area half-sizes, speed]
export const PROD_ANIMALS = { sheep: ['sheep', 5, [2.6, 1.9], 0.55], cows: ['cow', 3, [2.6, 2.0], 0.45] };

export function crateTableGeo(col = 0x5fa8d3) {
  const b = new Builder();
  b.box(1.3, 0.08, 0.95, C.wood, 0, 0.62, 0);
  for (const [x, z] of [[-0.55, -0.38], [0.55, -0.38], [-0.55, 0.38], [0.55, 0.38]]) b.box(0.08, 0.6, 0.08, C.woodDark, x, 0.3, z);
  b.box(1.1, 0.04, 0.75, col, 0, 0.68, 0);
  return b.build();
}

export function boatGeo(hull = 0x4f8fd8, sail = true) {
  const b = new Builder();
  b.box(2.6, 0.45, 1.0, hull, 0, 0.3, 0);
  b.cone(0.55, 0.9, 4, hull, 1.7, 0.3, 0, 0, PI / 4, -PI / 2, 1, 1, 1);
  b.box(2.7, 0.08, 1.06, 0xf7f4ec, 0, 0.55, 0);
  b.box(2.3, 0.06, 0.8, C.woodLight, 0, 0.5, 0);
  if (sail) {
    b.cyl(0.05, 0.05, 2.6, 5, C.woodDark, 0.2, 1.8, 0);
    b.box(1.2, 0.05, 0.05, C.woodDark, -0.35, 0.9, 0);
  }
  return b.build();
}
export function sailGeo() {
  const b = new Builder();
  const g = new Builder();
  g.cone(0.9, 2.2, 3, 0xffffff, 0, 1.1, 0, 0, 0, 0, 1, 1, 0.05);
  b.merge(g, 0, 0, 0);
  return b.build();
}

// ---------------- Decorations ----------------
export function decorGeo(kind) {
  if (DECOR_GEOS[kind]) return DECOR_GEOS[kind]();
  const b = new Builder();
  if (kind === 'umbrellas') {
    for (const [x, z, c] of [[-1.4, -0.6, 0xe8455a], [0.6, 0.2, 0x4f8fd8], [2.0, -1.2, 0xf6d743]]) {
      b.cyl(0.04, 0.04, 2.2, 5, 0xf7f4ec, x, 1.1, z, 0.08, 0, 0.05);
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * PI * 2;
        b.box(0.75, 0.04, 0.45, i % 2 ? c : 0xffffff, x + Math.cos(a) * 0.5, 2.05, z + Math.sin(a) * 0.5, 0, -a, 0.38);
      }
      b.box(0.7, 0.03, 1.4, i2c(c), x + 0.6, 0.02, z + 0.7);
    }
    // sandcastle
    b.cyl(0.4, 0.5, 0.35, 6, 0xf0d9a0, -0.2, 0.17, 1.6);
    for (let i = 0; i < 4; i++) b.cyl(0.12, 0.14, 0.4, 6, 0xf0d9a0, -0.2 + Math.cos(i * 1.57) * 0.4, 0.35, 1.6 + Math.sin(i * 1.57) * 0.4);
    b.cyl(0.18, 0.2, 0.5, 6, 0xf0d9a0, -0.2, 0.55, 1.6);
    b.box(0.25, 0.15, 0.01, 0xe8455a, -0.1, 1.0, 1.6);
    b.cyl(0.01, 0.01, 0.4, 3, 0x6b4226, -0.2, 0.9, 1.6);
  } else if (kind === 'lighthouse') {
    b.cyl(1.7, 2.0, 0.5, 9, 0x9c9a92, 0, 0.25, 0);
    for (let i = 0; i < 5; i++) b.cyl(0.9 - i * 0.07, 0.97 - i * 0.07, 1.2, 12, i % 2 ? 0xe2453c : 0xf7f4ec, 0, 1.1 + i * 1.2, 0);
    b.cyl(0.85, 0.85, 0.15, 12, 0x3a3330, 0, 7.15, 0);
    b.torus(0.85, 0.04, 4, 16, 0x3a3330, 0, 7.55, 0, PI / 2, 0, 0);
    for (let i = 0; i < 8; i++) b.box(0.04, 0.4, 0.04, 0x3a3330, Math.cos((i / 8) * PI * 2) * 0.85, 7.35, Math.sin((i / 8) * PI * 2) * 0.85);
    b.cyl(0.62, 0.62, 0.1, 10, 0x3a3330, 0, 8.4, 0);
    b.cone(0.75, 0.7, 10, 0xe2453c, 0, 8.8, 0);
    b.ball(0.12, 0, 0xf6cd45, 0, 9.2, 0);
    b.box(0.5, 0.9, 0.05, 0x3a2a20, 0, 0.9, 0.9);
    for (let i = 0; i < 6; i++) rockGeo(b, Math.cos(i) * 2.1, Math.sin(i) * 2.1, rand(0.6, 1.0));
  } else if (kind === 'snowman') {
    for (const [x, z, s] of [[-1.0, 0, 1.0], [0.8, -0.4, 0.8], [0.1, 0.9, 0.55]]) {
      b.ball(0.5 * s, 1, 0xf7f9fc, x, 0.45 * s, z);
      b.ball(0.36 * s, 1, 0xf7f9fc, x, 1.1 * s, z);
      b.ball(0.26 * s, 1, 0xf7f9fc, x, 1.6 * s, z);
      b.cone(0.05 * s, 0.25 * s, 5, 0xf08a3c, x, 1.6 * s, z + 0.32 * s, PI / 2, 0, 0);
      b.ball(0.035 * s, 0, 0x222222, x - 0.09 * s, 1.68 * s, z + 0.22 * s);
      b.ball(0.035 * s, 0, 0x222222, x + 0.09 * s, 1.68 * s, z + 0.22 * s);
      b.cyl(0.3 * s, 0.3 * s, 0.1 * s, 10, pick([0xd0573f, 0x4f8fd8, 0x5aa469]), x, 1.38 * s, z);
      b.cyl(0.2 * s, 0.2 * s, 0.3 * s, 8, 0x2e2e33, x, 1.95 * s, z);
      b.cyl(0.3 * s, 0.3 * s, 0.04 * s, 8, 0x2e2e33, x, 1.82 * s, z);
      b.cyl(0.02, 0.02, 0.6 * s, 3, 0x6b4226, x + 0.4 * s, 1.15 * s, z, 0, 0, 0.9);
    }
  } else if (kind === 'rink') {
    b.cyl(3.2, 3.3, 0.12, 20, 0xf3f6fb, 0, 0.06, 0, 0, 0, 0, 1.3, 1, 1);
    b.cyl(2.9, 2.9, 0.14, 20, 0xbfe2f5, 0, 0.08, 0, 0, 0, 0, 1.3, 1, 1);
    for (let i = 0; i < 6; i++) b.box(rand(0.6, 1.6), 0.005, 0.03, 0xe6f4fb, rand(-2, 2), 0.155, rand(-1.8, 1.8), 0, rand(0, PI), 0);
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * PI * 2;
      b.ball(0.35, 0, 0xf7f9fc, Math.cos(a) * 3.9, 0.12, Math.sin(a) * 3.0, 1.3, 0.5, 1);
    }
    b.box(1.4, 0.08, 0.35, C.wood, -3.0, 0.45, -2.5, 0, 0.6, 0);
    for (const x of [-0.5, 0.5]) b.box(0.08, 0.45, 0.3, C.woodDark, -3.0 + x * 0.83, 0.22, -2.5 + x * 0.56, 0, 0.6, 0);
  } else if (kind === 'cabin') {
    b.box(4.0, 2.2, 3.2, 0x8b5a3c, 0, 1.1, 0);
    for (let i = 0; i < 7; i++) b.cyl(0.16, 0.16, 4.1, 6, i % 2 ? 0x7a4a2a : 0x9a6a48, 0, 0.16 + i * 0.31, 1.62, 0, 0, PI / 2);
    b.box(4.6, 0.2, 2.5, 0x5e4433, 0, 2.85, 0.9, -0.7, 0, 0);
    b.box(4.6, 0.2, 2.5, 0x5e4433, 0, 2.85, -0.9, 0.7, 0, 0);
    b.cyl(1.98, 1.98, 4.0, 3, 0x8b5a3c, 0, 2.6, 0, -PI / 2, 0, -PI / 2, 1, 1, 0.55);
    b.box(0.6, 1.6, 0.6, 0x9c9a92, 1.3, 3.0, -0.4);
    b.box(0.8, 1.3, 0.06, 0x5e4433, 0, 0.65, 1.65);
    for (let i = 0; i < 10; i++) b.cyl(0.14, 0.14, 0.7, 6, 0x9a6a48, -2.4, 0.15 + (i % 3) * 0.26, -0.8 + Math.floor(i / 3) * 0.3, PI / 2, 0, 0);
  } else if (kind === 'scarecrow') {
    b.box(0.08, 2.2, 0.08, C.woodDark, 0, 1.1, 0);
    b.box(1.6, 0.08, 0.08, C.woodDark, 0, 1.6, 0);
    b.box(0.7, 0.8, 0.35, 0x5a7d9a, 0, 1.4, 0);
    b.box(0.5, 0.15, 0.36, 0xd0573f, 0, 1.15, 0.01);
    for (const x of [-0.6, 0.6]) b.box(0.45, 0.22, 0.22, 0x5a7d9a, x, 1.6, 0);
    b.ball(0.25, 1, 0xe9d49a, 0, 2.05, 0);
    b.cyl(0.45, 0.45, 0.05, 10, 0xd9a443, 0, 2.25, 0);
    b.cone(0.22, 0.3, 8, 0xd9a443, 0, 2.42, 0);
    for (const [x, z] of [[-1.3, 0.7], [1.2, 0.5], [0.9, -0.9]]) {
      b.box(0.9, 0.5, 0.6, 0xe9c46a, x, 0.25, z, 0, rand(-0.4, 0.4), 0);
    }
    for (const [x, z] of [[-0.6, 1.0], [0.5, 1.1], [1.5, 1.4]]) {
      for (let i = 0; i < 6; i++) {
        const a = (i / 6) * PI * 2;
        b.ball(0.15, 1, i % 2 ? 0xf28c28 : 0xf39b38, x + Math.cos(a) * 0.09, 0.16, z + Math.sin(a) * 0.09);
      }
      b.cyl(0.03, 0.04, 0.1, 5, 0x5a7d3a, x, 0.33, z);
    }
  } else if (kind === 'lanterns') {
    for (let i = 0; i < 5; i++) {
      const x = -3.4 + i * 1.7;
      b.box(0.08, 2.0, 0.08, C.woodDark, x, 1.0, 0);
      b.box(0.4, 0.06, 0.06, C.woodDark, x + 0.15, 1.98, 0);
    }
    for (let i = 0; i < 8; i++) M_flowerless(b, rand(-3.5, 3.5), rand(0.8, 1.6));
  } else if (kind === 'gazebo') {
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * PI * 2;
      b.box(0.14, 2.2, 0.14, 0xf7f4ec, Math.cos(a) * 1.8, 1.1, Math.sin(a) * 1.8);
    }
    b.cyl(2.1, 2.2, 0.25, 6, C.woodLight, 0, 0.12, 0);
    b.cone(2.6, 1.4, 6, 0xc8443a, 0, 2.9, 0);
    b.cyl(2.25, 2.25, 0.12, 6, 0xf7f4ec, 0, 2.2, 0);
    b.ball(0.15, 0, 0xf6cd45, 0, 3.7, 0);
    for (let i = 0; i < 3; i++) {
      const a = (i / 3) * PI * 2 + 0.5;
      b.box(1.0, 0.08, 0.35, C.wood, Math.cos(a) * 1.3, 0.5, Math.sin(a) * 1.3, 0, -a, 0);
    }
    for (let i = 0; i < 14; i++) flowerGeo(b, Math.cos(i * 0.45) * 2.6, Math.sin(i * 0.45) * 2.6, pick([0xf6c12d, 0xe8662f, 0xffffff, 0xd9452a]));
  }
  return b.build();
}
function i2c(c) {
  return c === 0xf6d743 ? 0x5fa8d3 : c === 0x4f8fd8 ? 0xf6d743 : 0x4f8fd8;
}
function M_flowerless(b, x, z) {
  b.ball(0.32, 0, pick([0xe8662f, 0xd9452a, 0xf6c12d]), x, 0.03, z, 1.4, 0.15, 1);
}
// Paper lanterns that glow at night (drawn with the lamp glass material).
export function lanternGlassGeo() {
  const b = new Builder();
  for (let i = 0; i < 5; i++) {
    const x = -3.4 + i * 1.7;
    b.ball(0.18, 1, 0xffffff, x + 0.3, 1.72, 0, 1, 1.25, 1);
  }
  return b.build();
}

// ---------------- Houses ----------------
// Returns { body, glass } so windows can glow at night.
export function farmhouse(style) {
  if (HOUSES[style]) return HOUSES[style]();
  const S = {
    coast: { wall: 0xbfe1ef, roof: 0xf7f4ec, trim: 0xffffff, door: 0x4f8fd8, base: 0xe8dcc0 },
    alpine: { wall: 0x8b5a3c, roof: 0x5e4433, trim: 0xf7f4ec, door: 0x5e4433, base: 0x9c9a92 },
    autumn: { wall: 0xe8d2b0, roof: 0x8a3a2a, trim: 0xf7f4ec, door: 0x6b4226, base: 0xa5a39a },
  }[style];
  const b = new Builder(), g = new Builder();
  b.box(4.2, 2.4, 3.4, S.wall, 0, 1.2, 0);
  if (style === 'alpine') for (let i = 0; i < 8; i++) b.cyl(0.15, 0.15, 4.25, 6, i % 2 ? 0x7a4a2a : 0x9a6a48, 0, 0.15 + i * 0.3, 1.72, 0, 0, PI / 2);
  b.box(4.4, 0.25, 3.6, S.base, 0, 0.12, 0);
  b.box(4.7, 0.18, 2.6, S.roof, 0, 3.16, 0.95, -0.661, 0, 0);
  b.box(4.7, 0.18, 2.6, S.roof, 0, 3.16, -0.95, 0.661, 0, 0);
  b.cyl(2.08, 2.08, 4.2, 3, S.wall, 0, 2.867, 0, -PI / 2, 0, -PI / 2, 1, 1, 0.449);
  b.box(0.45, 1.1, 0.45, style === 'alpine' ? 0x9c9a92 : 0xa9533b, 1.2, 3.6, -0.5);
  b.box(0.8, 1.3, 0.06, S.door, 0, 0.75, 1.76);
  b.ball(0.05, 0, 0xf6cd45, 0.25, 0.75, 1.8);
  for (const x of [-1.4, 1.4]) {
    g.box(0.8, 0.7, 0.05, 0xffffff, x, 1.55, 1.76);
    b.box(0.9, 0.08, 0.08, S.trim, x, 1.55, 1.79);
    b.box(0.08, 0.8, 0.08, S.trim, x, 1.55, 1.79);
    b.box(0.95, 0.12, 0.3, 0x8b5a3c, x, 1.15, 1.9);
    for (let i = 0; i < 4; i++) b.ball(0.09, 0, pick(style === 'autumn' ? [0xe8662f, 0xf6c12d, 0xd9452a] : [0xef8fae, 0xf6cd45, 0xe76f51, 0xffffff]), x - 0.33 + i * 0.22, 1.27, 1.9);
  }
  b.box(2.0, 0.12, 1.2, C.wood, 0, 0.3, 2.25);
  b.box(0.1, 1.6, 0.1, C.woodDark, -0.9, 1.05, 2.75);
  b.box(0.1, 1.6, 0.1, C.woodDark, 0.9, 1.05, 2.75);
  b.box(2.2, 0.1, 1.4, style === 'coast' ? 0x4f8fd8 : 0x8b5a3c, 0, 1.9, 2.25, 0.15, 0, 0);
  return { body: b.build(), glass: g.build() };
}
// The original Hollow farmhouse windows, as glass that can glow.
export function hollowWindows() {
  const g = new Builder();
  for (const x of [-1.4, 1.4]) g.box(0.8, 0.7, 0.05, 0xffffff, x, 1.55, 1.73);
  return g.build();
}
export function cabinWindows() {
  const g = new Builder();
  for (const x of [-1.2, 1.2]) g.box(0.7, 0.6, 0.05, 0xffffff, x, 1.3, 1.66);
  return g.build();
}

// ---------------- Biome scenery pieces (added to a Builder) ----------------
export function palmGeo(b, x, z, s = 1) {
  const lean = rand(-0.25, 0.25), lz = rand(-0.2, 0.2);
  for (let i = 0; i < 6; i++) {
    const t = i / 6;
    b.cyl(0.16 * s * (1 - t * 0.3), 0.18 * s * (1 - t * 0.3), 0.62 * s, 6, i % 2 ? 0x9a7a52 : 0x8a6a45, x + lean * t * 3 * s, (0.31 + i * 0.58) * s, z + lz * t * 3 * s);
  }
  const tx = x + lean * 3 * s, ty = 3.55 * s, tz = z + lz * 3 * s;
  for (let i = 0; i < 7; i++) {
    const a = (i / 7) * PI * 2 + rand(-0.2, 0.2);
    b.box(1.8 * s, 0.05, 0.42 * s, i % 2 ? 0x3f9a48 : 0x5dbb57, tx + Math.cos(a) * 0.8 * s, ty - 0.2 * s, tz + Math.sin(a) * 0.8 * s, 0, -a, -0.35);
  }
  for (let i = 0; i < 3; i++) b.ball(0.12 * s, 0, 0x7a5a2a, tx + Math.cos(i * 2) * 0.18 * s, ty - 0.18 * s, tz + Math.sin(i * 2) * 0.18 * s);
}
export function snowPineGeo(b, x, z, s = 1) {
  b.cyl(0.15 * s, 0.22 * s, 0.8 * s, 5, C.trunk, x, 0.4 * s, z);
  const ry = rand(0, 3);
  b.cone(1.15 * s, 1.5 * s, 7, 0x2a7a55, x, 1.3 * s, z, 0, ry, 0);
  b.cone(0.95 * s, 0.6 * s, 7, 0xf3f6fb, x, 1.82 * s, z, 0, ry, 0);
  b.cone(0.9 * s, 1.3 * s, 7, 0x2f8a5f, x, 2.0 * s, z, 0, ry + 0.3, 0);
  b.cone(0.72 * s, 0.5 * s, 7, 0xf3f6fb, x, 2.45 * s, z, 0, ry + 0.3, 0);
  b.cone(0.62 * s, 1.1 * s, 7, 0x2a7a55, x, 2.65 * s, z, 0, ry, 0);
  b.cone(0.42 * s, 0.55 * s, 7, 0xf7f9fc, x, 3.05 * s, z, 0, ry, 0);
}
export function autumnTreeGeo(b, x, z, s = 1) {
  b.cyl(0.14 * s, 0.2 * s, 1.2 * s, 5, 0x6b4226, x, 0.6 * s, z);
  const c = pick([0xe8662f, 0xd9452a, 0xf6b13d, 0xe0a030, 0xc23a24]);
  const c2 = pick([0xf6c12d, 0xe8662f, 0xf28c28]);
  b.ball(0.95 * s, 1, c, x, 1.8 * s, z, 1, 0.9, 1);
  b.ball(0.6 * s, 1, c2, x + 0.35 * s, 2.15 * s, z + 0.3 * s);
}
export function mountainGeo(b, x, z, s = 1, snow = true) {
  const ry = rand(0, PI);
  b.cone(6 * s, 9 * s, 6, pick([0x8a92a0, 0x7d8696, 0x949cab]), x, 4.5 * s, z, 0, ry, 0);
  if (snow) b.cone(2.75 * s, 4.1 * s, 6, 0xf7f9fc, x, 6.97 * s, z, 0, ry, 0);
  b.cone(4 * s, 6 * s, 6, pick([0x8a92a0, 0x7d8696]), x + 4.5 * s, 3 * s, z + 1.5 * s, 0, ry + 0.5, 0);
  if (snow) b.cone(1.5 * s, 2.2 * s, 6, 0xf7f9fc, x + 4.5 * s, 4.9 * s, z + 1.5 * s, 0, ry + 0.5, 0);
}
export function leafPileGeo(b, x, z, s = 1) {
  for (let i = 0; i < 4; i++) b.ball(0.35 * s, 0, pick([0xe8662f, 0xd9452a, 0xf6b13d]), x + rand(-0.3, 0.3) * s, 0.06, z + rand(-0.3, 0.3) * s, 1.3, 0.35, 1);
}
export function shellGeo(b, x, z) {
  b.cone(0.09, 0.06, 6, pick([0xf7e3d4, 0xf2c9b0, 0xffffff]), x, 0.03, z, 0, rand(0, 3), 0);
}
export function snowBankGeo(b, x, z, s = 1) {
  b.ball(0.6 * s, 1, 0xf7f9fc, x, 0.05, z, 1.6, 0.45, 1);
}
export { bushGeo, rockGeo, flowerGeo };
