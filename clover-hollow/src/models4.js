// Low-poly models for the 4.0 icons: curios, boosters, golden acorns, the expedition
// balloon and a few HUD pictures. Each builder returns one merged geometry.
import { Builder } from './util.js';

const PI = Math.PI;
const GOLD = 0xf6c12d, GOLD_D = 0xd9a020, WOOD = 0x8b5a3c, WOOD_L = 0xc98a4b, CREAM = 0xf7f1e0;

// small balls along an arc in the x-y plane
function arc(b, r, t, a0, a1, n, color, x = 0, y = 0, z = 0, shrink = 0) {
  for (let i = 0; i <= n; i++) {
    const k = i / n;
    const a = a0 + (a1 - a0) * k;
    b.ball(t * (1 - shrink * k), 1, color, x + Math.cos(a) * r, y + Math.sin(a) * r, z);
  }
}
// a flat spiral shell, getting smaller toward the middle
function spiral(b, c1, c2, turns = 2.2, r0 = 0.5) {
  const n = 26;
  for (let i = 0; i < n; i++) {
    const k = i / n;
    const a = k * turns * PI * 2;
    const r = r0 * (1 - k * 0.9);
    b.ball(0.2 * (1 - k * 0.8), 1, i % 2 ? c1 : c2, Math.cos(a) * r, 0.5 + Math.sin(a) * r, 0, 1, 1, 0.7);
  }
}
function coin(b, color, edge, x = 0, y = 0.5, z = 0) {
  b.cyl(0.42, 0.42, 0.09, 18, color, x, y, z, PI / 2, 0, 0);
  b.torus(0.4, 0.04, 5, 20, edge, x, y, z + 0.0, 0, 0, 0);
}

const CURIO = {
  // ---- Farmstead keepsakes ----
  horseshoe(b) {
    arc(b, 0.36, 0.1, -0.7, PI + 0.7, 16, 0x9aa3ad, 0, 0.5, 0);
    for (const a of [-0.3, 0.5, 1.3, 1.85, 2.65, 3.45]) b.ball(0.035, 0, 0x4a4e58, Math.cos(a) * 0.36, 0.5 + Math.sin(a) * 0.36, 0.08);
  },
  rollingpin(b) {
    b.cyl(0.18, 0.18, 0.9, 12, WOOD_L, 0, 0.5, 0, 0, 0, PI / 2);
    for (const s of [-1, 1]) {
      b.cyl(0.06, 0.06, 0.24, 8, WOOD, s * 0.56, 0.5, 0, 0, 0, PI / 2);
      b.ball(0.08, 1, WOOD, s * 0.7, 0.5, 0);
    }
    b.ball(0.06, 0, 0xffffff, 0.15, 0.68, 0.05, 1, 0.5, 1);
  },
  cowbell(b) {
    b.cyl(0.2, 0.36, 0.55, 10, 0xd9a441, 0, 0.45, 0);
    b.cyl(0.37, 0.37, 0.05, 10, 0xb8862e, 0, 0.18, 0);
    b.ball(0.08, 0, 0x6b4a2a, 0, 0.12, 0);
    b.torus(0.12, 0.035, 5, 12, 0x6b4a2a, 0, 0.8, 0, 0, 0, 0);
    b.box(0.5, 0.06, 0.08, 0xe2453c, 0, 0.92, 0);
  },
  pocketwatch(b) {
    coin(b, GOLD, GOLD_D);
    b.cyl(0.33, 0.33, 0.02, 18, CREAM, 0, 0.5, 0.05, PI / 2, 0, 0);
    b.box(0.03, 0.22, 0.02, 0x2b2d42, 0, 0.58, 0.07);
    b.box(0.16, 0.03, 0.02, 0x2b2d42, 0.07, 0.5, 0.07);
    b.cyl(0.06, 0.06, 0.1, 8, GOLD_D, 0, 0.96, 0);
    b.torus(0.08, 0.025, 4, 10, GOLD, 0, 1.08, 0, 0, 0, 0);
  },
  // ---- Seaside treasures ----
  conch(b) {
    b.ball(0.32, 1, 0xf7c8b0, 0, 0.45, 0, 1.3, 0.9, 1);
    b.cone(0.24, 0.5, 8, 0xf0a890, 0.48, 0.5, 0, 0, 0, -PI / 2);
    b.ball(0.24, 1, 0xff9fb0, -0.2, 0.42, 0.12, 1, 0.8, 0.6);
    for (let i = 0; i < 4; i++) b.torus(0.22 - i * 0.04, 0.03, 4, 12, 0xe8a088, 0.12 + i * 0.12, 0.5, 0, 0, PI / 2, 0);
  },
  bottle(b) {
    b.cyl(0.24, 0.24, 0.6, 12, 0x8fd0e0, 0, 0.4, 0);
    b.cyl(0.24, 0.1, 0.18, 12, 0x8fd0e0, 0, 0.79, 0);
    b.cyl(0.08, 0.08, 0.18, 8, 0x8fd0e0, 0, 0.96, 0);
    b.cyl(0.075, 0.07, 0.12, 8, 0xc98a4b, 0, 1.08, 0);
    b.cyl(0.1, 0.1, 0.34, 8, CREAM, 0.02, 0.42, 0.16, 0, 0, 0.1);
    b.cyl(0.035, 0.035, 0.36, 4, 0xe2453c, 0.02, 0.42, 0.26);
  },
  doubloon(b) {
    coin(b, GOLD, GOLD_D);
    b.ball(0.12, 1, 0xfff1c4, 0, 0.56, 0.06, 1, 1, 0.4);
    b.box(0.3, 0.05, 0.03, 0xb8862e, 0, 0.4, 0.07, 0, 0, 0.6);
    b.box(0.3, 0.05, 0.03, 0xb8862e, 0, 0.4, 0.07, 0, 0, -0.6);
  },
  shipbottle(b) {
    b.box(1.0, 0.06, 0.4, WOOD, 0, 0.05, 0);
    for (const x of [-0.38, 0.38]) b.box(0.08, 0.2, 0.3, WOOD, x, 0.16, 0);
    b.torus(0.25, 0.025, 4, 16, 0x8fd0e0, -0.38, 0.5, 0, 0, PI / 2, 0);
    b.torus(0.25, 0.025, 4, 16, 0x8fd0e0, 0.3, 0.5, 0, 0, PI / 2, 0);
    b.cyl(0.08, 0.08, 0.2, 8, 0x8fd0e0, 0.58, 0.5, 0, 0, 0, PI / 2);
    b.box(0.5, 0.1, 0.16, 0xa66a3e, -0.05, 0.36, 0);
    b.cyl(0.015, 0.015, 0.4, 4, WOOD, -0.05, 0.6, 0);
    b.box(0.03, 0.26, 0.24, 0xffffff, -0.05, 0.62, 0, 0, PI / 2, 0);
    b.box(0.08, 0.06, 0.03, 0xe2453c, -0.05, 0.82, 0);
  },
  // ---- Mountain finds ----
  icicle(b) {
    b.gem(0.2, 0xbfe8ff, 0, 0.6, 0, 0.8, 3, 0.8);
    b.gem(0.13, 0xd6f3ff, 0.2, 0.42, 0.05, 0.8, 2.6, 0.8);
    b.gem(0.11, 0x9fd8f8, -0.18, 0.38, -0.04, 0.8, 2.4, 0.8);
    b.box(0.7, 0.08, 0.3, 0xffffff, 0, 0.98, 0);
  },
  ammonite(b) {
    spiral(b, 0xc9a26e, 0xb08a5a, 2.3, 0.45);
  },
  compass(b) {
    b.cyl(0.42, 0.42, 0.12, 18, 0xb8862e, 0, 0.5, 0, PI / 2, 0, 0);
    b.cyl(0.35, 0.35, 0.02, 18, CREAM, 0, 0.5, 0.06, PI / 2, 0, 0);
    b.gem(0.1, 0xe2453c, 0, 0.64, 0.08, 0.6, 1.6, 0.3);
    b.gem(0.1, 0x3a5fd0, 0, 0.36, 0.08, 0.6, 1.6, 0.3);
    b.ball(0.035, 0, GOLD, 0, 0.5, 0.1);
    b.torus(0.07, 0.025, 4, 10, 0xb8862e, 0, 0.96, 0, 0, 0, 0);
  },
  tusk(b) {
    arc(b, 0.55, 0.15, -0.2, PI * 0.75, 14, 0xf3ead8, -0.35, 0.25, 0, 0.75);
    b.box(0.3, 0.12, 0.3, WOOD, 0.2, 0.06, 0);
  },
  // ---- Woodland wonders ----
  feather(b) {
    b.ball(0.22, 1, 0xa0784a, 0, 0.58, 0, 0.8, 2.2, 0.25, 0, 0, 0.3);
    b.ball(0.15, 1, 0xf0dcb0, 0.02, 0.62, 0.03, 0.6, 1.8, 0.2, 0, 0, 0.3);
    for (let i = 0; i < 4; i++) b.box(0.24, 0.025, 0.03, 0x5c4033, -0.02 - i * 0.05, 0.42 + i * 0.16, 0.06, 0, 0, 0.3 + 0.4);
    b.cyl(0.02, 0.02, 0.4, 4, 0x5c4033, 0.18, 0.1, 0, 0, 0, 0.3);
  },
  lantern(b) {
    b.cyl(0.24, 0.28, 0.06, 8, 0x3a3f4a, 0, 0.1, 0);
    b.ball(0.2, 1, 0xffe58a, 0, 0.42, 0);
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * PI * 2 + PI / 4;
      b.box(0.03, 0.5, 0.03, 0x3a3f4a, Math.cos(a) * 0.2, 0.38, Math.sin(a) * 0.2);
    }
    b.cone(0.28, 0.22, 8, 0x3a3f4a, 0, 0.74, 0);
    b.torus(0.08, 0.025, 4, 10, 0x3a3f4a, 0, 0.92, 0, 0, 0, 0);
    for (const [x, y] of [[0.42, 0.6], [-0.38, 0.7], [0.3, 0.95]]) b.ball(0.04, 0, 0xfff7c4, x, y, 0);
  },
  amber(b) {
    b.ball(0.36, 1, 0xf0a020, 0, 0.45, 0, 1, 1.25, 0.9);
    b.ball(0.2, 1, 0xffc850, 0.06, 0.52, 0.14, 1, 1.2, 0.8);
    b.ball(0.06, 0, 0x4a3426, -0.04, 0.42, 0.24, 1.4, 0.6, 0.6);
  },
  goldleaf(b) {
    b.ball(0.34, 1, GOLD, 0, 0.55, 0, 0.7, 1.25, 0.12, 0, 0, 0.4);
    b.box(0.03, 0.6, 0.05, GOLD_D, 0.02, 0.5, 0.04, 0, 0, 0.4);
    b.cyl(0.025, 0.025, 0.3, 4, GOLD_D, 0.18, 0.1, 0, 0, 0, 0.4);
    for (const s of [-1, 1]) b.box(0.18, 0.025, 0.04, GOLD_D, s * 0.06, 0.55, 0.04, 0, 0, 0.4 + s * 0.6);
  },
  // ---- Space keepsakes ----
  moonrock(b) {
    b.dodeca(0.42, 0xa8adb8, 0, 0.45, 0, 1.1, 0.85, 1);
    for (const [x, y, z, r] of [[0.15, 0.7, 0.25, 0.09], [-0.2, 0.45, 0.33, 0.07], [0.3, 0.35, 0.2, 0.06]]) b.ball(r, 0, 0x7c818c, x, y, z, 1, 1, 0.5);
  },
  patch(b) {
    b.cyl(0.42, 0.42, 0.06, 20, 0x3a3f8a, 0, 0.5, 0, PI / 2, 0, 0);
    b.torus(0.41, 0.04, 4, 20, GOLD, 0, 0.5, 0, 0, 0, 0);
    b.cyl(0.18, 0.18, 0.02, 14, 0xf3f4f8, -0.08, 0.44, 0.04, PI / 2, 0, 0);
    for (let i = 0; i < 5; i++) {
      const a = PI / 2 + (i * 2 * PI) / 5;
      b.cone(0.05, 0.14, 4, GOLD, 0.15 + Math.cos(a) * 0.06, 0.62 + Math.sin(a) * 0.06, 0.05, 0, 0, a - PI / 2);
    }
    b.cyl(0.1, 0.1, 0.06, 10, 0xe2453c, 0.17, 0.62, 0.04, PI / 2, 0, 0);
  },
  satellite(b) {
    b.box(0.3, 0.3, 0.3, 0xdfe3ec, 0, 0.5, 0);
    b.box(0.32, 0.06, 0.32, GOLD, 0, 0.5, 0);
    for (const s of [-1, 1]) {
      b.box(0.42, 0.24, 0.03, 0x3a5fd0, s * 0.44, 0.5, 0);
      b.box(0.06, 0.03, 0.03, 0x8f98aa, s * 0.2, 0.5, 0);
    }
    b.cone(0.16, 0.12, 10, 0xf3f4f8, 0, 0.72, 0, PI, 0, 0);
    b.cyl(0.015, 0.015, 0.2, 4, 0x8f98aa, 0, 0.82, 0);
  },
  helmet(b) {
    b.ball(0.42, 2, 0xf3f4f8, 0, 0.5, 0);
    b.ball(0.3, 1, 0xd9a020, 0, 0.52, 0.18, 1, 0.8, 0.6);
    b.ball(0.08, 0, 0xffffff, -0.1, 0.62, 0.32, 1, 0.6, 0.4);
    b.torus(0.32, 0.05, 5, 18, 0x6c6cf0, 0, 0.14, 0, PI / 2, 0, 0);
  },
  // ---- Lumina glimmers ----
  glowpebble(b) {
    b.ball(0.38, 2, 0x6fe0f0, 0, 0.42, 0, 1.2, 0.8, 1);
    b.ball(0.16, 1, 0xd6fbff, -0.1, 0.56, 0.2, 1, 0.6, 0.6);
    for (const [x, y] of [[0.45, 0.85], [-0.4, 0.8], [0.1, 0.95]]) b.gem(0.06, 0xfff7c4, x, y, 0);
  },
  mothwing(b) {
    for (const s of [-1, 1]) {
      b.ball(0.3, 1, 0xd9a0f0, s * 0.28, 0.62, 0, 1.1, 1, 0.12, 0, 0, s * 0.5);
      b.ball(0.2, 1, 0xf7c8f0, s * 0.22, 0.32, 0, 1, 0.9, 0.12, 0, 0, -s * 0.4);
      b.ball(0.07, 0, 0x6fe0f0, s * 0.32, 0.66, 0.05);
    }
    b.ball(0.07, 1, 0x5e548e, 0, 0.5, 0.03, 1, 3, 1);
  },
  starorb(b) {
    b.cyl(0.2, 0.28, 0.16, 8, 0x5e548e, 0, 0.08, 0);
    b.ball(0.34, 2, 0x7a5cd8, 0, 0.5, 0);
    for (const [x, y, z] of [[0.12, 0.62, 0.26], [-0.15, 0.45, 0.28], [0.22, 0.38, 0.2], [-0.05, 0.72, 0.2]]) b.gem(0.05, 0xffe066, x, y, z);
  },
  starseed(b) {
    b.ball(0.3, 1, 0xf6c12d, 0, 0.36, 0, 0.9, 1.15, 0.9);
    b.ball(0.12, 0, 0xfff1a0, -0.08, 0.46, 0.18, 1, 1, 0.5);
    b.cyl(0.025, 0.025, 0.3, 4, 0x4fae4a, 0, 0.75, 0);
    for (const s of [-1, 1]) b.ball(0.12, 0, 0x6fe08a, s * 0.12, 0.9, 0, 1.4, 0.5, 0.9, 0, 0, s * 0.4);
  },
  // ---- Bubblon pearls ----
  spiral(b) {
    spiral(b, 0xff9ab8, 0xf7c8d8, 2.6, 0.45);
  },
  seastar(b) {
    for (let i = 0; i < 5; i++) {
      const a = PI / 2 + (i * 2 * PI) / 5;
      b.cone(0.15, 0.48, 5, 0xff8a6a, Math.cos(a) * 0.24, 0.5 + Math.sin(a) * 0.24, 0, 0, 0, a - PI / 2);
    }
    b.cyl(0.2, 0.2, 0.12, 10, 0xff8a6a, 0, 0.5, 0, PI / 2, 0, 0);
    for (let i = 0; i < 5; i++) {
      const a = PI / 2 + (i * 2 * PI) / 5;
      b.ball(0.035, 0, 0xffe0d0, Math.cos(a) * 0.2, 0.5 + Math.sin(a) * 0.2, 0.08);
    }
  },
  rainbowpearl(b) {
    b.ball(0.45, 1, 0xf7c8d8, 0, 0.12, 0, 1, 0.25, 1);
    b.ball(0.45, 1, 0xff9ab8, 0, 0.55, -0.32, 1, 1, 0.22, -0.5, 0, 0);
    b.ball(0.2, 2, 0xf7f4ec, 0, 0.32, 0.05);
    b.torus(0.21, 0.02, 4, 16, 0xb48cf0, 0, 0.32, 0.05, 0.3, 0, 0);
  },
  jellycrown(b) {
    b.ball(0.38, 1, 0xf08ad0, 0, 0.5, 0, 1, 0.75, 1);
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * PI * 2;
      b.cyl(0.03, 0.02, 0.4, 4, 0xf7c8f0, Math.cos(a) * 0.24, 0.15, Math.sin(a) * 0.24);
    }
    b.cyl(0.2, 0.18, 0.1, 10, GOLD, 0, 0.82, 0);
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * PI * 2;
      b.cone(0.045, 0.12, 4, GOLD, Math.cos(a) * 0.17, 0.92, Math.sin(a) * 0.17);
    }
  },
  // ---- Crystara relics ----
  prism(b) {
    b.cyl(0.38, 0.38, 0.75, 3, 0xd6f3ff, 0, 0.45, 0);
    for (const [c, y] of [[0xe2453c, 0.5], [0xf6c12d, 0.44], [0x6fe08a, 0.38], [0x4fa8e8, 0.32]]) b.box(0.5, 0.05, 0.03, c, 0.45, y, 0.1, 0, 0, -0.35);
  },
  cometshard(b) {
    b.gem(0.28, 0x22b8b0, 0.1, 0.55, 0, 1, 1.6, 0.8, 0.3, 0, -0.6);
    for (let i = 0; i < 3; i++) b.cone(0.1 - i * 0.02, 0.5, 6, [0x9af0ff, 0xd6f3ff, 0xffffff][i], -0.3 - i * 0.1, 0.35 - i * 0.12 + 0.1, (i - 1) * 0.1, 0, 0, 0.9);
  },
  aliencoin(b) {
    coin(b, 0x9fd8d0, 0x5fb0a8);
    b.torus(0.14, 0.05, 5, 12, 0x5fb0a8, 0, 0.5, 0.05, 0, 0, 0);
    for (let i = 0; i < 3; i++) {
      const a = (i / 3) * PI * 2 + PI / 2;
      b.ball(0.05, 0, 0x2b8a82, Math.cos(a) * 0.28, 0.5 + Math.sin(a) * 0.28, 0.06);
    }
  },
  singing(b) {
    b.cyl(0.4, 0.45, 0.12, 8, 0x8f7cc0, 0, 0.06, 0);
    b.gem(0.2, 0xb48cf0, 0, 0.6, 0, 0.9, 3.0, 0.9);
    b.gem(0.14, 0x6fe0e8, 0.22, 0.4, 0.05, 0.9, 2.4, 0.9, 0, 0, -0.3);
    b.gem(0.12, 0xf08ad0, -0.22, 0.36, -0.02, 0.9, 2.2, 0.9, 0, 0, 0.35);
    // a little floating note
    b.ball(0.07, 0, 0xffe066, 0.45, 0.95, 0, 1.2, 0.9, 0.6);
    b.box(0.025, 0.24, 0.025, 0xffe066, 0.52, 1.07, 0);
  },
};

export function curioGeo(id) {
  const b = new Builder();
  (CURIO[id] || CURIO.moonrock)(b);
  return b.build();
}

// ---------- boosters ----------
const BOOST = {
  b_grow(b) {
    // watering can
    b.cyl(0.3, 0.32, 0.5, 12, 0x4fae4a, 0, 0.3, 0);
    b.cyl(0.31, 0.31, 0.06, 12, 0x3f8f33, 0, 0.56, 0);
    b.cyl(0.04, 0.06, 0.55, 6, 0x4fae4a, 0.42, 0.5, 0, 0, 0, -0.9);
    b.cyl(0.09, 0.05, 0.08, 8, 0x3f8f33, 0.64, 0.68, 0, 0, 0, -0.9);
    b.torus(0.2, 0.04, 4, 12, 0x3f8f33, -0.12, 0.62, 0, 0, 0, 0);
    for (const [x, y] of [[0.78, 0.55], [0.84, 0.38], [0.72, 0.3]]) b.ball(0.05, 0, 0x4fa8e8, x, y, 0, 1, 1.4, 1);
  },
  b_crowd(b) {
    // the town crier's hand bell
    b.cyl(0.12, 0.36, 0.5, 12, GOLD, 0, 0.35, 0);
    b.torus(0.36, 0.04, 4, 14, GOLD_D, 0, 0.1, 0, PI / 2, 0, 0);
    b.ball(0.08, 0, 0x6b4a2a, 0.05, 0.06, 0);
    b.cyl(0.05, 0.05, 0.36, 8, 0xe2453c, 0, 0.78, 0);
    b.ball(0.08, 1, 0xe2453c, 0, 0.98, 0);
  },
  b_gold(b) {
    b.ball(0.3, 1, GOLD, 0, 0.5, 0);
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * PI * 2;
      b.cone(0.08, 0.22, 4, 0xffd23f, Math.cos(a) * 0.45, 0.5 + Math.sin(a) * 0.45, 0, 0, 0, a - PI / 2);
    }
    b.ball(0.08, 0, 0xfff7c4, -0.1, 0.6, 0.24, 1, 1, 0.5);
  },
  b_rush(b) {
    // a big mug of coffee
    b.cyl(0.3, 0.27, 0.55, 14, 0xf3f4f8, 0, 0.3, 0);
    b.cyl(0.27, 0.27, 0.02, 14, 0x6b4226, 0, 0.56, 0);
    b.torus(0.15, 0.05, 5, 12, 0xf3f4f8, 0.32, 0.32, 0, 0, 0, 0);
    b.box(0.3, 0.12, 0.02, 0xe2453c, 0, 0.3, 0.28);
    for (const [x, y] of [[-0.05, 0.78], [0.08, 0.92], [-0.02, 1.06]]) b.ball(0.08, 0, 0xffffff, x, y, 0);
  },
  b_price(b) {
    // a sale tag
    b.box(0.6, 0.42, 0.06, 0xe2453c, 0.05, 0.5, 0);
    b.cone(0.21, 0.24, 4, 0xe2453c, -0.36, 0.5, 0, 0, PI / 4, PI / 2, 1, 1, 0.21);
    b.ball(0.05, 0, 0xffffff, -0.3, 0.5, 0.04);
    b.box(0.3, 0.06, 0.02, 0xffffff, 0.1, 0.58, 0.04);
    b.box(0.22, 0.06, 0.02, 0xffffff, 0.06, 0.44, 0.04);
    b.cyl(0.012, 0.012, 0.4, 4, 0x8a6a50, -0.42, 0.72, 0, 0, 0, 0.8);
  },
};
export function boostGeo(id) {
  const b = new Builder();
  BOOST[id](b);
  return b.build();
}

// ---------- other 4.0 icons ----------
const MISC = {
  acorn(b) {
    b.ball(0.32, 1, GOLD, 0, 0.36, 0, 1, 1.2, 1);
    b.ball(0.09, 0, 0xfff1a0, -0.1, 0.48, 0.22, 1, 1.2, 0.6);
    b.ball(0.36, 1, 0x8b5a3c, 0, 0.66, 0, 1, 0.5, 1);
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * PI * 2;
      b.ball(0.06, 0, 0x6f4630, Math.cos(a) * 0.26, 0.68, Math.sin(a) * 0.26);
    }
    b.cyl(0.04, 0.03, 0.18, 5, 0x6f4630, 0.02, 0.88, 0, 0, 0, -0.3);
  },
  balloon(b) {
    b.ball(0.5, 2, 0xe2453c, 0, 1.0, 0, 1, 1.1, 1);
    for (const y of [0.75, 1.05, 1.32]) b.torus(Math.sqrt(Math.max(0.01, 0.25 - ((y - 1) / 1.1) ** 2)) + 0.01, 0.045, 4, 18, 0xffd23f, 0, y, 0, PI / 2, 0, 0);
    b.cone(0.22, 0.25, 10, 0xe2453c, 0, 0.42, 0, PI, 0, 0);
    for (const [x, z] of [[-0.12, -0.12], [0.12, -0.12], [-0.12, 0.12], [0.12, 0.12]]) b.cyl(0.01, 0.01, 0.3, 3, 0x6b4a2a, x, 0.2, z);
    b.box(0.3, 0.2, 0.3, WOOD_L, 0, 0.0, 0);
  },
  shovel(b) {
    b.cyl(0.04, 0.04, 0.9, 6, WOOD_L, 0, 0.75, 0);
    b.box(0.26, 0.06, 0.06, WOOD, 0, 1.2, 0);
    b.box(0.34, 0.4, 0.05, 0x9aa3ad, 0, 0.18, 0);
    b.cone(0.17, 0.16, 4, 0x9aa3ad, 0, -0.08, 0, PI, PI / 4, 0, 1.4, 1, 0.3);
    b.ball(0.18, 0, 0x8b5a3c, 0.3, -0.06, 0.1, 1.6, 0.5, 1);
  },
  crown(b) {
    b.cyl(0.42, 0.38, 0.25, 12, GOLD, 0, 0.25, 0);
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * PI * 2 + PI / 10;
      b.cone(0.1, 0.3, 4, GOLD, Math.cos(a) * 0.36, 0.5, Math.sin(a) * 0.36);
      b.ball(0.05, 0, 0xfff1a0, Math.cos(a) * 0.36, 0.66, Math.sin(a) * 0.36);
      b.ball(0.06, 0, [0xe2453c, 0x4fa8e8, 0x6fe08a][i % 3], Math.cos(a) * 0.42, 0.25, Math.sin(a) * 0.42);
    }
  },
  // the shop: a wrapped present with a bow
  gift(b) {
    b.box(0.72, 0.56, 0.72, 0xe2453c, 0, 0.28, 0);
    b.box(0.8, 0.12, 0.8, 0xf04e44, 0, 0.6, 0);
    for (const ry of [0, PI / 2]) {
      b.box(0.14, 0.58, 0.74, GOLD, 0, 0.29, 0, 0, ry, 0);
      b.box(0.14, 0.13, 0.82, GOLD, 0, 0.6, 0, 0, ry, 0);
    }
    for (const s of [-1, 1]) b.ball(0.15, 1, GOLD, s * 0.15, 0.74, 0, 1.3, 0.75, 0.6, 0, 0, s * 0.5);
    b.ball(0.08, 0, GOLD_D, 0, 0.73, 0);
  },
  // the Farmer's pass: a golden ticket with a clover
  pass(b) {
    b.box(0.9, 0.56, 0.06, GOLD, 0, 0.42, 0, 0.15, 0, 0.12);
    b.box(0.78, 0.44, 0.03, 0xfff1a0, 0, 0.42, 0.04, 0.15, 0, 0.12);
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * PI * 2 + PI / 4;
      b.ball(0.08, 1, 0x58b947, Math.cos(a) * 0.08 - 0.12, 0.42 + Math.sin(a) * 0.08, 0.08, 1, 1, 0.4);
    }
    b.box(0.03, 0.14, 0.03, 0x3f8f34, -0.12, 0.3, 0.08, 0, 0, 0.3);
    for (const y of [0.32, 0.46]) b.box(0.26, 0.04, 0.02, GOLD_D, 0.18, y, 0.07, 0.15, 0, 0.12);
  },
  chest(b) {
    b.box(0.8, 0.45, 0.5, 0xa66a3e, 0, 0.23, 0);
    b.cyl(0.25, 0.25, 0.8, 10, 0xb5764a, 0, 0.45, 0, 0, 0, PI / 2, 1, 1, 1);
    for (const x of [-0.3, 0.3]) {
      b.box(0.08, 0.47, 0.52, GOLD, x, 0.23, 0);
      b.cyl(0.255, 0.255, 0.08, 10, GOLD, x, 0.45, 0, 0, 0, PI / 2);
    }
    b.box(0.14, 0.16, 0.06, GOLD_D, 0, 0.4, 0.26);
    b.ball(0.05, 0, 0x4a3426, 0, 0.38, 0.3);
  },
  clipboard(b) {
    b.box(0.62, 0.82, 0.05, WOOD_L, 0, 0.45, 0);
    b.box(0.52, 0.66, 0.03, 0xffffff, 0, 0.42, 0.04);
    b.box(0.26, 0.1, 0.08, 0x9aa3ad, 0, 0.86, 0.03);
    for (let i = 0; i < 3; i++) {
      const y = 0.62 - i * 0.18;
      b.box(0.24, 0.04, 0.02, 0xc8bba0, 0.08, y, 0.06);
      b.box(0.06, 0.03, 0.02, 0x4fae4a, -0.16, y - 0.01, 0.07, 0, 0, -0.7);
      b.box(0.1, 0.03, 0.02, 0x4fae4a, -0.11, y + 0.01, 0.07, 0, 0, 0.9);
    }
  },
  museum(b) {
    b.box(1.0, 0.1, 0.6, 0xe8e0cc, 0, 0.05, 0);
    b.box(0.9, 0.08, 0.52, 0xf3ead8, 0, 0.14, 0);
    for (let i = 0; i < 4; i++) b.cyl(0.05, 0.05, 0.5, 8, 0xffffff, -0.33 + i * 0.22, 0.43, 0.16);
    b.box(0.92, 0.08, 0.54, 0xf3ead8, 0, 0.72, 0);
    b.cone(0.55, 0.28, 4, 0xe2c27a, 0, 0.9, 0, 0, PI / 4, 0, 1.25, 1, 0.75);
    b.ball(0.05, 0, GOLD, 0, 0.92, 0.25);
  },
};
export function miscGeo(id) {
  const b = new Builder();
  MISC[id](b);
  return b.build();
}
export const MISC_ICONS = Object.keys(MISC);
