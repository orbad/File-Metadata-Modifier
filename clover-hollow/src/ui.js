// HUD, joystick/keyboard input, speech bubbles, floating numbers and dialogs.
import * as THREE from 'three';
import { G } from './state.js';
import { fmt, clamp } from './util.js';
import { PRODUCTS, UPGRADES, upgradeCost, xpForLevel, LUCK, FESTIVAL } from './data.js';
import { luckSummary } from './clover.js';

const $ = (id) => document.getElementById(id);
const _v = new THREE.Vector3();

export class UI {
  constructor() {
    this.input = { x: 0, y: 0 };
    this.keys = {};
    this.joy = { id: null, ox: 0, oy: 0, active: false };
    this.pointers = new Map();
    this.pinch = 0;
    this.bubbles = new Map();
    this.floats = [];
    this.shownCash = 0;
    this.cashBump = 0;
    this.labels = $('labels');
    this.bindInput();
    this.bindButtons();
  }

  // ---------- input ----------
  bindInput() {
    const area = $('touch');
    area.addEventListener('pointerdown', (e) => {
      G.audio.init();
      this.pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (this.pointers.size === 2) {
        this.endJoy();
        const [a, b] = [...this.pointers.values()];
        this.pinch = Math.hypot(a.x - b.x, a.y - b.y);
        return;
      }
      if (this.joy.id === null) {
        this.joy = { id: e.pointerId, ox: e.clientX, oy: e.clientY, active: true };
        const j = $('joy');
        j.style.transform = `translate(${e.clientX - 60}px, ${e.clientY - 60}px)`;
        j.classList.add('on');
        $('knob').style.transform = 'translate(0px, 0px)';
      }
      try {
        area.setPointerCapture(e.pointerId);
      } catch (err) {}
      e.preventDefault();
    });
    area.addEventListener('pointermove', (e) => {
      if (!this.pointers.has(e.pointerId)) return;
      this.pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (this.pointers.size === 2) {
        const [a, b] = [...this.pointers.values()];
        const d = Math.hypot(a.x - b.x, a.y - b.y);
        if (this.pinch > 0) G.camZoom = clamp(G.camZoom * (this.pinch / d), 0.7, 1.35);
        this.pinch = d;
        return;
      }
      if (e.pointerId !== this.joy.id) return;
      let dx = e.clientX - this.joy.ox, dy = e.clientY - this.joy.oy;
      const d = Math.hypot(dx, dy);
      const R = 52;
      if (d > R) {
        // let the base trail the finger so direction changes stay responsive
        this.joy.ox += (dx / d) * (d - R);
        this.joy.oy += (dy / d) * (d - R);
        $('joy').style.transform = `translate(${this.joy.ox - 60}px, ${this.joy.oy - 60}px)`;
        dx = (dx / d) * R;
        dy = (dy / d) * R;
      }
      $('knob').style.transform = `translate(${dx}px, ${dy}px)`;
      const m = Math.min(1, d / R);
      const k = d > 4 ? m / Math.max(1e-3, Math.hypot(dx, dy)) : 0;
      this.input.x = dx * k;
      this.input.y = dy * k;
    });
    const up = (e) => {
      this.pointers.delete(e.pointerId);
      if (this.pointers.size < 2) this.pinch = 0;
      if (e.pointerId === this.joy.id) this.endJoy();
    };
    area.addEventListener('pointerup', up);
    area.addEventListener('pointercancel', up);
    area.addEventListener(
      'wheel',
      (e) => {
        G.camZoom = clamp(G.camZoom * (1 + Math.sign(e.deltaY) * 0.08), 0.7, 1.35);
        e.preventDefault();
      },
      { passive: false },
    );
    window.addEventListener('keydown', (e) => {
      if (e.target && e.target.tagName === 'BUTTON' && (e.key === ' ' || e.key === 'Enter')) return;
      this.keys[e.key.toLowerCase()] = true;
      G.audio.init();
      if (['arrowup', 'arrowdown', 'arrowleft', 'arrowright', ' '].includes(e.key.toLowerCase())) e.preventDefault();
      if (e.key === 'Escape') this.closeModal();
    });
    window.addEventListener('keyup', (e) => {
      this.keys[e.key.toLowerCase()] = false;
    });
    window.addEventListener('blur', () => {
      this.keys = {};
      this.endJoy();
    });
  }
  endJoy() {
    this.joy.id = null;
    this.joy.active = false;
    this.input.x = this.input.y = 0;
    $('joy').classList.remove('on');
  }
  readInput() {
    if (this.joy.active) return this.input;
    const k = this.keys;
    let x = (k['d'] || k['arrowright'] ? 1 : 0) - (k['a'] || k['arrowleft'] ? 1 : 0);
    let y = (k['s'] || k['arrowdown'] ? 1 : 0) - (k['w'] || k['arrowup'] ? 1 : 0);
    const d = Math.hypot(x, y);
    if (d > 0) {
      x /= d;
      y /= d;
    }
    return { x, y };
  }

  // ---------- buttons & dialogs ----------
  bindButtons() {
    $('btnUp').addEventListener('click', () => {
      G.audio.init();
      G.audio.click();
      this.openUpgrades();
    });
    $('btnLuck').addEventListener('click', () => {
      G.audio.init();
      G.audio.click();
      this.openLuck();
    });
    $('btnSet').addEventListener('click', () => {
      G.audio.init();
      G.audio.click();
      this.openSettings();
    });
    $('modalBg').addEventListener('click', (e) => {
      if (e.target === $('modalBg')) this.closeModal();
    });
    $('modalClose').addEventListener('click', () => this.closeModal());
  }
  openModal(title, html, cls = '') {
    $('modalTitle').textContent = title;
    $('modalBody').innerHTML = html;
    $('modal').className = cls;
    $('modalBg').classList.add('on');
    this.modalOpen = true;
    G.ui.endJoy();
  }
  closeModal() {
    $('modalBg').classList.remove('on');
    this.modalOpen = false;
    this.modalKind = null;
  }
  openUpgrades() {
    this.modalKind = 'up';
    this.openModal('Tool shed', '<div id="upList"></div>', 'sheet');
    this.renderUpgrades();
  }
  renderUpgrades() {
    const list = $('upList');
    if (!list) return;
    list.innerHTML = UPGRADES.map((u) => {
      const l = G.S.up[u.id] || 0;
      const max = l >= u.max;
      const cost = upgradeCost(u, l);
      const can = !max && G.S.cash >= cost;
      const dots = Array.from({ length: Math.min(u.max, 15) }, (_, i) => `<i class="${i < l ? 'f' : ''}"></i>`).join('');
      return `<div class="up">
        <img src="${G.iconURL['up_' + u.id] || ''}" alt="">
        <div class="upText"><b>${u.name}</b><span>${max ? 'Fully upgraded' : u.desc(l)}</span><div class="dots">${dots}</div></div>
        <button class="buy${can ? '' : ' no'}" data-id="${u.id}" ${max ? 'disabled' : ''}>${max ? 'Max' : `<img src="${G.iconURL.bill}" alt="">${fmt(cost)}`}</button>
      </div>`;
    }).join('');
    list.querySelectorAll('button.buy').forEach((b) =>
      b.addEventListener('click', () => {
        if (G.game.buyUpgrade(b.dataset.id)) this.renderUpgrades();
        else {
          b.classList.remove('shake');
          void b.offsetWidth;
          b.classList.add('shake');
        }
      }),
    );
  }
  openSettings() {
    this.modalKind = 'set';
    const S = G.S;
    const st = S.stats;
    const mins = Math.floor((st.play || 0) / 60);
    const html = `
      <div class="setRow"><span>Music</span><button class="tog${S.settings.music ? ' on' : ''}" id="togMusic" aria-pressed="${S.settings.music}"><i></i></button></div>
      <div class="setRow"><span>Sound effects</span><button class="tog${S.settings.sfx ? ' on' : ''}" id="togSfx" aria-pressed="${S.settings.sfx}"><i></i></button></div>
      <div class="stats">
        <div><b>${fmt(st.earned || 0)}</b><span>earned in total</span></div>
        <div><b>${fmt(st.served || 0)}</b><span>happy visitors</span></div>
        <div><b>${fmt(st.harvested || 0)}</b><span>crops picked</span></div>
        <div><b>${fmt(st.trucks || 0)}</b><span>truck orders</span></div>
        <div><b>${Object.keys(S.unlocked).length}</b><span>places built</span></div>
        <div><b>${mins}m</b><span>time on the farm</span></div>
        <div><b>${S.clovers || 0}</b><span>lucky clovers</span></div>
        <div><b>${st.festivals || 0}</b><span>market days</span></div>
      </div>
      <p class="hint">Move with a finger anywhere on the screen, or with WASD / arrow keys. Walk over crops to pick them, near stalls to stock them, and stand on a price tag to build.</p>
      <button class="danger" id="btnReset">Start a new farm</button>`;
    this.openModal('Settings', html);
    $('togMusic').addEventListener('click', (e) => {
      S.settings.music = !S.settings.music;
      G.audio.setMusic(S.settings.music);
      e.currentTarget.classList.toggle('on', S.settings.music);
      e.currentTarget.setAttribute('aria-pressed', S.settings.music);
    });
    $('togSfx').addEventListener('click', (e) => {
      S.settings.sfx = !S.settings.sfx;
      G.audio.setSfx(S.settings.sfx);
      e.currentTarget.classList.toggle('on', S.settings.sfx);
      e.currentTarget.setAttribute('aria-pressed', S.settings.sfx);
    });
    $('btnReset').addEventListener('click', (e) => {
      const b = e.currentTarget;
      if (!b.dataset.sure) {
        b.dataset.sure = '1';
        b.textContent = 'Tap again to erase this farm';
        return;
      }
      G.game.reset();
    });
  }

  openLuck() {
    this.modalKind = 'luck';
    const L = luckSummary();
    const next = L.next === null ? 'Your luck is as high as it goes.' : `Find ${L.next} more for the next lucky charm (+${Math.round(LUCK.bonus * 100)}% prices).`;
    const html = `
      <div class="luckBig"><img src="${G.iconURL.clover}" alt=""><div><b>${L.n}</b><span>lucky clovers found</span></div></div>
      <p class="hint">Four-leaf clovers sprout in the grass now and then, and after rain. Walk over one to pick it.</p>
      <p class="hint">Every ${LUCK.step} clovers make the whole market luckier. Right now everything sells for <b>${L.bonus}%</b> more.</p>
      <p class="hint">${next}${G.dog ? ' Your dog barks when it finds one.' : ''}</p>`;
    this.openModal('Lucky clovers', html);
  }
  setLuck(show, bump = false) {
    const btn = $('btnLuck');
    if (!show && !G.S.cloverSeen) return;
    btn.hidden = false;
    const L = luckSummary();
    $('luckText').textContent = L.n;
    btn.querySelector('#luckBar b').style.width = Math.round(L.prog * 100) + '%';
    if (bump) {
      btn.classList.remove('bump');
      void btn.offsetWidth;
      btn.classList.add('bump');
    }
  }
  setFestival(on, k = 1, left = 0) {
    const el = $('fest');
    if (!on) {
      el.hidden = true;
      return;
    }
    el.hidden = false;
    $('festText').textContent = `prices +${Math.round((FESTIVAL.pay - 1) * 100)}% · ${Math.ceil(left)}s`;
    el.querySelector('#festBar b').style.width = Math.round(k * 100) + '%';
  }

  // ---------- HUD ----------
  update(dt) {
    const S = G.S;
    // cash counter rolls toward the real value
    const diff = S.cash - this.shownCash;
    if (Math.abs(diff) < 0.5) this.shownCash = S.cash;
    else this.shownCash += diff * (1 - Math.exp(-10 * dt));
    const txt = fmt(this.shownCash);
    if (txt !== this._cashTxt) {
      $('cash').textContent = txt;
      this._cashTxt = txt;
    }
    if (this.cashBump > 0) {
      this.cashBump -= dt;
      $('cashPill').style.transform = `scale(${1 + Math.max(0, this.cashBump) * 0.5})`;
    }
    const need = xpForLevel(S.level);
    const pct = clamp((S.xp / need) * 100, 0, 100);
    if (Math.abs(pct - (this._xp || -1)) > 0.2) {
      $('xpFill').style.width = pct + '%';
      this._xp = pct;
    }
    if (this._lvl !== S.level) {
      $('lvl').textContent = S.level;
      this._lvl = S.level;
    }
    if (this.modalKind === 'up') {
      this._upT = (this._upT || 0) - dt;
      if (this._upT <= 0) {
        this._upT = 0.4;
        this.refreshBuyButtons();
      }
    }
    this.updateLabels(dt);
  }
  refreshBuyButtons() {
    document.querySelectorAll('#upList button.buy').forEach((b) => {
      const u = UPGRADES.find((x) => x.id === b.dataset.id);
      const l = G.S.up[u.id] || 0;
      b.classList.toggle('no', l >= u.max || G.S.cash < upgradeCost(u, l));
    });
  }
  bumpCash() {
    this.cashBump = 0.18;
  }

  setQuest(q) {
    const el = $('quest');
    if (!q) {
      el.classList.add('hide');
      return;
    }
    el.classList.remove('hide', 'done');
    $('qIcon').src = q.icon ? G.iconURL[q.icon] || '' : '';
    $('qText').textContent = q.text;
    $('qReward').innerHTML = `<img src="${G.iconURL.bill}" alt="">${fmt(q.reward)}`;
    this.setQuestProgress(q.prog, q.n);
  }
  setQuestProgress(p, n) {
    $('qBar').style.width = clamp((p / n) * 100, 0, 100) + '%';
    $('qCount').textContent = `${Math.min(p, n)} / ${n}`;
  }
  questDone() {
    $('quest').classList.add('done');
  }
  pulseUpgrades(on) {
    $('btnUp').classList.toggle('pulse', on);
  }

  toast(text, kind = '') {
    const t = document.createElement('div');
    t.className = 'toast ' + kind;
    t.textContent = text;
    const box = $('toasts');
    while (box.children.length >= 2) box.firstChild.remove();
    box.appendChild(t);
    setTimeout(() => t.classList.add('out'), 2300);
    setTimeout(() => t.remove(), 2800);
  }

  levelBanner(lvl, bonus) {
    const b = $('levelUp');
    $('luNum').textContent = lvl;
    $('luBonus').innerHTML = `<img src="${G.iconURL.bill}" alt="">+${fmt(bonus)} bonus`;
    b.classList.remove('on');
    void b.offsetWidth;
    b.classList.add('on');
    clearTimeout(this._lu);
    this._lu = setTimeout(() => b.classList.remove('on'), 2600);
  }

  // ---------- world-anchored labels ----------
  project(pos, out) {
    _v.copy(pos).project(G.camera);
    out.x = (_v.x * 0.5 + 0.5) * this.w;
    out.y = (-_v.y * 0.5 + 0.5) * this.h;
    out.vis = _v.z < 1 && out.x > -60 && out.x < this.w + 60 && out.y > -60 && out.y < this.h + 60;
    return out;
  }
  floatText(text, pos, cls = '') {
    const el = document.createElement('div');
    el.className = 'float ' + cls;
    el.textContent = text;
    this.labels.appendChild(el);
    this.floats.push({ el, pos: pos.clone(), t: 0 });
  }
  addBubble(c) {
    const el = document.createElement('div');
    el.className = 'bubble';
    el.innerHTML = `<img src="${G.iconURL[c.type]}" alt=""><span></span>`;
    this.labels.appendChild(el);
    this.bubbles.set(c, { el, span: el.querySelector('span'), dirty: true, kind: 'cust' });
  }
  addTruckBubble(truck) {
    const el = document.createElement('div');
    el.className = 'bubble truck';
    this.labels.appendChild(el);
    this.bubbles.set(truck, { el, dirty: true, kind: 'truck' });
  }
  bubbleDirty(c) {
    const b = this.bubbles.get(c);
    if (b) b.dirty = true;
  }
  removeBubble(c) {
    const b = this.bubbles.get(c);
    if (b) {
      b.el.remove();
      this.bubbles.delete(c);
    }
  }
  updateLabels(dt) {
    this.w = window.innerWidth;
    this.h = window.innerHeight;
    const p = {};
    for (const [c, b] of this.bubbles) {
      if (b.kind === 'cust') {
        _v.set(c.pos.x, 2.05, c.pos.z);
        this.project(_v, p);
        const show = p.vis && (c.state === 'queue' || c.state === 'shop' || c.happy > 0);
        b.el.style.display = show ? '' : 'none';
        if (!show) continue;
        b.el.style.transform = `translate(${p.x | 0}px, ${p.y | 0}px) translate(-50%, -100%)`;
        if (b.dirty) {
          b.dirty = false;
          const left = c.want - c.got;
          if (c.happy > 0) {
            b.el.classList.add('happy');
            b.span.textContent = '';
          } else b.span.textContent = String(left);
        }
      } else if (b.kind === 'truck') {
        const t = c;
        const show = t.state === 'waiting' && t.order;
        _v.set(t.group.position.x + 0.6, 2.7, t.group.position.z);
        this.project(_v, p);
        b.el.style.display = show && p.vis ? '' : 'none';
        if (!show || !p.vis) continue;
        const key = t.order.map((o) => o.have).join(',') + ':' + t.order.length;
        if (b.key !== key) {
          b.key = key;
          b.el.innerHTML = t.order
            .map((o) => `<div class="ord${o.have >= o.need ? ' ok' : ''}"><img src="${G.iconURL[o.type]}" alt=""><span>${Math.min(o.have, o.need)}/${o.need}</span></div>`)
            .join('') + `<div class="rew"><img src="${G.iconURL.bill}" alt="">${fmt(t.reward())}</div>`;
          b.w = b.el.offsetWidth;
        }
        const half = (b.w || 200) / 2 + 8;
        const x = clamp(p.x, half, Math.max(half, this.w - half));
        b.el.style.transform = `translate(${x | 0}px, ${p.y | 0}px) translate(-50%, -100%)`;
      }
    }
    for (let i = this.floats.length - 1; i >= 0; i--) {
      const f = this.floats[i];
      f.t += dt;
      if (f.t > 1.1) {
        f.el.remove();
        this.floats.splice(i, 1);
        continue;
      }
      _v.copy(f.pos);
      _v.y += f.t * 1.4;
      this.project(_v, p);
      f.el.style.transform = `translate(${p.x | 0}px, ${p.y | 0}px) translate(-50%, -50%) scale(${f.t < 0.15 ? 0.6 + f.t * 2.7 : 1})`;
      f.el.style.opacity = f.t > 0.75 ? String(1 - (f.t - 0.75) / 0.35) : '1';
    }
  }
}
