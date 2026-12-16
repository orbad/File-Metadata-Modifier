// Models for Starfield Station and the alien planets: products, crops, trees, stations,
// animals, producers, decorations, houses, scenery and the hover truck. Same style as
// models.js: primitives merged into one vertex-coloured geometry per object.
import { Builder, rand, pick } from './util.js';
import { ITEM_BUILD, PLANT_BUILD, C, rockGeo, flowerGeo } from './models.js';
import { TREES, CONV_GEOS, PRODUCER_GEOS, DECOR_GEOS, HOUSES, ANIMAL_GEOS, PROD_FROM, PROD_ANIMALS } from './models2.js';

const PI = Math.PI;
const METAL = 0xb9c2d0, WHITE = 0xf3f4f8, STEEL = 0x8f98aa;

// ---------------- small helpers ----------------
function basket(b, r = 0.16, h = 0.1, col = 0xc98a4b, rim = 0xa66a3e) {
  b.cyl(r, r * 0.78, h, 10, col, 0, h / 2, 0);
  b.torus(r, 0.018, 4, 12, rim, 0, h, 0, PI / 2, 0, 0);
}
function bottle(b, glass, label, cap, h = 0.26) {
  b.cyl(0.095, 0.1, h, 9, glass, 0, h / 2, 0);
  b.cyl(0.045, 0.095, 0.07, 9, glass, 0, h + 0.035, 0);
  b.cyl(0.046, 0.046, 0.05, 8, glass, 0, h + 0.09, 0);
  b.cyl(0.052, 0.052, 0.03, 8, cap, 0, h + 0.125, 0);
  b.cyl(0.103, 0.103, h * 0.4, 9, label, 0, h * 0.48, 0);
}
function jar(b, fill, lid, h = 0.2, r = 0.11, seg = 9) {
  b.cyl(r, r, h, seg, fill, 0, h / 2, 0);
  b.cyl(r + 0.004, r + 0.004, h * 0.4, seg, 0xfbf1d8, 0, h / 2, 0);
  b.cyl(r + 0.02, r + 0.01, 0.05, seg, lid, 0, h + 0.025, 0);
  b.cyl(r * 0.7, r * 0.7, 0.02, seg, 0xf7f4ec, 0, h + 0.055, 0);
}
function leafClump(b, n, r, col1, col2, y = 0.08, s = 1) {
  for (let i = 0; i < n; i++) {
    const a = (i / n) * PI * 2 + rand(-0.3, 0.3);
    b.ball(r, 0, i % 2 ? col1 : col2, Math.cos(a) * r * 0.9 * s, y, Math.sin(a) * r * 0.9 * s, 1.2, 0.45, 1);
  }
}
function star(b, r, col, x, y, z, flat = 0.35) {
  b.gem(r, col, x, y, z, 1, 1, flat);
  b.gem(r * 0.7, col, x, y, z, 1, 1, flat, 0, 0, PI / 4);
}
// a branch of `len` leaning out from (x,y,z) towards angle `a`
function branch(b, r, len, col, x, y, z, a, lean) {
  const dx = Math.cos(a) * Math.sin(lean), dz = Math.sin(a) * Math.sin(lean), dy = Math.cos(lean);
  b.cyl(r * 0.7, r, len, 5, col, x + (dx * len) / 2, y + (dy * len) / 2, z + (dz * len) / 2, Math.sin(a) * lean, 0, -Math.cos(a) * lean);
  return [x + dx * len, y + dy * len, z + dz * len];
}

// ================= Products =================
Object.assign(ITEM_BUILD, {
  // ---- Starfield Station ----
  fizzberry(b) {
    basket(b, 0.15, 0.1, 0xb9c2d0, 0x8a94a8);
    for (let i = 0; i < 13; i++) {
      const a = i * 2.4, r = 0.03 + (i % 4) * 0.03;
      b.ball(0.042, 0, i % 3 ? 0x4aa3f0 : 0x8ad8ff, Math.cos(a) * r, 0.11 + (i % 2) * 0.03, Math.sin(a) * r);
    }
    for (const [x, z] of [[0.04, 0.03], [-0.05, -0.02], [0.0, -0.07]]) b.ball(0.016, 0, 0xffffff, x, 0.17, z);
  },
  squash(b) {
    b.ball(0.17, 1, 0xf6a531, 0, 0.15, 0, 1.25, 0.82, 1);
    for (let i = 0; i < 4; i++) b.torus(0.15, 0.012, 3, 14, 0xffe066, 0, 0.15, 0, 0, (i * PI) / 4, 0);
    b.cyl(0.02, 0.03, 0.08, 5, 0x5a7d3a, 0, 0.3, 0);
    b.box(0.16, 0.012, 0.1, 0x3a5fd0, 0.08, 0.31, 0, 0, 0.3, 0.3);
    b.box(0.165, 0.014, 0.012, 0x9fb8f0, 0.08, 0.31, 0, 0, 0.3, 0.3);
  },
  fizzpop(b) {
    bottle(b, 0x3fc8e8, 0xffffff, 0xe2453c, 0.25);
    star(b, 0.035, 0xf6c12d, 0, 0.12, 0.105);
    for (const [x, y] of [[0.05, 0.2], [-0.04, 0.24], [0.02, 0.06]]) b.ball(0.018, 0, 0xe0f8ff, x, y, 0.09);
  },
  moonegg(b) {
    b.box(0.36, 0.08, 0.26, 0xaab2c8, 0, 0.04, 0);
    b.box(0.37, 0.02, 0.27, 0x8f98b0, 0, 0.085, 0);
    for (let i = 0; i < 6; i++) {
      const x = -0.11 + (i % 3) * 0.11, z = i < 3 ? -0.06 : 0.06;
      b.ball(0.06, 1, i % 2 ? 0xe8e4f7 : 0xdcd8f2, x, 0.13, z, 1, 1.25, 1);
      b.ball(0.014, 0, 0xb8b0d8, x + 0.03, 0.16, z + 0.04);
    }
  },
  astropack(b) {
    b.box(0.26, 0.3, 0.07, 0xdfe3ec, 0, 0.15, 0);
    b.box(0.27, 0.04, 0.075, 0xaab2c8, 0, 0.31, 0);
    b.box(0.2, 0.12, 0.074, 0xf6a531, 0, 0.13, 0.002);
    star(b, 0.035, 0x6c6cf0, 0, 0.13, 0.04);
    b.box(0.05, 0.05, 0.076, 0x6c6cf0, -0.08, 0.24, 0);
  },
  starhoney(b) {
    b.cyl(0.11, 0.11, 0.2, 6, 0xf6c12d, 0, 0.1, 0);
    b.cyl(0.114, 0.114, 0.07, 6, 0xfbf1d8, 0, 0.1, 0);
    b.cyl(0.125, 0.115, 0.05, 6, 0x6c6cf0, 0, 0.225, 0);
    star(b, 0.055, 0xffe066, 0, 0.3, 0);
  },
  cupcake(b) {
    b.cyl(0.12, 0.09, 0.12, 10, 0x6c6cf0, 0, 0.06, 0);
    b.cyl(0.125, 0.095, 0.03, 10, 0x9b8bf0, 0, 0.09, 0);
    b.ball(0.13, 1, 0xb48cf0, 0, 0.17, 0, 1, 0.55, 1);
    b.ball(0.095, 1, 0x7ad0f0, 0, 0.23, 0, 1, 0.6, 1);
    b.ball(0.055, 1, 0xf08ad0, 0, 0.28, 0);
    star(b, 0.04, 0xffe066, 0, 0.34, 0);
    for (let i = 0; i < 7; i++) b.ball(0.012, 0, i % 2 ? 0xffffff : 0xffe066, Math.cos(i * 0.9) * 0.1, 0.2, Math.sin(i * 0.9) * 0.1);
  },
  // ---- Planet Lumina ----
  glowberry(b) {
    const pts = [[0, 0.2, 0], [-0.06, 0.2, 0.05], [0.06, 0.2, 0.05], [-0.06, 0.2, -0.05], [0.06, 0.2, -0.05], [0, 0.14, 0.04], [-0.05, 0.14, -0.02], [0.05, 0.14, -0.02], [0, 0.08, 0], [0.03, 0.03, 0]];
    pts.forEach(([x, y, z], i) => b.ball(0.05, 1, i % 3 ? 0x4ad6f0 : 0x9af0ff, x * 1.4, y, z * 1.4));
    b.cyl(0.012, 0.012, 0.08, 4, 0x6a4fb8, 0, 0.27, 0);
    b.ball(0.07, 0, 0x8a6fd8, 0.06, 0.28, 0, 1.5, 0.3, 1.1);
  },
  moonmelon(b) {
    b.ball(0.19, 1, 0xe6f0a0, 0, 0.17, 0, 1.15, 0.9, 1);
    for (const [x, y, z] of [[0.12, 0.28, 0.08], [-0.1, 0.27, 0.1], [0.02, 0.32, -0.08], [0.18, 0.16, -0.08], [-0.17, 0.16, -0.06], [0.05, 0.12, 0.17]]) b.ball(0.035, 0, 0xc9d27a, x, y, z, 1, 0.45, 1);
    b.torus(0.04, 0.01, 3, 8, 0x8a6fd8, 0, 0.35, 0, 0.4, 0, 0);
  },
  glowjam(b) {
    jar(b, 0x2fb8e0, 0x8a6fd8);
    b.ball(0.025, 0, 0xbff6ff, 0.05, 0.14, 0.1);
  },
  glowshroom(b) {
    basket(b, 0.16, 0.09, 0x8a6fd8, 0x6a4fb8);
    for (const [x, z, s, c] of [[-0.06, 0.02, 1, 0x6fe08a], [0.07, -0.03, 0.85, 0x4ad6c0], [0.0, 0.08, 0.7, 0x6fe08a]]) {
      b.cyl(0.03 * s, 0.035 * s, 0.1 * s, 6, 0xe8f0ff, x, 0.1 + 0.05 * s, z);
      b.sphere(0.08 * s, 8, 4, c, x, 0.15 + 0.08 * s, z, 1, 0.6, 1);
      b.ball(0.015, 0, 0xffffff, x + 0.03 * s, 0.17 + 0.1 * s, z + 0.02);
    }
  },
  starfluff(b) {
    for (const [x, y, z, r, c] of [[0, 0.12, 0, 0.13, 0xf7c8f0], [0.1, 0.1, 0.05, 0.1, 0xd8c8ff], [-0.1, 0.1, -0.03, 0.1, 0xffffff], [0.02, 0.2, -0.04, 0.09, 0xf7c8f0], [-0.03, 0.09, 0.1, 0.08, 0xd8c8ff]]) b.ball(r, 1, c, x, y, z);
    star(b, 0.03, 0xffe066, 0.06, 0.25, 0.04);
  },
  sweater(b) {
    b.box(0.42, 0.06, 0.3, 0xf08ad0, 0, 0.03, 0);
    b.box(0.4, 0.06, 0.28, 0xf08ad0, 0.01, 0.09, 0, 0, 0.05, 0);
    for (const z of [-0.09, 0.09]) b.box(0.425, 0.125, 0.04, 0x9b6cf0, 0, 0.06, z);
    b.gem(0.07, 0xffe066, 0, 0.125, 0, 1, 0.3, 1);
    b.gem(0.05, 0xffe066, 0, 0.125, 0, 1, 0.3, 1, PI / 4);
  },
  sorbet(b) {
    b.cyl(0.12, 0.08, 0.14, 10, 0xf7f4ec, 0, 0.07, 0);
    b.cyl(0.123, 0.083, 0.05, 10, 0x8a6fd8, 0, 0.07, 0);
    b.ball(0.08, 1, 0xf0e6a0, -0.04, 0.18, 0);
    b.ball(0.075, 1, 0x9ff0d0, 0.05, 0.18, 0.02);
    b.ball(0.07, 1, 0xf7c8f0, 0, 0.25, -0.01);
    b.box(0.025, 0.15, 0.012, 0xc8b8ff, 0.08, 0.26, 0.04, 0, 0, -0.4);
  },
  // ---- Planet Bubblon ----
  kelp(b) {
    for (let i = 0; i < 5; i++) {
      const z = -0.1 + i * 0.05;
      for (let s = 0; s < 3; s++) b.box(0.16, 0.03, 0.055, (i + s) % 2 ? 0x3fd0a0 : 0x2fb08a, -0.15 + s * 0.15, 0.03 + (i % 2) * 0.02, z, 0, s % 2 ? 0.3 : -0.3, 0);
      b.ball(0.03, 0, 0xff8aa8, 0.24, 0.035, z);
    }
    b.box(0.06, 0.1, 0.3, 0xff8aa8, 0, 0.05, 0);
  },
  coral(b) {
    b.dodeca(0.08, 0xf7d8e0, 0, 0.05, 0, 1.4, 0.6, 1.4);
    b.cyl(0.025, 0.035, 0.22, 5, 0xff8aa8, 0, 0.16, 0);
    const tips = [[0, 0.28, 0]];
    tips.push(branch(b, 0.025, 0.16, 0xff8aa8, 0, 0.15, 0, 0, 0.7));
    tips.push(branch(b, 0.022, 0.15, 0xff9ab8, 0, 0.18, 0, PI, 0.6));
    tips.push(branch(b, 0.02, 0.12, 0xff8aa8, 0, 0.2, 0, PI / 2, 0.8));
    for (const [x, y, z] of tips) b.ball(0.03, 0, 0xffffff, x, y, z);
  },
  bubblefruit(b) {
    b.ball(0.13, 1, 0xff9ad0, 0, 0.13, 0);
    b.ball(0.085, 1, 0xffc8e8, 0.02, 0.15, 0.04);
    b.ball(0.03, 0, 0xffffff, 0.05, 0.2, 0.09);
    b.ball(0.05, 0, 0x3fd0a0, -0.06, 0.26, 0, 1.6, 0.4, 0.8);
  },
  noodles(b) {
    b.cyl(0.17, 0.1, 0.13, 10, 0xf7f4ec, 0, 0.065, 0);
    b.torus(0.165, 0.012, 4, 12, 0x4f8fd8, 0, 0.12, 0, PI / 2, 0, 0);
    b.cyl(0.155, 0.155, 0.02, 10, 0x9ad08a, 0, 0.12, 0);
    for (let i = 0; i < 4; i++) b.torus(0.035 + i * 0.03, 0.01, 3, 10, 0x3fd0a0, 0, 0.135, 0, PI / 2, 0, 0);
    b.sphere(0.04, 8, 4, 0xf7f4ec, 0.07, 0.135, 0.05, 1, 0.5, 1);
    b.ball(0.022, 0, 0xf6c12d, 0.07, 0.15, 0.05);
    b.cyl(0.008, 0.01, 0.34, 4, 0xc98a4b, 0.04, 0.22, -0.03, 0, 0, -1.1);
    b.cyl(0.008, 0.01, 0.34, 4, 0xc98a4b, 0.04, 0.22, 0.02, 0, 0, -1.0);
  },
  jelly(b) {
    b.cyl(0.17, 0.17, 0.02, 12, 0xf7f4ec, 0, 0.01, 0);
    b.cyl(0.11, 0.14, 0.14, 10, 0xf08ad0, 0, 0.09, 0);
    b.ball(0.11, 1, 0xf08ad0, 0, 0.16, 0, 1, 0.5, 1);
    for (const y of [0.06, 0.12]) b.torus(0.13 - y * 0.15, 0.01, 3, 12, 0xf8b0e0, 0, y, 0, PI / 2, 0, 0);
    b.ball(0.03, 0, 0xffffff, 0.05, 0.16, 0.08);
    b.ball(0.035, 0, 0xe2453c, 0, 0.23, 0);
  },
  bubbletea(b) {
    b.cyl(0.1, 0.085, 0.3, 10, 0xd9a0f0, 0, 0.15, 0);
    for (let i = 0; i < 9; i++) b.ball(0.022, 0, 0x3a2a30, Math.cos(i * 0.7) * 0.088, 0.04 + (i % 2) * 0.03, Math.sin(i * 0.7) * 0.088);
    b.cyl(0.103, 0.103, 0.03, 10, 0xffffff, 0, 0.3, 0);
    b.sphere(0.1, 10, 5, 0xf7f4ec, 0, 0.3, 0, 1, 0.45, 1);
    b.cyl(0.012, 0.012, 0.22, 5, 0xf0609e, 0.02, 0.4, 0, 0, 0, 0.2);
  },
  pearl(b) {
    b.ball(0.15, 1, 0xf7d8e0, 0, 0.04, 0, 1, 0.35, 0.9);
    b.ball(0.15, 1, 0xf2c8d8, 0, 0.17, -0.1, 1, 0.3, 0.9, -0.9, 0, 0);
    for (let i = 0; i < 5; i++) b.box(0.012, 0.01, 0.24, 0xe8b0c8, -0.1 + i * 0.05, 0.085, 0, 0, (i - 2) * 0.25, 0);
    b.ball(0.065, 1, 0xffffff, 0, 0.1, 0.03);
    b.ball(0.02, 0, 0xfff0f8, 0.02, 0.14, 0.07);
  },
  parfait(b) {
    b.cyl(0.07, 0.05, 0.05, 8, 0xe8f4ff, 0, 0.025, 0);
    b.cyl(0.1, 0.07, 0.08, 10, 0xff6f9e, 0, 0.09, 0);
    b.cyl(0.11, 0.1, 0.06, 10, 0xf7f4ec, 0, 0.16, 0);
    b.cyl(0.12, 0.11, 0.08, 10, 0x9ff0d0, 0, 0.23, 0);
    b.cyl(0.125, 0.12, 0.04, 10, 0xf7f4ec, 0, 0.29, 0);
    b.box(0.05, 0.05, 0.05, 0xf08ad0, -0.04, 0.33, 0.02, 0, 0.5, 0);
    b.ball(0.035, 0, 0xe2453c, 0.03, 0.34, -0.01);
  },
  // ---- Planet Crystara ----
  ccarrot(b) {
    b.cone(0.085, 0.34, 6, 0x6fe0e8, -0.03, 0.085, 0, 0, 0, PI / 2);
    b.cone(0.045, 0.2, 6, 0xbff6ff, -0.05, 0.12, 0.02, 0, 0, PI / 2);
    for (const [dz, s] of [[-0.05, 0.9], [0, 1.1], [0.05, 0.9]]) b.gem(0.05, 0x6fe08a, 0.2, 0.1, dz, 1.6 * s, 0.7, 0.6, 0, 0, -0.3);
  },
  cometcorn(b) {
    b.cyl(0.07, 0.06, 0.3, 8, 0xffd84a, 0, 0.08, 0, 0, 0, PI / 2);
    for (let i = 0; i < 6; i++) b.ball(0.022, 0, 0xfff3a0, -0.12 + i * 0.05, 0.14, (i % 2) * 0.03 - 0.015);
    b.box(0.3, 0.02, 0.1, 0x4a7fd0, 0.06, 0.06, 0.06, 0, 0.3, 0.2);
    b.box(0.3, 0.02, 0.1, 0x3a6fc0, 0.06, 0.06, -0.06, 0, -0.3, 0.2);
    b.cone(0.05, 0.22, 5, 0x9fe0ff, 0.25, 0.08, 0, 0, 0, -PI / 2);
  },
  sunpear(b) {
    b.ball(0.12, 1, 0xf6a531, 0, 0.12, 0);
    b.ball(0.08, 1, 0xf6b84a, 0, 0.23, 0);
    b.cyl(0.012, 0.012, 0.06, 4, 0x6b4226, 0, 0.32, 0);
    b.ball(0.04, 0, 0x4fae8a, 0.04, 0.32, 0, 1.6, 0.4, 0.8);
  },
  candy(b) {
    b.cyl(0.13, 0.1, 0.22, 8, 0xe0f4fa, 0, 0.11, 0);
    b.cyl(0.05, 0.1, 0.06, 8, 0xe0f4fa, 0, 0.25, 0);
    b.cyl(0.08, 0.05, 0.06, 8, 0xe0f4fa, 0, 0.3, 0);
    b.torus(0.055, 0.015, 4, 8, 0xf08ad0, 0, 0.26, 0, PI / 2, 0, 0);
    const cols = [0x6fe0e8, 0xf08ad0, 0xffe066, 0xb48cf0, 0x6fe08a];
    for (let i = 0; i < 8; i++) b.gem(0.035, cols[i % 5], Math.cos(i * 0.8) * 0.12, 0.07 + (i % 3) * 0.05, Math.sin(i * 0.8) * 0.12);
  },
  gem(b) {
    b.dodeca(0.12, 0x8a8478, 0, 0.07, 0, 1.2, 0.6, 1);
    b.gem(0.07, 0x22b8b0, 0.02, 0.16, 0, 0.8, 1.6, 0.8);
    b.gem(0.05, 0xb48cf0, -0.07, 0.13, 0.04, 0.8, 1.5, 0.8, 0, 0, 0.4);
    b.gem(0.045, 0x6fe0e8, 0.08, 0.12, -0.04, 0.8, 1.5, 0.8, 0, 0, -0.4);
  },
  stardust(b) {
    b.cyl(0.08, 0.08, 0.24, 8, 0xb48cf0, 0, 0.12, 0);
    b.cyl(0.082, 0.082, 0.07, 8, 0xe8e0ff, 0, 0.21, 0);
    b.cyl(0.055, 0.05, 0.06, 6, 0xc98a4b, 0, 0.27, 0);
    for (let i = 0; i < 6; i++) b.ball(0.014, 0, 0xffffff, Math.cos(i * 1.1) * 0.081, 0.05 + i * 0.025, Math.sin(i * 1.1) * 0.081);
    star(b, 0.03, 0xffe066, 0, 0.12, 0.08);
  },
  nectar(b) {
    b.ball(0.13, 1, 0xf6a531, 0, 0.13, 0);
    b.cyl(0.04, 0.05, 0.14, 7, 0xf8c880, 0, 0.3, 0);
    b.ball(0.05, 0, 0x9b6cf0, 0, 0.39, 0);
    b.torus(0.13, 0.016, 3, 14, 0x9b6cf0, 0, 0.14, 0, PI / 2, 0.3, 0);
    b.ball(0.025, 0, 0xfff3d0, 0.05, 0.2, 0.09);
  },
  jewel(b) {
    b.box(0.32, 0.08, 0.32, 0x9b2f6a, 0, 0.04, 0);
    for (const [x, z] of [[-0.16, -0.16], [0.16, -0.16], [-0.16, 0.16], [0.16, 0.16]]) b.ball(0.025, 0, 0xf6c12d, x, 0.06, z);
    b.torus(0.09, 0.02, 4, 12, 0xf6c12d, 0, 0.1, 0, PI / 2, 0, 0);
    b.gem(0.11, 0x22b8b0, 0, 0.2, 0, 1, 1.3, 1);
    b.gem(0.045, 0x9ff8f0, 0.03, 0.25, 0.04);
  },
});

// ================= Crops =================
Object.assign(PLANT_BUILD, {
  fizzberry: {
    young: () => {
      const b = new Builder();
      b.ball(0.24, 0, 0x3f8a6a, 0, 0.2, 0, 1, 0.85, 1);
      return b.build();
    },
    ripe: () => {
      const b = new Builder();
      b.ball(0.36, 1, 0x3f8a6a, 0, 0.32, 0, 1, 0.85, 1);
      b.ball(0.24, 1, 0x4f9a7a, 0.16, 0.48, 0.08);
      for (let i = 0; i < 16; i++) {
        const a = i * 2.4, y = 0.2 + (i % 5) * 0.08;
        const r = 0.34 * Math.sqrt(Math.max(0, 1 - ((y - 0.32) / 0.4) ** 2));
        b.ball(0.055, 0, i % 3 ? 0x4aa3f0 : 0x8ad8ff, Math.cos(a) * r, y, Math.sin(a) * r);
      }
      for (let i = 0; i < 5; i++) b.ball(0.022, 0, 0xffffff, Math.cos(i * 1.3) * 0.3, 0.35 + (i % 2) * 0.15, Math.sin(i * 1.3) * 0.3);
      return b.build();
    },
  },
  squash: {
    young: () => {
      const b = new Builder();
      leafClump(b, 5, 0.11, 0x4f9a55, 0x6dbb4f, 0.05);
      return b.build();
    },
    ripe: () => {
      const b = new Builder();
      leafClump(b, 6, 0.14, 0x4f9a55, 0x6dbb4f, 0.05, 1.6);
      b.ball(0.27, 1, 0xf6a531, 0.05, 0.22, 0.05, 1.25, 0.8, 1);
      for (let i = 0; i < 4; i++) b.torus(0.255, 0.018, 3, 16, 0xffe066, 0.05, 0.22, 0.05, 0, (i * PI) / 4, 0);
      b.cyl(0.03, 0.04, 0.12, 5, 0x5a7d3a, 0.05, 0.45, 0.05);
      b.box(0.42, 0.025, 0.28, 0x3a5fd0, -0.28, 0.38, -0.12, 0, 0.5, 0.35);
      b.box(0.43, 0.028, 0.02, 0x9fb8f0, -0.28, 0.38, -0.12, 0, 0.5, 0.35);
      return b.build();
    },
  },
  glowberry: {
    young: () => {
      const b = new Builder();
      leafClump(b, 4, 0.09, 0x8a6fd8, 0x6a8ae0, 0.06);
      return b.build();
    },
    ripe: () => {
      const b = new Builder();
      leafClump(b, 6, 0.12, 0x8a6fd8, 0x6a8ae0, 0.09);
      for (let i = 0; i < 4; i++) {
        const a = (i / 4) * PI * 2 + 0.4, x = Math.cos(a) * 0.12, z = Math.sin(a) * 0.12;
        b.cyl(0.012, 0.015, 0.22, 4, 0x6a4fb8, x, 0.2, z);
        for (let k = 0; k < 4; k++) b.ball(0.045, 0, k % 2 ? 0x4ad6f0 : 0x9af0ff, x + Math.cos(k * 1.6) * 0.04, 0.32 + (k % 2) * 0.05, z + Math.sin(k * 1.6) * 0.04);
      }
      return b.build();
    },
  },
  moonmelon: {
    young: () => {
      const b = new Builder();
      leafClump(b, 5, 0.11, 0x8a6fd8, 0x6a8ae0, 0.05);
      return b.build();
    },
    ripe: () => {
      const b = new Builder();
      leafClump(b, 6, 0.14, 0x8a6fd8, 0x6a8ae0, 0.05, 1.6);
      b.ball(0.3, 1, 0xe6f0a0, 0.05, 0.22, 0.05, 1.2, 0.85, 1);
      for (const [x, y, z] of [[0.2, 0.4, 0.12], [-0.12, 0.42, 0.15], [0.05, 0.47, -0.1], [0.3, 0.25, -0.12], [-0.22, 0.27, -0.1]]) b.ball(0.055, 0, 0xc9d27a, x, y, z, 1, 0.4, 1);
      b.torus(0.08, 0.015, 3, 8, 0x8a6fd8, 0.05, 0.5, 0.05, 0.5, 0, 0);
      return b.build();
    },
  },
  kelp: {
    young: () => {
      const b = new Builder();
      for (let i = 0; i < 3; i++) {
        const a = (i / 3) * PI * 2;
        b.box(0.08, 0.36, 0.02, i % 2 ? 0x3fd0a0 : 0x2fb08a, Math.cos(a) * 0.08, 0.18, Math.sin(a) * 0.08, 0, a, 0.15);
      }
      return b.build();
    },
    ripe: () => {
      const b = new Builder();
      for (let i = 0; i < 5; i++) {
        const a = (i / 5) * PI * 2, x = Math.cos(a) * 0.12, z = Math.sin(a) * 0.12;
        for (let s = 0; s < 3; s++) b.box(0.1, 0.34, 0.025, (s + i) % 2 ? 0x3fd0a0 : 0x2fb08a, x + (s % 2 ? 0.04 : -0.02), 0.17 + s * 0.3, z, 0, a, s % 2 ? 0.25 : -0.2);
        b.ball(0.055, 0, 0xff8aa8, x, 1.0, z);
      }
      b.ball(0.05, 0, 0xffffff, 0.2, 0.7, 0.1);
      b.ball(0.035, 0, 0xffffff, 0.24, 0.85, 0.12);
      return b.build();
    },
  },
  coral: {
    young: () => {
      const b = new Builder();
      b.cyl(0.04, 0.06, 0.22, 5, 0xff8aa8, 0, 0.11, 0);
      b.ball(0.05, 0, 0xffffff, 0, 0.23, 0);
      return b.build();
    },
    ripe: () => {
      const b = new Builder();
      b.cyl(0.05, 0.08, 0.36, 6, 0xff8aa8, 0, 0.18, 0);
      for (let i = 0; i < 5; i++) {
        const a = (i / 5) * PI * 2 + 0.3;
        const [x, y, z] = branch(b, 0.045, 0.34, i % 2 ? 0xff9ab8 : 0xff7a98, 0, 0.32, 0, a, 0.55);
        b.ball(0.055, 0, 0xffffff, x, y, z);
        const [x2, y2, z2] = branch(b, 0.03, 0.2, 0xff9ab8, Math.cos(a) * 0.1, 0.42, Math.sin(a) * 0.1, a + 0.9, 0.9);
        b.ball(0.04, 0, 0xffe0ea, x2, y2, z2);
      }
      b.ball(0.06, 0, 0xffffff, 0, 0.62, 0);
      return b.build();
    },
  },
  ccarrot: {
    young: () => {
      const b = new Builder();
      for (let i = 0; i < 3; i++) b.gem(0.06, 0x6fe08a, Math.cos(i * 2.1) * 0.05, 0.1, Math.sin(i * 2.1) * 0.05, 0.6, 1.6, 0.6, i);
      return b.build();
    },
    ripe: () => {
      const b = new Builder();
      b.cyl(0.13, 0.1, 0.12, 6, 0x6fe0e8, 0, 0.04, 0);
      b.cyl(0.07, 0.07, 0.125, 6, 0xbff6ff, 0.03, 0.04, 0.03);
      for (let i = 0; i < 5; i++) {
        const a = (i / 5) * PI * 2;
        b.gem(0.07, i % 2 ? 0x6fe08a : 0x4fd0a0, Math.cos(a) * 0.08, 0.28, Math.sin(a) * 0.08, 0.6, 2.4, 0.6, a, Math.sin(a) * 0.3, -Math.cos(a) * 0.3);
      }
      return b.build();
    },
  },
  cometcorn: {
    young: () => {
      const b = new Builder();
      b.cyl(0.03, 0.04, 0.5, 5, 0x4a9ad0, 0, 0.25, 0);
      b.box(0.3, 0.02, 0.09, 0x5aaae0, 0.12, 0.3, 0, 0, 0, 0.5);
      b.box(0.3, 0.02, 0.09, 0x4a9ad0, -0.12, 0.4, 0, 0, 0, -0.5);
      return b.build();
    },
    ripe: () => {
      const b = new Builder();
      b.cyl(0.04, 0.06, 1.3, 5, 0x4a9ad0, 0, 0.65, 0);
      for (const [y, a, s] of [[0.35, 0.4, 1], [0.6, 2.6, -1], [0.85, 4.6, 1]]) b.box(0.5, 0.025, 0.12, 0x5aaae0, Math.cos(a) * 0.2, y, Math.sin(a) * 0.2, 0, -a, s * 0.5);
      for (const [x, y, a] of [[0.12, 0.85, 0.3], [-0.12, 0.7, -0.3]]) {
        b.cyl(0.08, 0.06, 0.34, 8, 0xffd84a, x, y, 0, 0, 0, a);
        b.box(0.12, 0.3, 0.04, 0x3a6fc0, x * 1.4, y - 0.05, 0.04, 0, 0, a);
      }
      for (let i = 0; i < 6; i++) b.ball(0.03, 0, 0xbfeaff, Math.cos(i) * 0.06, 1.36 + (i % 2) * 0.05, Math.sin(i) * 0.06);
      return b.build();
    },
  },
});

// ================= Alien fruit trees =================
const BUBBLE_PTS = [[0.75, 1.75, 0.35], [-0.6, 1.7, 0.55], [0.15, 2.45, 0.75], [-0.3, 2.35, -0.65], [0.55, 2.0, -0.55], [-0.85, 2.0, -0.1], [0.05, 1.5, 0.85]];
const CACTUS_PTS = [[0, 2.82, 0], [0.68, 2.05, 0], [-0.58, 1.68, 0], [0.22, 2.7, 0.18], [-0.2, 2.72, -0.16], [0.7, 1.9, 0.2], [-0.6, 1.55, 0.2]];
Object.assign(TREES, {
  bubblefruit: {
    geo() {
      const b = new Builder();
      for (let i = 0; i < 5; i++) b.cyl(0.15, 0.2, 0.42, 6, i % 2 ? 0xf7d8e8 : 0xf0a0c8, Math.sin(i * 1.3) * 0.08, 0.21 + i * 0.38, 0);
      b.ball(0.95, 1, 0x9ff0d0, 0, 2.05, 0, 1, 0.8, 1);
      b.ball(0.62, 1, 0x7ad8c0, 0.55, 2.25, 0.2);
      b.ball(0.55, 1, 0xbff8e8, -0.5, 2.15, -0.2);
      b.ball(0.4, 1, 0x9ff0d0, 0.1, 2.75, 0.1);
      return b.build();
    },
    fruitGeo() {
      const b = new Builder();
      for (const [x, y, z] of BUBBLE_PTS) {
        b.ball(0.16, 1, 0xff9ad0, x, y, z);
        b.ball(0.05, 0, 0xffffff, x + 0.06, y + 0.07, z + 0.09);
      }
      return b.build();
    },
  },
  sunpear: {
    geo() {
      const b = new Builder();
      const g = 0x4fae8a, g2 = 0x5fbe9a;
      b.cyl(0.32, 0.36, 2.4, 8, g, 0, 1.2, 0);
      b.sphere(0.32, 8, 5, g, 0, 2.4, 0);
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * PI * 2;
        b.box(0.05, 2.3, 0.05, 0x3f8a6a, Math.cos(a) * 0.33, 1.2, Math.sin(a) * 0.33);
      }
      b.cyl(0.18, 0.18, 0.6, 7, g2, 0.42, 1.1, 0, 0, 0, PI / 2);
      b.cyl(0.18, 0.18, 0.8, 7, g2, 0.68, 1.45, 0);
      b.sphere(0.18, 7, 4, g2, 0.68, 1.85, 0);
      b.cyl(0.16, 0.16, 0.5, 7, g2, -0.38, 0.85, 0, 0, 0, PI / 2);
      b.cyl(0.16, 0.16, 0.6, 7, g2, -0.58, 1.15, 0);
      b.sphere(0.16, 7, 4, g2, -0.58, 1.45, 0);
      for (const [x, y] of [[0.1, 2.68], [-0.12, 2.66], [0.75, 1.98]]) b.ball(0.07, 0, 0xf08ad0, x, y, 0.12);
      for (let i = 0; i < 4; i++) rockGeo(b, Math.cos(i * 1.7) * 0.6, Math.sin(i * 1.7) * 0.6, 0.35);
      return b.build();
    },
    fruitGeo() {
      const b = new Builder();
      for (const [x, y, z] of CACTUS_PTS) {
        b.ball(0.14, 1, 0xf6a531, x, y, z);
        b.ball(0.09, 1, 0xf6b84a, x, y + 0.13, z);
      }
      return b.build();
    },
  },
});

// ================= Stations =================
Object.assign(CONV_GEOS, {
  soda() {
    const b = new Builder();
    b.box(1.8, 0.9, 1.0, WHITE, 0, 0.45, 0);
    b.box(1.82, 0.12, 1.02, 0x4aa3f0, 0, 0.8, 0);
    b.box(1.9, 0.06, 1.1, METAL, 0, 0.93, 0);
    b.cyl(0.42, 0.42, 0.9, 12, 0x7fe0f8, -0.35, 1.45, -0.1);
    b.cyl(0.45, 0.45, 0.08, 12, METAL, -0.35, 1.0, -0.1);
    b.cyl(0.45, 0.45, 0.08, 12, METAL, -0.35, 1.9, -0.1);
    b.sphere(0.45, 12, 6, METAL, -0.35, 1.94, -0.1, 1, 0.4, 1);
    for (let i = 0; i < 9; i++) {
      const a = i * 1.9;
      b.ball(0.045, 0, 0xe8fbff, -0.35 + Math.cos(a) * 0.42, 1.12 + (i % 5) * 0.15, -0.1 + Math.sin(a) * 0.42);
    }
    for (const x of [0.3, 0.65]) {
      b.box(0.08, 0.3, 0.08, METAL, x, 1.1, 0.15);
      b.cyl(0.03, 0.03, 0.14, 5, METAL, x, 1.2, 0.25, PI / 2, 0, 0);
    }
    for (const x of [0.25, 0.45, 0.7]) b.cyl(0.06, 0.06, 0.18, 8, 0x3fc8e8, x, 1.05, -0.3);
    star(b, 0.2, 0xf6c12d, 0.45, 1.85, -0.4);
    return b.build();
  },
  dryer() {
    const b = new Builder();
    b.box(1.7, 1.4, 1.2, 0xdfe3ec, 0, 0.7, 0);
    b.box(1.75, 0.12, 1.25, 0xf7fbff, 0, 1.44, 0);
    for (let i = 0; i < 6; i++) b.cone(0.05, 0.18, 4, 0xe8f6ff, -0.7 + i * 0.28, 1.31, 0.62, PI, 0, 0);
    b.cyl(0.36, 0.36, 0.06, 14, STEEL, 0, 0.72, 0.61, PI / 2, 0, 0);
    b.cyl(0.28, 0.28, 0.07, 14, 0x7fd0f0, 0, 0.72, 0.62, PI / 2, 0, 0);
    b.box(0.08, 0.3, 0.06, 0x6c7278, 0.45, 0.72, 0.65);
    b.box(0.3, 0.2, 0.04, 0x2e2e44, 0.6, 1.15, 0.61);
    b.ball(0.03, 0, 0x6fe08a, 0.55, 1.15, 0.64);
    b.ball(0.03, 0, 0xe2453c, 0.66, 1.15, 0.64);
    b.cyl(0.07, 0.07, 1.4, 6, METAL, -0.95, 0.9, -0.3);
    b.cyl(0.07, 0.07, 0.5, 6, METAL, -0.72, 1.6, -0.3, 0, 0, PI / 2);
    b.box(0.6, 0.06, 0.4, STEEL, 0.2, 1.53, -0.2);
    for (let i = 0; i < 3; i++) b.gem(0.08, 0xffffff, -0.3 + i * 0.3, 1.62, -0.2, 1, 1, 0.2, i * 0.4);
    return b.build();
  },
  bakery() {
    const b = new Builder();
    b.box(1.8, 1.1, 1.2, 0x9b6cf0, 0, 0.55, 0);
    for (const y of [0.3, 0.8]) b.box(1.82, 0.08, 1.22, 0x7a4fd0, 0, y, 0);
    b.box(1.9, 0.08, 1.3, WHITE, 0, 1.14, 0);
    b.box(0.9, 0.55, 0.06, 0x2e2e44, 0, 0.55, 0.61);
    b.box(0.7, 0.3, 0.065, 0xf6a531, 0, 0.58, 0.62);
    b.sphere(0.48, 10, 6, 0xb48cf0, -0.2, 1.18, -0.2, 1, 0.8, 1);
    b.cyl(0.1, 0.12, 0.7, 8, 0x6c6cf0, 0.3, 1.75, -0.35);
    for (let i = 0; i < 5; i++) star(b, 0.05, 0xffe066, -0.2 + Math.cos(i * 1.3) * 0.38, 1.35 + (i % 2) * 0.12, -0.2 + Math.sin(i * 1.3) * 0.38, 0.3);
    for (const x of [-0.65, 0.65]) {
      b.cyl(0.08, 0.06, 0.08, 8, 0x6c6cf0, x, 1.22, 0.35);
      b.ball(0.08, 1, 0xf08ad0, x, 1.3, 0.35, 1, 0.7, 1);
    }
    return b.build();
  },
  jampot() {
    const b = new Builder();
    for (let i = 0; i < 3; i++) {
      const a = (i / 3) * PI * 2 + 0.5;
      b.gem(0.14, 0x8a6fd8, Math.cos(a) * 0.55, 0.38, Math.sin(a) * 0.55, 0.6, 2.6, 0.6, a);
    }
    b.cyl(0.62, 0.45, 0.65, 12, 0x4a3f8a, 0, 0.95, 0);
    b.torus(0.62, 0.05, 4, 16, 0x6a5fb8, 0, 1.27, 0, PI / 2, 0, 0);
    b.cyl(0.58, 0.58, 0.03, 12, 0x2fb8e0, 0, 1.24, 0);
    for (let i = 0; i < 4; i++) b.ball(0.07, 0, 0x9af0ff, Math.cos(i * 1.7) * 0.3, 1.27, Math.sin(i * 1.7) * 0.3, 1, 0.5, 1);
    b.cyl(0.025, 0.025, 1.0, 5, 0xd8c8ff, 0.2, 1.55, -0.1, 0.2, 0, -0.5);
    b.box(0.9, 0.08, 0.45, 0x6a4fb8, 0.95, 0.75, 0.2);
    b.box(0.08, 0.75, 0.08, 0x6a4fb8, 0.95, 0.37, 0.2);
    for (let i = 0; i < 3; i++) b.cyl(0.08, 0.08, 0.16, 8, 0x2fb8e0, 0.7 + i * 0.25, 0.87, 0.2);
    return b.build();
  },
  starloom() {
    const b = new Builder();
    const wood = 0x6a4fb8;
    for (const x of [-0.85, 0.85]) {
      b.box(0.12, 1.8, 0.12, wood, x, 0.9, -0.3);
      b.box(0.12, 0.9, 0.12, wood, x, 0.45, 0.5);
      b.box(0.1, 0.1, 0.9, 0x8a6fd8, x, 0.85, 0.1);
    }
    b.box(1.82, 0.1, 0.1, 0x8a6fd8, 0, 1.75, -0.3);
    b.box(1.82, 0.1, 0.1, 0x8a6fd8, 0, 0.85, 0.5);
    star(b, 0.3, 0xffe066, 0, 2.15, -0.3, 0.3);
    b.cyl(0.07, 0.07, 1.7, 8, 0xd8c8ff, 0, 0.88, 0.45, 0, 0, PI / 2);
    for (let i = 0; i < 9; i++) b.box(0.025, 0.9, 0.02, [0xf08ad0, 0xd8c8ff, 0x9af0ff][i % 3], -0.64 + i * 0.16, 1.3, -0.3);
    for (let i = 0; i < 4; i++) b.box(1.5, 0.1, 0.03, i % 2 ? 0xf08ad0 : 0x9b6cf0, 0, 0.95 + i * 0.1, -0.15, 0.6, 0, 0);
    for (const [x, z, c] of [[-1.25, 0.6, 0xf7c8f0], [-1.15, 0.3, 0xd8c8ff], [1.25, 0.6, 0x9af0ff]]) b.ball(0.15, 1, c, x, 0.15, z);
    b.cyl(0.2, 0.2, 0.42, 8, 0x8a6fd8, 0, 0.21, 1.05);
    return b.build();
  },
  sorbet() {
    const b = new Builder();
    b.box(1.6, 0.75, 0.9, 0xf0e6a0, 0, 0.62, 0);
    for (let i = 0; i < 4; i++) b.box(0.2, 0.74, 0.92, i % 2 ? 0xf7c8f0 : 0x9ff0d0, -0.6 + i * 0.4, 0.62, 0);
    for (const x of [-0.55, 0.55]) for (const z of [-0.47, 0.47]) b.cyl(0.25, 0.25, 0.08, 12, 0x8a6fd8, x, 0.25, z, PI / 2, 0, 0);
    b.box(1.7, 0.06, 1.0, WHITE, 0, 1.02, 0);
    const cols = [0xf0e6a0, 0x9ff0d0, 0xf7c8f0];
    for (let i = 0; i < 3; i++) {
      b.cyl(0.19, 0.17, 0.14, 10, WHITE, -0.5 + i * 0.5, 1.12, 0.05);
      b.ball(0.15, 1, cols[i], -0.5 + i * 0.5, 1.2, 0.05, 1, 0.6, 1);
    }
    b.cyl(0.04, 0.04, 1.6, 5, 0xd8c8ff, 0.7, 1.8, -0.3);
    b.sphere(0.95, 12, 6, 0xf08ad0, 0.7, 2.55, -0.3, 1, 0.42, 1);
    for (let i = 0; i < 6; i++) b.ball(0.1, 0, 0xffffff, 0.7 + Math.cos(i) * 0.55, 2.78, -0.3 + Math.sin(i) * 0.55, 1, 0.4, 1);
    b.cyl(0.03, 0.03, 0.9, 5, 0x8a6fd8, -0.85, 1.0, 0, 0, 0, PI / 2);
    return b.build();
  },
  noodlebar() {
    const b = new Builder();
    b.box(1.9, 0.9, 1.0, 0xf7d8e0, 0, 0.45, 0);
    b.box(2.0, 0.08, 1.1, 0x3fd0a0, 0, 0.94, 0);
    for (const x of [-0.85, 0.85]) b.box(0.08, 1.5, 0.08, 0xff9ab8, x, 1.7, -0.45);
    for (let i = 0; i < 9; i++) {
      const a = -PI / 2 + (i / 8) * PI;
      b.box(0.32, 1.25, 0.08, i % 2 ? 0xff9ab8 : 0xffc0d0, Math.sin(a) * 0.62, 2.35 + Math.cos(a) * 0.62, -0.5, 0, 0, -a);
    }
    b.cyl(0.3, 0.25, 0.36, 10, 0x6c7278, -0.45, 1.16, -0.15);
    b.cyl(0.27, 0.27, 0.02, 10, 0x9ad08a, -0.45, 1.33, -0.15);
    for (const x of [0.3, 0.7]) {
      b.cyl(0.15, 0.09, 0.11, 10, WHITE, x, 1.03, 0.15);
      b.cyl(0.13, 0.13, 0.02, 10, 0x9ad08a, x, 1.08, 0.15);
    }
    return b.build();
  },
  teabar() {
    const b = new Builder();
    b.box(1.9, 0.9, 1.0, 0xfff0f8, 0, 0.45, 0);
    b.box(2.0, 0.08, 1.1, 0xf0609e, 0, 0.94, 0);
    b.cyl(0.45, 0.45, 1.0, 12, 0xd9a0f0, -0.4, 1.48, -0.1);
    for (let i = 0; i < 12; i++) b.ball(0.05, 0, 0x3a2a30, -0.4 + Math.cos(i * 0.53) * 0.44, 1.05 + (i % 3) * 0.07, -0.1 + Math.sin(i * 0.53) * 0.44);
    b.sphere(0.46, 12, 6, WHITE, -0.4, 1.98, -0.1, 1, 0.45, 1);
    b.cyl(0.07, 0.07, 1.2, 6, 0xf0609e, -0.2, 2.35, -0.1, 0, 0, 0.3);
    for (const x of [0.35, 0.7]) {
      b.cyl(0.08, 0.07, 0.24, 8, 0xd9a0f0, x, 1.1, 0.2);
      b.cyl(0.012, 0.012, 0.2, 4, 0xf0609e, x, 1.3, 0.2);
    }
    return b.build();
  },
  parfaitbar() {
    const b = new Builder();
    b.box(1.8, 0.9, 1.0, 0x9ff0d0, 0, 0.45, 0);
    b.box(1.85, 0.06, 1.05, WHITE, 0, 0.92, 0);
    b.box(1.5, 0.45, 0.7, 0xd8f4ff, 0, 1.18, 0);
    b.box(1.52, 0.04, 0.72, WHITE, 0, 1.42, 0);
    const cols = [0xff6f9e, 0x9ff0d0, 0xf08ad0];
    for (let i = 0; i < 3; i++) {
      b.cyl(0.1, 0.07, 0.24, 8, cols[i], -0.45 + i * 0.45, 1.56, 0);
      b.ball(0.04, 0, 0xe2453c, -0.45 + i * 0.45, 1.72, 0);
    }
    for (const x of [-0.8, 0.8]) b.box(0.06, 1.3, 0.06, WHITE, x, 1.6, -0.45);
    for (let i = 0; i < 5; i++) b.box(0.37, 0.05, 0.9, i % 2 ? 0xff6f9e : 0xffffff, -0.74 + i * 0.37, 2.3, -0.2, 0.25, 0, 0);
    return b.build();
  },
  candypress() {
    const b = new Builder();
    b.box(1.8, 0.7, 1.0, 0xd8c8a8, 0, 0.35, 0);
    b.box(1.85, 0.06, 1.05, 0xb8a888, 0, 0.72, 0);
    for (const x of [-0.75, 0.75]) b.box(0.15, 1.6, 0.15, 0x8a8478, x, 1.5, -0.1);
    b.box(1.65, 0.18, 0.2, 0x8a8478, 0, 2.3, -0.1);
    b.cyl(0.06, 0.06, 0.5, 6, STEEL, 0, 1.98, -0.1);
    b.gem(0.34, 0x6fe0e8, 0, 1.45, -0.1, 1.5, 0.55, 1.2);
    const cols = [0x6fe0e8, 0xf08ad0, 0xffe066, 0xb48cf0, 0x6fe08a];
    for (let i = 0; i < 10; i++) b.gem(0.05, cols[i % 5], -0.6 + (i % 5) * 0.3, 0.8, 0.25 + Math.floor(i / 5) * 0.15);
    b.gem(0.2, 0xb48cf0, 0.95, 0.9, -0.35, 0.7, 2.2, 0.7);
    return b.build();
  },
  still() {
    const b = new Builder();
    b.cyl(0.62, 0.7, 0.4, 9, 0x9c9a92, -0.4, 0.2, 0);
    b.sphere(0.55, 12, 8, 0xd08a4a, -0.4, 0.85, 0);
    b.cyl(0.12, 0.3, 0.4, 10, 0xd08a4a, -0.4, 1.5, 0);
    b.cyl(0.05, 0.05, 1.0, 6, 0xc07a3a, 0.05, 1.72, 0, 0, 0, PI / 2 - 0.3);
    for (let i = 0; i < 4; i++) b.torus(0.25, 0.05, 5, 12, 0xc07a3a, 0.6, 0.45 + i * 0.22, 0, PI / 2, 0, 0);
    b.cyl(0.05, 0.05, 0.3, 6, 0xc07a3a, 0.6, 1.4, 0);
    b.ball(0.2, 1, 0xf6a531, 0.95, 0.25, 0.35);
    b.cyl(0.05, 0.06, 0.2, 6, 0xf8c880, 0.95, 0.5, 0.35);
    return b.build();
  },
  cutter() {
    const b = new Builder();
    b.box(1.8, 0.8, 0.9, 0x8a6a4a, 0, 0.4, 0);
    b.box(1.9, 0.06, 1.0, 0x6a6a7a, 0, 0.82, 0);
    b.box(0.12, 0.5, 0.3, 0x6c7278, 0.3, 1.1, 0);
    b.cyl(0.42, 0.42, 0.08, 18, METAL, 0.3, 1.3, 0.2, PI / 2, 0, 0);
    b.cyl(0.12, 0.12, 0.1, 8, STEEL, 0.3, 1.3, 0.2, PI / 2, 0, 0);
    b.gem(0.16, 0x22b8b0, -0.5, 1.02, 0.1, 1, 1.3, 1);
    for (let i = 0; i < 5; i++) b.gem(0.05, pick([0x22b8b0, 0xb48cf0, 0x6fe0e8]), -0.75 + i * 0.12, 0.88, -0.3);
    b.cyl(0.03, 0.03, 0.9, 5, 0x3a3330, -0.8, 1.25, -0.35);
    b.cone(0.18, 0.2, 8, 0xf6c12d, -0.65, 1.68, -0.35, 0, 0, -0.6);
    return b.build();
  },
});

// ================= Animals =================
function moonhenGeo() {
  const b = new Builder();
  const body = pick([0xeae6f7, 0xf7f4ec, 0xdcd8f2]);
  b.ball(0.2, 1, body, 0, 0.26, 0, 1.0, 0.85, 1.25);
  b.ball(0.12, 1, body, 0, 0.45, 0.17);
  b.box(0.05, 0.08, 0.1, 0x9b6cf0, 0, 0.58, 0.17);
  b.cone(0.04, 0.09, 4, 0xf6b93b, 0, 0.44, 0.3, PI / 2, 0, 0);
  b.ball(0.02, 0, 0x222222, 0.08, 0.48, 0.24);
  b.ball(0.02, 0, 0x222222, -0.08, 0.48, 0.24);
  b.cone(0.1, 0.2, 4, body, 0, 0.36, -0.25, -0.9, 0, 0);
  b.torus(0.1, 0.025, 4, 12, METAL, 0, 0.36, 0.15, PI / 2 - 0.3, 0, 0);
  b.cyl(0.008, 0.008, 0.2, 3, STEEL, 0.05, 0.64, 0.12, 0, 0, -0.3);
  b.ball(0.025, 0, 0xffe066, 0.08, 0.74, 0.12);
  b.box(0.14, 0.14, 0.08, METAL, 0, 0.32, -0.2);
  for (const x of [-0.06, 0.06]) b.cyl(0.015, 0.015, 0.14, 3, 0xf6b93b, x, 0.07, 0);
  return b.build();
}
function spacebeeGeo() {
  const b = new Builder();
  b.ball(0.12, 1, 0xf6c12d, 0, 0, 0, 1, 1, 1.35);
  for (const z of [-0.06, 0.04]) b.torus(0.11, 0.022, 3, 10, 0x3a3330, 0, 0, z, 0, 0, 0);
  b.ball(0.08, 1, 0x3a3330, 0, 0.03, 0.17);
  b.ball(0.1, 1, 0xd8f4ff, 0, 0.05, 0.18);
  b.ball(0.022, 0, 0xffffff, 0.04, 0.06, 0.27);
  for (const s of [-1, 1]) {
    b.ball(0.12, 0, 0xffffff, s * 0.12, 0.12, -0.02, 1, 0.15, 0.55, 0, 0, s * 0.4);
    b.cyl(0.006, 0.006, 0.12, 3, 0x3a3330, s * 0.04, 0.17, 0.2, 0.5, 0, -s * 0.3);
  }
  b.cone(0.03, 0.06, 4, 0x3a3330, 0, 0, -0.18, -PI / 2, 0, 0);
  return b.build();
}
function fluffleGeo() {
  const b = new Builder();
  const c = pick([0xf7c8f0, 0xd8c8ff, 0xbff0f0, 0xfff0b0]);
  const c2 = c === 0xf7c8f0 ? 0xffe0f6 : c === 0xd8c8ff ? 0xeae0ff : c === 0xbff0f0 ? 0xe0fbfb : 0xfff8d8;
  b.ball(0.3, 1, c, 0, 0.32, 0);
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * PI * 2;
    b.ball(0.13, 1, i % 2 ? c2 : c, Math.cos(a) * 0.24, 0.36 + (i % 2) * 0.08, Math.sin(a) * 0.24);
  }
  b.ball(0.15, 1, c2, 0, 0.58, -0.05);
  for (const x of [-0.1, 0.1]) {
    b.ball(0.07, 1, 0xffffff, x, 0.4, 0.26);
    b.ball(0.045, 0, 0x2b2522, x, 0.4, 0.3);
    b.ball(0.015, 0, 0xffffff, x + 0.02, 0.43, 0.34);
    b.cyl(0.012, 0.012, 0.3, 3, 0x8a6fd8, x * 1.4, 0.74, 0.02, 0, 0, -x * 3);
    b.ball(0.05, 0, 0x9af0ff, x * 2.2, 0.89, 0.02);
    b.ball(0.06, 0, c2, x * 1.6, 0.06, 0.12, 1.2, 0.5, 1.4);
  }
  b.ball(0.03, 0, 0xf08ad0, 0, 0.33, 0.3);
  return b.build();
}
function jellyfishGeo() {
  const b = new Builder();
  const c = pick([0xf08ad0, 0xb48cf0, 0x7ad0f0, 0xff9ab8]);
  b.sphere(0.27, 12, 7, c, 0, 0.0, 0, 1, 0.72, 1);
  b.ball(0.16, 1, 0xffffff, 0, 0.08, 0, 1, 0.6, 1);
  for (const x of [-0.09, 0.09]) {
    b.ball(0.035, 0, 0x2b2522, x, 0.06, 0.23);
    b.ball(0.012, 0, 0xffffff, x + 0.012, 0.075, 0.255);
  }
  b.ball(0.025, 0, 0xffb0d8, -0.15, 0.01, 0.2);
  b.ball(0.025, 0, 0xffb0d8, 0.15, 0.01, 0.2);
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * PI * 2;
    const x = Math.cos(a) * 0.14, z = Math.sin(a) * 0.14;
    b.cyl(0.02, 0.014, 0.22, 3, c, x, -0.2, z, 0.2, 0, -0.15);
    b.cyl(0.014, 0.008, 0.2, 3, c, x + 0.02, -0.4, z, -0.2, 0, 0.15);
  }
  return b.build();
}
function pufferGeo() {
  const b = new Builder();
  const c = pick([0xffc04a, 0xff9a6a, 0x9ff0d0]);
  b.ball(0.24, 1, c, 0, 0, 0);
  b.ball(0.18, 1, 0xfff4e0, 0, -0.07, 0.06, 1, 0.7, 1);
  for (let i = 0; i < 14; i++) {
    const t = Math.acos(1 - (2 * (i + 0.5)) / 14), p = i * 2.4;
    const x = Math.sin(t) * Math.cos(p), y = Math.cos(t), z = Math.sin(t) * Math.sin(p);
    if (z > 0.6) continue;
    b.cone(0.03, 0.1, 4, 0xe8a03a, x * 0.27, y * 0.27, z * 0.27, Math.atan2(z, y), 0, -Math.atan2(x, Math.hypot(y, z)));
  }
  b.cone(0.12, 0.14, 4, c, 0, 0, -0.3, -PI / 2, 0, 0);
  for (const x of [-0.1, 0.1]) {
    b.ball(0.06, 1, 0xffffff, x, 0.07, 0.19);
    b.ball(0.035, 0, 0x2b2522, x, 0.07, 0.24);
    b.ball(0.08, 0, c, x * 2.4, -0.02, 0.05, 0.3, 0.6, 1);
  }
  b.ball(0.035, 0, 0xf08ad0, 0, -0.03, 0.25);
  return b.build();
}
function rollerGeo() {
  const b = new Builder();
  const shell = pick([0x9a8f84, 0x8a8478, 0xa89c8c]);
  b.ball(0.32, 0, shell, 0, 0.32, 0, 1, 0.85, 1.1);
  for (let i = 0; i < 4; i++) b.torus(0.31 - Math.abs(i - 1.5) * 0.03, 0.025, 3, 10, 0x7a7068, 0, 0.32, -0.15 + i * 0.1, 0, 0, 0);
  const gc = pick([0x22b8b0, 0xb48cf0, 0x6fe0e8]);
  for (const [x, z] of [[0, 0], [0.13, -0.12], [-0.12, 0.08], [0.05, 0.16]]) b.gem(0.06, gc, x, 0.62, z, 0.7, 1.6, 0.7);
  b.ball(0.14, 1, 0xc8b8a8, 0, 0.28, 0.33);
  for (const x of [-0.06, 0.06]) {
    b.ball(0.03, 0, 0x2b2522, x, 0.33, 0.44);
    b.ball(0.01, 0, 0xffffff, x + 0.01, 0.345, 0.465);
  }
  b.ball(0.025, 0, 0xf08ad0, 0, 0.27, 0.46);
  for (const [x, z] of [[-0.18, -0.15], [0.18, -0.15], [-0.18, 0.15], [0.18, 0.15]]) b.cyl(0.06, 0.06, 0.14, 5, 0xc8b8a8, x, 0.07, z);
  return b.build();
}
function mothGeo() {
  const b = new Builder();
  const w = pick([0xbfe0ff, 0xf7c8f0, 0xd8c8ff, 0xfff0b0]);
  b.ball(0.08, 1, 0xf7f4ec, 0, 0, 0, 1, 1, 1.8);
  b.ball(0.07, 1, 0xfff8e8, 0, 0.02, 0.15);
  for (const s of [-1, 1]) {
    b.ball(0.2, 0, w, s * 0.2, 0.02, 0.05, 1, 0.12, 0.8, 0, s * 0.3, s * 0.25);
    b.ball(0.13, 0, w, s * 0.17, 0.0, -0.14, 1, 0.12, 0.8, 0, -s * 0.3, s * 0.2);
    b.ball(0.05, 0, 0xb48cf0, s * 0.24, 0.05, 0.05, 1, 0.3, 1);
    b.cyl(0.008, 0.008, 0.16, 3, 0xf7f4ec, s * 0.04, 0.09, 0.22, 0.6, 0, -s * 0.4);
    b.ball(0.025, 0, 0xffe066, s * 0.08, 0.15, 0.28);
  }
  return b.build();
}
Object.assign(ANIMAL_GEOS, { moonhen: moonhenGeo, spacebee: spacebeeGeo, fluffle: fluffleGeo, jellyfish: jellyfishGeo, puffer: pufferGeo, roller: rollerGeo, moth: mothGeo });

// ================= Producers =================
// [animal, count, area half-sizes, speed, how it moves]
Object.assign(PROD_ANIMALS, {
  henDome: ['moonhen', 4, [2.6, 2.0], 0.5, 'walk'],
  starHive: ['spacebee', 5, [2.4, 1.8], 0.9, 'fly'],
  fluffles: ['fluffle', 5, [2.6, 1.9], 0.6, 'hop'],
  jellies: ['jellyfish', 5, [2.4, 1.8], 0.35, 'float'],
  puffers: ['puffer', 4, [2.4, 1.9], 0.45, 'bob'],
  rollers: ['roller', 4, [2.6, 1.9], 0.7, 'roll'],
  moths: ['moth', 5, [2.6, 2.0], 0.8, 'fly'],
});
Object.assign(PROD_FROM, { henDome: [0, 0.6, 0], starHive: [0, 1.0, 0], fluffles: [0, 0.6, 0], grotto: [0, 0.9, 0], jellies: [0, 0.8, 0], puffers: [0, 0.6, 0], rollers: [0, 0.7, 0], moths: [0, 1.0, 0] });
// Ponds inside producers: [radius, height, x-stretch, x, z]
export const PROD_WATER = { jellies: [2.5, 0.12, 1.25, 0, 0.2], puffers: [2.4, 0.12, 1.3, 0.3, 0.5] };
// Where walkers bump into producers (world x, z of the producer).
export const PROD_COLLIDE3 = {
  henDome: (x, z) => [{ box: [x + 0.1, z - 2.65, x + 2.5, z - 0.6] }],
  starHive: (x, z) => [{ c: [x - 1.4, z - 1.2, 0.75] }, { c: [x + 0.4, z - 1.5, 0.75] }],
  fluffles: (x, z) => [{ c: [x - 1.8, z - 1.4, 1.1] }],
  grotto: (x, z) => [{ c: [x - 1.2, z - 1.6, 1.1] }, { c: [x + 1.6, z - 1.5, 1.0] }, { c: [x + 2.6, z + 0.6, 0.6] }],
  jellies: (x, z) => [{ c: [x, z + 0.2, 2.6] }],
  puffers: (x, z) => [{ c: [x + 0.3, z + 0.5, 2.5] }, { c: [x - 2.2, z - 1.8, 0.9] }],
  rollers: (x, z) => [{ c: [x - 2.2, z - 1.6, 1.0] }, { c: [x + 1.8, z - 1.8, 0.9] }, { box: [x - 0.6, z - 2.3, x + 0.9, z - 1.3] }],
  moths: (x, z) => [{ c: [x - 2.2, z - 1.8, 0.4] }, { c: [x + 2.4, z - 1.8, 0.4] }, { c: [x + 2.6, z + 1.5, 0.4] }],
};

function spaceFence(b, x1, z1, x2, z2, post = METAL, rail = 0x6c6cf0) {
  const len = Math.hypot(x2 - x1, z2 - z1);
  const n = Math.max(1, Math.round(len / 1.6));
  const ang = Math.atan2(z2 - z1, x2 - x1);
  for (let i = 0; i <= n; i++) {
    const t = i / n;
    b.cyl(0.07, 0.09, 0.8, 6, post, x1 + (x2 - x1) * t, 0.4, z1 + (z2 - z1) * t);
    b.ball(0.09, 0, rail, x1 + (x2 - x1) * t, 0.84, z1 + (z2 - z1) * t);
  }
  const mx = (x1 + x2) / 2, mz = (z1 + z2) / 2;
  b.box(len, 0.06, 0.06, rail, mx, 0.6, mz, 0, -ang, 0);
  b.box(len, 0.05, 0.05, post, mx, 0.32, mz, 0, -ang, 0);
}
function crystalFence(b, x1, z1, x2, z2, col = 0x8a6fd8, rail = 0x9af0ff) {
  const len = Math.hypot(x2 - x1, z2 - z1);
  const n = Math.max(1, Math.round(len / 1.5));
  const ang = Math.atan2(z2 - z1, x2 - x1);
  for (let i = 0; i <= n; i++) {
    const t = i / n;
    b.gem(0.16, col, x1 + (x2 - x1) * t, 0.45, z1 + (z2 - z1) * t, 0.7, 3, 0.7, i);
  }
  b.box(len, 0.05, 0.05, rail, (x1 + x2) / 2, 0.55, (z1 + z2) / 2, 0, -ang, 0);
}

Object.assign(PRODUCER_GEOS, {
  henDome() {
    const b = new Builder();
    spaceFence(b, -3.4, -2.8, 3.4, -2.8);
    spaceFence(b, -3.4, -2.8, -3.4, 2.6);
    spaceFence(b, 3.4, -2.8, 3.4, 2.6);
    spaceFence(b, 3.4, 2.6, -0.6, 2.6);
    b.cyl(1.0, 1.0, 2.4, 14, 0xeef0f6, 1.3, 1.05, -1.6, 0, 0, PI / 2);
    for (const x of [0.1, 2.5]) b.torus(1.0, 0.08, 5, 16, METAL, x, 1.05, -1.6, 0, PI / 2, 0);
    b.cyl(0.45, 0.45, 0.06, 14, 0x6c6cf0, 1.3, 0.8, -0.62, PI / 2, 0, 0);
    b.cyl(0.35, 0.35, 0.07, 14, 0x3a3f6a, 1.3, 0.8, -0.6, PI / 2, 0, 0);
    b.box(1.0, 0.06, 0.8, 0x3a3f6a, 1.3, 0.2, -0.2, -0.3, 0, 0);
    b.cyl(0.03, 0.03, 1.1, 4, STEEL, 2.0, 2.5, -1.6);
    b.ball(0.09, 0, 0xe2453c, 2.0, 3.05, -1.6);
    b.cyl(0.05, 0.05, 1.3, 5, STEEL, -1.6, 0.65, -2.0);
    b.box(1.4, 0.05, 0.8, 0x3a5fd0, -1.6, 1.32, -2.0, 0.45, 0, 0);
    b.box(1.42, 0.055, 0.03, 0x9fb8f0, -1.6, 1.32, -2.0, 0.45, 0, 0);
    b.box(1.6, 0.35, 0.5, METAL, -1.4, 0.18, -0.4);
    b.box(1.5, 0.1, 0.4, 0xffe066, -1.4, 0.38, -0.4);
    for (let i = 0; i < 3; i++) b.sphere(0.32, 8, 4, 0xdfe3ec, -2.6 + i * 0.75, 0.05, 1.8, 1, 0.8, 1);
    return b.build();
  },
  starHive() {
    const b = new Builder();
    for (const [x, z] of [[-1.4, -1.2], [0.4, -1.5]]) {
      for (const [dx, dz] of [[-0.35, -0.3], [0.35, -0.3], [-0.35, 0.3], [0.35, 0.3]]) b.cyl(0.04, 0.04, 0.5, 4, STEEL, x + dx, 0.25, z + dz);
      for (let i = 0; i < 3; i++) b.cyl(0.58 - i * 0.06, 0.6 - i * 0.06, 0.42, 6, i % 2 ? 0xf6c12d : METAL, x, 0.72 + i * 0.42, z);
      b.cone(0.5, 0.45, 6, 0x6c6cf0, x, 2.1, z);
      b.box(0.24, 0.12, 0.05, 0x2e2e44, x, 0.7, z + 0.56);
      b.cyl(0.02, 0.02, 0.4, 3, STEEL, x, 2.45, z);
      b.ball(0.06, 0, 0xffe066, x, 2.67, z);
    }
    b.cyl(0.05, 0.05, 1.2, 5, STEEL, 2.2, 0.6, -1.4);
    b.box(1.2, 0.05, 0.7, 0x3a5fd0, 2.2, 1.25, -1.4, 0.45, 0, 0);
    // a bed of star flowers for the bees
    for (let i = 0; i < 16; i++) {
      const x = rand(-2.6, 2.6), z = rand(0.2, 2.2);
      b.cyl(0.02, 0.025, 0.5, 3, 0x4f9a55, x, 0.25, z);
      star(b, 0.12, pick([0xffe066, 0xf08ad0, 0x9af0ff, 0xffffff]), x, 0.55, z, 0.5);
    }
    return b.build();
  },
  fluffles() {
    const b = new Builder();
    crystalFence(b, -3.3, -2.6, 3.3, -2.6);
    crystalFence(b, -3.3, -2.6, -3.3, 2.4);
    crystalFence(b, 3.3, -2.6, 3.3, -0.4);
    crystalFence(b, -3.3, 2.4, 1.2, 2.4);
    b.cyl(0.55, 0.7, 1.1, 10, 0xf3ead8, -1.8, 0.55, -1.4);
    b.sphere(1.25, 12, 6, 0xf08ad0, -1.8, 1.15, -1.4, 1, 0.5, 1);
    for (let i = 0; i < 6; i++) b.ball(0.13, 0, 0xffffff, -1.8 + Math.cos(i) * 0.75, 1.55, -1.4 + Math.sin(i) * 0.75, 1, 0.4, 1);
    b.box(0.5, 0.65, 0.06, 0x6a4fb8, -1.8, 0.33, -0.72);
    for (let i = 0; i < 5; i++) b.ball(0.32, 0, i % 2 ? 0xfff0b0 : 0xffe080, 1.6 + (i % 3) * 0.45, 0.22, -2.0 + Math.floor(i / 3) * 0.4, 1.2, 0.7, 1);
    b.cyl(0.4, 0.35, 0.15, 10, 0x8a6fd8, 0.4, 0.08, -2.0);
    b.cyl(0.33, 0.33, 0.02, 10, 0x7ad0f0, 0.4, 0.15, -2.0);
    return b.build();
  },
  grotto() {
    const b = new Builder();
    const rock = [0x6a5f8a, 0x7a6f9a, 0x5a4f7a];
    for (let i = 0; i < 9; i++) {
      const a = PI * (0.05 + (i / 8) * 0.9);
      b.dodeca(rand(0.7, 1.0), pick(rock), Math.cos(a) * 2.6, 0.5 + Math.sin(a) * 1.4, -1.2 - Math.sin(a) * 0.6, 1.2, 1, 1);
    }
    b.dodeca(1.2, rock[0], -1.2, 0.6, -1.6, 1.3, 0.9, 1.2);
    b.dodeca(1.1, rock[2], 1.6, 0.6, -1.5, 1.2, 0.9, 1.1);
    const caps = [0x6fe08a, 0x4ad6c0, 0x9af0ff];
    for (const [x, z, s] of [[-2.4, 0.6, 1.3], [-1.2, 0.2, 0.9], [0.2, -0.4, 1.6], [1.4, 0.4, 1.0], [2.6, 0.6, 1.2], [-0.6, 1.4, 0.7], [1.0, 1.6, 0.8], [2.2, -0.6, 0.7]]) {
      b.cyl(0.08 * s, 0.11 * s, 0.6 * s, 6, 0xe8f0ff, x, 0.3 * s, z);
      b.sphere(0.36 * s, 10, 5, pick(caps), x, 0.62 * s, z, 1, 0.55, 1);
      for (let i = 0; i < 4; i++) b.ball(0.05 * s, 0, 0xffffff, x + Math.cos(i * 1.6) * 0.2 * s, 0.75 * s, z + Math.sin(i * 1.6) * 0.2 * s, 1, 0.5, 1);
    }
    return b.build();
  },
  jellies() {
    const b = new Builder();
    for (let i = 0; i < 22; i++) {
      const a = (i / 22) * PI * 2;
      b.dodeca(rand(0.32, 0.45), pick([0xff9ab8, 0xf7c8d8, 0xffb0c8]), Math.cos(a) * 3.15, 0.12, 0.2 + Math.sin(a) * 2.5, 1.2, 0.6, 1);
    }
    b.cyl(3.1, 3.1, 0.08, 24, 0xf2c8b0, 0, 0.02, 0.2, 0, 0, 0, 1.25, 1, 1);
    for (const [x, z] of [[-2.8, -2.4], [2.9, -2.2], [-3.4, 2.2]]) {
      for (let s = 0; s < 3; s++) b.box(0.12, 0.5, 0.03, s % 2 ? 0x3fd0a0 : 0x2fb08a, x + (s % 2 ? 0.05 : -0.03), 0.25 + s * 0.45, z, 0, 0.4, s % 2 ? 0.25 : -0.2);
    }
    return b.build();
  },
  puffers() {
    const b = new Builder();
    for (let i = 0; i < 22; i++) {
      const a = (i / 22) * PI * 2;
      b.dodeca(rand(0.3, 0.42), pick([0xf7f4ec, 0xf7d8e0, 0xe8e0d8]), 0.3 + Math.cos(a) * 3.15, 0.12, 0.5 + Math.sin(a) * 2.45, 1.2, 0.6, 1);
    }
    b.cyl(3.1, 3.1, 0.08, 24, 0xf2c8b0, 0.3, 0.02, 0.5, 0, 0, 0, 1.25, 1, 1);
    b.sphere(0.95, 12, 7, 0xff9a6a, -2.2, 0.1, -1.8, 1, 0.9, 1);
    for (let i = 0; i < 7; i++) b.ball(0.18, 0, 0xffc0a0, -2.2 + Math.cos(i) * 0.7, 0.55 + (i % 2) * 0.25, -1.8 + Math.sin(i) * 0.7);
    b.cyl(0.25, 0.25, 0.06, 10, 0x3a3f6a, -2.2, 0.45, -0.85, PI / 2, 0, 0);
    for (let i = 0; i < 6; i++) b.cone(0.12, 0.2, 6, pick([0xf7d8e0, 0xffe0c0]), rand(-2, 2.5), 0.1, rand(2.4, 3.2), 0, rand(0, 3), 0);
    return b.build();
  },
  rollers() {
    const b = new Builder();
    const rock = [0xb8a890, 0xa89880, 0xc8b8a0];
    for (let i = 0; i < 7; i++) b.dodeca(rand(0.8, 1.2), pick(rock), -3.2 + i * 1.05, 0.5, -2.4 + rand(-0.2, 0.2), 1.1, rand(0.9, 1.4), 1);
    b.dodeca(1.1, rock[0], -2.2, 0.5, -1.6, 1.2, 1, 1);
    for (const [x, z, s, c] of [[-2.2, -1.6, 1.3, 0x22b8b0], [1.8, -1.8, 1.1, 0xb48cf0], [-0.2, -2.3, 0.9, 0x6fe0e8], [2.9, 0.4, 0.8, 0x22b8b0]]) {
      b.gem(0.3 * s, c, x, 0.9 * s, z, 0.6, 2.6, 0.6, s);
      b.gem(0.2 * s, c, x + 0.3 * s, 0.55 * s, z + 0.15, 0.6, 2.4, 0.6, s + 1, 0, -0.5);
      b.gem(0.18 * s, c, x - 0.3 * s, 0.5 * s, z + 0.1, 0.6, 2.2, 0.6, s + 2, 0, 0.5);
    }
    for (const z of [-1.55, -2.05]) b.box(3.0, 0.05, 0.08, 0x6c7278, 0.2, 0.06, z);
    for (let i = 0; i < 8; i++) b.box(0.1, 0.04, 0.7, 0x8a6a4a, -1.2 + i * 0.4, 0.03, -1.8);
    b.box(1.1, 0.5, 0.7, 0x8a6a4a, 0.15, 0.55, -1.8);
    for (const x of [-0.2, 0.5]) for (const z of [-2.15, -1.45]) b.cyl(0.13, 0.13, 0.06, 8, 0x3a3330, x, 0.2, z, PI / 2, 0, 0);
    for (let i = 0; i < 5; i++) b.gem(0.1, pick([0x22b8b0, 0xb48cf0, 0x6fe0e8]), -0.15 + (i % 3) * 0.3, 0.85, -1.9 + Math.floor(i / 3) * 0.25);
    return b.build();
  },
  moths() {
    const b = new Builder();
    for (const [x, z] of [[-2.2, -1.8], [2.4, -1.8], [2.6, 1.5], [-2.8, 1.2]]) {
      b.cyl(0.06, 0.08, 2.2, 6, 0x3a3f6a, x, 1.1, z);
      b.box(0.5, 0.05, 0.05, 0x3a3f6a, x + 0.2, 2.2, z);
      b.cyl(0.18, 0.15, 0.05, 6, 0x3a3f6a, x + 0.42, 1.95, z);
    }
    for (let i = 0; i < 22; i++) {
      const x = rand(-2.8, 2.8), z = rand(-1.4, 2.2);
      b.cyl(0.02, 0.025, 0.45, 3, 0x4fae8a, x, 0.22, z);
      b.gem(0.1, pick([0xb48cf0, 0x6fe0e8, 0xf08ad0, 0xffffff]), x, 0.5, z, 1, 0.6, 1, rand(0, 3));
    }
    b.box(1.4, 0.08, 0.45, 0x8a6a4a, 0, 0.45, -2.1);
    for (const x of [-0.55, 0.55]) b.box(0.1, 0.45, 0.4, 0x6a5a4a, x, 0.22, -2.1);
    return b.build();
  },
});
// Glass globes on the moth garden's lantern posts (drawn with the lamp material).
export function mothLanternGlass() {
  const b = new Builder();
  for (const [x, z] of [[-2.2, -1.8], [2.4, -1.8], [2.6, 1.5], [-2.8, 1.2]]) b.ball(0.17, 1, 0xffffff, x + 0.42, 1.78, z, 1, 1.15, 1);
  return b.build();
}

// ================= Decorations =================
export function dishHeadGeo() {
  // a dish tipped up and forward; the feed sits at its focus
  const b = new Builder();
  b.cyl(1.3, 0.25, 0.45, 18, 0xf3f4f8, 0, 0.3, 0.25, 0.7, 0, 0);
  b.torus(1.27, 0.05, 4, 24, METAL, 0, 0.47, 0.39, 0.7 + PI / 2, 0, 0);
  b.cyl(0.03, 0.03, 0.95, 4, STEEL, 0, 0.68, 0.57, 0.7, 0, 0);
  b.ball(0.12, 0, 0xe2453c, 0, 1.06, 0.89);
  return b.build();
}
export function rocketParts() {
  // rocket body is its own mesh so it can rattle when steam vents
  const b = new Builder();
  b.cyl(0.42, 0.62, 0.55, 12, 0x6c7278, 0, 0.8, 0);
  b.cyl(0.8, 0.8, 4.4, 16, WHITE, 0, 3.4, 0);
  for (const y of [1.6, 3.4, 5.3]) b.cyl(0.82, 0.82, 0.25, 16, 0xe2453c, 0, y, 0);
  b.cone(0.8, 1.9, 16, 0xe2453c, 0, 6.55, 0);
  b.ball(0.12, 0, 0xf6c12d, 0, 7.55, 0);
  for (const y of [4.3, 2.6]) {
    b.cyl(0.3, 0.3, 0.08, 14, METAL, 0, y, 0.78, PI / 2, 0, 0);
    b.cyl(0.24, 0.24, 0.09, 14, 0x4aa3f0, 0, y, 0.8, PI / 2, 0, 0);
  }
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * PI * 2 + PI / 4;
    b.box(1.0, 1.5, 0.12, 0xe2453c, Math.cos(a) * 1.05, 1.75, Math.sin(a) * 1.05, 0, -a, 0);
  }
  star(b, 0.3, 0x6c6cf0, 0, 3.4, 0.82, 0.25);
  return b.build();
}
const flowerRing = (b, r, n, cols) => {
  for (let i = 0; i < n; i++) {
    const a = (i / n) * PI * 2;
    flowerGeo(b, Math.cos(a) * r, Math.sin(a) * r, pick(cols));
  }
};
Object.assign(DECOR_GEOS, {
  dish() {
    const b = new Builder();
    b.cyl(1.4, 1.5, 0.22, 12, METAL, 0, 0.11, 0);
    b.cyl(0.25, 0.38, 1.7, 8, 0xdfe3ec, 0, 1.0, 0);
    b.box(0.5, 0.4, 0.5, STEEL, 0, 1.85, 0);
    b.box(0.9, 0.7, 0.6, 0xdfe3ec, 1.4, 0.35, 0.6, 0, 0.4, 0);
    b.box(0.3, 0.15, 0.04, 0x2e2e44, 1.4, 0.5, 0.92, 0, 0.4, 0);
    flowerRing(b, 1.9, 9, [0xffffff, 0x9fc6e8, 0xf6cd45]);
    return b.build();
  },
  biodome() {
    const b = new Builder();
    b.cyl(3.0, 3.1, 0.25, 24, METAL, 0, 0.12, 0);
    b.cyl(2.85, 2.85, 0.26, 24, 0x7a5a44, 0, 0.13, 0);
    for (let i = 0; i < 4; i++) b.torus(2.9, 0.05, 4, 32, 0xdfe3ec, 0, 0.25, 0, 0, (i * PI) / 4, 0);
    b.torus(2.72, 0.05, 4, 32, 0xdfe3ec, 0, 1.25, 0, PI / 2, 0, 0);
    b.torus(1.9, 0.05, 4, 24, 0xdfe3ec, 0, 2.3, 0, PI / 2, 0, 0);
    for (const [x, z, s] of [[-1.2, -0.6, 0.6], [1.0, 0.8, 0.5], [0.4, -1.4, 0.45]]) {
      b.cyl(0.1 * s, 0.14 * s, 1.4 * s, 5, C.trunk, x, 0.7 * s + 0.25, z);
      b.ball(0.9 * s, 1, pick([0x5dbb57, 0x4fae4a, 0x6dc45e]), x, 1.6 * s + 0.25, z);
    }
    for (let i = 0; i < 14; i++) flowerGeo(b, rand(-2, 2), rand(-2, 2), pick([0xef8fae, 0xf6cd45, 0xffffff, 0x9b8bd4]));
    b.box(1.0, 1.4, 0.2, METAL, 0, 0.7, 2.9);
    b.box(0.7, 1.15, 0.22, 0x7fd0f0, 0, 0.62, 2.9);
    return b.build();
  },
  rocket() {
    const b = new Builder();
    b.cyl(2.2, 2.4, 0.5, 12, 0x8a8f9a, 0, 0.25, 0);
    b.cyl(1.5, 1.5, 0.52, 12, 0x6c7278, 0, 0.26, 0);
    for (let i = 0; i < 8; i++) b.box(0.25, 0.53, 0.5, i % 2 ? 0xf6c12d : 0x3a3330, Math.cos((i / 8) * PI * 2) * 2.1, 0.26, Math.sin((i / 8) * PI * 2) * 2.1, 0, -(i / 8) * PI * 2, 0);
    // service tower with arms reaching the rocket
    const tx = -1.75, tz = -1.2;
    for (const [dx, dz] of [[-0.35, -0.35], [0.35, -0.35], [-0.35, 0.35], [0.35, 0.35]]) b.box(0.12, 7.6, 0.12, 0xe2453c, tx + dx, 4.0, tz + dz);
    for (let i = 0; i < 8; i++) {
      const y = 1.0 + i * 0.9;
      b.box(0.82, 0.08, 0.08, 0xe2453c, tx, y, tz - 0.35);
      b.box(0.82, 0.08, 0.08, 0xe2453c, tx, y, tz + 0.35);
      b.box(0.08, 0.08, 0.82, 0xe2453c, tx - 0.35, y, tz);
      b.box(0.08, 0.08, 0.82, 0xe2453c, tx + 0.35, y, tz);
      b.box(1.0, 0.06, 0.06, 0xc8443a, tx, y + 0.45, tz - 0.35, 0, 0, i % 2 ? 0.8 : -0.8);
    }
    for (const y of [3.0, 5.6]) b.box(1.3, 0.14, 0.3, METAL, tx + 0.9, y, tz + 0.5, 0, -0.55, 0);
    b.cyl(0.05, 0.05, 1.2, 4, STEEL, tx, 8.3, tz);
    // fuel tanks
    for (const [x, z] of [[1.9, -1.4], [2.3, -0.4]]) {
      b.cyl(0.4, 0.4, 1.3, 10, WHITE, x, 0.65, z);
      b.sphere(0.4, 10, 5, WHITE, x, 1.3, z, 1, 0.6, 1);
      b.cyl(0.41, 0.41, 0.15, 10, 0xe2453c, x, 0.9, z);
    }
    return b.build();
  },
  moonflowers() {
    const b = new Builder();
    for (let i = 0; i < 7; i++) {
      const a = (i / 7) * PI * 2, x = Math.cos(a) * 1.3, z = Math.sin(a) * 1.3, h = rand(0.9, 1.4);
      b.cyl(0.03, 0.04, h, 4, 0x6a8ae0, x, h / 2, z);
      for (let k = 0; k < 5; k++) {
        const pa = (k / 5) * PI * 2;
        b.ball(0.16, 0, i % 2 ? 0xf7f4ff : 0xd8c8ff, x + Math.cos(pa) * 0.16, h + 0.05, z + Math.sin(pa) * 0.16, 1.2, 0.3, 0.8, 0, -pa, 0);
      }
      b.ball(0.08, 0, 0xffe066, x, h + 0.08, z);
      b.ball(0.12, 0, 0x8a6fd8, x + 0.15, h * 0.4, z, 1.5, 0.3, 0.8);
    }
    for (let i = 0; i < 5; i++) b.gem(0.18, pick([0x9af0ff, 0xb48cf0]), Math.cos(i * 1.3) * 0.45, 0.25, Math.sin(i * 1.3) * 0.45, 0.6, 2.2, 0.6, i);
    return b.build();
  },
  glowpond() {
    const b = new Builder();
    for (let i = 0; i < 24; i++) {
      const a = (i / 24) * PI * 2;
      b.dodeca(rand(0.3, 0.45), pick([0x6a5f8a, 0x7a6f9a, 0x8a7fb0]), Math.cos(a) * 3.7, 0.1, Math.sin(a) * 2.95, 1.2, 0.6, 1);
    }
    b.cyl(3.6, 3.6, 0.08, 24, 0x5a4f7a, 0, 0.02, 0, 0, 0, 0, 1.25, 1, 1);
    for (const [x, z] of [[-1.5, 0.6], [0.8, -1.2], [1.8, 1.0], [-0.4, 1.8], [-2.2, -1.0]]) {
      b.cyl(0.42, 0.42, 0.04, 10, 0x6fe08a, x, 0.16, z);
      b.ball(0.11, 0, 0xf7c8f0, x + 0.1, 0.24, z);
    }
    for (let i = 0; i < 6; i++) b.gem(0.2, pick([0x9af0ff, 0xb48cf0, 0xf08ad0]), Math.cos(i * 1.1) * 4.1, 0.35, Math.sin(i * 1.1) * 3.3, 0.6, 2.2, 0.6, i);
    return b.build();
  },
  moongate() {
    const b = new Builder();
    b.cyl(1.9, 2.1, 0.3, 10, 0x6a5f8a, 0, 0.15, 0);
    for (const x of [-1.5, 1.5]) b.box(0.6, 1.0, 0.6, 0x7a6f9a, x, 0.8, 0);
    b.torus(1.9, 0.28, 8, 28, 0x8a7fb0, 0, 2.6, 0, 0, 0, 0);
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * PI * 2;
      b.gem(0.14, i % 2 ? 0x9af0ff : 0xf7c8f0, Math.cos(a) * 1.9, 2.6 + Math.sin(a) * 1.9, 0.25, 1, 1, 0.5);
    }
    b.ball(0.42, 1, 0xfff4c0, -0.3, 4.95, 0);
    b.ball(0.38, 1, 0x8a7fb0, -0.05, 5.0, 0.12);
    for (const x of [-2.6, 2.6]) {
      b.cyl(0.06, 0.08, 1.6, 5, 0x3a3f6a, x, 0.8, 0.8);
      b.ball(0.2, 1, 0x9af0ff, x, 1.75, 0.8);
    }
    return b.build();
  },
  bubbler() {
    const b = new Builder();
    b.cyl(1.4, 1.55, 0.4, 14, 0xf7d8e0, 0, 0.2, 0);
    b.cyl(1.2, 1.2, 0.42, 14, 0x7fd8e8, 0, 0.21, 0);
    for (let i = 0; i < 12; i++) b.box(0.2, 0.42, 0.06, 0xff9ab8, Math.cos((i / 12) * PI * 2) * 1.47, 0.22, Math.sin((i / 12) * PI * 2) * 1.47, 0, -(i / 12) * PI * 2 + PI / 2, 0);
    b.cyl(0.2, 0.3, 1.2, 8, 0xff8aa8, 0, 0.8, 0);
    for (let i = 0; i < 4; i++) branch(b, 0.08, 0.6, 0xff9ab8, 0, 1.2, 0, (i / 4) * PI * 2, 0.7);
    b.ball(0.25, 1, 0xffffff, 0, 1.55, 0);
    return b.build();
  },
  shellstage() {
    const b = new Builder();
    b.cyl(3.0, 3.1, 0.4, 20, 0xf7d8e0, 0, 0.2, 0, 0, 0, 0, 1.2, 1, 1);
    b.cyl(2.8, 2.8, 0.42, 20, 0xffc0d0, 0, 0.21, 0, 0, 0, 0, 1.2, 1, 1);
    for (let i = 0; i < 11; i++) {
      const a = -PI / 2 + (i / 10) * PI;
      b.box(0.85, 3.2, 0.14, i % 2 ? 0xff9ab8 : 0xffd0dc, Math.sin(a) * 1.5, 0.4 + Math.cos(a) * 1.5 + 1.0, -2.1, 0.15, 0, -a);
    }
    b.cyl(0.35, 0.35, 0.5, 10, 0xf0609e, -1.6, 0.65, -0.9);
    b.cyl(0.36, 0.36, 0.05, 10, 0xffffff, -1.6, 0.92, -0.9);
    for (let i = 0; i < 6; i++) b.ball(0.18, 0, 0xffffff, rand(-3, 3), 3.2 + rand(0, 1), rand(-2, 0));
    return b.build();
  },
  coralarch() {
    const b = new Builder();
    const cols = [0xff9a6a, 0xff8aa8, 0xf08ad0, 0xffb060];
    for (let i = 0; i <= 14; i++) {
      const a = (i / 14) * PI;
      const x = Math.cos(a) * 2.2, y = Math.sin(a) * 3.0;
      b.ball(0.42 - Math.sin(a) * 0.12, 1, cols[i % 4], x, y + 0.2, 0);
      if (i % 2 === 0) b.ball(0.12, 0, 0xffffff, x + 0.2, y + 0.45, 0.2);
    }
    for (const x of [-2.8, 2.8]) {
      for (let s = 0; s < 4; s++) b.box(0.14, 0.6, 0.03, s % 2 ? 0x3fd0a0 : 0x2fb08a, x + (s % 2 ? 0.06 : -0.03), 0.3 + s * 0.55, 0.3, 0, 0.3, s % 2 ? 0.25 : -0.2);
    }
    for (let i = 0; i < 7; i++) b.ball(rand(0.1, 0.25), 0, 0xf2f8ff, rand(-1.5, 1.5), rand(0.6, 2.6), rand(-0.3, 0.3));
    return b.build();
  },
  crystalgarden() {
    const b = new Builder();
    b.dodeca(1.2, 0xb8a890, 0, 0.1, 0, 1.3, 0.35, 1.2);
    for (const [x, z, h, c] of [[0, 0, 2.6, 0x22b8b0], [0.6, 0.3, 1.8, 0xb48cf0], [-0.5, 0.4, 1.6, 0x6fe0e8], [-0.3, -0.5, 2.0, 0xf08ad0], [0.5, -0.5, 1.3, 0x22b8b0]]) b.gem(0.35, c, x, h * 0.4, z, 0.7, h, 0.7, x * 3, x * 0.4, -z * 0.4);
    for (let i = 0; i < 8; i++) b.gem(0.12, pick([0x22b8b0, 0xb48cf0, 0x6fe0e8]), Math.cos(i * 0.8) * 1.6, 0.15, Math.sin(i * 0.8) * 1.6, 0.6, 1.8, 0.6, i);
    return b.build();
  },
  ringfountain() {
    const b = new Builder();
    b.cyl(3.0, 3.2, 0.45, 20, 0xd8c8a8, 0, 0.22, 0, 0, 0, 0, 1.2, 1, 1);
    b.cyl(2.75, 2.75, 0.47, 20, 0x7fd8e8, 0, 0.23, 0, 0, 0, 0, 1.2, 1, 1);
    b.cyl(0.35, 0.5, 1.4, 8, 0xb8a890, 0, 0.7, 0);
    b.sphere(0.5, 10, 6, 0x22b8b0, 0, 1.6, 0);
    for (let i = 0; i < 6; i++) b.gem(0.22, pick([0x22b8b0, 0xb48cf0]), Math.cos(i) * 3.4, 0.4, Math.sin(i) * 2.8, 0.6, 2.4, 0.6, i);
    return b.build();
  },
  observatory() {
    const b = new Builder();
    b.cyl(2.2, 2.3, 2.0, 16, 0xe8dcc8, 0, 1.0, 0);
    b.cyl(2.25, 2.25, 0.2, 16, 0xb8a890, 0, 2.0, 0);
    b.sphere(2.1, 16, 8, 0x9b8bd4, 0, 2.05, 0, 1, 0.9, 1);
    b.box(0.6, 1.8, 0.2, 0x3a3f6a, 0, 3.3, 1.2, -0.6, 0, 0);
    b.cyl(0.25, 0.32, 2.2, 10, 0xd8dce8, 0, 3.6, 1.0, -0.9, 0, 0);
    b.box(0.9, 1.4, 0.1, 0x6a5f8a, 0, 0.7, 2.25);
    for (let i = 0; i < 6; i++) star(b, 0.12, 0xffe066, Math.cos(i * 0.9 + 0.4) * 1.6, 2.6 + (i % 2) * 0.6, Math.sin(i * 0.9 + 0.4) * 1.6, 0.3);
    for (let i = 0; i < 3; i++) b.box(1.4 - i * 0.2, 0.15, 0.4, 0xb8a890, 0, 0.08 + i * 0.15, 2.6 - i * 0.2);
    return b.build();
  },
});
// The floating ring above the ring fountain (spins on its own).
export function floatRingGeo() {
  const b = new Builder();
  b.torus(1.0, 0.1, 6, 28, 0xf6c12d, 0, 0, 0, PI / 2 - 0.35, 0, 0);
  for (let i = 0; i < 6; i++) b.gem(0.1, 0x9ff8f0, Math.cos((i / 6) * PI * 2) * 1.0, Math.sin((i / 6) * PI * 2) * 0.35, Math.sin((i / 6) * PI * 2) * 0.94);
  return b.build();
}

// ================= Houses =================
// Round windows: a disc facing yaw `a` (around y) and tilted up by `t`.
function windows(g, pts, r) {
  for (const [x, y, z, a, t = 0] of pts) g.cyl(r, r, 0.1, 14, 0xffffff, x, y, z, Math.atan2(Math.cos(a) * Math.cos(t), Math.sin(t)), 0, -Math.asin(Math.sin(a) * Math.cos(t)));
}
Object.assign(HOUSES, {
  station() {
    const b = new Builder(), g = new Builder();
    b.box(4.4, 0.3, 3.4, METAL, 0, 0.15, 0);
    b.cyl(1.6, 1.6, 4.2, 18, 0xeef0f6, 0, 1.75, 0, 0, 0, PI / 2);
    for (const x of [-1.7, 1.7]) b.torus(1.6, 0.1, 5, 20, 0x6c6cf0, x, 1.75, 0, 0, PI / 2, 0);
    b.box(1.0, 1.5, 0.3, METAL, 0, 0.85, 1.5);
    b.box(0.75, 1.3, 0.32, 0x6c6cf0, 0, 0.8, 1.52);
    windows(g, [[-1.1, 2.1, 1.57, 0, 0.22], [1.1, 2.1, 1.57, 0, 0.22]], 0.3);
    b.sphere(0.75, 12, 6, 0xdfe3ec, 0.9, 3.25, 0, 1, 0.8, 1);
    b.cyl(0.04, 0.04, 1.4, 4, STEEL, -1.0, 3.8, -0.3);
    b.ball(0.1, 0, 0xe2453c, -1.0, 4.5, -0.3);
    for (const s of [-1, 1]) {
      b.box(0.1, 0.1, 0.6, STEEL, s * 2.2, 2.4, 0);
      b.box(0.9, 0.05, 1.6, 0x3a5fd0, s * 2.6, 2.4, 0, 0, 0, s * 0.25);
    }
    b.box(1.6, 0.1, 1.0, METAL, 0, 0.32, 2.0);
    return { body: b.build(), glass: g.build() };
  },
  lumina() {
    const b = new Builder(), g = new Builder();
    b.cyl(1.45, 1.75, 2.6, 14, 0xf3ead8, 0, 1.3, 0);
    b.sphere(2.5, 16, 8, 0x9b6cf0, 0, 2.75, 0, 1, 0.55, 1);
    b.cyl(2.35, 2.35, 0.25, 16, 0xd8c8ff, 0, 2.7, 0);
    for (let i = 0; i < 9; i++) {
      const a = (i / 9) * PI * 2, r = i % 2 ? 1.4 : 0.8;
      b.ball(0.22, 0, 0xffffff, Math.cos(a) * r, 3.6 - r * 0.32, Math.sin(a) * r, 1, 0.45, 1);
    }
    b.box(0.85, 1.35, 0.2, 0x6a4fb8, 0, 0.7, 1.62);
    b.sphere(0.425, 10, 5, 0x6a4fb8, 0, 1.36, 1.62, 1, 1, 0.25);
    const w = [];
    for (const x of [-0.85, 0.85]) {
      const r = 1.6, zz = Math.sqrt(r * r - x * x);
      w.push([x, 1.5, zz, Math.atan2(x, zz)]);
    }
    windows(g, w, 0.26);
    for (let i = 0; i < 5; i++) b.ball(0.2, 0, 0x9af0ff, -1.6 + i * 0.25, 0.12, 2.0 + (i % 2) * 0.2, 1, 0.6, 1);
    return { body: b.build(), glass: g.build() };
  },
  bubble() {
    const b = new Builder(), g = new Builder();
    b.sphere(2.0, 16, 10, 0xf7d8e0, 0, 1.0, -0.1, 1.15, 0.95, 1);
    for (let i = 0; i < 4; i++) b.torus(1.95 - i * 0.12, 0.06, 4, 20, 0xff9ab8, 0, 0.6 + i * 0.55, -0.1, PI / 2, 0, 0);
    for (let i = 0; i < 6; i++) b.ball(0.7 - i * 0.1, 1, i % 2 ? 0xffc0d0 : 0xf7d8e0, 0.3 + Math.cos(i * 1.2) * 0.3, 2.8 + i * 0.3, -0.1 + Math.sin(i * 1.2) * 0.3);
    b.cyl(0.5, 0.5, 0.2, 14, 0xff8aa8, 0, 0.75, 1.85, PI / 2, 0, 0);
    b.cyl(0.42, 0.42, 0.22, 14, 0x3a3f6a, 0, 0.75, 1.87, PI / 2, 0, 0);
    windows(g, [[-1.25, 1.55, 1.5, -0.6], [1.25, 1.55, 1.5, 0.6]], 0.3);
    b.cyl(0.25, 0.3, 1.2, 8, 0xff9a6a, 1.4, 2.4, -0.6);
    return { body: b.build(), glass: g.build() };
  },
  crystal() {
    const b = new Builder(), g = new Builder();
    b.sphere(2.2, 16, 8, 0xe8d8b8, 0, 0.2, 0, 1, 0.95, 0.85);
    b.cyl(2.2, 2.25, 0.3, 16, 0xc8b898, 0, 0.15, 0, 0, 0, 0, 1, 1, 0.85);
    b.box(0.9, 1.5, 0.4, 0xc8b898, 0, 0.75, 1.75);
    b.box(0.7, 1.3, 0.42, 0x3a3f6a, 0, 0.68, 1.78);
    windows(g, [[-1.15, 1.35, 1.25, -0.6, 0.3], [1.15, 1.35, 1.25, 0.6, 0.3]], 0.27);
    for (const [x, z, h, c] of [[0.3, -0.2, 1.8, 0x22b8b0], [-0.4, 0.1, 1.3, 0xb48cf0], [0.2, 0.4, 1.1, 0x6fe0e8]]) b.gem(0.3, c, x, 2.2 + h * 0.3, z, 0.6, h, 0.6, x * 3);
    b.cyl(0.55, 0.6, 1.6, 8, 0xd8c8a8, -1.5, 0.8, -0.8);
    b.cone(0.65, 0.8, 8, 0x22b8b0, -1.5, 2.0, -0.8);
    return { body: b.build(), glass: g.build() };
  },
});

// ================= Hover truck =================
export function hoverTruckGeo() {
  const b = new Builder();
  const body = 0x6c6cf0, bodyD = 0x4a4ac8;
  b.box(4.2, 0.4, 1.7, 0xdfe3ec, 0, 0.6, 0);
  b.box(1.3, 1.1, 1.7, body, -1.05, 1.3, 0);
  b.box(0.9, 0.55, 1.68, body, -1.95, 1.0, 0);
  b.sphere(0.85, 12, 6, 0xbfe6ff, -1.2, 1.55, 0, 0.9, 0.7, 1);
  b.box(1.35, 0.08, 1.75, bodyD, -1.05, 1.86, 0);
  b.box(0.05, 0.12, 0.3, 0x9af0ff, -2.41, 1.0, 0.6);
  b.box(0.05, 0.12, 0.3, 0x9af0ff, -2.41, 1.0, -0.6);
  b.box(2.4, 0.12, 1.7, 0x9aa6b8, 0.75, 0.83, 0);
  b.box(2.4, 0.45, 0.08, METAL, 0.75, 1.08, 0.81);
  b.box(2.4, 0.45, 0.08, METAL, 0.75, 1.08, -0.81);
  b.box(0.08, 0.45, 1.7, METAL, 1.95, 1.08, 0);
  b.box(0.08, 0.45, 1.7, METAL, -0.42, 1.08, 0);
  b.box(2.42, 0.08, 0.1, body, 0.75, 1.3, 0.82);
  b.box(2.42, 0.08, 0.1, body, 0.75, 1.3, -0.82);
  for (const x of [-1.5, 1.3])
    for (const z of [-0.65, 0.65]) {
      b.cyl(0.32, 0.4, 0.2, 12, STEEL, x, 0.32, z);
      b.cyl(0.26, 0.26, 0.04, 12, 0x9af0ff, x, 0.21, z);
    }
  b.box(0.3, 0.3, 1.0, STEEL, 2.15, 0.75, 0);
  return b.build();
}

// ================= Scenery pieces (added to a Builder) =================
export function mesaGeo(b, x, z, s = 1, cols = [0xc98a6a, 0xb87a5a, 0xd89a78]) {
  const ry = rand(0, PI);
  b.cyl(4.6 * s, 6 * s, 3.2 * s, 7, cols[0], x, 1.6 * s, z, 0, ry, 0);
  b.cyl(4.3 * s, 4.6 * s, 1.2 * s, 7, cols[2], x, 3.8 * s, z, 0, ry, 0);
  b.cyl(3.4 * s, 4.3 * s, 1.4 * s, 7, cols[1], x, 5.1 * s, z, 0, ry, 0);
}
export function solarArrayGeo(b, x, z, s = 1) {
  for (let i = 0; i < 3; i++) {
    b.cyl(0.05, 0.05, 0.8 * s, 4, STEEL, x + (i - 1) * 1.5 * s, 0.4 * s, z);
    b.box(1.3 * s, 0.05, 0.9 * s, 0x3a5fd0, x + (i - 1) * 1.5 * s, 0.85 * s, z, 0.45, 0, 0);
    b.box(1.32 * s, 0.055, 0.03, 0x9fb8f0, x + (i - 1) * 1.5 * s, 0.85 * s, z, 0.45, 0, 0);
  }
}
export function fuelTankGeo(b, x, z, s = 1) {
  b.cyl(0.7 * s, 0.7 * s, 2.4 * s, 12, WHITE, x, 1.2 * s, z);
  b.sphere(0.7 * s, 12, 6, WHITE, x, 2.4 * s, z, 1, 0.6, 1);
  b.cyl(0.72 * s, 0.72 * s, 0.25 * s, 12, 0xe2453c, x, 1.6 * s, z);
  b.cyl(0.04, 0.04, 2.4 * s, 4, STEEL, x + 0.75 * s, 1.2 * s, z);
}
export function miniDishGeo(b, x, z, s = 1) {
  const a = rand(0, PI * 2);
  b.cyl(0.08 * s, 0.12 * s, 1.2 * s, 6, METAL, x, 0.6 * s, z);
  b.cyl(0.7 * s, 0.12 * s, 0.25 * s, 12, 0xf3f4f8, x + Math.sin(a) * 0.15 * s, 1.35 * s, z + Math.cos(a) * 0.15 * s, -0.7 * Math.cos(a), 0, 0.7 * Math.sin(a));
}
// Lumina: glowing lantern trees and giant mushrooms; `gl` collects the parts that glow.
export function lanternTreeGeo(t, gl, x, z, s = 1) {
  const lean = rand(-0.2, 0.2);
  for (let i = 0; i < 4; i++) t.cyl(0.12 * s, 0.17 * s, 0.6 * s, 5, 0x5a4a7a, x + Math.sin(i * 1.4) * 0.1 * s + lean * i * 0.2, (0.3 + i * 0.55) * s, z);
  const tx = x + lean * 0.8, ty = 2.6 * s;
  t.ball(0.9 * s, 1, pick([0x5a4fb8, 0x4a5ac8, 0x6a4fb8]), tx, ty, z, 1, 0.75, 1);
  t.ball(0.55 * s, 1, 0x7a6fd8, tx + 0.45 * s, ty + 0.3 * s, z + 0.2 * s);
  const c = pick([0x9af0ff, 0xf7c8f0, 0xfff0a0]);
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * PI * 2 + rand(-0.3, 0.3);
    const bx = tx + Math.cos(a) * 0.85 * s, bz = z + Math.sin(a) * 0.85 * s, by = ty - 0.45 * s - rand(0, 0.3) * s;
    t.cyl(0.01, 0.01, 0.3 * s, 3, 0x3a3f6a, bx, by + 0.15 * s, bz);
    gl.ball(0.12 * s, 1, c, bx, by - 0.05 * s, bz);
  }
}
export function giantShroomGeo(b, gl, x, z, s = 1) {
  const h = rand(1.4, 2.6) * s;
  b.cyl(0.18 * s, 0.26 * s, h, 7, 0xf3ead8, x, h / 2, z);
  const c = pick([0xf08ad0, 0x4ad6c0, 0x9b6cf0, 0x6fe08a]);
  b.sphere(0.9 * s, 12, 6, c, x, h, z, 1, 0.5, 1);
  for (let i = 0; i < 6; i++) gl.ball(0.09 * s, 0, 0xffffff, x + Math.cos(i * 1.05) * 0.55 * s, h + 0.32 * s, z + Math.sin(i * 1.05) * 0.55 * s, 1, 0.5, 1);
}
export function glowFlowerGeo(gl, x, z) {
  gl.ball(0.07, 0, pick([0x9af0ff, 0xf7c8f0, 0xfff0a0, 0xb48cf0]), x, 0.18, z);
}
export function alienTuftGeo(b, x, z, cols = [0x8a7fd8, 0x6a8ae0, 0xa88ae8]) {
  for (let k = 0; k < 4; k++) b.cone(rand(0.05, 0.08), rand(0.3, 0.6), 3, pick(cols), x + rand(-0.15, 0.15), 0.2, z + rand(-0.15, 0.15), rand(-0.3, 0.3), rand(0, 3), rand(-0.3, 0.3));
}
// Bubblon: coral trees, kelp towers and floating bubbles.
export function coralTreeGeo(t, x, z, s = 1) {
  const c = pick([0xff9a6a, 0xff8aa8, 0xf08ad0, 0xffb060, 0xb48cf0]);
  t.cyl(0.14 * s, 0.22 * s, 1.0 * s, 6, c, x, 0.5 * s, z);
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * PI * 2 + rand(-0.3, 0.3);
    const [ex, ey, ez] = branch(t, 0.12 * s, 1.2 * s, c, x, 0.9 * s, z, a, 0.6);
    t.ball(0.22 * s, 0, 0xffe0ea, ex, ey, ez);
    const [fx, fy, fz] = branch(t, 0.08 * s, 0.6 * s, c, ex, ey, ez, a + 0.8, 0.5);
    t.ball(0.15 * s, 0, 0xffffff, fx, fy, fz);
  }
}
export function kelpTowerGeo(t, x, z, s = 1) {
  for (let k = 0; k < 3; k++) {
    const ox = x + Math.cos(k * 2.1) * 0.3 * s, oz = z + Math.sin(k * 2.1) * 0.3 * s, n = 4 + k;
    for (let i = 0; i < n; i++) t.box(0.28 * s, 0.75 * s, 0.05, (i + k) % 2 ? 0x3fd0a0 : 0x2fb08a, ox + (i % 2 ? 0.08 : -0.05) * s, (0.38 + i * 0.68) * s, oz, 0, k, i % 2 ? 0.25 : -0.2);
    t.ball(0.14 * s, 0, 0xff8aa8, ox, (0.2 + n * 0.68) * s, oz);
  }
}
export function bubbleClusterGeo(gl, x, z, s = 1) {
  for (let i = 0; i < 5; i++) gl.ball(rand(0.15, 0.4) * s, 1, pick([0xffe0f0, 0xd8f4ff, 0xf0e8ff]), x + rand(-0.6, 0.6) * s, rand(0.3, 2.8) * s, z + rand(-0.6, 0.6) * s);
}
// Crystara: crystal spires and little cacti.
export function crystalSpireGeo(b, x, z, s = 1) {
  const c = pick([0x22b8b0, 0xb48cf0, 0x6fe0e8, 0xf08ad0]);
  b.dodeca(0.6 * s, 0xc8b8a0, x, 0.1, z, 1.3, 0.4, 1.2);
  b.gem(0.45 * s, c, x, 1.2 * s, z, 0.6, 3.2, 0.6, rand(0, 3));
  b.gem(0.3 * s, c, x + 0.45 * s, 0.7 * s, z + 0.1 * s, 0.6, 2.6, 0.6, rand(0, 3), 0, -0.5);
  b.gem(0.28 * s, c, x - 0.4 * s, 0.6 * s, z - 0.1 * s, 0.6, 2.4, 0.6, rand(0, 3), 0, 0.5);
}
export function cactusGeo(t, x, z, s = 1) {
  t.cyl(0.22 * s, 0.26 * s, 1.6 * s, 8, 0x4fae8a, x, 0.8 * s, z);
  t.sphere(0.22 * s, 8, 4, 0x4fae8a, x, 1.6 * s, z);
  t.cyl(0.13 * s, 0.13 * s, 0.5 * s, 7, 0x5fbe9a, x + 0.3 * s, 0.9 * s, z, 0, 0, PI / 2);
  t.cyl(0.13 * s, 0.13 * s, 0.5 * s, 7, 0x5fbe9a, x + 0.5 * s, 1.15 * s, z);
  t.ball(0.08 * s, 0, 0xf08ad0, x, 1.82 * s, z);
}
export { spaceFence, crystalFence };

// ================= Icons and the star map =================
export function trophyGeo() {
  const b = new Builder();
  const gold = 0xf6c12d, dark = 0xd9a020;
  b.box(0.7, 0.16, 0.5, 0x8b5a3c, 0, 0.08, 0);
  b.cyl(0.22, 0.28, 0.12, 10, dark, 0, 0.22, 0);
  b.cyl(0.07, 0.1, 0.35, 8, gold, 0, 0.45, 0);
  b.cyl(0.42, 0.14, 0.55, 14, gold, 0, 0.9, 0);
  b.cyl(0.43, 0.43, 0.05, 14, dark, 0, 1.17, 0);
  for (const s of [-1, 1]) b.torus(0.17, 0.045, 5, 12, gold, s * 0.42, 0.95, 0, 0, 0, 0);
  star(b, 0.16, 0xffffff, 0, 0.9, 0.3, 0.3);
  return b.build();
}
export function planetIconGeo() {
  const b = new Builder();
  b.sphere(0.6, 16, 10, 0x9b6cf0, 0, 0, 0);
  b.sphere(0.605, 16, 3, 0xb48cf0, 0, 0.12, 0, 1, 0.3, 1);
  b.torus(0.95, 0.07, 3, 32, 0xf6c12d, 0, 0, 0, PI / 2 - 0.35, 0, 0.25);
  b.ball(0.12, 1, 0xe8e0ff, 0.85, 0.55, 0.2);
  return b.build();
}
// A little world for the star map. Radius 1; scaled by the caller.
export function planetGeo(kind) {
  const b = new Builder();
  if (kind === 'earth') {
    b.sphere(1, 20, 14, 0x4f9fe0, 0, 0, 0);
    for (const [x, y, z, s] of [[0.6, 0.5, 0.55, 0.55], [-0.5, 0.2, 0.75, 0.5], [0.1, -0.6, 0.75, 0.45], [-0.75, -0.3, -0.5, 0.5], [0.4, 0.3, -0.85, 0.45], [0.0, 0.9, 0.1, 0.4]]) {
      const l = Math.hypot(x, y, z);
      b.ball(s, 1, 0x6fc45a, (x / l) * 0.78, (y / l) * 0.78, (z / l) * 0.78);
    }
    b.sphere(1.03, 14, 4, 0xffffff, 0, 0.92, 0, 0.5, 0.2, 0.5);
    for (const [x, y, z] of [[0.7, 0.1, 0.72], [-0.3, 0.6, 0.75], [-0.8, 0.0, 0.62]]) b.ball(0.16, 0, 0xffffff, x, y, z, 1.8, 0.6, 1);
  } else if (kind === 'lumina') {
    b.sphere(1, 20, 14, 0x8a6fd8, 0, 0, 0);
    for (const y of [-0.5, 0.05, 0.55]) b.sphere(1.01, 20, 3, 0xb48cf0, 0, y, 0, Math.sqrt(1 - y * y), 0.18, Math.sqrt(1 - y * y));
    for (let i = 0; i < 8; i++) {
      const a = i * 2.4, y = ((i % 4) - 1.5) * 0.45, r = Math.sqrt(1 - y * y);
      b.ball(0.09, 0, 0x9af0ff, Math.cos(a) * r, y, Math.sin(a) * r);
    }
  } else if (kind === 'bubble') {
    b.sphere(1, 20, 14, 0xf08ab0, 0, 0, 0);
    for (const [x, y, z, s] of [[0.5, 0.4, 0.75, 0.45], [-0.6, -0.3, 0.7, 0.4], [0.2, -0.75, -0.6, 0.45]]) b.ball(s, 1, 0x7ad8c0, x * 0.78, y * 0.78, z * 0.78);
    for (let i = 0; i < 14; i++) {
      const a = (i / 14) * PI * 2;
      b.ball(rand(0.08, 0.16), 1, pick([0xffe0f0, 0xd8f4ff, 0xffffff]), Math.cos(a) * 1.55, Math.sin(a * 3) * 0.08, Math.sin(a) * 1.55);
    }
  } else if (kind === 'crystal') {
    b.sphere(1, 20, 14, 0x5fc8b8, 0, 0, 0);
    b.sphere(1.01, 20, 4, 0xd8e0b8, 0, 0.3, 0, 0.95, 0.25, 0.95);
    for (let i = 0; i < 10; i++) {
      const t = Math.acos(1 - (2 * (i + 0.5)) / 10), p = i * 2.4;
      const x = Math.sin(t) * Math.cos(p), y = Math.cos(t), z = Math.sin(t) * Math.sin(p);
      b.gem(0.16, pick([0x22b8b0, 0xb48cf0, 0x9ff8f0]), x * 1.0, y * 1.0, z * 1.0, 0.6, 1.8, 0.6, 0, Math.atan2(z, y), -Math.atan2(x, Math.hypot(y, z)));
    }
    b.torus(1.7, 0.1, 3, 40, 0xf6c12d, 0, 0, 0, PI / 2 - 0.3, 0, 0.2);
    b.torus(1.45, 0.06, 3, 40, 0xf8d880, 0, 0, 0, PI / 2 - 0.3, 0, 0.2);
  }
  return b.build();
}
