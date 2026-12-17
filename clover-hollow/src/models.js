// Procedural low-poly models. Everything is built from primitives with baked vertex colours.
import * as THREE from 'three';
import { Builder, vmesh, MAT, rand, pick } from './util.js';

const PI = Math.PI;
export const C = {
  grass: 0x93d46c,
  grass2: 0x86ca5f,
  sand: 0xf1d79f,
  soil: 0x9c6b46,
  soilDark: 0x7f5335,
  wood: 0xd38c57,
  woodDark: 0xa66a3e,
  woodLight: 0xeab07a,
  leaf: 0x5dbb57,
  leafDark: 0x3f9a48,
  leafLight: 0x8bd66b,
  pine: 0x2f9a5f,
  pineDark: 0x237a4a,
  trunk: 0x8b5a3c,
  rock: 0xb3b1a8,
  white: 0xf7f4ec,
  red: 0xe2453c,
  orange: 0xf08a3c,
  yellow: 0xf6cd45,
  cream: 0xfbf1d8,
  dark: 0x3a3330,
  metal: 0x6c7278,
  brick: 0xc8664a,
  water: 0x63c3e6,
};

export const SKINS = [0xf8d5b8, 0xeebc96, 0xd49b72, 0xa86f4a, 0x7a4e33];
export const HAIRS = [0x3b2a20, 0x6b4226, 0xd9a35f, 0x232323, 0xb8562e, 0xe9dcc0, 0x8a5a3b];
export const SHIRTS = [0xe76f51, 0x2a9d8f, 0xe9c46a, 0x8ab17d, 0x6d9dc5, 0xf4a261, 0xb56576, 0x9b8bd4, 0xef8fae, 0x5fa8d3];
export const PANTS = [0x3d5a80, 0x4a4e69, 0x6b705c, 0x5e548e, 0x7f5539, 0x355070];
// Folk from other planets.
export const ALIEN_SKINS = [0x8fe08a, 0x9ad8f0, 0xc8a8f0, 0xf0a8d0, 0x7ad8c0, 0xf0d080, 0xa8b8ff];
export const ALIEN_CLOTHES = [0xf08ad0, 0x6c6cf0, 0x3fd0a0, 0xf6c12d, 0x9b6cf0, 0xff9a6a, 0x4ad6f0, 0xf7f4ec];

// ---------------- Items ----------------
export const ITEM_BUILD = {
  carrot(b) {
    b.cone(0.1, 0.42, 7, 0xf07f2c, -0.02, 0.1, 0, 0, 0, PI / 2);
    b.cyl(0.1, 0.1, 0.03, 7, 0xf59a4a, 0.19, 0.1, 0, 0, 0, PI / 2);
    b.cone(0.035, 0.2, 4, 0x4fae4a, 0.3, 0.12, 0, 0, 0, -PI / 2 + 0.25);
    b.cone(0.035, 0.18, 4, 0x63c25a, 0.29, 0.08, 0.04, 0.4, 0, -PI / 2 - 0.25);
    b.cone(0.035, 0.18, 4, 0x3f9a48, 0.29, 0.1, -0.05, -0.5, 0, -PI / 2);
  },
  tomato(b) {
    b.ball(0.15, 1, 0xe2453c, 0, 0.13, 0, 1, 0.85, 1);
    b.cyl(0.075, 0.06, 0.025, 5, 0x3f9a48, 0, 0.25, 0);
    b.cyl(0.015, 0.015, 0.06, 4, 0x3f9a48, 0, 0.28, 0);
  },
  corn(b) {
    b.cyl(0.085, 0.07, 0.42, 8, 0xf6cd45, 0, 0.1, 0, 0, 0, PI / 2);
    b.cone(0.1, 0.34, 5, 0x7cc35c, 0.16, 0.12, 0.05, 0.35, 0, -PI / 2);
    b.cone(0.1, 0.32, 5, 0x5daa48, 0.16, 0.08, -0.05, -0.35, 0, -PI / 2);
  },
  wheat(b) {
    for (let i = 0; i < 5; i++) {
      const y = 0.05 + (i % 2) * 0.06;
      const z = -0.08 + i * 0.04;
      b.cyl(0.018, 0.018, 0.44, 4, 0xe3c070, 0, y, z, 0, 0, PI / 2);
      b.ball(0.045, 0, 0xd9a443, 0.25, y, z, 1.8, 0.8, 0.8);
    }
    b.cyl(0.095, 0.095, 0.05, 8, 0xb5442f, -0.02, 0.08, 0, 0, 0, PI / 2, 1, 1, 1.05);
  },
  egg(b) {
    b.box(0.38, 0.1, 0.26, 0xd9b48a, 0, 0.05, 0);
    for (const x of [-0.115, 0, 0.115])
      for (const z of [-0.06, 0.06]) b.ball(0.055, 1, 0xfff6e6, x, 0.12, z, 1, 1.25, 1);
  },
  apple(b) {
    b.ball(0.14, 1, 0xd93a35, 0, 0.13, 0, 1, 0.92, 1);
    b.cyl(0.012, 0.012, 0.08, 4, 0x6b4226, 0, 0.28, 0);
    b.ball(0.045, 0, 0x5dbb57, 0.05, 0.29, 0, 1.6, 0.4, 0.9);
  },
  pumpkin(b) {
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * PI * 2;
      b.ball(0.15, 1, i % 2 ? 0xf28c28 : 0xf39b38, Math.cos(a) * 0.085, 0.16, Math.sin(a) * 0.085, 1, 1.05, 1);
    }
    b.cyl(0.03, 0.04, 0.12, 5, 0x5a7d3a, 0, 0.33, 0);
  },
  soup(b) {
    b.cyl(0.13, 0.13, 0.22, 10, 0xd8432f, 0, 0.11, 0);
    b.cyl(0.134, 0.134, 0.09, 10, 0xfbf1d8, 0, 0.11, 0);
    b.cyl(0.12, 0.125, 0.05, 10, 0xd4a84a, 0, 0.245, 0);
  },
  bread(b) {
    b.box(0.42, 0.09, 0.22, 0xc98a4b, 0, 0.045, 0);
    b.cyl(0.11, 0.11, 0.42, 8, 0xd99a55, 0, 0.1, 0, 0, 0, PI / 2, 0.75, 1, 1);
    for (const x of [-0.12, 0, 0.12]) b.box(0.03, 0.02, 0.16, 0xf3d29a, x, 0.185, 0, 0, 0.5, 0);
  },
  honey(b) {
    b.cyl(0.12, 0.11, 0.22, 9, 0xf0a23a, 0, 0.11, 0);
    b.cyl(0.124, 0.124, 0.08, 9, 0xfbf1d8, 0, 0.12, 0);
    b.cyl(0.09, 0.12, 0.04, 9, 0xf0a23a, 0, 0.24, 0);
    b.cyl(0.13, 0.12, 0.05, 8, 0xe2453c, 0, 0.27, 0);
    b.cyl(0.07, 0.07, 0.02, 8, 0xfbf1d8, 0, 0.3, 0);
  },
  juice(b) {
    b.cyl(0.1, 0.1, 0.24, 8, 0xf2b134, 0, 0.12, 0);
    b.cyl(0.04, 0.1, 0.06, 8, 0xf2b134, 0, 0.27, 0);
    b.cyl(0.042, 0.042, 0.05, 8, 0xf2b134, 0, 0.32, 0);
    b.cyl(0.048, 0.048, 0.03, 8, 0xd93a35, 0, 0.355, 0);
    b.cyl(0.103, 0.103, 0.11, 8, 0x8cc63f, 0, 0.12, 0);
  },
};

const itemGeoCache = {};
export function itemGeo(type) {
  if (!itemGeoCache[type]) {
    const b = new Builder();
    ITEM_BUILD[type](b);
    itemGeoCache[type] = b.build();
  }
  return itemGeoCache[type];
}
export function itemMesh(type) {
  const m = vmesh(itemGeo(type), true, false);
  m.userData.type = type;
  return m;
}

// ---------------- Plants ----------------
function plantYoung(type) {
  const b = new Builder();
  if (type === 'carrot') {
    for (let i = 0; i < 3; i++) b.cone(0.05, 0.3, 4, 0x5dbb57, Math.cos(i * 2.1) * 0.05, 0.15, Math.sin(i * 2.1) * 0.05, Math.sin(i * 2.1) * 0.3, 0, Math.cos(i * 2.1) * 0.3);
  } else if (type === 'tomato') {
    b.ball(0.2, 0, 0x4fae4a, 0, 0.2, 0, 1, 1, 1);
  } else if (type === 'corn') {
    b.cyl(0.04, 0.05, 0.55, 5, 0x6dbb4f, 0, 0.27, 0);
    b.cone(0.07, 0.5, 4, 0x5daa48, 0.12, 0.3, 0, 0, 0, -0.7);
    b.cone(0.07, 0.45, 4, 0x7cc35c, -0.1, 0.3, 0.05, 0.2, 0, 0.7);
  } else if (type === 'wheat') {
    for (let i = 0; i < 6; i++) b.cyl(0.018, 0.018, 0.35, 4, 0x7cc35c, Math.cos(i) * 0.12, 0.17, Math.sin(i * 1.7) * 0.12, rand(-0.15, 0.15), 0, rand(-0.15, 0.15));
  } else if (type === 'pumpkin') {
    for (let i = 0; i < 4; i++) b.ball(0.16, 0, i % 2 ? 0x4fae4a : 0x6dbb4f, Math.cos(i * 1.6) * 0.18, 0.1, Math.sin(i * 1.6) * 0.18, 1, 0.45, 1);
  }
  return b.build();
}

function plantRipe(type) {
  const b = new Builder();
  if (type === 'carrot') {
    for (let i = 0; i < 5; i++) b.cone(0.06, 0.42, 4, i % 2 ? 0x4fae4a : 0x6dc45e, Math.cos(i * 1.3) * 0.06, 0.24, Math.sin(i * 1.3) * 0.06, Math.sin(i * 1.3) * 0.35, 0, Math.cos(i * 1.3) * 0.35);
    b.cyl(0.11, 0.09, 0.12, 7, 0xf07f2c, 0, 0.05, 0);
  } else if (type === 'tomato') {
    b.cyl(0.025, 0.025, 0.9, 4, 0x8b5a3c, 0, 0.45, -0.05);
    b.ball(0.3, 0, 0x4fae4a, 0, 0.36, 0, 1, 1.1, 1);
    b.ball(0.2, 0, 0x5dbb57, 0.12, 0.62, -0.05, 1, 1, 1);
    const pts = [[0.2, 0.3, 0.2], [-0.2, 0.38, 0.18], [0.05, 0.5, 0.27], [0.24, 0.55, 0.05], [-0.15, 0.2, 0.22]];
    for (const [x, y, z] of pts) b.ball(0.1, 1, 0xe2453c, x, y, z, 1, 0.9, 1);
  } else if (type === 'corn') {
    b.cyl(0.045, 0.06, 1.3, 5, 0x6dbb4f, 0, 0.65, 0);
    b.cone(0.08, 0.7, 4, 0x5daa48, 0.18, 0.55, 0, 0, 0, -0.8);
    b.cone(0.08, 0.65, 4, 0x7cc35c, -0.16, 0.7, 0.05, 0.2, 0, 0.8);
    b.cone(0.07, 0.5, 4, 0x5daa48, 0.02, 0.9, -0.15, -0.8, 0, 0);
    b.cyl(0.07, 0.06, 0.32, 6, 0xf6cd45, 0.1, 0.75, 0.08, 0.3, 0, -0.35);
    b.cyl(0.065, 0.055, 0.28, 6, 0xf6cd45, -0.09, 0.55, 0.06, 0.2, 0, 0.4);
    b.cone(0.05, 0.25, 4, 0xe2c070, 0, 1.4, 0);
  } else if (type === 'wheat') {
    for (let i = 0; i < 8; i++) {
      const x = Math.cos(i * 2.4) * 0.14 * ((i % 3) / 2 + 0.4);
      const z = Math.sin(i * 2.4) * 0.14 * ((i % 3) / 2 + 0.4);
      const h = rand(0.55, 0.75);
      b.cyl(0.018, 0.018, h, 4, 0xd7b45e, x, h / 2, z, rand(-0.12, 0.12), 0, rand(-0.12, 0.12));
      b.ball(0.05, 0, 0xe7b84c, x, h + 0.06, z, 0.8, 2, 0.8);
    }
  } else if (type === 'pumpkin') {
    for (let i = 0; i < 4; i++) b.ball(0.2, 0, i % 2 ? 0x4fae4a : 0x6dbb4f, Math.cos(i * 1.6 + 0.4) * 0.3, 0.1, Math.sin(i * 1.6 + 0.4) * 0.3, 1, 0.45, 1);
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * PI * 2;
      b.ball(0.24, 1, i % 2 ? 0xf28c28 : 0xf39b38, Math.cos(a) * 0.14, 0.24, Math.sin(a) * 0.14, 1, 1, 1);
    }
    b.cyl(0.04, 0.06, 0.16, 5, 0x5a7d3a, 0, 0.5, 0);
  }
  return b.build();
}

// Extra crops register their builders here (see models2.js).
export const PLANT_BUILD = {};
const plantCache = {};
export function plantGeos(type) {
  if (!plantCache[type]) {
    const ext = PLANT_BUILD[type];
    plantCache[type] = ext ? { young: ext.young(), ripe: ext.ripe() } : { young: plantYoung(type), ripe: plantRipe(type) };
  }
  return plantCache[type];
}

export function appleTree() {
  const b = new Builder();
  b.cyl(0.14, 0.2, 1.3, 6, C.trunk, 0, 0.65, 0);
  b.cyl(0.05, 0.07, 0.6, 5, C.trunk, 0.25, 1.2, 0, 0, 0, -0.8);
  b.ball(0.95, 1, 0x5dbb57, 0, 1.9, 0, 1, 0.85, 1);
  b.ball(0.6, 1, 0x6dc45e, 0.5, 2.15, 0.25);
  b.ball(0.55, 1, 0x4fae4a, -0.45, 2.05, -0.2);
  return b.build();
}
export function appleFruit() {
  const b = new Builder();
  const pts = [[0.75, 1.8, 0.35], [-0.6, 1.75, 0.55], [0.15, 2.35, 0.75], [-0.3, 2.3, -0.65], [0.55, 2.0, -0.55], [-0.85, 2.05, -0.1], [0.05, 1.55, 0.85]];
  for (const [x, y, z] of pts) b.ball(0.13, 1, 0xd93a35, x, y, z);
  return b.build();
}

export function soilGeo(w, d, rows, horizontal = true, soil = C.soil, soilDark = C.soilDark) {
  const b = new Builder();
  b.box(w, 0.14, d, soil, 0, 0.07, 0);
  // furrows along x
  const sp = d / rows;
  for (let r = 0; r < rows; r++) {
    const z = -d / 2 + sp * (r + 0.5);
    b.box(w - 0.3, 0.04, sp * 0.55, soilDark, 0, 0.15, z);
  }
  // little wooden edge pegs
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) b.box(0.12, 0.3, 0.12, C.woodDark, (sx * w) / 2, 0.15, (sz * d) / 2);
  return b.build();
}

// ---------------- Characters ----------------
// Returns parts; the model faces +z.
export function buildCharacter(o = {}) {
  const skin = o.skin ?? SKINS[0];
  const shirt = o.shirt ?? 0x6d9dc5;
  const pants = o.pants ?? 0x3d5a80;
  const hair = o.hair ?? HAIRS[0];
  const group = new THREE.Group();
  const root = new THREE.Group(); // bobbing part
  group.add(root);

  const b = new Builder();
  // torso
  b.cyl(0.25, 0.28, 0.5, 9, shirt, 0, 0.72, 0);
  if (o.overalls) {
    b.cyl(0.285, 0.29, 0.24, 9, pants, 0, 0.58, 0);
    b.box(0.3, 0.24, 0.06, pants, 0, 0.78, 0.24);
    b.box(0.05, 0.3, 0.05, pants, 0.12, 0.88, 0.235, 0.15, 0, 0);
    b.box(0.05, 0.3, 0.05, pants, -0.12, 0.88, 0.235, 0.15, 0, 0);
    b.ball(0.025, 0, 0xf6cd45, 0.12, 0.86, 0.27);
    b.ball(0.025, 0, 0xf6cd45, -0.12, 0.86, 0.27);
  } else if (o.apron) {
    b.box(0.42, 0.42, 0.04, 0xffffff, 0, 0.62, 0.27);
    b.cyl(0.285, 0.29, 0.14, 9, pants, 0, 0.53, 0);
  } else {
    b.cyl(0.285, 0.29, 0.14, 9, pants, 0, 0.53, 0);
  }
  if (o.sash) {
    // a golden sash for VIP guests
    b.box(0.07, 0.66, 0.06, 0xf6c12d, 0, 0.73, 0.26, 0, 0, 0.62);
    b.box(0.07, 0.66, 0.06, 0xf6c12d, 0, 0.73, -0.26, 0, 0, -0.62);
    b.ball(0.05, 0, 0xe2453c, -0.13, 0.62, 0.29);
  }
  // neck + head
  b.cyl(0.09, 0.1, 0.1, 6, skin, 0, 0.99, 0);
  const alien = o.alien ?? -1; // 0..3: which kind of alien, or -1 for an earthling
  b.ball(0.27, 1, skin, 0, 1.24, 0, alien >= 0 ? 1.08 : 1, alien >= 0 ? 1.0 : 0.95, 1);
  if (alien === 1) {
    // one big friendly eye
    b.ball(0.11, 1, 0xffffff, 0, 1.28, 0.2, 1, 1, 0.6);
    b.ball(0.06, 0, 0x2b2522, 0, 1.28, 0.27, 1, 1, 0.6);
    b.ball(0.02, 0, 0xffffff, 0.025, 1.31, 0.3);
  } else {
    const big = alien >= 0 ? 1.45 : 1;
    for (const x of [0.09, -0.09]) {
      b.ball(0.035 * big, 0, 0x2b2522, x * (alien >= 0 ? 1.1 : 1), 1.26, 0.245, 1, 1.25, 0.6);
      if (alien >= 0) b.ball(0.014, 0, 0xffffff, x * 1.1 + 0.015, 1.29, 0.275);
    }
    if (alien === 3) b.ball(0.045, 0, 0x2b2522, 0, 1.38, 0.22, 1, 1.25, 0.6);
  }
  b.ball(0.045, 0, alien >= 0 ? 0xf7a8d8 : 0xf2a0a0, 0.16, 1.17, 0.2, 1, 0.6, 0.4);
  b.ball(0.045, 0, alien >= 0 ? 0xf7a8d8 : 0xf2a0a0, -0.16, 1.17, 0.2, 1, 0.6, 0.4);
  if (alien < 0) b.ball(0.035, 0, skin, 0, 1.2, 0.27);
  if (alien >= 0 && o.hat !== 'chef') {
    if (alien === 0 || alien === 1) {
      // bobbly antennae
      for (const s of [-1, 1]) {
        if (alien === 1 && s < 0) continue;
        const sx = alien === 1 ? 0 : s * 0.12;
        b.cyl(0.018, 0.022, 0.32, 4, skin, sx, 1.62, -0.02, 0, 0, -sx * 1.6);
        b.ball(0.065, 1, o.tip ?? 0xffe066, sx * 1.9, 1.8, -0.02);
      }
    } else if (alien === 2) {
      // pointy ears and a little head fin
      for (const s of [-1, 1]) b.cone(0.08, 0.3, 4, skin, s * 0.3, 1.32, -0.02, 0, 0, -s * 1.2);
      b.cone(0.1, 0.2, 4, o.tip ?? 0xf08ad0, 0, 1.55, -0.05, 0, 0, 0, 0.4, 1, 1.4);
    } else {
      // two little horns
      for (const s of [-1, 1]) b.cone(0.05, 0.16, 5, o.tip ?? 0xf6c12d, s * 0.14, 1.5, 0.02, 0.2, 0, -s * 0.4);
    }
  }
  // hair
  const style = o.hairStyle ?? 0;
  if (alien >= 0 || o.hat === 'astro') {
    // no hair under a helmet, and aliens have none
  } else if (o.hat !== 'straw' && o.hat !== 'chef') {
    b.ball(0.285, 1, hair, 0, 1.31, -0.04, 1, 0.82, 1);
    if (style === 1) b.ball(0.16, 1, hair, 0, 1.25, -0.3); // bun
    if (style === 2) {
      b.box(0.12, 0.4, 0.12, hair, 0.24, 1.08, -0.08);
      b.box(0.12, 0.4, 0.12, hair, -0.24, 1.08, -0.08);
    }
    if (style === 3) b.box(0.5, 0.42, 0.18, hair, 0, 1.1, -0.18);
  } else {
    b.ball(0.28, 1, hair, 0, 1.24, -0.06, 1, 0.75, 1);
  }
  if (o.hat === 'straw') {
    b.cyl(0.46, 0.46, 0.04, 14, 0xf0cf72, 0, 1.43, 0);
    b.cyl(0.21, 0.25, 0.2, 12, 0xf3d784, 0, 1.54, 0);
    b.cyl(0.255, 0.255, 0.06, 12, 0xe2453c, 0, 1.47, 0);
  } else if (o.hat === 'cap') {
    b.ball(0.28, 1, o.hatColor ?? 0x2a9d8f, 0, 1.36, 0, 1, 0.6, 1);
    b.box(0.32, 0.03, 0.22, o.hatColor ?? 0x2a9d8f, 0, 1.36, 0.3);
  } else if (o.hat === 'chef') {
    b.cyl(0.2, 0.18, 0.3, 10, 0xffffff, 0, 1.55, 0);
    b.ball(0.24, 1, 0xffffff, 0, 1.75, 0, 1, 0.7, 1);
  } else if (o.hat === 'sun') {
    b.cyl(0.4, 0.4, 0.03, 14, o.hatColor ?? 0xef8fae, 0, 1.42, 0);
    b.ball(0.24, 1, o.hatColor ?? 0xef8fae, 0, 1.48, 0, 1, 0.6, 1);
  } else if (o.hat === 'top') {
    b.cyl(0.32, 0.32, 0.03, 14, o.hatColor ?? 0x2b2d42, 0, 1.43, 0);
    b.cyl(0.19, 0.21, 0.4, 12, o.hatColor ?? 0x2b2d42, 0, 1.64, 0);
    b.cyl(0.215, 0.215, 0.07, 12, 0xe2453c, 0, 1.49, 0);
  } else if (o.hat === 'crown') {
    b.cyl(0.21, 0.19, 0.14, 10, 0xf6c12d, 0, 1.49, 0);
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * PI * 2;
      b.cone(0.06, 0.16, 4, 0xf6c12d, Math.cos(a) * 0.18, 1.63, Math.sin(a) * 0.18);
      b.ball(0.03, 0, [0xe2453c, 0x4fa8e8, 0x6fe08a][i % 3], Math.cos(a) * 0.205, 1.49, Math.sin(a) * 0.205);
    }
  } else if (o.hat === 'astro') {
    // open-faced space helmet: a white shell behind the face, a coloured rim and a little antenna
    b.ball(0.335, 1, 0xf3f4f8, 0, 1.27, -0.13);
    b.torus(0.27, 0.045, 5, 18, o.hatColor ?? 0x6c6cf0, 0, 1.25, 0.12, 0, 0, 0);
    b.torus(0.15, 0.04, 4, 12, 0xd8dce8, 0, 0.98, 0, PI / 2, 0, 0);
    b.cyl(0.015, 0.015, 0.25, 4, 0x8f98aa, 0.2, 1.6, -0.15, 0, 0, -0.3);
    b.ball(0.04, 0, 0xe2453c, 0.25, 1.72, -0.15);
  }
  if (o.hat === 'astro' && !o.apron) {
    // suit panel with a mission patch
    b.box(0.26, 0.2, 0.05, o.hatColor ?? 0x6c6cf0, 0, 0.75, 0.25);
    b.ball(0.04, 0, 0xf6c12d, 0.07, 0.78, 0.28);
  }
  if (o.backpack && o.hat === 'astro') {
    // air tank instead of a rucksack
    b.box(0.38, 0.42, 0.16, 0xdfe3ec, 0, 0.78, -0.32);
    for (const x of [-0.09, 0.09]) b.cyl(0.07, 0.07, 0.46, 8, 0xb9c2d0, x, 0.8, -0.42);
    b.ball(0.035, 0, 0x6fe08a, 0.12, 0.98, -0.4);
  } else if (o.backpack) {
    b.box(0.36, 0.38, 0.14, 0xa66a3e, 0, 0.76, -0.31);
    b.box(0.04, 0.9, 0.04, 0x8b5a3c, 0.17, 0.95, -0.38);
    b.box(0.04, 0.9, 0.04, 0x8b5a3c, -0.17, 0.95, -0.38);
    b.box(0.42, 0.04, 0.32, 0x8b5a3c, 0, 0.56, -0.45);
  }
  const body = vmesh(b.build());
  root.add(body);

  const limb = (w, h, d, c, hand) => {
    const lb = new Builder();
    lb.box(w, h, d, c, 0, -h / 2, 0);
    if (hand) lb.ball(0.075, 0, skin, 0, -h - 0.02, 0);
    else lb.box(w + 0.02, 0.08, d + 0.08, 0x5b4033, 0, -h + 0.02, 0.04);
    return vmesh(lb.build());
  };
  const legL = limb(0.15, 0.42, 0.17, pants, false);
  const legR = limb(0.15, 0.42, 0.17, pants, false);
  legL.position.set(0.12, 0.46, 0);
  legR.position.set(-0.12, 0.46, 0);
  group.add(legL, legR);
  const armL = limb(0.11, 0.36, 0.12, shirt, true);
  const armR = limb(0.11, 0.36, 0.12, shirt, true);
  armL.position.set(0.32, 0.93, 0);
  armR.position.set(-0.32, 0.93, 0);
  armL.rotation.z = 0.12;
  armR.rotation.z = -0.12;
  root.add(armL, armR);

  // blob shadow helps readability on grass
  return { group, root, body, legL, legR, armL, armR };
}

export function disposeCharacter(ch) {
  for (const m of [ch.body, ch.legL, ch.legR, ch.armL, ch.armR]) m.geometry.dispose();
}

export function chickenGeo(color = 0xffffff) {
  const b = new Builder();
  b.ball(0.2, 1, color, 0, 0.26, 0, 1.0, 0.85, 1.25);
  b.ball(0.12, 1, color, 0, 0.45, 0.17);
  b.box(0.05, 0.08, 0.1, 0xe2453c, 0, 0.58, 0.17);
  b.cone(0.04, 0.09, 4, 0xf6b93b, 0, 0.44, 0.3, PI / 2, 0, 0);
  b.box(0.03, 0.06, 0.02, 0xe2453c, 0, 0.38, 0.26);
  b.cone(0.1, 0.2, 4, color, 0, 0.36, -0.25, -0.9, 0, 0);
  b.ball(0.02, 0, 0x222222, 0.08, 0.48, 0.24);
  b.ball(0.02, 0, 0x222222, -0.08, 0.48, 0.24);
  b.cyl(0.015, 0.015, 0.12, 4, 0xf6b93b, 0.07, 0.06, 0);
  b.cyl(0.015, 0.015, 0.12, 4, 0xf6b93b, -0.07, 0.06, 0);
  return b.build();
}

export function duckGeo() {
  const b = new Builder();
  b.ball(0.22, 1, 0xfafafa, 0, 0.1, 0, 1, 0.7, 1.3);
  b.ball(0.13, 1, 0xfafafa, 0, 0.32, 0.18);
  b.box(0.12, 0.04, 0.14, 0xf39b38, 0, 0.3, 0.32);
  b.cone(0.08, 0.16, 4, 0xfafafa, 0, 0.2, -0.28, -1.0, 0, 0);
  b.ball(0.02, 0, 0x222222, 0.08, 0.36, 0.26);
  b.ball(0.02, 0, 0x222222, -0.08, 0.36, 0.26);
  return b.build();
}

// ---------------- Buildings ----------------
export function stallGeo(color) {
  const b = new Builder();
  const w = 1.9, d = 1.1;
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) b.box(0.1, 0.7, 0.1, C.woodDark, sx * (w / 2 - 0.08), 0.35, sz * (d / 2 - 0.08));
  b.box(w, 0.08, d, C.wood, 0, 0.72, 0);
  b.box(w + 0.06, 0.04, d + 0.06, C.woodLight, 0, 0.77, 0);
  // striped skirt on customer side and sides
  const n = 6;
  for (let i = 0; i < n; i++) {
    const c = i % 2 ? 0xffffff : color;
    b.box(w / n, 0.42, 0.03, c, -w / 2 + (w / n) * (i + 0.5), 0.5, d / 2 + 0.02);
    b.ball(w / n / 2, 0, c, -w / 2 + (w / n) * (i + 0.5), 0.29, d / 2 + 0.02, 1, 0.35, 0.15);
  }
  b.box(0.03, 0.42, d, color, w / 2 + 0.02, 0.5, 0);
  b.box(0.03, 0.42, d, color, -w / 2 - 0.02, 0.5, 0);
  // little sign post
  b.box(0.06, 1.1, 0.06, C.woodDark, w / 2 - 0.05, 0.85, d / 2 - 0.05);
  return b.build();
}

export function registerGeo() {
  const b = new Builder();
  b.box(1.5, 0.82, 0.85, C.wood, 0, 0.41, 0);
  b.box(1.6, 0.06, 0.95, C.woodLight, 0, 0.85, 0);
  for (let i = 0; i < 4; i++) b.box(0.03, 0.7, 0.02, C.woodDark, -0.6 + i * 0.4, 0.42, 0.43);
  b.box(0.5, 0.26, 0.4, 0x5d6b75, -0.2, 1.01, 0);
  b.box(0.42, 0.18, 0.06, 0x2a3238, -0.2, 1.23, -0.08, -0.4, 0, 0);
  b.box(0.36, 0.1, 0.05, 0x9be27a, -0.2, 1.24, -0.06, -0.4, 0, 0);
  for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) b.box(0.08, 0.03, 0.08, 0xf7f4ec, -0.34 + i * 0.12, 1.15, 0.06 + j * 0.1);
  b.cyl(0.08, 0.1, 0.06, 10, 0xd4a84a, 0.4, 0.91, 0.1);
  b.ball(0.07, 1, 0xf6cd45, 0.4, 0.96, 0.1, 1, 0.8, 1);
  // parasol on the side
  b.cyl(0.03, 0.03, 2.2, 6, 0xeeeeee, 0.85, 1.1, 0.45);
  b.cone(0.62, 0.28, 10, 0xe2453c, 0.85, 2.3, 0.45);
  b.cone(0.34, 0.15, 10, 0xffffff, 0.85, 2.46, 0.45);
  b.ball(0.05, 0, 0xffffff, 0.85, 2.55, 0.45);
  return b.build();
}

export function billGeo() {
  const b = new Builder();
  b.box(0.36, 0.035, 0.18, 0x5cb85c, 0, 0.0175, 0);
  b.box(0.12, 0.037, 0.12, 0x8fd88f, 0, 0.0185, 0);
  b.box(0.37, 0.036, 0.03, 0x3f9a48, 0, 0.018, 0);
  return b.build();
}

export function cashMatGeo() {
  const b = new Builder();
  b.box(1.6, 0.04, 1.2, 0x4a9c5a, 0, 0.02, 0);
  b.box(1.45, 0.045, 1.05, 0x5cb85c, 0, 0.022, 0);
  return b.build();
}

export function palletGeo(w = 1.1, d = 0.9) {
  const b = new Builder();
  for (const z of [-d / 2 + 0.06, 0, d / 2 - 0.06]) b.box(w, 0.06, 0.12, C.woodDark, 0, 0.03, z);
  for (let i = 0; i < 5; i++) b.box(0.16, 0.04, d, C.wood, -w / 2 + 0.08 + i * ((w - 0.16) / 4), 0.08, 0);
  return b.build();
}

export function tableGeo(w = 1.2, d = 0.9) {
  const b = new Builder();
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) b.box(0.08, 0.5, 0.08, C.woodDark, sx * (w / 2 - 0.08), 0.25, sz * (d / 2 - 0.08));
  b.box(w, 0.07, d, C.wood, 0, 0.53, 0);
  return b.build();
}

export function kitchenGeo() {
  const b = new Builder();
  // stones + logs
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * PI * 2;
    b.dodeca(0.17, 0x9c9a92, Math.cos(a) * 0.95, 0.1, Math.sin(a) * 0.95, 1, 0.7, 1, a);
  }
  b.cyl(0.07, 0.07, 1.2, 5, C.trunk, 0, 0.1, 0, 0, 0.6, PI / 2);
  b.cyl(0.07, 0.07, 1.2, 5, C.trunk, 0, 0.1, 0, 0, -0.6, PI / 2);
  // cauldron
  b.cyl(0.62, 0.45, 0.45, 12, 0x4a4a4f, 0, 0.75, 0);
  b.cyl(0.45, 0.25, 0.25, 12, 0x4a4a4f, 0, 0.42, 0);
  b.cyl(0.6, 0.62, 0.18, 12, 0x4a4a4f, 0, 1.05, 0);
  b.torus(0.62, 0.05, 5, 16, 0x3b3b40, 0, 1.13, 0, PI / 2, 0, 0);
  b.cyl(0.56, 0.56, 0.04, 12, 0xe0503a, 0, 1.1, 0);
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * PI * 2 + 0.5;
    b.cyl(0.05, 0.05, 0.5, 5, 0x3b3b40, Math.cos(a) * 0.5, 0.22, Math.sin(a) * 0.5, Math.sin(a) * 0.3, 0, -Math.cos(a) * 0.3);
  }
  // ladle
  b.cyl(0.025, 0.025, 0.9, 5, C.woodDark, 0.25, 1.35, -0.1, 0.2, 0, -0.5);
  return b.build();
}
export function flameGeo() {
  const b = new Builder();
  b.cone(0.22, 0.45, 5, 0xffb03a, 0, 0.3, 0);
  b.cone(0.13, 0.3, 5, 0xffe27a, 0.05, 0.25, 0.08);
  b.cone(0.12, 0.28, 5, 0xff7a3a, -0.12, 0.22, -0.05);
  return b.build();
}

export function ovenGeo() {
  const b = new Builder();
  b.box(2.1, 0.55, 1.9, 0xb9b4a8, 0, 0.275, 0);
  b.ball(1.0, 1, C.brick, 0, 0.55, 0, 1, 0.85, 0.95);
  for (let i = 0; i < 9; i++) {
    const a = (i / 9) * PI * 2;
    b.box(0.25, 0.12, 0.08, 0xd9805f, Math.cos(a) * 0.8, 1.05 + (i % 2) * 0.2, Math.sin(a) * 0.8, 0, -a, 0);
  }
  b.box(0.7, 0.55, 0.3, 0xa9533b, 0, 0.85, 0.86);
  b.box(0.5, 0.4, 0.1, 0x2a1d18, 0, 0.83, 1.0);
  b.cyl(0.16, 0.18, 0.9, 8, 0xa9533b, 0.3, 1.6, -0.35);
  b.cyl(0.19, 0.19, 0.08, 8, 0x8a4330, 0.3, 2.06, -0.35);
  b.box(0.3, 0.3, 0.6, C.woodDark, -1.2, 0.15, 0.4);
  for (let i = 0; i < 3; i++) b.cyl(0.07, 0.07, 0.6, 5, C.trunk, -1.2, 0.36 + i * 0.1, 0.4 - 0.12 + i * 0.12, PI / 2, 0, 0);
  return b.build();
}
export function ovenGlowGeo() {
  const b = new Builder();
  b.box(0.46, 0.36, 0.05, 0xff9a3a, 0, 0.83, 1.06);
  return b.build();
}

export function pressGeo(fruit = 0xd93a35, wood = 0xa8703f, wood2 = 0xb8804a) {
  const b = new Builder();
  b.cyl(0.55, 0.5, 0.35, 12, wood, 0, 0.18, 0);
  b.cyl(0.6, 0.55, 0.35, 12, wood2, 0, 0.53, 0);
  b.cyl(0.55, 0.6, 0.3, 12, wood, 0, 0.85, 0);
  for (const y of [0.25, 0.72]) b.torus(0.6, 0.035, 4, 16, 0x5b5f63, 0, y, 0, PI / 2, 0, 0);
  b.box(0.12, 2.1, 0.12, C.woodDark, 0.72, 1.05, 0);
  b.box(0.12, 2.1, 0.12, C.woodDark, -0.72, 1.05, 0);
  b.box(1.6, 0.16, 0.18, C.woodDark, 0, 2.05, 0);
  b.cyl(0.06, 0.06, 1.0, 6, 0x6c7278, 0, 1.5, 0);
  b.cyl(0.45, 0.45, 0.1, 12, C.woodLight, 0, 1.05, 0);
  b.box(0.9, 0.05, 0.05, 0x6c7278, 0, 1.85, 0);
  b.box(0.18, 0.08, 0.35, 0x6c7278, 0, 0.35, 0.62);
  b.ball(0.2, 0, fruit, 0.2, 1.12, 0.1, 1, 0.5, 1);
  return b.build();
}

export function coopGeo() {
  const b = new Builder();
  b.box(2.4, 1.4, 2.0, 0xd0573f, 0, 0.9, 0);
  b.box(2.5, 0.2, 2.1, C.woodDark, 0, 0.1, 0);
  // roof
  b.box(1.75, 0.1, 2.3, 0xf7f4ec, 0.64, 2.1, 0, 0, 0, -0.6435);
  b.box(1.75, 0.1, 2.3, 0xf7f4ec, -0.64, 2.1, 0, 0, 0, 0.6435);
  b.cyl(1.4, 1.4, 2.0, 3, 0xd0573f, 0, 1.9, 0, -PI / 2, 0, 0, 1, 1, 0.43);
  b.box(0.6, 0.7, 0.05, 0x5b3a2a, 0, 0.6, 1.02);
  b.box(0.7, 0.06, 1.0, C.wood, 0, 0.22, 1.4, 0.35, 0, 0);
  for (const x of [-0.8, 0.8]) {
    b.box(0.4, 0.4, 0.05, 0xfdf3c7, x, 1.05, 1.02);
    b.box(0.46, 0.06, 0.06, 0xf7f4ec, x, 1.05, 1.04);
    b.box(0.06, 0.46, 0.06, 0xf7f4ec, x, 1.05, 1.04);
  }
  // white X trim on the side
  b.box(0.08, 1.4, 0.05, 0xf7f4ec, 1.22, 0.9, 0, 0, PI / 2, 0.6);
  b.box(0.08, 1.4, 0.05, 0xf7f4ec, 1.22, 0.9, 0, 0, PI / 2, -0.6);
  return b.build();
}
export function nestGeo() {
  const b = new Builder();
  b.box(1.3, 0.22, 1.0, C.woodDark, 0, 0.11, 0);
  b.box(1.2, 0.08, 0.9, 0xe9c46a, 0, 0.24, 0);
  for (let i = 0; i < 10; i++) b.box(0.3, 0.03, 0.04, 0xf6d785, rand(-0.5, 0.5), 0.29, rand(-0.35, 0.35), 0, rand(0, PI), 0);
  return b.build();
}

// A shiba-like farm dog facing +z. Legs, head and tail are separate for animation.
export function buildDog(coat = {}) {
  const fur = coat.fur ?? 0xd98b45, cream = coat.cream ?? 0xf8e7c9, dark = 0x3a3330;
  const group = new THREE.Group();
  const root = new THREE.Group();
  group.add(root);
  const body = new Builder();
  body.box(0.4, 0.34, 0.7, fur, 0, 0.5, 0);
  body.box(0.34, 0.1, 0.56, cream, 0, 0.34, 0.03);
  body.box(0.42, 0.07, 0.12, 0xe2453c, 0, 0.68, 0.3);
  body.ball(0.05, 0, 0xf6cd45, 0, 0.62, 0.37);
  const bodyM = vmesh(body.build(), true, false);
  root.add(bodyM);
  const head = new THREE.Group();
  head.position.set(0, 0.78, 0.4);
  const h = new Builder();
  h.box(0.38, 0.34, 0.36, fur, 0, 0, 0);
  h.box(0.22, 0.15, 0.2, cream, 0, -0.07, 0.24);
  h.box(0.08, 0.06, 0.05, dark, 0, -0.02, 0.35);
  h.box(0.24, 0.08, 0.04, cream, 0, -0.12, 0.17);
  for (const s of [-1, 1]) {
    h.cone(0.09, 0.2, 4, fur, s * 0.12, 0.24, -0.04, 0, PI / 4, s * -0.2);
    h.cone(0.05, 0.12, 4, cream, s * 0.12, 0.23, -0.0, 0, PI / 4, s * -0.2);
    h.box(0.05, 0.06, 0.03, dark, s * 0.1, 0.05, 0.18);
  }
  head.add(vmesh(h.build(), true, false));
  root.add(head);
  const tail = new THREE.Group();
  tail.position.set(0, 0.62, -0.34);
  const t = new Builder();
  t.torus(0.11, 0.055, 5, 9, fur, 0, 0.1, -0.02, 0, PI / 2, 0);
  t.ball(0.06, 0, cream, 0, 0.18, 0.06);
  tail.add(vmesh(t.build(), true, false));
  root.add(tail);
  const legGeo = new Builder();
  legGeo.box(0.12, 0.36, 0.12, fur, 0, -0.18, 0);
  legGeo.box(0.13, 0.07, 0.15, cream, 0, -0.34, 0.02);
  const lg = legGeo.build();
  const legs = [];
  for (const [x, z] of [[-0.12, 0.24], [0.12, 0.24], [-0.12, -0.24], [0.12, -0.24]]) {
    const leg = new THREE.Group();
    leg.position.set(x, 0.38, z);
    leg.add(vmesh(lg, true, false));
    root.add(leg);
    legs.push(leg);
  }
  return { group, root, body: bodyM, head, tail, legs };
}

export function kennelGeo() {
  const b = new Builder();
  b.box(1.1, 0.75, 1.0, 0xc8664a, 0, 0.375, 0);
  b.box(1.16, 0.06, 1.06, C.woodDark, 0, 0.03, 0);
  b.cyl(0.62, 0.62, 1.2, 3, 0x7d5a44, 0, 0.94, 0, -PI / 2, 0, -PI / 2, 1, 1, 0.5);
  b.box(0.42, 0.5, 0.04, 0x3a3330, 0, 0.27, 0.5);
  b.cyl(0.21, 0.21, 0.04, 10, 0x3a3330, 0, 0.52, 0.5, PI / 2, 0, 0);
  b.box(0.36, 0.12, 0.03, C.cream, 0, 0.92, 0.53);
  b.cyl(0.2, 0.16, 0.1, 10, 0x4f8fd8, 0.75, 0.05, 0.45);
  b.cyl(0.16, 0.16, 0.02, 10, 0xc98a4b, 0.75, 0.1, 0.45);
  return b.build();
}

export function hiveGeo() {
  const b = new Builder();
  for (const [x, z] of [[-0.32, -0.25], [0.32, -0.25], [-0.32, 0.25], [0.32, 0.25]]) b.box(0.08, 0.32, 0.08, C.woodDark, x, 0.16, z);
  b.box(0.85, 0.06, 0.75, C.woodDark, 0, 0.35, 0);
  b.box(0.76, 0.36, 0.66, 0xf3e6cf, 0, 0.56, 0);
  b.box(0.8, 0.05, 0.7, 0xe9c46a, 0, 0.76, 0);
  b.box(0.76, 0.3, 0.66, 0xf3e6cf, 0, 0.93, 0);
  b.box(0.9, 0.08, 0.8, 0xc8664a, 0, 1.12, 0);
  b.box(0.3, 0.05, 0.04, 0x3a3330, 0, 0.42, 0.34);
  return b.build();
}

export function apiaryTableGeo() {
  const b = new Builder();
  b.box(1.3, 0.08, 0.95, C.wood, 0, 0.62, 0);
  for (const [x, z] of [[-0.55, -0.38], [0.55, -0.38], [-0.55, 0.38], [0.55, 0.38]]) b.box(0.08, 0.6, 0.08, C.woodDark, x, 0.3, z);
  b.box(1.1, 0.04, 0.75, 0xe9c46a, 0, 0.68, 0);
  return b.build();
}

export function beeGeo() {
  const b = new Builder();
  b.ball(0.06, 0, 0xf6cd45, 0, 0, 0, 1, 0.85, 1.25);
  b.box(0.125, 0.03, 0.03, 0x3a3330, 0, 0.02, 0.01);
  b.box(0.06, 0.012, 0.07, 0xffffff, 0.05, 0.05, 0, 0, 0, 0.4);
  b.box(0.06, 0.012, 0.07, 0xffffff, -0.05, 0.05, 0, 0, 0, -0.4);
  return b.build();
}

// A four-leaf clover lying flat (leaves in the XZ plane), with a short stem underneath.
export function cloverGeo() {
  const b = new Builder();
  b.cyl(0.03, 0.035, 0.36, 5, 0x3f9a48, 0, -0.18, 0);
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * PI * 2 + PI / 4;
    const cx = Math.cos(a), sz = Math.sin(a);
    const col = i % 2 ? 0x3fae4c : 0x55c45a;
    b.ball(0.15, 1, col, cx * 0.21 - sz * 0.1, 0, sz * 0.21 + cx * 0.1, 1, 0.3, 1);
    b.ball(0.15, 1, col, cx * 0.21 + sz * 0.1, 0, sz * 0.21 - cx * 0.1, 1, 0.3, 1);
    b.ball(0.11, 1, col, cx * 0.11, 0, sz * 0.11, 1, 0.3, 1);
    b.ball(0.05, 0, 0xc9f0a8, cx * 0.17, 0.035, sz * 0.17, 1, 0.3, 1);
  }
  b.ball(0.05, 1, 0x3f9a48, 0, 0.02, 0);
  return b.build();
}

export function fenceRun(b, x1, z1, x2, z2, color = 0xe59b63, gapEvery = 0) {
  const len = Math.hypot(x2 - x1, z2 - z1);
  const n = Math.max(1, Math.round(len / 1.4));
  const ang = Math.atan2(z2 - z1, x2 - x1);
  for (let i = 0; i <= n; i++) {
    const t = i / n;
    b.box(0.14, 0.75, 0.14, color, x1 + (x2 - x1) * t, 0.37, z1 + (z2 - z1) * t, 0, -ang, 0);
    b.box(0.16, 0.06, 0.16, 0xf0b585, x1 + (x2 - x1) * t, 0.76, z1 + (z2 - z1) * t, 0, -ang, 0);
  }
  const mx = (x1 + x2) / 2, mz = (z1 + z2) / 2;
  b.box(len, 0.1, 0.06, color, mx, 0.55, mz, 0, -ang, 0);
  b.box(len, 0.1, 0.06, color, mx, 0.3, mz, 0, -ang, 0);
}

export function truckGeo() {
  const b = new Builder();
  const blue = 0x4f8fd8, blueD = 0x3a72b5;
  // chassis
  b.box(4.2, 0.35, 1.7, 0x3a3f44, 0, 0.55, 0);
  // cab (front faces -x)
  b.box(1.3, 1.1, 1.7, blue, -1.05, 1.25, 0);
  b.box(0.9, 0.55, 1.68, blue, -1.95, 0.95, 0);
  b.box(0.04, 0.5, 1.4, 0xbfe6ff, -1.71, 1.45, 0);
  b.box(0.9, 0.45, 0.04, 0xbfe6ff, -1.0, 1.45, 0.86);
  b.box(0.9, 0.45, 0.04, 0xbfe6ff, -1.0, 1.45, -0.86);
  b.box(1.35, 0.08, 1.75, blueD, -1.05, 1.84, 0);
  b.box(0.06, 0.18, 1.5, 0xd9dde0, -2.42, 0.8, 0);
  b.box(0.05, 0.12, 0.25, 0xfff2b0, -2.41, 1.0, 0.6);
  b.box(0.05, 0.12, 0.25, 0xfff2b0, -2.41, 1.0, -0.6);
  // bed
  b.box(2.4, 0.12, 1.7, 0x8b5a3c, 0.75, 0.78, 0);
  b.box(2.4, 0.5, 0.08, C.wood, 0.75, 1.05, 0.81);
  b.box(2.4, 0.5, 0.08, C.wood, 0.75, 1.05, -0.81);
  b.box(0.08, 0.5, 1.7, C.wood, 1.95, 1.05, 0);
  b.box(0.08, 0.5, 1.7, C.wood, -0.42, 1.05, 0);
  // wheels
  for (const x of [-1.6, 1.3])
    for (const z of [-0.85, 0.85]) {
      b.cyl(0.38, 0.38, 0.25, 12, 0x2a2a2e, x, 0.38, z, PI / 2, 0, 0);
      b.cyl(0.18, 0.18, 0.27, 8, 0xd9dde0, x, 0.38, z, PI / 2, 0, 0);
    }
  return b.build();
}

export function compostGeo() {
  const b = new Builder();
  b.box(1.0, 0.8, 0.8, 0x4f9a5a, 0, 0.4, 0);
  b.box(1.08, 0.1, 0.88, 0x3f7f48, 0, 0.85, -0.05, -0.25, 0, 0);
  b.ball(0.12, 0, 0x8bd66b, 0, 0.45, 0.41, 1.5, 1, 0.3);
  b.box(0.03, 0.2, 0.03, 0x3f7f48, 0, 0.43, 0.42, 0, 0, 0.5);
  for (const x of [-0.42, 0.42]) b.cyl(0.08, 0.08, 0.05, 8, 0x222222, x, 0.08, 0.36, PI / 2, 0, 0);
  return b.build();
}

export function houseGeo() {
  const b = new Builder();
  b.box(4.2, 2.4, 3.4, 0xfbf1d8, 0, 1.2, 0);
  b.box(4.4, 0.25, 3.6, 0xb9b4a8, 0, 0.12, 0);
  // roof: two slanted slabs
  b.box(4.7, 0.18, 2.6, 0xd0573f, 0, 3.16, 0.95, -0.661, 0, 0);
  b.box(4.7, 0.18, 2.6, 0xd0573f, 0, 3.16, -0.95, 0.661, 0, 0);
  b.cyl(2.08, 2.08, 4.2, 3, 0xfbf1d8, 0, 2.867, 0, -PI / 2, 0, -PI / 2, 1, 1, 0.449);
  b.box(0.45, 1.1, 0.45, 0xa9533b, 1.2, 3.6, -0.5);
  b.box(0.8, 1.3, 0.06, 0x8b5a3c, 0, 0.75, 1.72);
  b.ball(0.05, 0, 0xf6cd45, 0.25, 0.75, 1.76);
  for (const x of [-1.4, 1.4]) {
    b.box(0.8, 0.7, 0.05, 0xbfe6ff, x, 1.55, 1.71);
    b.box(0.9, 0.08, 0.08, 0xffffff, x, 1.55, 1.74);
    b.box(0.08, 0.8, 0.08, 0xffffff, x, 1.55, 1.74);
    b.box(0.95, 0.12, 0.3, 0x8b5a3c, x, 1.15, 1.85);
    for (let i = 0; i < 4; i++) b.ball(0.09, 0, pick([0xef8fae, 0xf6cd45, 0xe76f51, 0xffffff]), x - 0.33 + i * 0.22, 1.27, 1.85);
  }
  // porch
  b.box(2.0, 0.12, 1.2, C.wood, 0, 0.3, 2.2);
  b.box(0.1, 1.6, 0.1, C.woodDark, -0.9, 1.05, 2.7);
  b.box(0.1, 1.6, 0.1, C.woodDark, 0.9, 1.05, 2.7);
  b.box(2.2, 0.1, 1.4, 0x8b5a3c, 0, 1.9, 2.2, 0.15, 0, 0);
  return b.build();
}

export function pineGeo(b, x, z, s = 1, c1 = C.pine, c2 = C.pineDark) {
  b.cyl(0.15 * s, 0.22 * s, 0.8 * s, 5, C.trunk, x, 0.4 * s, z);
  b.cone(1.1 * s, 1.5 * s, 7, c2, x, 1.3 * s, z, 0, rand(0, 3), 0);
  b.cone(0.85 * s, 1.3 * s, 7, c1, x, 2.0 * s, z, 0, rand(0, 3), 0);
  b.cone(0.6 * s, 1.1 * s, 7, c2, x, 2.65 * s, z, 0, rand(0, 3), 0);
}
export function roundTreeGeo(b, x, z, s = 1) {
  b.cyl(0.14 * s, 0.2 * s, 1.2 * s, 5, C.trunk, x, 0.6 * s, z);
  const c = pick([0x5dbb57, 0x6dc45e, 0x4fae4a, 0x7cc35c]);
  b.ball(0.95 * s, 1, c, x, 1.8 * s, z, 1, 0.9, 1);
  b.ball(0.6 * s, 1, 0x86d36b, x + 0.35 * s, 2.15 * s, z + 0.3 * s);
}
export function bushGeo(b, x, z, s = 1) {
  b.ball(0.5 * s, 1, 0x5dbb57, x, 0.35 * s, z, 1.2, 0.8, 1);
  b.ball(0.35 * s, 1, 0x6dc45e, x + 0.3 * s, 0.45 * s, z + 0.1 * s);
}
export function flowerGeo(b, x, z, c) {
  b.cyl(0.015, 0.015, 0.25, 3, 0x4fae4a, x, 0.12, z);
  b.ball(0.07, 0, c, x, 0.27, z, 1, 0.6, 1);
  b.ball(0.03, 0, 0xf6cd45, x, 0.3, z);
}
export function tuftGeo(b, x, z) {
  for (let i = 0; i < 3; i++) b.cone(0.05, rand(0.2, 0.35), 3, pick([0x6aad4c, 0x78bb55, 0x5aa143]), x + rand(-0.08, 0.08), 0.1, z + rand(-0.08, 0.08), rand(-0.3, 0.3), 0, rand(-0.3, 0.3));
}
export function rockGeo(b, x, z, s = 1) {
  b.dodeca(0.35 * s, pick([0xb3b1a8, 0xa5a39a, 0xc2c0b6]), x, 0.15 * s, z, 1.2, 0.7, 1, rand(0, 3));
}
export function lampGeo(b, x, z) {
  b.cyl(0.06, 0.08, 2.2, 6, 0x4a4e55, x, 1.1, z);
  b.box(0.3, 0.06, 0.3, 0x4a4e55, x, 2.55, z);
  b.cone(0.26, 0.2, 4, 0x4a4e55, x, 2.68, z, 0, PI / 4, 0);
  b.box(0.14, 0.05, 0.14, 0x4a4e55, x, 2.18, z);
}
export function lampGlassGeo(b, x, z) {
  b.box(0.2, 0.3, 0.2, 0xffffff, x, 2.37, z);
}

export function fountainGeo() {
  const b = new Builder();
  b.cyl(1.4, 1.5, 0.5, 14, 0xc9c5ba, 0, 0.25, 0);
  b.cyl(1.2, 1.2, 0.06, 14, C.water, 0, 0.46, 0);
  b.cyl(0.2, 0.28, 1.0, 8, 0xc9c5ba, 0, 0.9, 0);
  b.cyl(0.6, 0.25, 0.25, 12, 0xc9c5ba, 0, 1.45, 0);
  b.cyl(0.5, 0.5, 0.04, 12, C.water, 0, 1.56, 0);
  b.cyl(0.08, 0.1, 0.35, 6, 0xc9c5ba, 0, 1.75, 0);
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * PI * 2;
    flowerGeo(b, Math.cos(a) * 1.75, Math.sin(a) * 1.75, pick([0xef8fae, 0xf6cd45, 0xffffff, 0xe76f51]));
  }
  return b.build();
}

export function pondGeo() {
  const b = new Builder();
  b.cyl(3.1, 3.2, 0.1, 18, 0xb9b4a8, 0, 0.05, 0, 0, 0, 0, 1.3, 1, 1);
  b.cyl(2.85, 2.85, 0.12, 18, C.water, 0, 0.08, 0, 0, 0, 0, 1.3, 1, 1);
  for (let i = 0; i < 14; i++) {
    const a = (i / 14) * PI * 2;
    rockGeo(b, Math.cos(a) * 3.9 * 1.0, Math.sin(a) * 3.0, rand(0.5, 0.8));
  }
  for (let i = 0; i < 5; i++) b.cyl(0.35, 0.35, 0.03, 8, 0x4fae4a, rand(-2.5, 2.5), 0.15, rand(-1.8, 1.8));
  for (let i = 0; i < 6; i++) b.cyl(0.02, 0.02, 0.9, 3, 0x5a7d3a, -3.3 + rand(-0.3, 0.3), 0.45, rand(-1, 1));
  return b.build();
}

export function flowersDecorGeo() {
  const b = new Builder();
  for (const [x, z] of [[-1.4, 0], [1.4, 0]]) {
    b.box(2.0, 0.3, 1.4, C.woodDark, x, 0.15, z);
    b.box(1.85, 0.06, 1.25, C.soil, x, 0.3, z);
    for (let i = 0; i < 14; i++) flowerGeo(b, x + rand(-0.8, 0.8), z + rand(-0.5, 0.5), pick([0xef8fae, 0xf6cd45, 0xffffff, 0xe76f51, 0x9b8bd4]));
  }
  // bench
  b.box(1.6, 0.08, 0.5, C.wood, 0, 0.45, 1.6);
  b.box(1.6, 0.4, 0.08, C.wood, 0, 0.7, 1.82);
  for (const x of [-0.7, 0.7]) b.box(0.08, 0.45, 0.45, C.woodDark, x, 0.22, 1.6);
  // arch
  for (const x of [-0.9, 0.9]) b.box(0.1, 2.2, 0.1, 0xf7f4ec, x, 1.1, -1.2);
  b.torus(0.9, 0.06, 4, 12, 0xf7f4ec, 0, 2.2, -1.2, 0, 0, 0);
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * PI;
    b.ball(0.12, 0, i % 3 ? 0x5dbb57 : 0xef8fae, Math.cos(a) * 0.9, 2.2 + Math.sin(a) * 0.9, -1.2);
  }
  return b.build();
}

export function windmillGeo() {
  const b = new Builder();
  b.cyl(1.0, 1.5, 4.6, 8, 0xe8e1d0, 0, 2.3, 0);
  b.cyl(1.6, 1.6, 0.2, 8, 0xb9b4a8, 0, 0.1, 0);
  b.cone(1.35, 1.6, 8, 0xd0573f, 0, 5.4, 0);
  b.box(0.7, 1.1, 0.06, 0x8b5a3c, 0, 0.6, 1.37, -0.08, 0, 0);
  b.box(0.45, 0.45, 0.06, 0xbfe6ff, 0, 2.8, 1.18, -0.1, 0, 0);
  b.box(0.45, 0.45, 0.06, 0xbfe6ff, 0, 3.9, 1.05, -0.1, 0, 0);
  b.cyl(0.18, 0.18, 0.6, 8, 0x5b5f63, 0, 4.7, 1.05, PI / 2, 0, 0);
  return b.build();
}
export function bladesGeo() {
  const b = new Builder();
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * PI * 2;
    b.box(0.12, 3.0, 0.08, 0x8b5a3c, Math.sin(a) * 1.5, Math.cos(a) * 1.5, 0, 0, 0, -a);
    b.box(0.6, 2.4, 0.03, 0xf7f4ec, Math.sin(a) * 1.65 + Math.cos(a) * 0.35, Math.cos(a) * 1.65 - Math.sin(a) * 0.35, 0.02, 0, 0, -a);
  }
  b.cyl(0.22, 0.22, 0.2, 8, 0x5b5f63, 0, 0, 0.05, PI / 2, 0, 0);
  return b.build();
}

export function butterflyWing(color) {
  const b = new Builder();
  b.box(0.18, 0.01, 0.14, color, 0.1, 0, 0.02);
  b.box(0.12, 0.01, 0.1, color, 0.07, 0, -0.1);
  return b.build();
}

// Down-pointing marker shown above the current goal
export function markerGeo() {
  const b = new Builder();
  b.cone(0.32, 0.5, 4, 0xffd23f, 0, 0, 0, PI, PI / 4, 0);
  b.cyl(0.13, 0.13, 0.45, 6, 0xffd23f, 0, 0.45, 0);
  return b.build();
}
export function sparkleGeo() {
  return new THREE.OctahedronGeometry(0.09, 0);
}

// ---------------- Icon rendering ----------------
let iconScene, iconCam;
export function renderIcon(renderer, obj, size = 128, yaw = -0.6, pitch = 0.5, fill = 0.92) {
  if (!iconScene) {
    iconScene = new THREE.Scene();
    iconScene.add(new THREE.HemisphereLight(0xffffff, 0xb9c9a0, 2.4));
    const dl = new THREE.DirectionalLight(0xffffff, 2.0);
    dl.position.set(2, 5, 4);
    iconScene.add(dl);
    iconCam = new THREE.PerspectiveCamera(28, 1, 0.01, 200);
  }
  iconScene.add(obj);
  obj.updateMatrixWorld(true);
  const box = new THREE.Box3().setFromObject(obj);
  const sphere = box.getBoundingSphere(new THREE.Sphere());
  const d = (sphere.radius / Math.sin(THREE.MathUtils.degToRad(14))) * (1 / fill);
  const c = sphere.center;
  iconCam.position.set(c.x + Math.sin(yaw) * Math.cos(pitch) * d, c.y + Math.sin(pitch) * d, c.z + Math.cos(yaw) * Math.cos(pitch) * d);
  iconCam.lookAt(c);
  iconCam.near = d * 0.1;
  iconCam.far = d * 3;
  iconCam.updateProjectionMatrix();
  renderer.setRenderTarget(null);
  renderer.setClearColor(0x000000, 0);
  renderer.clear();
  renderer.render(iconScene, iconCam);
  const cv = document.createElement('canvas');
  cv.width = cv.height = size;
  cv.getContext('2d').drawImage(renderer.domElement, 0, 0, size, size);
  iconScene.remove(obj);
  return cv;
}

export { MAT };
