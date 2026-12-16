// Renderer, camera, light, terrain and the static scenery of each farm's biome.
import * as THREE from 'three';
import { G } from './state.js';
import { Builder, vmesh, smesh, tmesh, rand, pick, clamp, damp, lerp } from './util.js';
import * as M from './models.js';
import * as M2 from './models2.js';
import * as M3 from './models3.js';
import { BOUNDS, FIELDS, COMPOST_POS, PRODUCERS, UNLOCKS, FARM, KENNEL } from './data.js';
import { enhance, seaSurface, waterSurface } from './nature.js';

export function createRenderer(canvas) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  return renderer;
}

export function createScene() {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0xbfe8ff);
  scene.fog = new THREE.Fog(0xbfe8ff, 70, 150);
  const hemi = new THREE.HemisphereLight(0xffffff, 0x8fbf6a, 1.15);
  scene.add(hemi);
  const sun = new THREE.DirectionalLight(0xfff1d6, 2.7);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  const sc = sun.shadow.camera;
  sc.left = -26;
  sc.right = 26;
  sc.top = 26;
  sc.bottom = -26;
  sc.near = 1;
  sc.far = 80;
  sun.shadow.bias = -0.0004;
  sun.shadow.normalBias = 0.03;
  scene.add(sun, sun.target);
  if (!G.camera) G.camera = new THREE.PerspectiveCamera(42, 1, 0.5, 220);
  G.scene = scene;
  G.sun = sun;
  G.hemi = hemi;
  G.camTarget = new THREE.Vector3(0, 0, 0);
  G.camZoom = G.camZoom || 1;
  return { scene, camera: G.camera };
}

// Reserved rectangles where scattered decoration must not go.
const RESERVED = [];
function reserve(x1, z1, x2, z2) {
  RESERVED.push([Math.min(x1, x2), Math.min(z1, z2), Math.max(x1, x2), Math.max(z1, z2)]);
}
export function resetReserved() {
  RESERVED.length = 0;
}
export function free(x, z, pad = 0.4) {
  for (const r of RESERVED) if (x > r[0] - pad && x < r[2] + pad && z > r[1] - pad && z < r[3] + pad) return false;
  if (FARM && FARM.biome === 'coast' && x > 21.6) return false;
  return true;
}

// Ground colours per biome: [base, patch A, patch B]
const GROUND = {
  meadow: [M.C.grass, M.C.grass2, 0xa3dc78],
  coast: [0xbcd98a, 0xaacd7c, 0xe6dca8],
  alpine: [0x9fbf98, 0x8fb08c, 0xbfd3c4],
  autumn: [0xb3c466, 0xa3b45a, 0xd8b45a],
  station: [0xb8cf8a, 0xa8c07c, 0xd8c890],
  lumina: [0x7a86d8, 0x6a76c8, 0x9a82d8],
  bubble: [0xf2bcc8, 0xe8a8bc, 0xf8d4b8],
  crystal: [0xa8d8c4, 0x96c8b8, 0xd8e0b8],
};
const PATH = { meadow: M.C.sand, coast: 0xf4e4b4, alpine: 0xc9b9a2, autumn: 0xe7c98f, station: 0xd8d0c0, lumina: 0xc8c0ec, bubble: 0xfff0e0, crystal: 0xf0e6c8 };
// [sidewalk, road, plaza edge, plaza]
const STREET = {
  alpine: [0xe6e0d6, 0xb8ad96, 0xa99a86, 0xcbbca6],
  station: [0xdcdce4, 0x9aa0b0, 0xb8bcc8, 0xd8dce4],
  lumina: [0xd0c8f0, 0x8a80b8, 0xa898d8, 0xc8bce8],
  bubble: [0xffe8e0, 0xd8b0c0, 0xf0c8c0, 0xfbe4dc],
  crystal: [0xf0e6c8, 0xb8b0a0, 0xd8ccb0, 0xeee4cc],
};
const STREET_DEFAULT = [0xead2a0, 0xb8ad96, 0xd9c7a0, 0xf2e4c4];

export function buildTerrain(scene) {
  const biome = FARM.biome;
  const [gA, gB, gC] = GROUND[biome];
  const g = new THREE.PlaneGeometry(190, 150, 76, 60);
  g.rotateX(-Math.PI / 2);
  g.translate(0, 0, -14);
  const cols = new Float32Array(g.attributes.position.count * 3);
  const ca = new THREE.Color(gA), cb = new THREE.Color(gB), cc = new THREE.Color(gC);
  const sand = new THREE.Color(0xf0dca0), wet = new THREE.Color(0xd9c48a);
  const tmp = new THREE.Color();
  for (let i = 0; i < g.attributes.position.count; i++) {
    const x = g.attributes.position.getX(i), z = g.attributes.position.getZ(i);
    const n = Math.sin(x * 0.21 + Math.cos(z * 0.17) * 2) * 0.5 + Math.sin(z * 0.13 - x * 0.07) * 0.5;
    tmp.copy(ca).lerp(n > 0 ? cc : cb, Math.abs(n) * 0.7);
    if (biome === 'coast') {
      const k = Math.max(clamp((x - 15.5 + Math.sin(z * 0.3) * 0.8) / 3.5, 0, 1), clamp((z - 10.4) / 0.6, 0, 1));
      tmp.lerp(sand, k);
      if (x > 22.5) tmp.lerp(wet, clamp((x - 22.5) / 2, 0, 1));
      if (z > 11.2) tmp.lerp(wet, clamp((z - 11.2) / 1.0, 0, 1));
    }
    cols[i * 3] = tmp.r;
    cols[i * 3 + 1] = tmp.g;
    cols[i * 3 + 2] = tmp.b;
  }
  g.setAttribute('color', new THREE.BufferAttribute(cols, 3));
  const ground = new THREE.Mesh(g, MAT_GROUND());
  ground.receiveShadow = true;
  scene.add(ground);

  // Paths, plaza and road
  const b = new Builder();
  const SAND = PATH[biome];
  const strip = (x1, z1, x2, z2, w, c = SAND, y = 0.02) => {
    const len = Math.hypot(x2 - x1, z2 - z1);
    const ang = Math.atan2(z2 - z1, x2 - x1);
    b.box(len, y, w, c, (x1 + x2) / 2, y / 2, (z1 + z2) / 2, 0, -ang, 0);
    b.cyl(w / 2, w / 2, y, 12, c, x1, y / 2, z1);
    b.cyl(w / 2, w / 2, y, 12, c, x2, y / 2, z2);
    reserve(x1 - (Math.abs(z2 - z1) > 0.1 ? w / 2 : 0), z1 - w / 2, x2 + (Math.abs(z2 - z1) > 0.1 ? w / 2 : 0), z2 + w / 2);
  };
  strip(-13.5, -2.7, 14, -2.7, 2.4);
  strip(0, -2.7, 0, -27.5, 2.2);
  strip(-11.5, -11.7, 11.5, -11.7, 1.7);
  strip(-11.5, -19.8, 11.5, -19.8, 1.7);
  strip(13.6, -2.7, 13.6, -6.6, 1.8);
  const street = STREET[biome] || STREET_DEFAULT;
  strip(-40, 5.4, 40, 5.4, 1.6, street[0]);
  // plaza in front of the stalls
  const plaza = [street[2], street[3]];
  b.box(26.8, 0.022, 5.0, plaza[0], -1.2, 0.011, 2.45);
  b.box(26.4, 0.026, 4.6, plaza[1], -1.2, 0.013, 2.45);
  reserve(-14.4, 0.2, 12, 4.8);
  // road
  b.box(110, 0.02, 4.2, street[1], 0, 0.01, 8.4);
  b.box(110, 0.022, 0.12, 0xa1967f, 0, 0.011, 6.35);
  b.box(110, 0.022, 0.12, 0xa1967f, 0, 0.011, 10.45);
  for (let x = -54; x < 54; x += 3) b.box(1.4, 0.026, 0.14, 0xf7f0de, x, 0.013, 8.4);
  reserve(-60, 4.4, 60, 10.6);
  // paths stay clear of snow and leaves, so they are not seasonal
  scene.add(vmesh(b.build(), false, true));

  // keep scenery off the farmland, buildings and price tags
  for (const k in FIELDS) {
    const f = FIELDS[k];
    const w = f.cols * f.sp, d = (f.rows + 1) * f.sp;
    reserve(f.cx - w / 2 - 0.6, f.cz - d / 2 - f.sp - 0.6, f.cx + w / 2 + 0.6, f.cz + d / 2 + 0.6);
  }
  for (const k in PRODUCERS) {
    const p = PRODUCERS[k];
    if (p.model === 'pier') reserve(p.x - 1, p.z - 1.6, p.x + 10, p.z + 1.6);
    else reserve(p.x - p.area[0] - 0.6, p.z - p.area[1] - 0.6, p.x + p.area[0] + 0.6, p.z + p.area[1] + 0.6);
    reserve(p.tableX - 1.2, p.tableZ - 1.2, p.tableX + 1.2, p.tableZ + 1.8);
  }
  for (const d of UNLOCKS) {
    if (d.kind === 'decor') {
      const wide = d.wide || d.decor === 'pond' || d.decor === 'rink' || d.decor === 'lanterns';
      reserve(d.pad[0] - (wide ? 4.2 : 2.8), d.pad[1] - (wide ? 3.4 : 2.6), d.pad[0] + (wide ? 4.2 : 2.8), d.pad[1] + (wide ? 3.4 : 2.6));
    } else if (d.pad) reserve(d.pad[0] - 1.3, d.pad[1] - 1.3, d.pad[0] + 1.3, d.pad[1] + 1.3);
  }
  if (FARM.coop) reserve(12.5, -14, 20, -5.8);
  if (FARM.apiary) reserve(-18.2, -20.6, -11.9, -16.4);
  reserve(-13.2, -1.5, 11, 1.2); // stalls
  reserve(KENNEL.x - 1, KENNEL.z - 0.9, KENNEL.x + 1, KENNEL.z + 0.9);
  reserve(-2.2, -27, 2.2, -5.5); // stations
  reserve(-19, -9, -13.8, -3.2); // house
  reserve(COMPOST_POS.x - 1, COMPOST_POS.z - 1, COMPOST_POS.x + 1.8, COMPOST_POS.z + 1.4);
  reserve(13.5, 4.5, 17.5, 7.2); // truck dock
}
function MAT_GROUND() {
  return enhance(new THREE.MeshLambertMaterial({ vertexColors: true }), { season: true });
}

// Spread scenery around the farm: `place(b, x, z)` is called for spots outside the fence.
function ring(b, count, minD, place, sides = [0.3, 0.6, 0.88]) {
  const pts = [];
  const tryAt = (x, z) => {
    for (const p of pts) if ((p[0] - x) ** 2 + (p[1] - z) ** 2 < minD * minD) return false;
    pts.push([x, z]);
    return true;
  };
  for (let i = 0; i < count * 6 && pts.length < count; i++) {
    const side = Math.random();
    let x, z;
    if (side < sides[0]) {
      x = rand(-42, -23.6);
      z = rand(-50, 13);
    } else if (side < sides[1]) {
      x = rand(23.6, 42);
      z = rand(-50, 13);
    } else if (side < sides[2]) {
      x = rand(-42, 42);
      z = rand(-52, -33.6);
    } else {
      x = rand(-42, 42);
      z = rand(12, 25);
    }
    if (!tryAt(x, z)) continue;
    place(b, x, z, rand(0.85, 1.35));
  }
}

export function buildScenery(scene) {
  const biome = FARM.biome;
  const b = new Builder(); // static scenery
  const t = new Builder(); // trees and palms (they sway)
  const gl = new Builder(); // parts that glow (unlit), used on the planets
  const fenceCol = { meadow: 0xe59b63, coast: 0xf7f4ec, alpine: 0x8b5a3c, autumn: 0xc98a4b }[biome];
  const fence =
    biome === 'station' ? (x1, z1, x2, z2) => M3.spaceFence(b, x1, z1, x2, z2)
    : biome === 'lumina' ? (x1, z1, x2, z2) => M3.crystalFence(b, x1, z1, x2, z2, 0x8a6fd8, 0x9af0ff)
    : biome === 'bubble' ? (x1, z1, x2, z2) => M3.spaceFence(b, x1, z1, x2, z2, 0xf7d8e0, 0xff8aa8)
    : biome === 'crystal' ? (x1, z1, x2, z2) => M3.crystalFence(b, x1, z1, x2, z2, 0x22b8b0, 0xb48cf0)
    : (x1, z1, x2, z2) => M.fenceRun(b, x1, z1, x2, z2, fenceCol);
  fence(-22, -32, 22, -32);
  fence(-22, -32, -22, 4.3);
  if (biome !== 'coast') fence(22, -32, 22, -1.5);
  fence(-22, 4.3, -15, 4.3);
  G.colliders.push({ box: [-22.3, 4.05, -14.8, 4.55] });

  // farmhouse, with windows that light up at night
  G.winMat = new THREE.MeshBasicMaterial({ color: 0xcfe8f5 });
  const house = new THREE.Group();
  if (biome === 'meadow') {
    house.add(smesh(M.houseGeo(), true, true));
    house.add(new THREE.Mesh(M2.hollowWindows(), G.winMat));
  } else {
    const h = M2.farmhouse(biome);
    house.add(smesh(h.body, true, true));
    house.add(new THREE.Mesh(h.glass, G.winMat));
  }
  house.position.set(-16.5, 0, -6.5);
  scene.add(house);
  G.colliders.push({ box: [-18.8, -8.4, -14.2, -3.4] });
  b.box(0.08, 1.0, 0.08, M.C.woodDark, -13.6, 0.5, -3.9);
  b.box(0.3, 0.25, 0.45, 0x4f8fd8, -13.6, 1.1, -3.9);

  if (biome === 'meadow') meadow(b, t);
  else if (biome === 'coast') coast(b, t, scene);
  else if (biome === 'alpine') alpine(b, t);
  else if (biome === 'station') station(b, t);
  else if (biome === 'lumina') lumina(b, t, gl);
  else if (biome === 'bubble') bubble(b, t, gl, scene);
  else if (biome === 'crystal') crystal(b, t, gl);
  else autumn(b, t);
  if (gl.parts.length) scene.add(new THREE.Mesh(gl.build(), new THREE.MeshBasicMaterial({ vertexColors: true })));

  // lamp posts
  const glass = new Builder();
  const lamps = [[-11.6, -4.2], [11.6, -4.2], [1.5, -12.8], [-1.5, -20.8], [-12, 4.5], [12, 4.5], [1.5, -4.2]];
  for (const [x, z] of lamps) {
    M.lampGeo(b, x, z);
    M.lampGlassGeo(glass, x, z);
    G.colliders.push({ c: [x, z, 0.2] });
  }
  scene.add(smesh(b.build(), true, true));
  scene.add(tmesh(t.build(), true, true));
  G.lampMat = new THREE.MeshBasicMaterial({ color: 0xfff3c4 });
  scene.add(new THREE.Mesh(glass.build(), G.lampMat));
  G.lampPositions = lamps;
  const gc = document.createElement('canvas');
  gc.width = gc.height = 64;
  const gx = gc.getContext('2d');
  const grd = gx.createRadialGradient(32, 32, 0, 32, 32, 32);
  grd.addColorStop(0, 'rgba(255,240,190,1)');
  grd.addColorStop(0.35, 'rgba(255,220,140,0.45)');
  grd.addColorStop(1, 'rgba(255,210,120,0)');
  gx.fillStyle = grd;
  gx.fillRect(0, 0, 64, 64);
  const gtex = new THREE.CanvasTexture(gc);
  G.glowMat = new THREE.SpriteMaterial({ map: gtex, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: 0 });
  for (const [x, z] of lamps) {
    const sp = new THREE.Sprite(G.glowMat);
    sp.position.set(x, 2.37, z);
    sp.scale.set(2.2, 2.2, 1);
    scene.add(sp);
  }

  // compost bin
  const comp = smesh(M.compostGeo(), true, true);
  comp.position.set(COMPOST_POS.x, 0, COMPOST_POS.z);
  comp.rotation.y = 0.3;
  scene.add(comp);
  G.compostMesh = comp;
  G.colliders.push({ c: [COMPOST_POS.x, COMPOST_POS.z, 0.55] });
  // a little signpost with a leaf, so nobody mistakes the bin for a stall
  const sign = new Builder();
  sign.box(0.09, 1.3, 0.09, 0x8b5a3c, 0, 0.65, 0);
  sign.box(0.9, 0.5, 0.07, 0xd9b77e, 0, 1.3, 0.05);
  sign.box(0.96, 0.06, 0.09, 0x8b5a3c, 0, 1.56, 0.05);
  sign.ball(0.15, 0, 0x5dbb57, -0.05, 1.3, 0.1, 1.5, 0.8, 0.4, 0, 0, 0.6);
  sign.box(0.03, 0.26, 0.02, 0x3f8f33, -0.02, 1.3, 0.13, 0, 0, 0.9);
  const sp2 = smesh(sign.build(), true, false);
  sp2.position.set(COMPOST_POS.x + 1.0, 0, COMPOST_POS.z + 0.55);
  sp2.rotation.y = 0.25;
  scene.add(sp2);

  // butterflies (none in the snow or on the crystal desert)
  G.butterflies = [];
  const wingCols =
    biome === 'autumn' ? [0xffb347, 0xffffff, 0xe8662f, 0xf6c12d]
    : biome === 'lumina' ? [0x9af0ff, 0xf7c8f0, 0xfff0a0, 0xb48cf0]
    : biome === 'bubble' ? [0xffe0f0, 0x9ff0d0, 0xffffff, 0xff9ab8]
    : [0xffd23f, 0xffffff, 0xef8fae, 0x9fc6e8, 0xff9f43];
  for (let i = 0; i < (biome === 'alpine' || biome === 'crystal' ? 0 : 9); i++) {
    const grp = new THREE.Group();
    const c = pick(wingCols);
    const wg = M.butterflyWing(c);
    const l = vmesh(wg, false);
    const r = vmesh(wg, false);
    r.scale.x = -1;
    grp.add(l, r);
    grp.position.set(rand(-18, 18), rand(0.8, 1.6), rand(-28, 2));
    scene.add(grp);
    G.butterflies.push({ g: grp, l, r, t: rand(0, 10), tx: grp.position.x, tz: grp.position.z, sp: rand(0.8, 1.4) });
  }

  // fireflies (night)
  const ffGeo = new THREE.IcosahedronGeometry(0.06, 0);
  const ffCol = { alpine: 0xcfe8ff, lumina: 0x9af0ff, bubble: 0xffc0e0, crystal: 0xd8b0ff }[biome] || 0xfff59a;
  G.ffMat = new THREE.MeshBasicMaterial({ color: ffCol, transparent: true, opacity: 0 });
  G.fireflies = [];
  for (let i = 0; i < 26; i++) {
    const m = new THREE.Mesh(ffGeo, G.ffMat);
    m.position.set(rand(-20, 20), rand(0.4, 1.6), rand(-30, 4));
    scene.add(m);
    G.fireflies.push({ m, ox: m.position.x, oz: m.position.z, t: rand(0, 10) });
  }
}

function scatterInside(b, n, fn) {
  for (let i = 0; i < n; i++) {
    const x = rand(-21, 21), z = rand(-31, 4);
    if (free(x, z)) fn(b, x, z, Math.random());
  }
}
function cornerTrees(t, place) {
  for (const [x, z, s] of [[-19.5, -1.5, 1.1], [19.8, -3.5, 1.0], [-19.8, -18.5, 1.2], [19.8, -28.5, 1.1], [-10.5, -29.5, 1.0], [10.5, -29.8, 0.95]]) {
    if (!free(x, z, 0.2)) continue;
    place(t, x, z, s);
    G.colliders.push({ c: [x, z, 0.5] });
  }
}

function meadow(b, t) {
  ring(t, 170, 2.3, (bb, x, z, s) => (Math.random() < 0.55 ? M.pineGeo(bb, x, z, s) : M.roundTreeGeo(bb, x, z, s)));
  cornerTrees(t, M.roundTreeGeo);
  for (let i = 0; i < 40; i++) {
    const r = Math.random();
    const [x, z] = r < 0.33 ? [rand(-21, 21), -31.2] : r < 0.66 ? [-21.2, rand(-31, 3)] : [21.2, rand(-31, -2)];
    M.bushGeo(b, x, z, rand(0.7, 1.2));
  }
  scatterInside(b, 400, (bb, x, z, r) => {
    if (r < 0.12) M.tuftGeo(bb, x, z);
    else if (r < 0.62) M.flowerGeo(bb, x, z, pick([0xffffff, 0xf6cd45, 0xef8fae, 0x9b8bd4, 0xe76f51]));
    else if (r < 0.9) M.rockGeo(bb, x, z, rand(0.4, 0.8));
  });
  for (let i = 0; i < 160; i++) {
    const x = rand(-45, 45), z = rand(-46, 22);
    if (Math.abs(x) < 22 && z > -32 && z < 4.5) continue;
    if (z > 4 && z < 11) continue;
    if (Math.random() < 0.25) M.tuftGeo(b, x, z);
    else M.flowerGeo(b, x, z, pick([0xffffff, 0xf6cd45, 0xef8fae]));
  }
}

function coast(b, t, scene) {
  // the sea fills everything east of the beach
  scene.add(seaSurface({ shore: 23.4, x0: 21.5, x1: 130, z0: -95, z1: 4.0 }));
  scene.add(seaSurface({ shore: 12.0, axis: 'z', x0: -130, x1: 130, z0: 10.9, z1: 70 }));
  // the road crosses the water on a stone causeway
  b.box(110, 0.012, 7.8, 0xbfb6a4, 77, 0.006, 7.9);
  for (const z of [4.1, 11.7]) {
    b.box(110, 0.32, 0.4, 0xa99f8c, 77.5, 0.16, z);
    for (let x = 24; x < 70; x += 4) b.box(0.5, 0.55, 0.5, 0x968c7a, x, 0.27, z);
  }
  ring(t, 110, 3.0, (bb, x, z, s) => {
    if (x > 22) return;
    if (Math.random() < 0.7) M2.palmGeo(bb, x, z, s);
    else M.roundTreeGeo(bb, x, z, s * 0.9);
  }, [0.5, 0.5, 1.01]);
  for (const [x, z, s] of [[-19.5, -1.5, 1.1], [-19.8, -18.5, 1.2], [-10.5, -29.5, 1.0], [10.5, -29.8, 0.95], [19.6, -2.8, 1.0], [20.2, -17.2, 1.15], [19.8, -23.5, 0.9]]) {
    if (!free(x, z, 0.2)) continue;
    M2.palmGeo(t, x, z, s);
    G.colliders.push({ c: [x, z, 0.35] });
  }
  for (let i = 0; i < 30; i++) {
    const r = Math.random();
    const [x, z] = r < 0.5 ? [rand(-21, 15), -31.2] : [-21.2, rand(-31, 3)];
    M.bushGeo(b, x, z, rand(0.6, 1.0));
  }
  scatterInside(b, 380, (bb, x, z, r) => {
    if (x > 17) {
      if (r < 0.35) M2.shellGeo(bb, x, z);
      else if (r < 0.45) M.rockGeo(bb, x, z, rand(0.3, 0.6));
      return;
    }
    if (r < 0.15) M.tuftGeo(bb, x, z);
    else if (r < 0.5) M.flowerGeo(bb, x, z, pick([0xffffff, 0xf6cd45, 0x5fa8d3, 0xef8fae]));
    else if (r < 0.7) M.rockGeo(bb, x, z, rand(0.4, 0.7));
  });
  for (let i = 0; i < 26; i++) M.rockGeo(b, rand(22.5, 26), rand(-40, 4), rand(0.5, 1.3));
  for (let i = 0; i < 70; i++) M2.shellGeo(b, rand(17, 23), rand(-34, 4));
  // a low sea wall of boulders along the south side of the road
  for (let x = -40; x < 22; x += rand(0.9, 1.6)) M.rockGeo(b, x, rand(11.0, 11.5), rand(0.55, 0.95));
  for (let i = 0; i < 14; i++) M.rockGeo(b, rand(-30, 22), rand(13, 17), rand(0.6, 1.3));
}

function alpine(b, t) {
  ring(t, 190, 2.2, (bb, x, z, s) => M2.snowPineGeo(bb, x, z, s));
  cornerTrees(t, M2.snowPineGeo);
  // mountains on the skyline
  for (let i = 0; i < 8; i++) M2.mountainGeo(b, -56 + i * 16 + rand(-4, 4), rand(-50, -42), rand(1.5, 2.2));
  for (let i = 0; i < 3; i++) {
    M2.mountainGeo(b, rand(-52, -40), -32 + i * 14 + rand(-3, 3), rand(1.1, 1.5));
    M2.mountainGeo(b, rand(40, 52), -32 + i * 14 + rand(-3, 3), rand(1.1, 1.5));
  }
  scatterInside(b, 260, (bb, x, z, r) => {
    if (r < 0.25) M2.snowBankGeo(bb, x, z, rand(0.6, 1.1));
    else if (r < 0.45) M.rockGeo(bb, x, z, rand(0.4, 0.8));
    else if (r < 0.52) M.bushGeo(bb, x, z, rand(0.5, 0.8));
  });
  for (let i = 0; i < 120; i++) {
    const x = rand(-45, 45), z = rand(-46, 22);
    if (Math.abs(x) < 22 && z > -32 && z < 4.5) continue;
    if (z > 4 && z < 11) continue;
    if (Math.random() < 0.6) M2.snowBankGeo(b, x, z, rand(0.8, 1.6));
    else M.rockGeo(b, x, z, rand(0.6, 1.2));
  }
}

function autumn(b, t) {
  ring(t, 180, 2.3, (bb, x, z, s) => (Math.random() < 0.25 ? M.pineGeo(bb, x, z, s, 0x3f8a55, 0x2f6f45) : M2.autumnTreeGeo(bb, x, z, s)));
  cornerTrees(t, M2.autumnTreeGeo);
  for (let i = 0; i < 40; i++) {
    const r = Math.random();
    const [x, z] = r < 0.33 ? [rand(-21, 21), -31.2] : r < 0.66 ? [-21.2, rand(-31, 3)] : [21.2, rand(-31, -2)];
    M2.leafPileGeo(b, x, z, rand(0.8, 1.3));
  }
  scatterInside(b, 380, (bb, x, z, r) => {
    if (r < 0.3) M2.leafPileGeo(bb, x, z, rand(0.5, 0.9));
    else if (r < 0.45) M.flowerGeo(bb, x, z, pick([0xf6c12d, 0xe8662f, 0xffffff]));
    else if (r < 0.6) M.rockGeo(bb, x, z, rand(0.4, 0.7));
    else if (r < 0.64) {
      bb.cyl(0.04, 0.05, 0.14, 5, 0xf3e6cf, x, 0.07, z);
      bb.sphere(0.12, 7, 4, 0xc9563a, x, 0.15, z, 1, 0.55, 1);
    }
  });
  for (let i = 0; i < 160; i++) {
    const x = rand(-45, 45), z = rand(-46, 22);
    if (Math.abs(x) < 22 && z > -32 && z < 4.5) continue;
    if (z > 4 && z < 11) continue;
    M2.leafPileGeo(b, x, z, rand(0.6, 1.2));
  }
}

// ---------- Starfield Station: a launch site out on the high plains ----------
function station(b, t) {
  ring(t, 140, 2.4, (bb, x, z, s) => (Math.random() < 0.45 ? M.pineGeo(bb, x, z, s) : M.roundTreeGeo(bb, x, z, s)));
  cornerTrees(t, M.roundTreeGeo);
  for (let i = 0; i < 7; i++) M3.mesaGeo(b, -60 + i * 20 + rand(-4, 4), rand(-54, -46), rand(1.0, 1.5));
  ring(b, 22, 6, (bb, x, z, s) => {
    const r = Math.random();
    if (r < 0.4) M3.solarArrayGeo(bb, x, z, s);
    else if (r < 0.7) M3.miniDishGeo(bb, x, z, s * 1.4);
    else M3.fuelTankGeo(bb, x, z, s);
  }, [0.35, 0.7, 1.01]);
  for (let i = 0; i < 36; i++) {
    const r = Math.random();
    const [x, z] = r < 0.33 ? [rand(-21, 21), -31.2] : r < 0.66 ? [-21.2, rand(-31, 3)] : [21.2, rand(-31, -2)];
    M.bushGeo(b, x, z, rand(0.7, 1.1));
  }
  scatterInside(b, 360, (bb, x, z, r) => {
    if (r < 0.15) M.tuftGeo(bb, x, z);
    else if (r < 0.55) M.flowerGeo(bb, x, z, pick([0xffffff, 0xf6cd45, 0x9fc6e8, 0x9b8bd4]));
    else if (r < 0.8) M.rockGeo(bb, x, z, rand(0.4, 0.8));
  });
  outskirts(b, 140, (bb, x, z) => (Math.random() < 0.4 ? M.tuftGeo(bb, x, z) : M.flowerGeo(bb, x, z, pick([0xffffff, 0xf6cd45]))));
}

// ---------- Planet Lumina: lantern trees and giant glowing mushrooms ----------
function lumina(b, t, gl) {
  ring(t, 150, 2.4, (bb, x, z, s) => (Math.random() < 0.55 ? M3.lanternTreeGeo(bb, gl, x, z, s) : M3.giantShroomGeo(b, gl, x, z, s)));
  cornerTrees(t, (tt, x, z, s) => M3.lanternTreeGeo(tt, gl, x, z, s));
  for (let i = 0; i < 9; i++) M3.crystalSpireGeo(b, -56 + i * 14 + rand(-3, 3), rand(-52, -44), rand(2.6, 4.2));
  for (let i = 0; i < 40; i++) {
    const r = Math.random();
    const [x, z] = r < 0.33 ? [rand(-21, 21), -31.2] : r < 0.66 ? [-21.2, rand(-31, 3)] : [21.2, rand(-31, -2)];
    M3.alienTuftGeo(b, x, z);
  }
  scatterInside(b, 420, (bb, x, z, r) => {
    if (r < 0.25) M3.alienTuftGeo(bb, x, z);
    else if (r < 0.55) M3.glowFlowerGeo(gl, x, z);
    else if (r < 0.65) bb.gem(rand(0.1, 0.2), pick([0x9af0ff, 0xb48cf0, 0xf7c8f0]), x, 0.15, z, 0.6, 2, 0.6, rand(0, 3));
    else if (r < 0.75) M.rockGeo(bb, x, z, rand(0.3, 0.6));
  });
  outskirts(b, 170, (bb, x, z) => (Math.random() < 0.5 ? M3.alienTuftGeo(bb, x, z) : M3.glowFlowerGeo(gl, x, z)));
}

// ---------- Planet Bubblon: coral trees, kelp towers and lagoons ----------
function bubble(b, t, gl, scene) {
  ring(t, 130, 2.6, (bb, x, z, s) => {
    const r = Math.random();
    if (r < 0.45) M3.coralTreeGeo(bb, x, z, s);
    else if (r < 0.8) M3.kelpTowerGeo(bb, x, z, s);
    else M3.bubbleClusterGeo(gl, x, z, s);
  });
  cornerTrees(t, M3.coralTreeGeo);
  for (const [x, z, r] of [[-33, -12, 5], [34, -22, 6], [-31, 17, 4], [31, 16, 5], [2, -45, 7], [-26, -44, 5]]) {
    const w = waterSurface(r, 0.04, 1.3, 32);
    w.position.x = x;
    w.position.z = z;
    scene.add(w);
    for (let k = 0; k < 18; k++) {
      const a = (k / 18) * Math.PI * 2;
      M.rockGeo(b, x + Math.cos(a) * r * 1.33, z + Math.sin(a) * r * 1.03, rand(0.4, 0.7));
    }
  }
  for (let i = 0; i < 26; i++) M3.bubbleClusterGeo(gl, rand(-40, 40), rand(-50, -36), rand(1.5, 2.5));
  scatterInside(b, 360, (bb, x, z, r) => {
    if (r < 0.3) M2.shellGeo(bb, x, z);
    else if (r < 0.45) M3.alienTuftGeo(bb, x, z, [0x3fd0a0, 0x2fb08a, 0x7ad8c0]);
    else if (r < 0.55) M.flowerGeo(bb, x, z, pick([0xffffff, 0xff8aa8, 0xffe0f0]));
    else if (r < 0.65) M.rockGeo(bb, x, z, rand(0.3, 0.6));
  });
  outskirts(b, 160, (bb, x, z) => (Math.random() < 0.5 ? M2.shellGeo(bb, x, z) : M3.alienTuftGeo(bb, x, z, [0x3fd0a0, 0x2fb08a, 0xff9ab8])));
}

// ---------- Planet Crystara: crystal spires, mesas and cacti ----------
function crystal(b, t, gl) {
  ring(b, 90, 3.0, (bb, x, z, s) => (Math.random() < 0.6 ? M3.crystalSpireGeo(bb, x, z, s * 1.4) : M.rockGeo(bb, x, z, s * 1.2)));
  ring(t, 60, 3.0, (bb, x, z, s) => M3.cactusGeo(bb, x, z, s * 1.2));
  cornerTrees(t, M3.cactusGeo);
  for (let i = 0; i < 7; i++) M3.mesaGeo(b, -60 + i * 20 + rand(-4, 4), rand(-56, -46), rand(1.0, 1.6), [0xd8c8a8, 0xc8b898, 0xe8d8b8]);
  for (let i = 0; i < 8; i++) M3.crystalSpireGeo(b, -50 + i * 14 + rand(-3, 3), rand(-44, -38), rand(2.4, 3.6));
  scatterInside(b, 360, (bb, x, z, r) => {
    if (r < 0.2) bb.gem(rand(0.1, 0.22), pick([0x22b8b0, 0xb48cf0, 0x6fe0e8, 0xf08ad0]), x, 0.15, z, 0.6, 2.2, 0.6, rand(0, 3));
    else if (r < 0.45) M.rockGeo(bb, x, z, rand(0.3, 0.7));
    else if (r < 0.6) M3.alienTuftGeo(bb, x, z, [0x6fb8a0, 0x8fc8b0, 0x7ab0c8]);
    else if (r < 0.64) M3.glowFlowerGeo(gl, x, z);
  });
  outskirts(b, 140, (bb, x, z) => (Math.random() < 0.5 ? M.rockGeo(bb, x, z, rand(0.4, 0.9)) : bb.gem(rand(0.15, 0.3), pick([0x22b8b0, 0xb48cf0]), x, 0.2, z, 0.6, 2.4, 0.6, rand(0, 3))));
}

// Small things on the open ground around the farm (not inside it, not on the road).
function outskirts(b, n, fn) {
  for (let i = 0; i < n; i++) {
    const x = rand(-45, 45), z = rand(-46, 22);
    if (Math.abs(x) < 22 && z > -32 && z < 4.5) continue;
    if (z > 4 && z < 11) continue;
    fn(b, x, z);
  }
}

// ---------- Day / night ----------
const KEYS = [
  { t: 0.0, sky: 0xbfe8ff, sun: 0xfff1d6, si: 2.7, hi: 1.15, hs: 0xffffff, hg: 0x8fbf6a },
  { t: 0.5, sky: 0xbfe8ff, sun: 0xfff1d6, si: 2.7, hi: 1.15, hs: 0xffffff, hg: 0x8fbf6a },
  { t: 0.62, sky: 0xffd9a8, sun: 0xffc786, si: 2.5, hi: 1.05, hs: 0xffe8cc, hg: 0x9fbf6a },
  { t: 0.71, sky: 0xb4a9dc, sun: 0xffb39a, si: 1.7, hi: 1.05, hs: 0xe0d6ff, hg: 0x86a07c },
  { t: 0.79, sky: 0x7484c4, sun: 0xb9c8ff, si: 1.35, hi: 1.05, hs: 0xc8d2ff, hg: 0x6f8f80 },
  { t: 0.88, sky: 0x7484c4, sun: 0xb9c8ff, si: 1.35, hi: 1.05, hs: 0xc8d2ff, hg: 0x6f8f80 },
  { t: 0.95, sky: 0xf8cdb8, sun: 0xffd2a8, si: 2.2, hi: 1.05, hs: 0xffeedd, hg: 0x8fbf6a },
  { t: 1.0, sky: 0xbfe8ff, sun: 0xfff1d6, si: 2.7, hi: 1.15, hs: 0xffffff, hg: 0x8fbf6a },
];
// Each biome tints the daylight a little: [sky, ground bounce, sun].
const BIOME_TINT = {
  meadow: null,
  coast: [0xa9e2ff, 0xb8cf8a, 0xfff4dc],
  alpine: [0xc9def2, 0x93a8b4, 0xfff4ea],
  autumn: [0xf4dcc0, 0xb8a060, 0xffe2b8],
  station: [0xc8d4f4, 0xa8b890, 0xfff0e0],
  lumina: [0xc4b0f4, 0x8a7ab8, 0xffe4f4],
  bubble: [0xffd4e4, 0xe8a8b8, 0xfff0e4],
  crystal: [0xa8e8e0, 0x98c8b8, 0xfff0d0],
};
const ca = new THREE.Color(), cb = new THREE.Color(), tc = new THREE.Color();
function mixHex(a, b, t, out) {
  ca.set(a);
  cb.set(b);
  return out.copy(ca).lerp(cb, t);
}
export const DAY_LEN = 420;
const WIN_DAY = new THREE.Color(0xcfe8f5), WIN_NIGHT = new THREE.Color(0xffd27a);

export function updateSky(dt) {
  G.dayT = (G.dayT + dt / DAY_LEN) % 1;
  const t = G.dayT;
  let i = 0;
  while (i < KEYS.length - 2 && KEYS[i + 1].t <= t) i++;
  const a = KEYS[i], b = KEYS[i + 1];
  const k = clamp((t - a.t) / (b.t - a.t || 1), 0, 1);
  const s = k * k * (3 - 2 * k);
  mixHex(a.sky, b.sky, s, G.scene.background);
  mixHex(a.sun, b.sun, s, G.sun.color);
  mixHex(a.hg, b.hg, s, G.hemi.groundColor);
  // biome tint, strongest at midday
  const tint = BIOME_TINT[FARM.biome];
  const day = t < 0.6 ? 1 : t < 0.7 ? 1 - (t - 0.6) / 0.1 : t > 0.95 ? (t - 0.95) / 0.05 : 0;
  if (tint) {
    G.scene.background.lerp(tc.set(tint[0]), 0.85 * day);
    G.hemi.groundColor.lerp(tc.set(tint[1]), 0.7 * day);
    G.sun.color.lerp(tc.set(tint[2]), 0.6 * day);
  }
  if (G.seasonSky) G.scene.background.lerp(G.seasonSky, 0.35 * day);
  G.scene.fog.color.copy(G.scene.background);
  G.sun.intensity = lerp(a.si, b.si, s) * (FARM.biome === 'alpine' ? 0.88 : FARM.biome === 'lumina' ? 0.9 : 1);
  G.hemi.intensity = lerp(a.hi, b.hi, s) * (G.rainK ? 1 - G.rainK * 0.12 : 1);
  mixHex(a.hs, b.hs, s, G.hemi.color);
  // night factor for lamps/fireflies/windows
  const night = t > 0.68 && t < 0.95 ? Math.min(1, Math.min((t - 0.68) / 0.06, (0.95 - t) / 0.05)) : 0;
  G.night = night;
  G.lampMat.color.setRGB(1, 0.95, 0.75).multiplyScalar(0.75 + night * 0.6);
  if (G.winMat) G.winMat.color.copy(WIN_DAY).lerp(WIN_NIGHT, Math.min(1, night * 1.2 + (t > 0.6 && t < 0.68 ? (t - 0.6) / 0.08 * 0.4 : 0)));
  G.ffMat.opacity = night * 0.9;
  G.glowMat.opacity = night * 0.85;
  if (G.onSky) G.onSky(t, night);
}

export function updateCamera(dt, follow, instant = false) {
  const cam = G.camera;
  const aspect = cam.aspect;
  const tan = Math.tan(THREE.MathUtils.degToRad(cam.fov / 2));
  const dh = 8.4 / tan;
  const dw = 5.4 / (tan * aspect);
  const dist = clamp(Math.max(dh, dw), 18, 33) * G.camZoom;
  const pitch = THREE.MathUtils.degToRad(50);
  const lx = instant ? 1 : 1 - Math.exp(-6 * dt);
  G.camTarget.x += (follow.x - G.camTarget.x) * lx;
  G.camTarget.z += (follow.z - 0.8 - G.camTarget.z) * lx;
  G.camTarget.x = clamp(G.camTarget.x, BOUNDS.minX + 3, BOUNDS.maxX - 3);
  G.camTarget.z = clamp(G.camTarget.z, BOUNDS.minZ + 2, BOUNDS.maxZ - 4);
  cam.position.set(G.camTarget.x, Math.sin(pitch) * dist, G.camTarget.z + Math.cos(pitch) * dist);
  cam.lookAt(G.camTarget.x, 0, G.camTarget.z);
  // keep the shadow frustum around what we see
  const sun = G.sun;
  sun.target.position.set(G.camTarget.x, 0, G.camTarget.z - 4);
  sun.position.set(G.camTarget.x + 12, 30, G.camTarget.z + 4);
  const ext = clamp(dist * 0.62, 16, 30);
  const sc = sun.shadow.camera;
  if (Math.abs(sc.right - ext) > 0.5) {
    sc.left = -ext;
    sc.right = ext;
    sc.top = ext;
    sc.bottom = -ext;
    sc.updateProjectionMatrix();
  }
}

export function updateAmbient(dt) {
  const t = G.time;
  for (const b of G.butterflies) {
    b.t += dt;
    const p = b.g.position;
    const dx = b.tx - p.x, dz = b.tz - p.z;
    const d = Math.hypot(dx, dz);
    if (d < 0.5) {
      b.tx = clamp(p.x + rand(-6, 6), -20, 20);
      b.tz = clamp(p.z + rand(-6, 6), -30, 3);
    } else {
      p.x += (dx / d) * b.sp * dt;
      p.z += (dz / d) * b.sp * dt;
      b.g.rotation.y = Math.atan2(dx, dz) - Math.PI / 2;
    }
    p.y = 1.1 + Math.sin(b.t * 2.3) * 0.35;
    const f = Math.sin(b.t * 22) * 0.9;
    b.l.rotation.z = f;
    b.r.rotation.z = -f;
    b.g.visible = G.night < 0.6;
  }
  if (G.night > 0.01) {
    for (const f of G.fireflies) {
      f.t += dt;
      f.m.position.set(f.ox + Math.sin(f.t * 0.7) * 1.2, 0.8 + Math.sin(f.t * 1.3) * 0.4, f.oz + Math.cos(f.t * 0.5) * 1.2);
    }
  }
}

// Push a circle (x,z,r) out of all static colliders
export function collide(p, r) {
  for (const c of G.colliders) {
    if (c.off) continue;
    if (c.c) {
      const dx = p.x - c.c[0], dz = p.z - c.c[1];
      const rr = c.c[2] + r;
      const d2 = dx * dx + dz * dz;
      if (d2 < rr * rr) {
        const d = Math.sqrt(d2) || 0.001;
        p.x = c.c[0] + (dx / d) * rr;
        p.z = c.c[1] + (dz / d) * rr;
      }
    } else if (c.box) {
      const [x1, z1, x2, z2] = c.box;
      const cx = clamp(p.x, x1, x2), cz = clamp(p.z, z1, z2);
      const dx = p.x - cx, dz = p.z - cz;
      const d2 = dx * dx + dz * dz;
      if (d2 < r * r) {
        if (d2 > 1e-6) {
          const d = Math.sqrt(d2);
          p.x = cx + (dx / d) * r;
          p.z = cz + (dz / d) * r;
        } else {
          // inside the box: push out the shortest way
          const l = p.x - x1, rr = x2 - p.x, t = p.z - z1, bb = z2 - p.z;
          const m = Math.min(l, rr, t, bb);
          if (m === l) p.x = x1 - r;
          else if (m === rr) p.x = x2 + r;
          else if (m === t) p.z = z1 - r;
          else p.z = z2 + r;
        }
      }
    }
  }
  p.x = clamp(p.x, BOUNDS.minX, BOUNDS.maxX);
  p.z = clamp(p.z, BOUNDS.minZ, BOUNDS.maxZ);
}
