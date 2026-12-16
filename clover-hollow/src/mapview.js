// The valley map: a little 3D diorama of every farm, with pins to travel, buy farms and collect savings.
import * as THREE from 'three';
import { G } from './state.js';
import { Builder, vmesh, rand, pick, fmt, clamp } from './util.js';
import * as M from './models.js';
import * as M2 from './models2.js';
import { FARM_DEFS, FARM_ORDER, PRODUCTS } from './data.js';
import * as NET from './network.js';
import { waterSurface, U } from './nature.js';

const $ = (id) => document.getElementById(id);
const PI = Math.PI;
const R = 7.5;
const TOP = 1.2;
const SPOTS = {
  hollow: { x: -6, z: 17, top: 0x8fd16a, side: 0x7a6a4a, crops: [[0x5dbb57, 0xf07f2c], [0x4fae4a, 0xe2453c]] },
  bay: { x: 7, z: 6, top: 0xa8d98a, side: 0xd9c48a, crops: [[0x3f9a48, 0xe8455a], [0x4fae4a, 0x3f8a3c]] },
  ridge: { x: -6, z: -6, top: 0xeef3f8, side: 0x8a92a0, crops: [[0x6f9a6a, 0xc9a26a], [0x2f6f45, 0x4a5fb8]] },
  grove: { x: 7, z: -18, top: 0xc8b85e, side: 0x8a6a45, crops: [[0x5e8a3a, 0x7b3f8f], [0x4f8a3a, 0xf6c12d]] },
};
const TOWN = { x: -11, z: 5.5 };

export class MapView {
  constructor(renderer) {
    this.renderer = renderer;
    this.open = false;
    this.sel = null;
    this.t = 0;
    const scene = (this.scene = new THREE.Scene());
    scene.background = new THREE.Color(0xa9e0f7);
    scene.fog = new THREE.Fog(0xa9e0f7, 120, 260);
    this.camera = new THREE.PerspectiveCamera(36, 1, 1, 500);
    scene.add(new THREE.HemisphereLight(0xffffff, 0x8fb4c4, 1.25));
    const sun = new THREE.DirectionalLight(0xfff1d6, 2.5);
    sun.position.set(22, 45, 28);
    sun.castShadow = true;
    sun.shadow.mapSize.set(1024, 1024);
    Object.assign(sun.shadow.camera, { left: -34, right: 34, top: 34, bottom: -34, near: 1, far: 120 });
    sun.shadow.bias = -0.0005;
    scene.add(sun);
    this.build();
    this.bindUI();
    this.resize(window.innerWidth, window.innerHeight);
  }

  // ---------- the diorama ----------
  build() {
    const scene = this.scene;
    const sea = waterSurface(140, 0.05, 1, 48);
    scene.add(sea);
    // a pale shallow ring around the islands
    const sh = new Builder();
    for (const id of FARM_ORDER) sh.cyl(R + 2.6, R + 2.6, 0.04, 9, 0x8fd8e8, SPOTS[id].x, 0.06, SPOTS[id].z);
    sh.cyl(6, 6, 0.04, 9, 0x8fd8e8, TOWN.x, 0.06, TOWN.z);
    scene.add(vmesh(sh.build(), false, true));

    const b = new Builder();
    this.spin = [];
    this.bob = [];
    for (const id of FARM_ORDER) {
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
    const path = [SPOTS.hollow, SPOTS.bay, SPOTS.ridge, SPOTS.grove];
    for (let i = 0; i < path.length - 1; i++) this.road(b, path[i], path[i + 1]);
    this.road(b, TOWN, { x: (SPOTS.bay.x + SPOTS.ridge.x) / 2, z: (SPOTS.bay.z + SPOTS.ridge.z) / 2 }, true);
    const island = vmesh(b.build(), true, true);
    scene.add(island);

    // clouds hide farms you have not bought yet
    this.clouds = {};
    for (const id of FARM_ORDER) {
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
      this.scene.add(m);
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
      this.scene.add(boat);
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
    }
  }

  resize(w, h) {
    const cam = this.camera;
    cam.aspect = w / h;
    // keep the islands clear of the farm card: beside it when wide, above it when tall
    const wide = w / h > 1.2;
    this.wide = wide;
    if (wide) cam.setViewOffset(w, h, w * 0.2, 0, w, h);
    else cam.setViewOffset(w, h, 0, h * 0.13, w, h);
    cam.updateProjectionMatrix();
    const tan = Math.tan(THREE.MathUtils.degToRad(cam.fov / 2));
    const aspect = wide ? cam.aspect * 0.58 : cam.aspect;
    this.dist = clamp(Math.max(18.5 / (tan * aspect), (wide ? 26 : 34) / tan), 46, 170);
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
    for (const id of FARM_ORDER) this.clouds[id].k = NET.owned(id) ? 0 : 1;
    this.renderPins();
    this.select(this.sel && FARM_DEFS[this.sel] ? this.sel : G.S.farm);
    this.refreshT = 1;
  }
  close(silent = false) {
    if (!this.open) return;
    this.open = false;
    document.body.classList.remove('mapOn');
    $('mapUI').hidden = true;
    if (!silent) G.audio.click();
  }

  bindUI() {
    $('mapClose').addEventListener('click', () => this.close());
    $('mapPins').addEventListener('click', (e) => {
      const p = e.target.closest('.pin');
      if (!p) return;
      G.audio.click();
      if (p.dataset.id === 'town') {
        this.close(true);
        G.ui.openBook('orders');
      } else this.select(p.dataset.id);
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
    if (NET.totalStars() < def.starsReq || G.S.cash < def.cost) {
      btn.classList.remove('shake');
      void btn.offsetWidth;
      btn.classList.add('shake');
      return;
    }
    G.S.cash -= def.cost;
    const rec = NET.farmRec(id);
    rec.owned = true;
    rec.t = Date.now();
    NET.ensureRequests();
    G.audio.fanfare();
    G.ui.toast(`${def.name} is yours! Welcome to the family farm network.`, 'good');
    G.game.save();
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
    const html = FARM_ORDER.map((id) => {
      const def = FARM_DEFS[id];
      const own = NET.owned(id);
      const rec = G.S.farms[id];
      let info;
      if (id === here) info = 'You are here';
      else if (own) info = rec.bank >= 1 ? `<img src="${G.iconURL.bill}" alt="">${fmt(rec.bank)}` : 'Travel';
      else info = `<em>★ ${def.starsReq}</em> · <img src="${G.iconURL.bill}" alt="">${fmt(def.cost)}`;
      return `<button class="pin ${id === here ? 'here' : own ? 'owned' : 'locked'}${id === this.sel ? ' sel' : ''}" data-id="${id}" style="--c:${def.color}">
        <img class="pic" src="${G.iconURL[def.start.shelf]}" alt=""><span class="pt"><b>${def.name}</b><span class="pst">${own ? this.starsHTML(id) : '<span class="lock"></span>'}</span><span class="pinfo">${info}</span></span></button>`;
    });
    const nReq = (G.S.requests || []).length;
    html.push(`<button class="pin town" data-id="town"><img class="pic" src="${G.iconURL.scroll}" alt=""><span class="pt"><b>Market town</b><span class="pinfo">${nReq} valley orders</span></span></button>`);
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
        body += `<div class="mActs"><button class="buy" data-act="travel">Travel here</button>${courier ? `<button class="buy alt" data-act="collect"><img src="${G.iconURL.bill}" alt="">${fmt(bank)}</button>` : ''}</div>`;
      }
    } else {
      const st = NET.totalStars();
      const okStars = st >= def.starsReq, okCash = G.S.cash >= def.cost;
      body += `<p class="hint">${def.tagline}. New goods to grow, cook and sell:</p><div class="goods">${icons}</div>
        <div class="reqs"><span class="${okStars ? 'ok' : ''}"><i class="on"></i>${def.starsReq} farm stars <em>(you have ${st})</em></span>
        <span class="${okCash ? 'ok' : ''}"><img src="${G.iconURL.bill}" alt="">${fmt(def.cost)}</span></div>
        <div class="mActs"><button class="buy${okStars && okCash ? '' : ' no'}" data-act="buy">Buy this farm</button></div>`;
    }
    $('mapCard').innerHTML = `<div class="mHead" style="--c:${def.color}"><img src="${G.iconURL[def.start.shelf]}" alt=""><div><b>${def.name}</b><span>${here ? 'You are here' : own ? def.tagline : 'Not yours yet'}</span></div></div>${body}`;
    this.focus = SPOTS[id];
  }

  update(dt) {
    this.t += dt;
    U.uTime.value = G.time;
    const cam = this.camera;
    const f = this.focus || { x: 0, z: 0 };
    // drift gently toward the selected farm
    this.cx = this.cx === undefined ? f.x * 0.1 : this.cx + (f.x * 0.1 - this.cx) * (1 - Math.exp(-dt * 2));
    this.cz = this.cz === undefined ? f.z * 0.15 : this.cz + (f.z * 0.15 - this.cz) * (1 - Math.exp(-dt * 2));
    const yaw = Math.sin(this.t * 0.12) * 0.08;
    const pitch = THREE.MathUtils.degToRad(56);
    const d = this.dist;
    cam.position.set(this.cx + Math.sin(yaw) * Math.cos(pitch) * d, Math.sin(pitch) * d, this.cz + 2 + Math.cos(yaw) * Math.cos(pitch) * d);
    cam.lookAt(this.cx, 0, this.cz + 2);
    for (const s of this.spin) s.rotation.z += dt * 1.2;
    for (const o of this.bob) {
      if (o.hop) o.m.position.y = o.y + Math.max(0, Math.sin(this.t * 3 + o.ph)) * 0.15;
      else {
        o.m.position.y = o.y + Math.sin(this.t * 1.4 + o.ph) * 0.06;
        o.m.rotation.z = Math.sin(this.t * 1.1) * 0.05;
      }
    }
    for (const id of FARM_ORDER) {
      const c = this.clouds[id];
      const want = NET.owned(id) ? 0 : 1;
      c.k += (want - c.k) * (1 - Math.exp(-dt * 1.5));
      c.g.visible = c.k > 0.02;
      c.g.scale.setScalar(0.4 + c.k * 0.6);
      c.g.position.y = TOP + 2.6 + Math.sin(this.t * 0.5 + c.ph) * 0.3 + (1 - c.k) * 6;
      c.g.rotation.y += dt * 0.03;
    }
    // pins follow their farms on screen
    const w = window.innerWidth, h = window.innerHeight;
    const v = new THREE.Vector3();
    if (this.pins)
      for (const p of this.pins) {
        const s = p.dataset.id === 'town' ? TOWN : SPOTS[p.dataset.id];
        v.set(s.x, TOP + (p.dataset.id === 'town' ? 4.2 : 3.4), s.z).project(cam);
        p.style.transform = `translate(${((v.x * 0.5 + 0.5) * w) | 0}px, ${((-v.y * 0.5 + 0.5) * h) | 0}px) translate(-50%, -100%)`;
      }
    this.refreshT -= dt;
    if (this.refreshT <= 0) {
      this.refreshT = 2;
      NET.settleAll();
      this.renderPins();
    }
  }
}
