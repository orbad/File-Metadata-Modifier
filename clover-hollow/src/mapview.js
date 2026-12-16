// The valley map: a little 3D diorama of every farm, with pins to travel, buy farms and collect savings.
import * as THREE from 'three';
import { G } from './state.js';
import { Builder, vmesh, rand, pick, fmt, clamp } from './util.js';
import * as M from './models.js';
import * as M2 from './models2.js';
import * as M3 from './models3.js';
import { FARM_DEFS, FARM_ORDER, VALLEY, PLANETS, PRODUCTS, rocketBuilt } from './data.js';
import * as NET from './network.js';
import { waterSurface, U } from './nature.js';

const $ = (id) => document.getElementById(id);
const PI = Math.PI;
const R = 7.5;
const TOP = 1.2;
const SPOTS = {
  hollow: { x: -7, z: 21, top: 0x8fd16a, side: 0x7a6a4a, crops: [[0x5dbb57, 0xf07f2c], [0x4fae4a, 0xe2453c]] },
  bay: { x: 7, z: 10.5, top: 0xa8d98a, side: 0xd9c48a, crops: [[0x3f9a48, 0xe8455a], [0x4fae4a, 0x3f8a3c]] },
  ridge: { x: -7, z: 0, top: 0xeef3f8, side: 0x8a92a0, crops: [[0x6f9a6a, 0xc9a26a], [0x2f6f45, 0x4a5fb8]] },
  grove: { x: 7, z: -10.5, top: 0xc8b85e, side: 0x8a6a45, crops: [[0x5e8a3a, 0x7b3f8f], [0x4f8a3a, 0xf6c12d]] },
  station: { x: -7, z: -21, top: 0xb8cf8a, side: 0x9aa0b0, crops: [[0x4f9a5a, 0xe8456a], [0x6aa84a, 0xf0a030]] },
};
const TOWN = { x: -13.5, z: 10.5 };
// The star map: the sun in the middle, home (Earth) and the three farm planets on their orbits.
// Each planet sits at an angle that spreads the worlds up the screen on a phone (ap) or across it
// when wide (aw), and only sways a little around it, so pins never wander off screen.
const DEG = Math.PI / 180;
const ORBITS = {
  earth: { r: 10, size: 2.4, ph: 0.7, kind: 'earth', ap: 78 * DEG, aw: 196 * DEG },
  lumina: { r: 15.5, size: 2.6, ph: 2.5, kind: 'lumina', ap: -112 * DEG, aw: -22 * DEG },
  bubble: { r: 21, size: 2.2, ph: 4.2, kind: 'bubble', ap: 114 * DEG, aw: 158 * DEG },
  crystal: { r: 26.5, size: 2.1, ph: 5.7, kind: 'crystal', ap: -70 * DEG, aw: 12 * DEG },
};
const S_PITCH = 52 * DEG, V_PITCH = 56 * DEG;
const isPlanet = (id) => PLANETS.includes(id);
export const isSpace = (id) => !!(FARM_DEFS[id] && FARM_DEFS[id].space);

// soft round glow texture for the sun, nebulae and stars
function glowTex(stops) {
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const x = c.getContext('2d');
  const g = x.createRadialGradient(64, 64, 0, 64, 64, 64);
  for (const [o, col] of stops) g.addColorStop(o, col);
  x.fillStyle = g;
  x.fillRect(0, 0, 128, 128);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

export class MapView {
  constructor(renderer) {
    this.renderer = renderer;
    this.open = false;
    this.sel = null;
    this.t = 0;
    this.mode = 'valley';
    const scene = (this.vScene = new THREE.Scene());
    scene.background = new THREE.Color(0xa9e0f7);
    scene.fog = new THREE.Fog(0xa9e0f7, 120, 260);
    this.vCam = new THREE.PerspectiveCamera(36, 1, 1, 500);
    this.sCam = new THREE.PerspectiveCamera(36, 1, 1, 800);
    scene.add(new THREE.HemisphereLight(0xffffff, 0x8fb4c4, 1.25));
    const sun = new THREE.DirectionalLight(0xfff1d6, 2.5);
    sun.position.set(22, 45, 28);
    sun.castShadow = true;
    sun.shadow.mapSize.set(1024, 1024);
    Object.assign(sun.shadow.camera, { left: -34, right: 34, top: 34, bottom: -34, near: 1, far: 120 });
    sun.shadow.bias = -0.0005;
    scene.add(sun);
    this.build();
    this.buildSpace();
    this.bindUI();
    this.resize(window.innerWidth, window.innerHeight);
  }

  get scene() {
    return this.mode === 'space' ? this.sScene : this.vScene;
  }
  get camera() {
    return this.mode === 'space' ? this.sCam : this.vCam;
  }
  get ids() {
    return this.mode === 'space' ? PLANETS : VALLEY;
  }

  // ---------- the valley diorama ----------
  build() {
    const scene = this.vScene;
    const sea = waterSurface(140, 0.05, 1, 48);
    scene.add(sea);
    // a pale shallow ring around the islands
    const sh = new Builder();
    for (const id of VALLEY) sh.cyl(R + 2.6, R + 2.6, 0.04, 9, 0x8fd8e8, SPOTS[id].x, 0.06, SPOTS[id].z);
    sh.cyl(6, 6, 0.04, 9, 0x8fd8e8, TOWN.x, 0.06, TOWN.z);
    scene.add(vmesh(sh.build(), false, true));

    const b = new Builder();
    this.vGlow = new Builder();
    this.spin = [];
    this.bob = [];
    for (const id of VALLEY) {
      const s = SPOTS[id];
      b.cyl(R, R + 0.9, TOP, 7, s.side, s.x, TOP / 2, s.z, 0, 0.3, 0);
      b.cyl(R + 0.05, R + 0.05, 0.12, 7, s.top, s.x, TOP, s.z, 0, 0.3, 0);
      // two little crop patches
      s.crops.forEach(([leaf, fruit], i) => {
        const fx = s.x + (i ? 1.6 : -1.6), fz = s.z + 2.6;
        b.box(2.4, 0.08, 1.9, 0x9a6a45, fx, TOP + 0.08, fz);
        for (let r = 0; r < 3; r++)
          for (let c = 0; c < 4; c++) {
            const x = fx - 0.85 + c * 0.57, z = fz - 0.6 + r * 0.6;
            b.ball(0.2, 0, leaf, x, TOP + 0.24, z, 1, 0.8, 1);
            b.ball(0.09, 0, fruit, x + 0.08, TOP + 0.36, z + 0.05);
          }
      });
      this.landmarks(id, b, s);
    }
    // market town in the middle of the valley
    b.cyl(4.2, 4.8, TOP, 7, 0x8a8478, TOWN.x, TOP / 2, TOWN.z);
    b.cyl(4.25, 4.25, 0.12, 7, 0xd9cfb8, TOWN.x, TOP, TOWN.z);
    const roofs = [0xe2453c, 0x4f8fd8, 0xf6a531, 0x58b947, 0x9b8bd4];
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * PI * 2 + 0.4;
      const x = TOWN.x + Math.cos(a) * 2.6, z = TOWN.z + Math.sin(a) * 2.6;
      b.box(1.1, 0.9, 1.0, pick([0xfff3dc, 0xf2e4c4, 0xe9d6b4]), x, TOP + 0.5, z, 0, -a, 0);
      b.cone(0.95, 0.75, 4, roofs[i % roofs.length], x, TOP + 1.32, z, 0, -a + PI / 4, 0);
    }
    b.box(0.9, 2.6, 0.9, 0xf2e4c4, TOWN.x, TOP + 1.3, TOWN.z);
    b.cone(0.85, 1.1, 4, 0xa9533b, TOWN.x, TOP + 3.15, TOWN.z, 0, PI / 4, 0);
    b.cyl(0.32, 0.32, 0.05, 12, 0xffffff, TOWN.x, TOP + 2.1, TOWN.z + 0.47, PI / 2, 0, 0);
    // the road that winds between the farms, with little bridges over the water
    const path = VALLEY.map((id) => SPOTS[id]);
    for (let i = 0; i < path.length - 1; i++) this.road(b, path[i], path[i + 1]);
    this.road(b, TOWN, { x: (SPOTS.bay.x + SPOTS.ridge.x) / 2, z: (SPOTS.bay.z + SPOTS.ridge.z) / 2 }, true);
    const island = vmesh(b.build(), true, true);
    scene.add(island);
    const glow = this.vGlow.build();
    if (glow.attributes.position.count) scene.add(new THREE.Mesh(glow, new THREE.MeshBasicMaterial({ vertexColors: true })));

    // clouds hide farms you have not bought yet
    this.clouds = {};
    for (const id of VALLEY) {
      const s = SPOTS[id];
      const g = new THREE.Group();
      const cb = new Builder();
      for (let i = 0; i < 9; i++) {
        const a = (i / 9) * PI * 2;
        const r = i % 2 ? 4.2 : 2.4;
        cb.ball(rand(1.8, 2.6), 1, i % 3 ? 0xffffff : 0xf1f5fa, Math.cos(a) * r, rand(-0.3, 0.6), Math.sin(a) * r, 1.3, 0.8, 1.2);
      }
      cb.ball(3, 1, 0xffffff, 0, 0.8, 0, 1.3, 0.85, 1.3);
      const m = vmesh(cb.build(), true, false);
      g.add(m);
      g.position.set(s.x, TOP + 2.6, s.z);
      scene.add(g);
      this.clouds[id] = { g, k: 1, ph: rand(0, 6) };
    }
  }

  road(b, a, c, short = false) {
    const len = Math.hypot(c.x - a.x, c.z - a.z);
    const ang = Math.atan2(c.z - a.z, c.x - a.x);
    const mx = (a.x + c.x) / 2, mz = (a.z + c.z) / 2;
    b.box(len, 0.1, 1.0, 0xead2a0, mx, TOP + 0.1, mz, 0, -ang, 0);
    // bridge rails and posts where it crosses the water
    const gapC = short ? 0.55 : 0.5;
    const gx = a.x + (c.x - a.x) * gapC, gz = a.z + (c.z - a.z) * gapC;
    b.box(3.2, 0.14, 1.2, 0xb8804a, gx, TOP + 0.08, gz, 0, -ang, 0);
    for (const side of [-0.6, 0.6]) {
      const ox = -Math.sin(ang) * side, oz = Math.cos(ang) * side;
      b.box(3.2, 0.08, 0.08, 0x8b5a3c, gx + ox, TOP + 0.45, gz + oz, 0, -ang, 0);
      for (const t of [-1.4, 0, 1.4]) b.box(0.1, 1.5, 0.1, 0x8b5a3c, gx + ox + Math.cos(ang) * t, TOP - 0.35, gz + oz + Math.sin(ang) * t);
    }
  }

  landmarks(id, b, s) {
    const add = (geo, x, z, sc, ry = 0) => {
      const m = vmesh(geo, true, true);
      m.position.set(s.x + x, TOP + 0.06, s.z + z);
      m.scale.setScalar(sc);
      m.rotation.y = ry;
      this.vScene.add(m);
      return m;
    };
    if (id === 'hollow') {
      add(M.houseGeo(), -3, -2.2, 0.48, 0.2);
      const wm = add(M.windmillGeo(), 3.4, -2.6, 0.42, -0.3);
      const bl = vmesh(M.bladesGeo());
      bl.position.set(0, 4.7, 1.4);
      wm.add(bl);
      this.spin.push(bl);
      for (const [x, z, k] of [[-5.5, 1.5, 0.55], [5.6, 1.6, 0.5], [0.4, -5.2, 0.6], [-1, 5.9, 0.45]]) M.roundTreeGeo(b, s.x + x, s.z + z, k);
      b.box(0.2, 0.01, 0.2, 0xffffff, s.x, TOP, s.z);
    } else if (id === 'bay') {
      const h = M2.farmhouse('coast');
      add(h.body, -3.2, -2.4, 0.45, 0.2);
      add(M2.decorGeo('lighthouse'), 4.3, -3.2, 0.42);
      for (const [x, z, k] of [[5.8, 1.4, 0.45], [-5.6, 1.8, 0.4], [2.2, -5.2, 0.42]]) M2.palmGeo(b, s.x + x, s.z + z, k);
      b.cyl(3.4, 3.6, 0.1, 7, 0xf0dca0, s.x + 4.4, TOP + 0.04, s.z + 1.8, 0, 0.3, 0);
      // pier reaching into the sea, with a bobbing boat
      b.box(4.4, 0.12, 0.8, 0xc9925a, s.x + 9, TOP - 0.1, s.z + 3.4);
      for (let i = 0; i < 4; i++) b.cyl(0.08, 0.08, 1.4, 5, 0x6b4226, s.x + 7.4 + i * 1.1, 0.5, s.z + 3.4 + (i % 2 ? 0.3 : -0.3));
      const boat = vmesh(M2.boatGeo(0xe8455a, true), true, false);
      const sail = vmesh(M2.sailGeo());
      sail.position.set(0, 0.5, 0);
      boat.add(sail);
      boat.scale.setScalar(0.5);
      boat.position.set(s.x + 10.5, 0.05, s.z + 5.6);
      boat.rotation.y = 0.4;
      this.vScene.add(boat);
      this.bob.push({ m: boat, y: 0.05, ph: 0 });
    } else if (id === 'ridge') {
      M2.mountainGeo(b, s.x - 3, s.z - 4, 0.42);
      M2.mountainGeo(b, s.x + 2.2, s.z - 5, 0.34);
      for (const [x, z, k] of [[-5.6, 0.8, 0.45], [5.6, 0.2, 0.5], [4.8, -2.6, 0.4], [-0.5, 5.8, 0.38], [6, 3.4, 0.36]]) M2.snowPineGeo(b, s.x + x, s.z + z, k);
      add(M2.decorGeo('cabin'), 3.0, -0.6, 0.36, -0.4);
      for (const [x, z] of [[-4.4, 4.6], [-3.6, 5.4], [-4.9, 5.6]]) {
        const sp = add(M2.sheepGeo(), x, z, 0.55, rand(0, 6));
        this.bob.push({ m: sp, y: sp.position.y, ph: rand(0, 6), hop: true });
      }
      for (let i = 0; i < 8; i++) M2.snowBankGeo(b, s.x + rand(-6, 6), s.z + rand(-6, 6), 0.5);
    } else if (id === 'grove') {
      for (const [x, z, k] of [[-5.2, -1, 0.55], [5.5, 1.5, 0.5], [-1.5, -5.4, 0.6], [2.6, -5.2, 0.5], [-5.6, 3.4, 0.45], [6, -2.4, 0.5]]) M2.autumnTreeGeo(b, s.x + x, s.z + z, k);
      add(M2.decorGeo('gazebo'), 0.6, -1.6, 0.4);
      for (let i = 0; i < 6; i++) M2.leafPileGeo(b, s.x + rand(-5, 5), s.z + rand(-5, 5), 0.5);
      add(M2.farmhouse('autumn').body, -3.8, -3.2, 0.4, 0.3);
    } else if (id === 'station') {
      // launch site: the habitat, a rocket on its pad, solar panels and dishes
      add(M2.farmhouse('station').body, -3.2, -2.6, 0.45, 0.25);
      const pad = add(M2.decorGeo('rocket'), 3.4, -2.4, 0.4);
      const rk = vmesh(M3.rocketParts(), true, false);
      pad.add(rk);
      this.rocketV = rk;
      const lb = new Builder();
      M3.solarArrayGeo(lb, 0, 0, 1);
      add(lb.build(), -3.2, 1.0, 0.6, 0.1);
      const db = new Builder();
      M3.miniDishGeo(db, 0, 0, 1);
      for (const [x, z] of [[5.6, 2.2], [-5.8, -1.0]]) add(db.build(), x, z, 0.55, rand(0, 6));
      for (const [x, z, k] of [[-5.6, 3.6, 0.45], [5.6, -4.6, 0.4], [0.2, -5.6, 0.42]]) M.roundTreeGeo(b, s.x + x, s.z + z, k);
      this.vGlow.ball(0.16, 0, 0xff5a4a, s.x + 3.4 - 0.7, TOP + 3.5, s.z - 2.4 - 0.48);
    }
  }

  // ---------- the star map ----------
  buildSpace() {
    const scene = (this.sScene = new THREE.Scene());
    scene.background = new THREE.Color(0x120f33);
    scene.add(new THREE.AmbientLight(0xb8b0ff, 1.25));
    const sunLight = new THREE.PointLight(0xfff0d0, 3.2, 0, 0);
    scene.add(sunLight);
    // stars on a far shell, in a few gentle colours
    const n = 1100, pos = new Float32Array(n * 3), col = new Float32Array(n * 3);
    const tints = [[1, 1, 1], [0.8, 0.88, 1], [1, 0.85, 0.95], [1, 0.95, 0.75]];
    for (let i = 0; i < n; i++) {
      const u = rand(-1, 1), a = rand(0, PI * 2), r = rand(160, 240);
      const q = Math.sqrt(1 - u * u);
      pos.set([Math.cos(a) * q * r, u * r * 0.7 - 30, Math.sin(a) * q * r], i * 3);
      const tt = pick(tints), k = rand(0.45, 1);
      col.set([tt[0] * k, tt[1] * k, tt[2] * k], i * 3);
    }
    const sg = new THREE.BufferGeometry();
    sg.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    sg.setAttribute('color', new THREE.BufferAttribute(col, 3));
    const big = sg.clone();
    scene.add(new THREE.Points(sg, new THREE.PointsMaterial({ size: 1.6, sizeAttenuation: false, vertexColors: true })));
    const dot = glowTex([[0, 'rgba(255,255,255,1)'], [0.25, 'rgba(255,255,255,.7)'], [1, 'rgba(255,255,255,0)']]);
    big.setDrawRange(0, 140);
    this.twinkle = new THREE.PointsMaterial({ size: 7, sizeAttenuation: false, vertexColors: true, map: dot, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending });
    scene.add(new THREE.Points(big, this.twinkle));
    // soft nebulae far behind the planets
    for (const [c, x, y, z, sc] of [
      ['155,92,240', -60, -40, -90, 120],
      ['240,96,158', 70, -50, -70, 100],
      ['34,184,176', 20, -60, 80, 110],
      ['108,108,240', -80, -50, 50, 90],
    ]) {
      const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex([[0, `rgba(${c},.32)`], [0.5, `rgba(${c},.12)`], [1, `rgba(${c},0)`]]), depthWrite: false, fog: false }));
      sp.position.set(x, y, z);
      sp.scale.setScalar(sc);
      scene.add(sp);
    }
    // the sun with a warm halo
    const sunB = new Builder();
    sunB.sphere(3.2, 24, 16, 0xffd25a, 0, 0, 0);
    scene.add(new THREE.Mesh(sunB.build(), new THREE.MeshBasicMaterial({ vertexColors: true })));
    for (const [sc, a] of [[13, 0.8], [26, 0.35]]) {
      const h = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex([[0, `rgba(255,214,110,${a})`], [0.35, `rgba(255,170,80,${a * 0.45})`], [1, 'rgba(255,150,60,0)']]), depthWrite: false, blending: THREE.AdditiveBlending }));
      h.scale.setScalar(sc);
      scene.add(h);
      if (sc === 13) this.halo = h;
    }
    // orbits, planets and moons
    this.planets = {};
    for (const [id, o] of Object.entries(ORBITS)) {
      const pts = [];
      for (let i = 0; i < 160; i++) pts.push(new THREE.Vector3(Math.cos((i / 160) * PI * 2) * o.r, 0, Math.sin((i / 160) * PI * 2) * o.r));
      const line = new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints(pts), new THREE.LineBasicMaterial({ color: 0x8a86e0, transparent: true, opacity: 0.45 }));
      scene.add(line);
      const g = new THREE.Group();
      const body = vmesh(M3.planetGeo(o.kind), false, false);
      body.scale.setScalar(o.size);
      body.rotation.z = o.kind === 'earth' ? 0.4 : 0.15;
      g.add(body);
      // a faint halo in the planet's colour
      const hc = { earth: '120,190,255', lumina: '180,140,255', bubble: '255,150,200', crystal: '120,240,220' }[o.kind];
      const ring = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex([[0.45, `rgba(${hc},.45)`], [0.62, `rgba(${hc},.12)`], [1, `rgba(${hc},0)`]]), depthWrite: false, blending: THREE.AdditiveBlending }));
      ring.scale.setScalar(o.size * 3.4);
      g.add(ring);
      const moons = [];
      const mList = o.kind === 'lumina' ? [[0.42, o.size + 1.0, 0xe8e0ff, 0.9], [0.3, o.size + 1.9, 0x9af0ff, -0.6]] : o.kind === 'earth' ? [[0.4, o.size + 1.2, 0xd8d8e0, 0.7]] : [];
      for (const [mr, md, mc, ms] of mList) {
        const mb = new Builder();
        mb.sphere(mr, 12, 8, mc, 0, 0, 0);
        mb.ball(mr * 0.35, 0, 0xb8b0c8, mr * 0.5, mr * 0.4, mr * 0.6);
        const m = vmesh(mb.build(), false, false);
        g.add(m);
        moons.push({ m, d: md, s: ms, a: rand(0, 6) });
      }
      // a beacon for valley farms on Earth: a tiny bright dot where the valley is
      scene.add(g);
      this.planets[id] = { g, body, o, moons, line };
    }
    // the rocket flies between the planets you own
    const rk = new THREE.Group();
    const inner = vmesh(M3.rocketParts(), false, false);
    inner.rotation.z = -PI / 2;
    inner.position.x = 1.6;
    inner.scale.setScalar(0.26);
    const fb = new Builder();
    fb.cone(0.5, 1.6, 10, 0xffb040, 0, -0.55, 0, PI, 0, 0);
    fb.cone(0.3, 1.0, 10, 0xfff2a0, 0, -0.35, 0, PI, 0, 0);
    this.flame = new THREE.Mesh(fb.build(), new THREE.MeshBasicMaterial({ vertexColors: true }));
    this.flame.position.y = 0.55;
    inner.add(this.flame);
    rk.add(inner);
    scene.add(rk);
    this.rocketS = rk;
    this.rocketInner = inner;
  }
  planetPos(id, v = new THREE.Vector3(), sway = true) {
    const o = ORBITS[id];
    const a = (this.wide ? o.aw : o.ap) + (sway ? Math.sin(this.t * 0.07 + o.ph) * 0.05 : 0);
    return v.set(Math.cos(a) * o.r, 0, Math.sin(a) * o.r);
  }

  // Where the camera should look, and how far back it should sit, so every island (or planet)
  // and its pin fits between the title bar and the farm card, on any screen shape.
  fit(cam, pitch, ground, anchors, w, h) {
    const box = this.wide ? [-0.94, 0.3, -0.88, 0.8] : [-0.93, 0.93, -0.22, 0.79];
    const pinW = (2 * 190 * this.pinK) / w, pinH = (2 * 70 * this.pinK) / h; // a pin is about 190 × 70 px
    let cx = 0, cz = 0;
    for (const p of ground) {
      cx += p[0];
      cz += p[2];
    }
    cx /= ground.length;
    cz /= ground.length;
    let d = 100;
    const v = new THREE.Vector3();
    const tan = Math.tan(THREE.MathUtils.degToRad(cam.fov / 2));
    for (let it = 0; it < 10; it++) {
      cam.position.set(cx, Math.sin(pitch) * d, cz + Math.cos(pitch) * d);
      cam.lookAt(cx, 0, cz);
      cam.updateMatrixWorld();
      let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity;
      for (const p of ground) {
        v.set(p[0], p[1], p[2]).project(cam);
        x0 = Math.min(x0, v.x);
        x1 = Math.max(x1, v.x);
        y0 = Math.min(y0, v.y);
        y1 = Math.max(y1, v.y);
      }
      for (const p of anchors) {
        v.set(p[0], p[1], p[2]).project(cam);
        x0 = Math.min(x0, v.x - pinW / 2);
        x1 = Math.max(x1, v.x + pinW / 2);
        y1 = Math.max(y1, v.y + pinH);
      }
      const sc = Math.max((x1 - x0) / (box[1] - box[0]), (y1 - y0) / (box[3] - box[2]));
      const halfH = d * tan, halfW = halfH * cam.aspect;
      cx += ((x0 + x1) / 2 - (box[0] + box[1]) / 2) * halfW;
      cz -= (((y0 + y1) / 2 - (box[2] + box[3]) / 2) * halfH) / Math.sin(pitch);
      d = clamp(d * sc, 25, 320);
    }
    return { cx, cz, d: d * 1.05 };
  }
  fitAll(w, h) {
    const vg = [], va = [];
    for (const id of VALLEY) {
      const s = SPOTS[id], r = R + 1.4;
      vg.push([s.x - r, 0, s.z], [s.x + r, 0, s.z], [s.x, 0, s.z - r], [s.x, 0, s.z + r]);
      va.push([s.x, TOP + 3.4, s.z]);
    }
    vg.push([TOWN.x - 5, 0, TOWN.z], [TOWN.x, 0, TOWN.z - 5], [TOWN.x, 0, TOWN.z + 5]);
    va.push([TOWN.x, TOP + 4.2, TOWN.z]);
    this.vFit = this.fit(this.vCam, V_PITCH, vg, va, w, h);
    const sg = [[-4, 0, 0], [4, 0, 0], [0, 0, -4], [0, 0, 4]], sa = [];
    const v = new THREE.Vector3();
    for (const id of Object.keys(ORBITS)) {
      const o = ORBITS[id];
      this.planetPos(id, v, false);
      const r = o.size * 1.8;
      sg.push([v.x - r, 0, v.z], [v.x + r, 0, v.z], [v.x, 0, v.z - r], [v.x, 0, v.z + r], [v.x, -o.size, v.z]);
      sa.push([v.x, this.pinLift(o), v.z]);
    }
    this.sFit = this.fit(this.sCam, S_PITCH, sg, sa, w, h);
  }
  pinLift(o) {
    return o.size + (o.kind === 'bubble' || o.kind === 'crystal' ? 0.9 : 0.5);
  }

  resize(w, h) {
    // keep the islands clear of the farm card: beside it when wide, above it when tall
    const wide = w / h > 1.2;
    this.wide = wide;
    for (const cam of [this.vCam, this.sCam]) {
      cam.aspect = w / h;
      if (wide) cam.setViewOffset(w, h, w * 0.2, 0, w, h);
      else cam.setViewOffset(w, h, 0, h * 0.13, w, h);
      cam.updateProjectionMatrix();
    }
    // smaller pins on narrow phones so neighbours do not overlap
    this.pinK = w < 560 ? clamp(w / 500, 0.72, 0.9) : 1;
    this.fitAll(w, h);
  }

  // ---------- open / close ----------
  show() {
    if (this.open) return;
    NET.settleAll();
    this.open = true;
    document.body.classList.add('mapOn');
    $('mapUI').hidden = false;
    G.ui.closeModal();
    G.ui.endJoy();
    for (const id of VALLEY) this.clouds[id].k = NET.owned(id) ? 0 : 1;
    this.setMode(isPlanet(G.S.farm) ? 'space' : 'valley', G.S.farm);
    this.refreshT = 1;
  }
  canSeeStars() {
    return NET.owned('grove') || NET.owned('station');
  }
  setMode(mode, sel) {
    if (mode === 'space' && !this.canSeeStars()) mode = 'valley';
    this.mode = mode;
    $('mapUI').classList.toggle('space', mode === 'space');
    $('mapName').textContent = mode === 'space' ? 'Star map' : 'Valley map';
    const btn = $('mapMode');
    btn.hidden = !this.canSeeStars();
    btn.innerHTML = mode === 'space' ? `<img src="${G.iconURL.map}" alt="">Valley` : `<img src="${G.iconURL.planet}" alt="">Stars`;
    this.renderPins();
    const ids = this.ids;
    if (!sel || !ids.includes(sel)) sel = ids.includes(this.sel) ? this.sel : ids.includes(G.S.farm) ? G.S.farm : mode === 'space' ? PLANETS.find((p) => NET.owned(p)) || PLANETS[0] : 'hollow';
    this.select(sel);
  }
  close(silent = false) {
    if (!this.open) return;
    this.open = false;
    document.body.classList.remove('mapOn');
    $('mapUI').hidden = true;
    if (!silent) G.audio.click();
    if (this.pendingWelcome && !G.S.seen3) {
      this.pendingWelcome = false;
      setTimeout(() => G.ui.openWelcome3(), 1400);
    }
  }

  bindUI() {
    $('mapClose').addEventListener('click', () => this.close());
    $('mapMode').addEventListener('click', () => {
      G.audio.click();
      if (this.mode === 'valley' && G.audio.ok() && G.audio.sfxOn) G.audio.whoosh(G.audio.ctx.currentTime);
      this.setMode(this.mode === 'space' ? 'valley' : 'space');
    });
    $('mapPins').addEventListener('click', (e) => {
      const p = e.target.closest('.pin');
      if (!p) return;
      G.audio.click();
      if (p.dataset.id === 'town') {
        this.close(true);
        G.ui.openBook('orders');
      } else if (p.dataset.id === 'earth') this.setMode('valley', VALLEY.includes(G.S.farm) ? G.S.farm : 'station');
      else this.select(p.dataset.id);
    });
    $('mapCard').addEventListener('click', (e) => {
      const btn = e.target.closest('button');
      if (!btn || !this.sel) return;
      const id = this.sel;
      const act = btn.dataset.act;
      if (act === 'travel') G.travel(id);
      else if (act === 'buy') this.buy(id, btn);
      else if (act === 'collect') this.collect(id);
      else if (act === 'stay') this.close();
    });
  }

  buy(id, btn) {
    const def = FARM_DEFS[id];
    if (NET.totalStars() < def.starsReq || G.S.cash < NET.farmCost(def.id) || (def.space && !rocketBuilt(G.S))) {
      btn.classList.remove('shake');
      void btn.offsetWidth;
      btn.classList.add('shake');
      return;
    }
    G.S.cash -= NET.farmCost(def.id);
    const rec = NET.farmRec(id);
    rec.owned = true;
    rec.t = Date.now();
    NET.ensureRequests();
    G.audio.fanfare();
    G.ui.toast(def.space ? `${def.name} is yours! The alien crew is waving hello.` : `${def.name} is yours! Welcome to the family farm network.`, 'good');
    G.game.save();
    if (id === 'grove' && !G.S.seen3) this.pendingWelcome = true;
    this.renderPins();
    this.select(id);
  }
  collect(id) {
    const rec = G.S.farms[id];
    NET.settle(id);
    const amt = Math.round(rec.bank || 0);
    if (amt <= 0) return;
    rec.bank = 0;
    G.game.earn(amt, null);
    G.audio.coin();
    G.ui.toast(`Collected ${fmt(amt)} from ${FARM_DEFS[id].name}`, 'good');
    G.game.save();
    this.renderPins();
    this.select(id);
  }

  // ---------- pins and the farm card ----------
  starsHTML(id) {
    const n = NET.stars(id);
    return [0, 1, 2].map((i) => `<i class="${i < n ? 'on' : ''}"></i>`).join('');
  }
  renderPins() {
    const here = G.S.farm;
    const html = this.ids.map((id) => {
      const def = FARM_DEFS[id];
      const own = NET.owned(id);
      const rec = G.S.farms[id];
      let info;
      if (id === here) info = 'You are here';
      else if (own) info = rec.bank >= 1 ? `<img src="${G.iconURL.bill}" alt="">${fmt(rec.bank)}` : 'Travel';
      else if (def.space && !rocketBuilt(G.S)) info = `<img src="${G.iconURL.rocketship}" alt="">Needs the rocket`;
      else info = `<em>★ ${def.starsReq}</em> · <img src="${G.iconURL.bill}" alt="">${fmt(NET.farmCost(def.id))}`;
      return `<button class="pin ${id === here ? 'here' : own ? 'owned' : 'locked'}${id === this.sel ? ' sel' : ''}" data-id="${id}" style="--c:${def.color}">
        <img class="pic" src="${G.iconURL[def.start.shelf]}" alt=""><span class="pt"><b>${def.name}</b><span class="pst">${own ? this.starsHTML(id) : '<span class="lock"></span>'}</span><span class="pinfo">${info}</span></span></button>`;
    });
    if (this.mode === 'valley') {
      const nReq = (G.S.requests || []).length;
      html.push(`<button class="pin town" data-id="town"><img class="pic" src="${G.iconURL.scroll}" alt=""><span class="pt"><b>Market town</b><span class="pinfo">${nReq} valley orders</span></span></button>`);
    } else {
      const nOwn = VALLEY.filter((v) => NET.owned(v)).length;
      const vb = VALLEY.reduce((a, v) => a + (v !== here && NET.owned(v) ? G.S.farms[v].bank || 0 : 0), 0);
      html.push(`<button class="pin earth${VALLEY.includes(here) ? ' here' : ''}" data-id="earth"><img class="pic" src="${G.iconURL.map}" alt=""><span class="pt"><b>Home valley</b><span class="pinfo">${VALLEY.includes(here) ? 'You are here' : vb >= 1 ? `<img src="${G.iconURL.bill}" alt="">${fmt(vb)}` : `${nOwn} farms on Earth`}</span></span></button>`);
    }
    $('mapPins').innerHTML = html.join('');
    this.pins = [...$('mapPins').children];
    $('mapStars').innerHTML = `<i class="on"></i>${NET.totalStars()} / ${FARM_ORDER.length * 3}`;
  }
  select(id) {
    this.sel = id;
    if (this.pins) for (const p of this.pins) p.classList.toggle('sel', p.dataset.id === id);
    const def = FARM_DEFS[id];
    const own = NET.owned(id);
    const here = id === G.S.farm;
    const rec = G.S.farms[id];
    const sellable = def.unlocks.filter((d) => d.kind === 'shelf').map((d) => d.type);
    const goods = [def.start.shelf, ...sellable].filter((t, i, a) => a.indexOf(t) === i && PRODUCTS[t]);
    const icons = goods.map((t) => `<img src="${G.iconURL[t]}" alt="${PRODUCTS[t].name}" title="${PRODUCTS[t].name}">`).join('');
    let body = '';
    if (own) {
      const parts = NET.starParts(id);
      const names = ['Every stall open', 'Every helper hired', 'Everything built'];
      body += `<div class="starList">${parts.map((ok, i) => `<span class="${ok ? 'ok' : ''}"><i class="${ok ? 'on' : ''}"></i>${names[i]}</span>`).join('')}</div>`;
      body += `<div class="mbar"><b style="width:${Math.round(NET.progress(id) * 100)}%"></b></div>`;
      const rate = NET.idleRate(id) * 3600;
      if (here) {
        body += `<p class="hint">${rate > 0 ? `While you are away, this farm's helpers save about <b>${fmt(rate)}</b> an hour for you.` : 'Hire helpers here and they will keep earning while you visit other farms.'}</p>`;
        body += `<div class="mActs"><button class="buy" data-act="stay">Back to the farm</button></div>`;
      } else {
        const bank = Math.round(rec.bank || 0);
        const cap = Math.round(NET.idleRate(id) * NET.idleCapSecs());
        body += `<p class="hint">${rate > 0 ? `Saving about <b>${fmt(rate)}</b> an hour, up to ${fmt(cap)}. Right now: <b>${fmt(bank)}</b>.` : 'No helpers here yet, so nothing is saved while you are away.'}</p>`;
        const courier = NET.perk('courier') > 0 && bank > 0;
        body += `<div class="mActs"><button class="buy" data-act="travel">${isPlanet(id) || isPlanet(G.S.farm) ? 'Fly here' : 'Travel here'}</button>${courier ? `<button class="buy alt" data-act="collect"><img src="${G.iconURL.bill}" alt="">${fmt(bank)}</button>` : ''}</div>`;
      }
    } else {
      const st = NET.totalStars();
      const okStars = st >= def.starsReq, okCash = G.S.cash >= NET.farmCost(def.id);
      const okRocket = !def.space || rocketBuilt(G.S);
      const rocketReq = def.space ? `<span class="${okRocket ? 'ok' : ''}"><img src="${G.iconURL.rocketship}" alt="">${okRocket ? 'Rocket ready' : 'Build the rocket at Starfield Station'}</span>` : '';
      const crew = def.crew === 'alien' ? ' Friendly alien helpers work here.' : '';
      body += `<p class="hint">${def.tagline}.${crew} New goods to grow, cook and sell:</p><div class="goods">${icons}</div>
        <div class="reqs"><span class="${okStars ? 'ok' : ''}"><i class="on"></i>${def.starsReq} farm stars <em>(you have ${st})</em></span>
        <span class="${okCash ? 'ok' : ''}"><img src="${G.iconURL.bill}" alt="">${fmt(NET.farmCost(def.id))}</span>${rocketReq}</div>
        <div class="mActs"><button class="buy${okStars && okCash && okRocket ? '' : ' no'}" data-act="buy">${def.space ? 'Buy this planet farm' : 'Buy this farm'}</button></div>`;
    }
    $('mapCard').innerHTML = `<div class="mHead" style="--c:${def.color}"><img src="${G.iconURL[def.start.shelf]}" alt=""><div><b>${def.name}</b><span>${here ? 'You are here' : own ? def.tagline : 'Not yours yet'}</span></div></div>${body}`;
    this.focus = id;
  }

  update(dt) {
    this.t += dt;
    U.uTime.value = G.time;
    if (this.rocketV) this.rocketV.visible = rocketBuilt(G.S);
    if (this.mode === 'space') this.updateSpace(dt);
    else this.updateValley(dt);
    this.refreshT -= dt;
    if (this.refreshT <= 0) {
      this.refreshT = 2;
      NET.settleAll();
      this.renderPins();
    }
  }
  placePins(cam, at) {
    const w = window.innerWidth, h = window.innerHeight;
    const v = new THREE.Vector3();
    if (this.pins)
      for (const p of this.pins) {
        at(p.dataset.id, v);
        v.project(cam);
        p.style.transform = `translate(${((v.x * 0.5 + 0.5) * w) | 0}px, ${((-v.y * 0.5 + 0.5) * h) | 0}px) translate(-50%, -100%) scale(${this.pinK})`;
      }
  }
  updateSpace(dt) {
    const cam = this.sCam;
    const tmp = new THREE.Vector3();
    for (const [id, p] of Object.entries(this.planets)) {
      this.planetPos(id, p.g.position);
      p.body.rotation.y += dt * 0.25;
      for (const m of p.moons) {
        m.a += dt * m.s;
        m.m.position.set(Math.cos(m.a) * m.d, Math.sin(m.a * 0.7) * 0.3, Math.sin(m.a) * m.d);
      }
      const own = id === 'earth' ? true : NET.owned(id);
      p.line.material.opacity = own ? 0.6 : 0.28;
    }
    this.halo.scale.setScalar(13 + Math.sin(this.t * 1.3) * 0.8);
    this.twinkle.size = 6 + Math.sin(this.t * 2.1) * 1.5;
    // the rocket circles the world you are on
    const home = isPlanet(G.S.farm) ? G.S.farm : 'earth';
    const hp = this.planets[home];
    this.rocketS.visible = rocketBuilt(G.S);
    const ra = this.t * 0.7;
    this.rocketS.position.copy(hp.g.position).add(tmp.set(0, 0.6 + Math.sin(this.t * 1.7) * 0.2, 0));
    this.rocketS.rotation.y = ra;
    this.rocketInner.position.set(0, 0, hp.o.size + 1.4);
    this.rocketInner.rotation.set(0, 0, -PI / 2);
    this.flame.scale.set(1, 0.8 + Math.sin(this.t * 31) * 0.2, 1);
    this.aim(cam, this.sFit, S_PITCH, 0.1);
    this.placePins(cam, (id, v) => {
      const p = this.planets[id];
      v.copy(p.g.position);
      v.y += this.pinLift(p.o);
    });
  }
  // a slow, small sway around the fitted view
  aim(cam, F, pitch, speed) {
    const yaw = Math.sin(this.t * speed) * 0.045;
    cam.position.set(F.cx + Math.sin(yaw) * Math.cos(pitch) * F.d, Math.sin(pitch) * F.d, F.cz + Math.cos(yaw) * Math.cos(pitch) * F.d);
    cam.lookAt(F.cx, 0, F.cz);
  }
  updateValley(dt) {
    const cam = this.vCam;
    this.aim(cam, this.vFit, V_PITCH, 0.12);
    for (const s of this.spin) s.rotation.z += dt * 1.2;
    for (const o of this.bob) {
      if (o.hop) o.m.position.y = o.y + Math.max(0, Math.sin(this.t * 3 + o.ph)) * 0.15;
      else {
        o.m.position.y = o.y + Math.sin(this.t * 1.4 + o.ph) * 0.06;
        o.m.rotation.z = Math.sin(this.t * 1.1) * 0.05;
      }
    }
    for (const id of VALLEY) {
      const c = this.clouds[id];
      const want = NET.owned(id) ? 0 : 1;
      c.k += (want - c.k) * (1 - Math.exp(-dt * 1.5));
      c.g.visible = c.k > 0.02;
      c.g.scale.setScalar(0.4 + c.k * 0.6);
      c.g.position.y = TOP + 2.6 + Math.sin(this.t * 0.5 + c.ph) * 0.3 + (1 - c.k) * 6;
      c.g.rotation.y += dt * 0.03;
    }
    // pins follow their farms on screen
    this.placePins(cam, (id, v) => {
      const s = id === 'town' ? TOWN : SPOTS[id];
      v.set(s.x, TOP + (id === 'town' ? 4.2 : 3.4), s.z);
    });
  }
}
