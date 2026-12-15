// Boot: renderer, icons, world, game loop and title screen.
import * as THREE from 'three';
import { G } from './state.js';
import { createRenderer, createScene, buildTerrain, buildScenery, updateCamera, free } from './world.js';
import { enhance, buildGrass, buildBirds, U } from './nature.js';
import { FX } from './fx.js';
import { Sound } from './audio.js';
import { UI } from './ui.js';
import { Game, loadSave } from './game.js';
import * as M from './models.js';
import { Builder, vmesh, fmt } from './util.js';
import { PRODUCTS, UNLOCKS } from './data.js';

const $ = (id) => document.getElementById(id);

function iconBuilders() {
  const basket = new Builder();
  basket.cyl(0.42, 0.32, 0.42, 10, 0xc98a4b, 0, 0.21, 0);
  basket.torus(0.42, 0.05, 5, 14, 0xa66a3e, 0, 0.42, 0, Math.PI / 2, 0, 0);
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
  return { basket, boot, sprout, tag, crate };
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
  const bill = new THREE.Mesh(M.billGeo(), M.MAT.vc);
  bill.rotation.set(0.3, 0.5, 0.2);
  add('bill', bill, 0, 0.9, 1.0);
  const tree = vmesh(M.appleTree());
  tree.add(vmesh(M.appleFruit()));
  add('appletree', tree, -0.5, 0.35, 0.95);
  add('farmhand', M.buildCharacter({ hat: 'cap', hatColor: 0x5aa469, shirt: 0x5aa469, pants: 0x6b705c, backpack: true }).group, 0.5, 0.25, 0.95);
  add('chef', M.buildCharacter({ hat: 'chef', apron: true, shirt: 0xf4f1ea, pants: 0x4a4e69 }).group, 0.5, 0.25, 0.95);
  add('kitchen', vmesh(M.kitchenGeo()), -0.5, 0.55, 0.95);
  add('oven', vmesh(M.ovenGeo()), -0.5, 0.45, 0.95);
  add('press', vmesh(M.pressGeo()), -0.5, 0.4, 0.95);
  add('truck', vmesh(M.truckGeo()), -2.3, 0.4, 1.0);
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
  add('up_cap', vmesh(ib.basket.build()), -0.5, 0.6, 0.95);
  add('up_speed', vmesh(ib.boot.build()), -1.2, 0.35, 0.95);
  add('up_grow', vmesh(ib.sprout.build()), -0.5, 0.4, 0.95);
  add('up_price', vmesh(ib.tag.build()), -0.5, 0.6, 0.95);
  add('up_shelf', vmesh(ib.crate.build()), -0.5, 0.6, 0.95);
  add('up_helper', M.buildCharacter({ hat: 'cap', hatColor: 0xe9c46a, shirt: 0xe9c46a, pants: 0x6b705c }).group, 0.4, 0.2, 0.95);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  U.uCloud.value = cloud;
}

function resize() {
  const w = window.innerWidth, h = window.innerHeight;
  G.renderer.setSize(w, h, false);
  G.camera.aspect = w / h;
  G.camera.updateProjectionMatrix();
}

function hasWebGL() {
  try {
    const c = document.createElement('canvas');
    return !!(c.getContext('webgl2') || c.getContext('webgl'));
  } catch (e) {
    return false;
  }
}

async function start(hot) {
  if (!hasWebGL()) {
    $('loading').textContent = 'Clover Hollow needs 3D graphics (WebGL), which this browser has turned off. Try another browser, or switch on hardware acceleration.';
    return;
  }
  try {
    const canvas = $('c');
    G.renderer = createRenderer(canvas);
    createScene();
    try {
      await Promise.race([
        Promise.all([document.fonts.load('600 24px Fredoka'), document.fonts.load('700 24px Fredoka')]),
        new Promise((r) => setTimeout(r, 1800)),
      ]);
    } catch (e) {}
    G.S = loadSave(hot && hot.save);
    G.audio = new Sound();
    G.audio.sfxOn = G.S.settings.sfx;
    G.audio.musicOn = G.S.settings.music;
    renderIcons(G.renderer);
    $('cashIcon').src = G.iconURL.bill;
    $('btnUpIcon').src = G.iconURL.up_cap;
    $('luckIcon').src = G.iconURL.clover;
    G.fx = new FX(G.scene);
    G.ui = new UI();
    G.game = new Game();
    G.dayT = 0.08;
    enhance(M.MAT.vc);
    buildTerrain(G.scene);
    buildScenery(G.scene);
    buildGrass(G.scene, (x, z) => free(x, z, 0.25), UNLOCKS.filter((d) => d.pad).map((d) => [d.pad[0], d.pad[1], 1.35]));
    buildBirds(G.scene);
    G.game.build();
    resize();
    window.addEventListener('resize', resize);
    setupTitle();
    if (window.claude && window.claude.hot && window.claude.hot.snapshot) {
      window.claude.hot.snapshot(() => ({ save: G.game.serialize() }));
    }
    setupLifecycle();
    let last = performance.now();
    const frame = (now) => {
      const dt = Math.min(0.05, Math.max(0, (now - last) / 1000));
      last = now;
      G.time += dt;
      G.dt = dt;
      G.game.update(dt);
      if (G.audio.ctx) G.audio.update();
      G.ui.update(dt);
      G.renderer.render(G.scene, G.camera);
      requestAnimationFrame(frame);
    };
    requestAnimationFrame(frame);
    G.ready = true;
    window.__farm = G;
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
    if (!G.started) return;
    if (G.audio.ctx) G.audio.ctx.resume().catch(() => {});
    const away = G.game.offlineEarnings();
    if (away > 0) {
      G.game.earn(away, G.player.pos.clone().setY(2.4), 'big');
      G.ui.toast(`Your helpers earned ${fmt(away)} while you were away`, 'good');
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
      return false;
    },
  };
}

function setupTitle() {
  const S = G.S;
  const offline = S.seen ? G.game.offlineEarnings() : 0;
  if (S.seen) {
    $('tagline').textContent = 'Welcome back to your valley';
    $('btnPlay').textContent = offline > 0 ? 'Collect and play' : 'Back to the farm';
  }
  if (offline > 0) {
    $('away').innerHTML = `Your helpers kept busy while you were away.<b><img src="${G.iconURL.bill}" alt="">${fmt(offline)}</b>`;
    $('away').hidden = false;
  }
  $('loading').hidden = true;
  $('btnPlay').hidden = false;
  $('btnPlay').addEventListener('click', () => {
    G.audio.init();
    G.audio.setMusic(S.settings.music);
    G.audio.setSfx(S.settings.sfx);
    G.audio.click();
    $('title').classList.add('gone');
    setTimeout(() => ($('title').hidden = true), 600);
    G.started = true;
    document.body.classList.remove('intro');
    if (S.quest.i === 0 && (S.stats.harvested || 0) === 0) {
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
    if (offline > 0) {
      setTimeout(() => G.game.earn(offline, G.player.pos.clone().setY(2.4), 'big'), 400);
    }
    G.game.save();
  });
}

const hot = window.claude && window.claude.hot;
if (hot && hot.ready) hot.ready(start);
else start((hot && hot.data) || {});
