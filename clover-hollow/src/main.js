// Boot: renderer, icons, loading and switching farms, the game loop and the title screen.
import * as THREE from 'three';
import { G } from './state.js';
import { createRenderer, createScene, buildTerrain, buildScenery, updateCamera, free, resetReserved } from './world.js';
import { enhance, buildGrass, buildBirds, buildWeather, updateWeather, U } from './nature.js';
import { FX } from './fx.js';
import { Sound } from './audio.js';
import { UI } from './ui.js';
import { Game } from './game.js';
import { MapView } from './mapview.js';
import * as M from './models.js';
import * as M2 from './models2.js';
import * as M3 from './models3.js';
import * as M4 from './models4.js';
import { CURIOS, BOOSTS } from './data4.js';
import { OUTFITS, COATS } from './shopdata.js';
import * as STORE from './store.js';
import { refreshBonus, addBoost } from './bonus.js';
import * as BONUS from './bonus.js';
import * as TASKS from './tasks.js';
import * as TRIPS from './trips.js';
import * as LEGACY from './legacy.js';
import * as DATA4 from './data4.js';
import { Builder, vmesh, fmt, MAT } from './util.js';
import { PRODUCTS, UNLOCKS, FARM, useFarm, FARM_DEFS, rocketBuilt } from './data.js';
import * as NET from './network.js';

const $ = (id) => document.getElementById(id);
const PI = Math.PI;

function iconBuilders() {
  const basket = new Builder();
  basket.cyl(0.42, 0.32, 0.42, 10, 0xc98a4b, 0, 0.21, 0);
  basket.torus(0.42, 0.05, 5, 14, 0xa66a3e, 0, 0.42, 0, PI / 2, 0, 0);
  basket.torus(0.36, 0.035, 5, 14, 0xa66a3e, 0, 0.42, 0, 0, 0, 0);
  basket.ball(0.15, 1, 0xe2453c, -0.12, 0.48, 0.05);
  basket.ball(0.14, 1, 0xf6cd45, 0.14, 0.47, -0.04);
  basket.cone(0.08, 0.3, 6, 0xf07f2c, 0.02, 0.52, 0.12, 1.1, 0, 0.4);
  const boot = new Builder();
  boot.box(0.34, 0.1, 0.62, 0x5b4033, 0, 0.05, 0.08);
  boot.box(0.3, 0.55, 0.32, 0x8b5a3c, 0, 0.37, -0.05);
  boot.box(0.3, 0.22, 0.4, 0x8b5a3c, 0, 0.2, 0.15);
  boot.box(0.32, 0.08, 0.34, 0xe2453c, 0, 0.62, -0.05);
  const sprout = new Builder();
  sprout.cyl(0.32, 0.24, 0.42, 10, 0xd0734f, 0, 0.21, 0);
  sprout.cyl(0.34, 0.34, 0.08, 10, 0xb9603f, 0, 0.42, 0);
  sprout.cyl(0.3, 0.3, 0.03, 10, 0x7f5335, 0, 0.44, 0);
  sprout.cyl(0.025, 0.025, 0.4, 4, 0x4fae4a, 0, 0.62, 0);
  sprout.ball(0.13, 0, 0x5dbb57, 0.12, 0.8, 0, 1.4, 0.5, 0.9);
  sprout.ball(0.13, 0, 0x6dc45e, -0.12, 0.74, 0, 1.4, 0.5, 0.9);
  const tag = new Builder();
  for (let i = 0; i < 4; i++) tag.cyl(0.3, 0.3, 0.08, 14, i % 2 ? 0xf6cd45 : 0xe9b93a, 0.02 * i, 0.04 + i * 0.085, 0);
  tag.cyl(0.2, 0.2, 0.01, 14, 0xffe58a, 0.06, 0.36, 0);
  const crate = new Builder();
  crate.box(0.8, 0.5, 0.6, 0xd38c57, 0, 0.25, 0);
  for (const y of [0.12, 0.38]) crate.box(0.82, 0.08, 0.62, 0xa66a3e, 0, y, 0);
  for (let i = 0; i < 3; i++) crate.ball(0.12, 1, [0xe2453c, 0xf6cd45, 0xf07f2c][i], -0.22 + i * 0.22, 0.58, 0);

  const heart = new Builder();
  heart.box(0.5, 0.5, 0.26, 0xef5b6c, 0, 0.42, 0, 0, 0, PI / 4);
  heart.ball(0.255, 1, 0xef5b6c, -0.177, 0.6, 0, 1, 1, 0.52);
  heart.ball(0.255, 1, 0xef5b6c, 0.177, 0.6, 0, 1, 1, 0.52);
  heart.ball(0.07, 0, 0xffc4cc, -0.2, 0.72, 0.12);
  const star = new Builder();
  star.cyl(0.24, 0.24, 0.2, 10, 0xf6c12d, 0, 0.5, 0, PI / 2, 0, 0);
  for (let i = 0; i < 5; i++) {
    const a = PI / 2 + (i * 2 * PI) / 5;
    star.cone(0.17, 0.44, 4, 0xffd23f, Math.cos(a) * 0.36, 0.5 + Math.sin(a) * 0.36, 0, 0, 0, a - PI / 2);
  }
  const moon = new Builder();
  for (let i = -4; i <= 4; i++) {
    const a = i * 0.33;
    moon.ball(0.19 * (1 - Math.abs(i) / 6.5), 1, 0xf6e27a, 0.12 - Math.cos(a) * 0.36, 0.5 + Math.sin(a) * 0.4, 0);
  }
  for (const [x, y, s] of [[0.32, 0.8, 0.07], [0.42, 0.42, 0.05], [0.22, 0.2, 0.04]]) moon.ball(s, 0, 0xfff7c4, x, y, 0);
  const scroll = new Builder();
  scroll.box(0.62, 0.72, 0.03, 0xf6ead0, 0, 0.5, 0);
  for (const y of [0.14, 0.86]) scroll.cyl(0.07, 0.07, 0.74, 8, 0xd9b77e, 0, y, 0, 0, 0, PI / 2);
  for (let i = 0; i < 4; i++) scroll.box(0.4 - (i % 2) * 0.1, 0.035, 0.035, 0xb8a07a, -0.02, 0.68 - i * 0.12, 0.02);
  scroll.cyl(0.1, 0.1, 0.04, 10, 0xe2453c, 0.18, 0.26, 0.03, PI / 2, 0, 0);
  const drop = new Builder();
  drop.ball(0.3, 1, 0x4fa8e8, 0, 0.4, 0);
  drop.cone(0.29, 0.46, 12, 0x4fa8e8, 0, 0.63, 0);
  drop.ball(0.07, 0, 0xd6f0ff, -0.12, 0.5, 0.2);
  const gear = new Builder();
  gear.cyl(0.36, 0.36, 0.16, 14, 0x9aa3ad, 0, 0.5, 0, PI / 2, 0, 0);
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * 2 * PI;
    gear.box(0.16, 0.16, 0.16, 0x8a939d, Math.cos(a) * 0.4, 0.5 + Math.sin(a) * 0.4, 0, 0, 0, a);
  }
  gear.cyl(0.12, 0.12, 0.18, 10, 0x5c636b, 0, 0.5, 0, PI / 2, 0, 0);
  const seeds = new Builder();
  seeds.box(0.5, 0.66, 0.08, 0xf2dfb2, 0, 0.42, 0);
  seeds.box(0.52, 0.14, 0.09, 0x58b947, 0, 0.68, 0);
  seeds.box(0.36, 0.3, 0.09, 0xffffff, 0, 0.38, 0);
  seeds.cyl(0.02, 0.02, 0.16, 4, 0x4fae4a, 0, 0.36, 0.06);
  seeds.ball(0.07, 0, 0x5dbb57, 0.05, 0.45, 0.06, 1.4, 0.6, 0.6);
  seeds.ball(0.07, 0, 0x6dc45e, -0.05, 0.42, 0.06, 1.4, 0.6, 0.6);
  for (const [x, y] of [[-0.32, 0.12], [0.34, 0.1], [0.28, 0.2]]) seeds.ball(0.06, 0, 0xb8864a, x, y, 0.12, 1, 1.4, 1);
  const map = new Builder();
  const panel = [0x8fd16a, 0x7cc25b, 0x8fd16a];
  for (let i = 0; i < 3; i++) map.box(0.34, 0.03, 0.8, panel[i], -0.34 + i * 0.34, 0.08 + (i % 2) * 0.05, 0, 0, 0, i % 2 ? -0.28 : 0.28);
  map.box(0.12, 0.035, 0.5, 0x5fa8d3, 0.02, 0.15, 0.05, 0, 0.5, 0.0);
  map.cyl(0.02, 0.02, 0.3, 4, 0x8a6a50, 0.18, 0.28, -0.12);
  map.ball(0.09, 1, 0xe2453c, 0.18, 0.45, -0.12);
  const book = new Builder();
  book.box(0.66, 0.14, 0.86, 0x3f8f33, 0, 0.12, 0);
  book.box(0.6, 0.12, 0.8, 0xfffaf0, 0.03, 0.14, 0);
  book.box(0.66, 0.03, 0.86, 0x58b947, 0, 0.215, 0);
  book.ball(0.11, 1, 0xffd23f, 0.05, 0.26, 0.05, 1, 0.3, 1);
  return { basket, boot, sprout, tag, crate, heart, star, moon, scroll, drop, gear, seeds, map, book };
}

function renderIcons(renderer) {
  const cloud = U.uCloud.value;
  U.uCloud.value = 0;
  renderer.setPixelRatio(1);
  renderer.setSize(128, 128, false);
  const add = (key, obj, yaw, pitch, fill) => {
    const cv = M.renderIcon(renderer, obj, 128, yaw, pitch, fill);
    G.icons[key] = cv;
    G.iconURL[key] = cv.toDataURL();
  };
  for (const t in PRODUCTS) add(t, M.itemMesh(t), -0.6, 0.55, 0.95);
  const bill = new THREE.Mesh(M.billGeo(), MAT.vc);
  bill.rotation.set(0.3, 0.5, 0.2);
  add('bill', bill, 0, 0.9, 1.0);
  const tree = vmesh(M.appleTree());
  tree.add(vmesh(M.appleFruit()));
  add('appletree', tree, -0.5, 0.35, 0.95);
  for (const t of ['lemon', 'chestnut', 'bubblefruit', 'sunpear']) {
    const ft = vmesh(M2.fruitTreeGeo(t));
    ft.add(vmesh(M2.fruitGeo(t)));
    add(t + 'tree', ft, -0.5, 0.35, 0.95);
  }
  add('farmhand', M.buildCharacter({ hat: 'cap', hatColor: 0x5aa469, shirt: 0x5aa469, pants: 0x6b705c, backpack: true }).group, 0.5, 0.25, 0.95);
  add('sunhand', M.buildCharacter({ hat: 'sun', shirt: 0xe8455a, pants: 0x6b705c, backpack: true }).group, 0.5, 0.25, 0.95);
  add('chef', M.buildCharacter({ hat: 'chef', apron: true, shirt: 0xf4f1ea, pants: 0x4a4e69 }).group, 0.5, 0.25, 0.95);
  add('astronaut', M.buildCharacter({ hat: 'astro', hatColor: 0x6c6cf0, shirt: 0xf3f4f8, pants: 0xdfe3ec, backpack: true }).group, 0.5, 0.25, 0.95);
  add('alien', M.buildCharacter({ alien: 0, skin: M.ALIEN_SKINS[0], shirt: 0xf08ad0, pants: 0x3a3f6a, overalls: true }).group, 0.5, 0.2, 0.95);
  add('alienchef', M.buildCharacter({ alien: 3, hat: 'chef', apron: true, skin: M.ALIEN_SKINS[2], shirt: 0xf4f1ea, pants: 0x4a4e69 }).group, 0.5, 0.25, 0.95);
  add('kitchen', vmesh(M.kitchenGeo()), -0.5, 0.55, 0.95);
  add('oven', vmesh(M.ovenGeo()), -0.5, 0.45, 0.95);
  add('press', vmesh(M.pressGeo()), -0.5, 0.4, 0.95);
  const convIds = ['kettle', 'stand', 'smoker', 'stewpot', 'loom', 'vat', 'gpress', 'roaster', 'griddle', 'soda', 'dryer', 'bakery', 'jampot', 'starloom', 'sorbet', 'noodlebar', 'teabar', 'parfaitbar', 'candypress', 'still', 'cutter'];
  for (const id of convIds) add(id, vmesh(M2.convGeo(id)), -0.5, 0.45, 0.95);
  const models = ['pier', 'sheep', 'cows', 'logs', 'maple', 'henDome', 'starHive', 'fluffles', 'grotto', 'jellies', 'puffers', 'rollers', 'moths'];
  for (const model of models) {
    const g = vmesh(M2.producerGeo(model));
    const an = M2.PROD_ANIMALS[model];
    if (an) {
      const lift = { fly: 1.3, float: 0.8, bob: 0.3 }[an[4]] || 0;
      for (let i = 0; i < 2; i++) {
        const a = vmesh(M2.ANIMAL_GEOS[an[0]]());
        a.position.set(i ? 0.9 : -0.8, lift, i ? 0.5 : -0.2);
        a.rotation.y = i ? -0.6 : 0.7;
        if (an[0] !== 'sheep' && an[0] !== 'cow') a.scale.setScalar(1.6);
        g.add(a);
      }
    }
    const water = M3.PROD_WATER[model];
    if (water) {
      const w = new THREE.Mesh(new THREE.CircleGeometry(water[0], 24).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0x7fd0ea }));
      w.scale.x = water[2];
      w.position.set(water[3], water[1], water[4]);
      g.add(w);
    }
    if (model === 'pier') {
      const boat = vmesh(M2.boatGeo(0xe8455a, false));
      boat.position.set(6, 0, 1.8);
      g.add(boat);
    }
    add('p_' + model, g, -0.5, model === 'pier' ? 0.7 : 0.5, 0.95);
  }
  add('truck', vmesh(M.truckGeo()), -2.3, 0.4, 1.0);
  add('hovertruck', vmesh(M3.hoverTruckGeo()), -2.3, 0.4, 1.0);
  add('chicken', vmesh(M.chickenGeo()), 0.7, 0.3, 0.95);
  add('register', vmesh(M.registerGeo()), -0.4, 0.45, 0.95);
  add('flowers', vmesh(M.flowersDecorGeo()), -0.4, 0.6, 0.95);
  add('fountain', vmesh(M.fountainGeo()), -0.4, 0.6, 0.95);
  add('pond', vmesh(M.pondGeo()), -0.4, 0.8, 0.95);
  const wm = vmesh(M.windmillGeo());
  const bl = vmesh(M.bladesGeo());
  bl.position.set(0, 4.7, 1.4);
  wm.add(bl);
  add('windmill', wm, -0.4, 0.3, 0.95);
  const yellow = new THREE.MeshBasicMaterial({ color: 0xffe9a8 });
  for (const kind of ['umbrellas', 'lighthouse', 'snowman', 'rink', 'cabin', 'scarecrow', 'lanterns', 'gazebo']) {
    const g = vmesh(M2.decorGeo(kind));
    if (kind === 'lanterns') g.add(new THREE.Mesh(M2.lanternGlassGeo(), yellow));
    if (kind === 'cabin') g.add(new THREE.Mesh(M2.cabinWindows(), yellow));
    add(kind, g, -0.4, kind === 'rink' ? 0.8 : 0.45, 0.95);
  }
  // decorations of the space farms
  for (const kind of ['dish', 'biodome', 'rocket', 'moonflowers', 'glowpond', 'moongate', 'bubbler', 'shellstage', 'coralarch', 'crystalgarden', 'ringfountain', 'observatory']) {
    const g = vmesh(M2.decorGeo(kind));
    if (kind === 'dish') {
      const h = vmesh(M3.dishHeadGeo());
      h.position.y = 2.05;
      g.add(h);
    }
    if (kind === 'rocket') g.add(vmesh(M3.rocketParts()));
    if (kind === 'ringfountain') {
      const r = vmesh(M3.floatRingGeo());
      r.position.y = 2.6;
      g.add(r);
    }
    add(kind, g, -0.4, kind === 'glowpond' || kind === 'shellstage' ? 0.75 : 0.4, 0.95);
  }
  const rk = vmesh(M3.rocketParts());
  rk.rotation.z = -0.5;
  add('rocketship', rk, -0.3, 0.2, 1.0);
  const boat = vmesh(M2.boatGeo());
  const sail = vmesh(M2.sailGeo());
  sail.position.set(0, 0.5, 0);
  boat.add(sail);
  add('boat', boat, -0.9, 0.35, 0.95);
  const clover = vmesh(M.cloverGeo());
  clover.rotation.x = 0.9;
  add('clover', clover, 0, 0.2, 1.0);
  add('dog', M.buildDog().group, 0.7, 0.3, 0.95);
  const hives = new THREE.Group();
  for (const [x, z] of [[-0.55, 0], [0.55, 0.15]]) {
    const h = vmesh(M.hiveGeo());
    h.position.set(x, 0, z);
    hives.add(h);
  }
  add('hive', hives, -0.4, 0.4, 0.95);
  const ib = iconBuilders();
  add('basket', vmesh(ib.basket.build()), -0.5, 0.6, 0.95);
  add('boot', vmesh(ib.boot.build()), -1.2, 0.35, 0.95);
  add('sprout', vmesh(ib.sprout.build()), -0.5, 0.4, 0.95);
  add('tag', vmesh(ib.tag.build()), -0.5, 0.6, 0.95);
  add('crate', vmesh(ib.crate.build()), -0.5, 0.6, 0.95);
  add('hat', M.buildCharacter({ hat: 'cap', hatColor: 0xe9c46a, shirt: 0xe9c46a, pants: 0x6b705c }).group, 0.4, 0.2, 0.95);
  add('gear', vmesh(ib.gear.build()), -0.3, 0.15, 0.95);
  add('heart', vmesh(ib.heart.build()), -0.3, 0.15, 0.95);
  add('goldstar', vmesh(ib.star.build()), -0.3, 0.15, 0.95);
  add('moon', vmesh(ib.moon.build()), -0.2, 0.1, 0.95);
  add('scroll', vmesh(ib.scroll.build()), -0.3, 0.15, 0.95);
  add('drop', vmesh(ib.drop.build()), -0.3, 0.25, 0.95);
  add('seeds', vmesh(ib.seeds.build()), -0.35, 0.2, 0.95);
  add('map', vmesh(ib.map.build()), -0.3, 0.75, 0.95);
  add('trophy', vmesh(M3.trophyGeo()), -0.3, 0.2, 0.95);
  add('planet', vmesh(M3.planetIconGeo()), -0.3, 0.35, 0.95);
  add('book', vmesh(ib.book.build()), -0.5, 0.7, 0.95);
  // 4.0: curios, boosters and the new HUD pictures
  for (const id in CURIOS) add('c_' + id, vmesh(M4.curioGeo(id)), -0.35, 0.3, 0.95);
  for (const b of BOOSTS) add(b.icon, vmesh(M4.boostGeo(b.icon)), -0.4, 0.3, 0.95);
  for (const id of M4.MISC_ICONS) add(id, vmesh(M4.miscGeo(id)), -0.4, id === 'museum' || id === 'chest' ? 0.4 : 0.25, 0.95);
  // 4.1: outfits and dog coats for the shop's wardrobe
  for (const id in OUTFITS) add('o_' + id, M.buildCharacter({ backpack: true, skin: M.SKINS[1], hair: M.HAIRS[1], hatColor: 0x58b947, ...OUTFITS[id].look }).group, 0.5, 0.25, 0.95);
  for (const id in COATS) add('d_' + id, M.buildDog(COATS[id]).group, 0.7, 0.3, 0.95);
  G.iconURL.up_cap = G.iconURL.basket;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  U.uCloud.value = cloud;
}

function resize() {
  const w = window.innerWidth, h = window.innerHeight;
  G.renderer.setSize(w, h, false);
  G.camera.aspect = w / h;
  G.camera.updateProjectionMatrix();
  if (G.map) G.map.resize(w, h);
}

function hasWebGL() {
  try {
    const c = document.createElement('canvas');
    return !!(c.getContext('webgl2') || c.getContext('webgl'));
  } catch (e) {
    return false;
  }
}

// ---------- building and tearing down a farm ----------
const KEEP = new Set([MAT.vc, MAT.scene, MAT.tree]);
function disposeScene(scene) {
  const mats = new Set();
  scene.traverse((o) => {
    if (o.geometry) o.geometry.dispose();
    if (o.material) for (const m of Array.isArray(o.material) ? o.material : [o.material]) if (!KEEP.has(m)) mats.add(m);
    if (o.isInstancedMesh) o.dispose();
  });
  for (const m of mats) {
    if (m.map) m.map.dispose();
    m.dispose();
  }
}

function resetWorldState() {
  Object.assign(G, {
    colliders: [],
    fields: {},
    shelves: {},
    convs: {},
    pads: {},
    helpers: [],
    customers: [],
    decor: {},
    prods: {},
    wild: {},
    coop: null,
    apiary: null,
    truck: null,
    dog: null,
    cashier: null,
    popping: [],
    cash: null,
    player: null,
    clovers: null,
    digs: null,
    rainbowK: 0,
    rainbowLeft: 0,
    seasonSky: null,
  });
}

/** Builds the world for farm `id` (the current scene, if any, is torn down first). */
function buildFarm(id) {
  if (G.scene) disposeScene(G.scene);
  resetWorldState();
  useFarm(id);
  G.S.farm = id;
  G.F = NET.farmRec(id);
  createScene();
  resetReserved();
  G.fx = new FX(G.scene);
  G.game = new Game();
  buildTerrain(G.scene);
  buildScenery(G.scene);
  buildGrass(G.scene, (x, z) => free(x, z, 0.25), UNLOCKS.filter((d) => d.pad).map((d) => [d.pad[0], d.pad[1], 1.35]), FARM.biome);
  buildBirds(G.scene);
  buildWeather(G.scene);
  G.game.build();
  updateWeather(0, FARM.biome, NET.season().i, true);
  resize();
  mapButton();
}
// On another planet the map button opens the star map.
function mapButton() {
  if (!G.iconURL || !FARM) return;
  $('mapIcon').src = FARM.space ? G.iconURL.planet : G.iconURL.map;
  $('btnMap').querySelector('em').textContent = FARM.space ? 'Stars' : 'Valley';
}

/** Travel: saves this farm, builds the next one and hands over its savings at the register. */
export function travelTo(id) {
  if (G.travelling || !NET.owned(id)) return;
  G.travelling = true;
  G.game.save();
  const fade = $('fade');
  // a rocket flight when the trip leaves or reaches another planet
  const flight = !!(FARM_DEFS[id].space || FARM_DEFS[G.S.farm].space);
  fade.classList.toggle('space', flight);
  $('fadeText').textContent = flight ? `Flying to ${FARM_DEFS[id].name}…` : `Off to ${FARM_DEFS[id].name}…`;
  $('fadeIcon').src = (flight ? G.iconURL.rocketship : G.iconURL[FARM_DEFS[id].start.shelf]) || '';
  fade.hidden = false;
  fade.classList.remove('out');
  void fade.offsetWidth;
  fade.classList.add('on');
  if (flight) G.audio.launch();
  else G.audio.travel();
  setTimeout(() => {
    NET.settle(id);
    const prev = G.S.farm;
    G.ui.clearWorldLabels();
    if (G.map) G.map.close(true);
    G.started = false;
    NET.settle(prev);
    buildFarm(id);
    NET.freshenRequests();
    G.started = true;
    const bank = Math.round(G.F.bank || 0);
    G.F.bank = 0;
    G.F.t = Date.now();
    G.game.save();
    G.ui.arrive(FARM.name, FARM.tagline);
    fade.classList.remove('on');
    fade.classList.add('out');
    setTimeout(() => {
      fade.hidden = true;
      G.travelling = false;
    }, 600);
    if (bank > 0) {
      setTimeout(() => {
        G.cash.add(bank, new THREE.Vector3(0, 2.4, -1.7));
        G.ui.toast(`${FARM.name} saved ${fmt(bank)} for you · pick it up at the register`, 'good');
      }, 900);
    }
  }, flight ? 1100 : 520);
}

async function start(hot) {
  if (!hasWebGL()) {
    $('loading').textContent = 'Clover Hollow needs 3D graphics (WebGL), which this browser has turned off. Try another browser, or switch on hardware acceleration.';
    return;
  }
  try {
    const canvas = $('c');
    G.renderer = createRenderer(canvas);
    G.camera = new THREE.PerspectiveCamera(42, 1, 0.5, 220);
    try {
      await Promise.race([
        Promise.all([document.fonts.load('600 24px Fredoka'), document.fonts.load('700 24px Fredoka')]),
        new Promise((r) => setTimeout(r, 1800)),
      ]);
    } catch (e) {}
    G.S = NET.loadSave(hot && hot.save);
    STORE.initStore();
    refreshBonus();
    G.audio = new Sound();
    G.audio.sfxOn = G.S.settings.sfx;
    G.audio.musicOn = G.S.settings.music;
    renderIcons(G.renderer);
    $('cashIcon').src = G.iconURL.bill;
    $('btnUpIcon').src = G.iconURL.basket;
    $('luckIcon').src = G.iconURL.clover;
    mapButton();
    $('bookIcon').src = G.iconURL.seeds;
    $('tasksIcon').src = G.iconURL.clipboard;
    $('boostIcon').src = G.iconURL.b_grow;
    $('tripsIcon').src = G.iconURL.balloon;
    $('shopIcon').src = G.iconURL.gift;
    enhance(MAT.vc);
    enhance(MAT.scene, { season: true });
    enhance(MAT.tree, { season: true, sway: true });
    G.ui = new UI();
    G.dayT = 0.08;
    NET.ensureRequests();
    buildFarm(G.S.farm);
    G.map = new MapView(G.renderer);
    G.travel = travelTo;
    window.addEventListener('resize', resize);
    setupTitle();
    if (window.claude && window.claude.hot && window.claude.hot.snapshot) {
      window.claude.hot.snapshot(() => ({ save: G.game.serialize() }));
    }
    setupLifecycle();
    STORE.connectStore();
    let last = performance.now();
    const frame = (now) => {
      const dt = Math.min(0.05, Math.max(0, (now - last) / 1000));
      last = now;
      G.time += dt;
      G.dt = dt;
      if (G.map.open) {
        G.map.update(dt);
        if (G.audio.ctx) G.audio.update();
        G.renderer.render(G.map.scene, G.map.camera);
      } else {
        G.game.update(dt);
        if (G.audio.ctx) G.audio.update();
        G.ui.update(dt);
        G.renderer.render(G.scene, G.camera);
      }
      requestAnimationFrame(frame);
    };
    requestAnimationFrame(frame);
    G.ready = true;
    window.__farm = G;
    window.__net = Object.assign({ FARM_DEFS, rocketBuilt }, NET);
    window.__v4 = { BONUS, TASKS, TRIPS, LEGACY, DATA4 };
  } catch (err) {
    console.error(err);
    $('loading').textContent = 'Sorry, the farm could not start on this device. Reloading the page may help.';
  }
}

// Pause and resume, shared by the browser tab and the Android app wrapper
// (which calls window.cloverApp from its activity lifecycle and back button).
function setupLifecycle() {
  let paused = false;
  const pause = () => {
    if (paused) return;
    paused = true;
    G.game.save();
    const ctx = G.audio.ctx;
    if (ctx && ctx.state === 'running') ctx.suspend().catch(() => {});
  };
  const resume = () => {
    if (!paused) return;
    paused = false;
    // a video covering the game is not time away; the store wakes the sound when it ends
    if (G.adShowing || !G.started) return;
    if (G.audio.ctx) G.audio.ctx.resume().catch(() => {});
    const away = G.game.offlineEarnings();
    if (away > 0) {
      G.game.earn(away, G.player.pos.clone().setY(2.4), 'big');
      G.ui.toast(`Your helpers earned ${fmt(away)} while you were away`, 'good');
      G.ui.adOffer('away', `Double the ${fmt(away)} your helpers saved`, () => G.game.earn(away, G.player.pos.clone().setY(2.4), 'big'));
    }
    G.game.save();
  };
  document.addEventListener('visibilitychange', () => (document.hidden ? pause() : resume()));
  window.addEventListener('pagehide', () => G.game.save());
  window.cloverApp = {
    pause,
    resume,
    // Returns true when the game used the back press (closing a window).
    back() {
      if (G.ui.modalOpen) {
        G.ui.closeModal();
        return true;
      }
      if (G.map && G.map.open) {
        G.map.close();
        return true;
      }
      return false;
    },
  };
}

function setupTitle() {
  const S = G.S;
  const offline = S.seen ? G.game.offlineEarnings() : 0;
  NET.settleAll();
  if (S.seen) {
    $('tagline').textContent = S.farm === 'hollow' ? 'Welcome back to your valley' : `Welcome back to ${FARM.name}`;
    $('btnPlay').textContent = offline > 0 ? 'Collect and play' : 'Back to the farm';
  }
  if (offline > 0) {
    $('away').innerHTML = `Your helpers kept busy while you were away.<b><img src="${G.iconURL.bill}" alt="">${fmt(offline)}</b>`;
    $('away').hidden = false;
  }
  if (!NET.canSave()) $('noSave').hidden = false;
  if (STORE.storeOn()) $('credits').textContent = 'Headphones on for gentle music · videos only when you choose';
  $('loading').hidden = true;
  $('btnPlay').hidden = false;
  // With savings waiting, a video (or the Farmer's pass) doubles them.
  G.titleAds = () => {
    const b = $('btnPlay2');
    b.hidden = !(offline > 0 && !G.started && STORE.canOffer('away'));
    if (!b.hidden) b.innerHTML = `${STORE.hasPass() ? `<img src="${G.iconURL.pass}" alt="">` : '<svg class="play" viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="9.5" fill="rgba(255,255,255,.28)"/><path d="M8 5.6v8.8l7-4.4z" fill="#fff"/></svg>'}Collect ×2${STORE.hasPass() ? ' with your pass' : ' with a video'}`;
  };
  G.titleAds();
  $('btnPlay2').addEventListener('click', () => {
    G.audio.init();
    STORE.rewarded('away', () => play(2));
  });
  $('btnPlay').addEventListener('click', () => play(1));
  const play = (mult) => {
    if (G.started) return;
    G.titleAds = null;
    $('btnPlay2').hidden = true;
    const wasSeen = S.seen;
    G.audio.init();
    G.audio.setMusic(S.settings.music);
    G.audio.setSfx(S.settings.sfx);
    G.audio.click();
    $('title').classList.add('gone');
    setTimeout(() => ($('title').hidden = true), 600);
    G.started = true;
    document.body.classList.remove('intro');
    G.ui.refreshHud();
    if (S.farm === 'hollow' && G.F.quest.i === 0 && (S.stats.harvested || 0) === 0) {
      $('hint').hidden = false;
      const keyHint = matchMedia('(pointer: fine)').matches;
      if (keyHint) $('hint').querySelector('span').textContent = 'Drag or use WASD / arrow keys to walk';
      const start = G.player.pos.clone();
      const iv = setInterval(() => {
        if (G.player.pos.distanceTo(start) > 2.5) {
          $('hint').classList.add('off');
          clearInterval(iv);
          setTimeout(() => ($('hint').hidden = true), 600);
        }
      }, 200);
    }
    S.seen = true;
    if (!wasSeen) S.seen4 = true;
    if (offline > 0) {
      setTimeout(() => G.game.earn(offline * mult, G.player.pos.clone().setY(2.4), 'big'), 400);
    }
    if (S.harvestNote) {
      const note = S.harvestNote;
      delete S.harvestNote;
      setTimeout(() => G.ui.openHarvestNote(note), 900);
    } else if (S.migrated) {
      delete S.migrated;
      setTimeout(() => G.ui.openWelcome2(), 900);
    } else if (!S.seen4 && wasSeen) {
      // a farmer from before 4.0: show what is new, with a few boosters to try
      for (const b of ['grow', 'crowd', 'price']) addBoost(b);
      setTimeout(() => G.ui.openWelcome4(3), 900);
    } else if (!S.seen3 && NET.owned('grove')) {
      setTimeout(() => G.ui.openWelcome3(), 900);
    } else if (S.level >= 3) {
      const gift = NET.claimDaily();
      if (gift) setTimeout(() => G.ui.openDaily(gift), 900);
    }
    G.game.save();
  };
}

const hot = window.claude && window.claude.hot;
if (hot && hot.ready) hot.ready(start);
else start((hot && hot.data) || {});
