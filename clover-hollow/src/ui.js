// HUD, joystick/keyboard input, speech bubbles, floating numbers and dialogs.
import * as THREE from 'three';
import { G } from './state.js';
import { fmt, clamp } from './util.js';
import { PRODUCTS, UPGRADES, upgradeCost, xpForLevel, LUCK, FESTIVAL, FARM, FARM_DEFS, FARM_ORDER, PERKS, perkCost, SEASONS, SEASON_LEN, MASTERY, TROPHIES, TROPHY_SEEDS, MEDALS, rocketBuilt, COMPOST_POS } from './data.js';
import { luckSummary } from './clover.js';
import * as NET from './network.js';
import { Panels } from './panels.js';
import { ShopUI } from './shopui.js';
import * as ST from './store.js';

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
    this.bindPanels();
    this.bindShop();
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
    $('btnMap').addEventListener('click', () => {
      G.audio.init();
      G.audio.click();
      G.map.show();
    });
    $('btnBook').addEventListener('click', () => {
      G.audio.init();
      G.audio.click();
      this.openBook();
    });
    $('chips').addEventListener('click', (e) => {
      const c = e.target.closest('.chip');
      if (!c) return;
      G.audio.click();
      if (c.id === 'chipSeason') this.openBook('seasons');
      else if (c.id === 'chipGold') this.toast('Golden hour: everything sells for 10% more until sunset');
      else if (c.id === 'chipRain') this.toast('Rainbow: golden crops are much more common for a little while');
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
    if (this.onClose) {
      const f = this.onClose;
      this.onClose = null;
      f();
    }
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
    const row = (u) => {
      const up = u.scope === 'farm' ? G.F.up : G.S.up;
      const l = up[u.id] || 0;
      const max = l >= u.max;
      const cost = upgradeCost(u, l, FARM.econ);
      const can = !max && G.S.cash >= cost;
      const dots = Array.from({ length: Math.min(u.max, 15) }, (_, i) => `<i class="${i < l ? 'f' : ''}"></i>`).join('');
      return `<div class="up">
        <img src="${G.iconURL[u.icon] || ''}" alt="">
        <div class="upText"><b>${u.name}</b><span>${max ? 'Fully upgraded' : u.desc(l)}</span><div class="dots">${dots}</div></div>
        <button class="buy${can ? '' : ' no'}" data-id="${u.id}" ${max ? 'disabled' : ''}>${max ? 'Max' : `<img src="${G.iconURL.bill}" alt="">${fmt(cost)}`}</button>
      </div>`;
    };
    list.innerHTML =
      `<h3 class="sec">You, the farmer <em>· every farm</em></h3>` +
      UPGRADES.filter((u) => u.scope === 'farmer').map(row).join('') +
      `<h3 class="sec">${FARM.name} <em>· this farm only</em></h3>` +
      UPGRADES.filter((u) => u.scope === 'farm').map(row).join('') +
      this.crewHtml();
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
        <div><b>${FARM_ORDER.reduce((a, id) => a + (S.farms[id] ? Object.keys(S.farms[id].unlocked).length : 0), 0)}</b><span>places built</span></div>
        <div><b>${mins}m</b><span>time on the farm</span></div>
        <div><b>${S.clovers || 0}</b><span>lucky clovers</span></div>
        <div><b>${st.festivals || 0}</b><span>market days</span></div>
        <div><b>${NET.totalStars()}</b><span>farm stars</span></div>
        <div><b>${st.requests || 0}</b><span>valley orders</span></div>
        <div><b>${st.seeds || 0}</b><span>seeds found</span></div>
      </div>
      <p class="hint">Move with a finger anywhere on the screen, or with WASD / arrow keys. Walk over crops to pick them, near stalls to stock them, and stand on a price tag to build.</p>
      ${ST.privacyChoices() ? '<button class="buy alt wide" id="btnPrivacy">Privacy and ad choices</button>' : ''}
      <button class="danger" id="btnReset">Start the whole valley again</button>`;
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
    if ($('btnPrivacy')) $('btnPrivacy').addEventListener('click', () => ST.openPrivacyChoices());
    $('btnReset').addEventListener('click', (e) => {
      const b = e.currentTarget;
      if (!b.dataset.sure) {
        b.dataset.sure = '1';
        b.textContent = 'Tap again to erase every farm';
        return;
      }
      G.game.reset();
    });
  }

  openLuck() {
    this.modalKind = 'luck';
    const L = luckSummary();
    const next = L.next === null ? 'Your luck is as high as it goes.' : `Find ${L.next} more for the next lucky charm (+${Math.round(LUCK.bonus * 100)}% prices on every farm).`;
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
    this._chipT = (this._chipT || 0) - dt;
    if (this._chipT <= 0) {
      this._chipT = 0.5;
      this.updateChips();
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
      const l = (u.scope === 'farm' ? G.F.up : G.S.up)[u.id] || 0;
      b.classList.toggle('no', l >= u.max || G.S.cash < upgradeCost(u, l, FARM.econ));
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

  levelBanner(lvl, bonus, seeds = 0) {
    const b = $('levelUp');
    $('luNum').textContent = lvl;
    $('luBonus').innerHTML = `<img src="${G.iconURL.bill}" alt="">+${fmt(bonus)}` + (seeds ? `<img src="${G.iconURL.seeds}" alt="">+${seeds}` : ' bonus');
    b.classList.remove('on');
    void b.offsetWidth;
    b.classList.add('on');
    clearTimeout(this._lu);
    this._lu = setTimeout(() => b.classList.remove('on'), 2600);
  }


  // ---------- valley HUD ----------
  refreshHud() {
    const S = G.S;
    const farms = FARM_ORDER.filter(NET.owned).length;
    $('btnMap').hidden = !(S.level >= 4 || farms > 1);
    $('btnBook').hidden = !(S.level >= 3 || (S.seeds || 0) > 0 || farms > 1);
    this.setSeeds();
    this.updateChips();
    this.refreshSide2();
    this.setShop();
  }
  setSeeds(bump = false) {
    $('seedText').textContent = fmt(G.S.seeds || 0);
    const btn = $('btnBook');
    if (bump) {
      btn.hidden = false;
      btn.classList.remove('bump');
      void btn.offsetWidth;
      btn.classList.add('bump');
    }
    const afford = PERKS.some((p) => NET.perk(p.id) < p.max && (G.S.seeds || 0) >= perkCost(p, NET.perk(p.id)));
    btn.classList.toggle('dot', afford || NET.trophiesReady().length > 0);
  }
  // A gentle nudge when a trophy tier is ready to claim (once per tier).
  checkTrophies() {
    const S = G.S;
    if (!S.trophyNote) S.trophyNote = {};
    const fresh = [];
    for (const t of NET.trophiesReady()) {
      const st = NET.trophy(t);
      if ((S.trophyNote[t.id] || 0) < st.reached) {
        S.trophyNote[t.id] = st.reached;
        fresh.push(t);
      }
    }
    if (!fresh.length) return;
    this.setSeeds();
    if (!$('btnBook').hidden) {
      G.audio.star();
      this.toast(fresh.length === 1 ? `Trophy ready: ${fresh[0].name}! Claim it in the almanac` : `${fresh.length} trophies ready to claim in the almanac`, 'good');
    }
    if (this.modalKind === 'book' && this.bookTab === 'trophies') this.renderBook();
  }
  farmGoods(id) {
    const def = FARM_DEFS[id];
    const rec = G.S.farms[id];
    const out = [def.start.shelf];
    for (const d of def.unlocks) if (d.kind === 'shelf' && rec && rec.unlocked[d.id]) out.push(d.type);
    return out;
  }
  updateChips() {
    if (!G.started) return;
    const se = NET.season();
    const here = this.farmGoods(G.S.farm).filter((t) => PRODUCTS[t].season === se.i);
    const any = here.length ? here : NET.inSeason().filter((t) => FARM_ORDER.some((id) => NET.owned(id) && this.farmGoods(id).includes(t)));
    const key = se.i + ':' + any.slice(0, 3).join(',');
    const chip = $('chipSeason');
    if (key !== this._seasonKey) {
      this._seasonKey = key;
      chip.className = 'chip s' + se.i;
      chip.innerHTML = `<i class="sdot"></i><b>${se.name}</b>${any.slice(0, 3).map((t) => `<img src="${G.iconURL[t]}" alt="">`).join('')}<span>+${Math.round(SEASONS[se.i].bonus * 100)}%</span><u><s></s></u>`;
      if (this._seasonI !== undefined && this._seasonI !== se.i) this.toast(`${se.name} has come to the valley`, 'good');
      this._seasonI = se.i;
    }
    const bar = chip.querySelector('s');
    if (bar) bar.style.width = Math.round(se.k * 100) + '%';
    $('chipGold').hidden = !(G.game && G.game.goldenHour() > 1);
    $('chipRain').hidden = !((G.rainbowLeft || 0) > 0);
  }
  starToast(name, n) {
    const b = $('starBanner');
    b.querySelector('.sb').innerHTML = [0, 1, 2].map((i) => `<i class="${i < n ? 'on' : ''}${i === n - 1 ? ' new' : ''}"></i>`).join('');
    $('sbText').innerHTML = `<b>${name}</b> earned a farm star! <span><img src="${G.iconURL.seeds}" alt="">+5 seeds</span>`;
    b.classList.remove('on');
    void b.offsetWidth;
    b.classList.add('on');
    clearTimeout(this._sb);
    this._sb = setTimeout(() => b.classList.remove('on'), 3400);
    G.audio.star();
    this.refreshHud();
  }
  arrive(name, tag) {
    const b = $('arrive');
    $('arName').textContent = name;
    $('arTag').textContent = tag;
    b.classList.remove('on');
    void b.offsetWidth;
    b.classList.add('on');
    clearTimeout(this._ar);
    this._ar = setTimeout(() => b.classList.remove('on'), 2600);
    this._seasonKey = null;
    this.refreshHud();
  }
  clearWorldLabels() {
    for (const [, b] of this.bubbles) b.el.remove();
    this.bubbles.clear();
    for (const f of this.floats) f.el.remove();
    this.floats.length = 0;
    this.labels.innerHTML = '';
    this.compTag = null;
  }

  // ---------- the valley almanac: perks, orders, mastery, seasons, farms ----------
  openBook(tab = 'perks') {
    this.modalKind = 'book';
    this.bookTab = tab;
    const ready = NET.trophiesReady().length;
    const tabs = [['perks', 'Perks'], ['trophies', `Trophies${ready ? ` <i class="tdot">${ready}</i>` : ''}`], ['museum', 'Museum'], ['orders', 'Orders'], ['mastery', 'Mastery'], ['seasons', 'Seasons'], ['farms', 'Farms'], ['legacy', 'Legacy']];
    this.openModal(
      'Valley almanac',
      `<div class="tabs">${tabs.map(([k, n]) => `<button data-t="${k}" class="${k === tab ? 'on' : ''}">${n}</button>`).join('')}</div><div id="bookBody"></div>`,
      'sheet',
    );
    $('modalBody').querySelector('.tabs').addEventListener('click', (e) => {
      const t = e.target.closest('button');
      if (!t) return;
      G.audio.click();
      this.bookTab = t.dataset.t;
      $('modalBody').querySelectorAll('.tabs button').forEach((x) => x.classList.toggle('on', x === t));
      this.renderBook();
    });
    this.renderBook();
  }
  renderBook() {
    const el = $('bookBody');
    if (!el) return;
    const S = G.S;
    const tab = this.bookTab;
    const seedImg = `<img src="${G.iconURL.seeds}" alt="">`;
    if (tab === 'perks') {
      el.innerHTML =
        `<div class="seedBank">${seedImg}<div><b>${fmt(S.seeds || 0)}</b><span>valley seeds · earned from levels, farm stars, quests, mastery and orders</span></div></div>` +
        PERKS.map((p) => {
          const l = NET.perk(p.id);
          const max = l >= p.max;
          const cost = perkCost(p, l);
          const can = !max && (S.seeds || 0) >= cost;
          const dots = Array.from({ length: p.max }, (_, i) => `<i class="${i < l ? 'f' : ''}"></i>`).join('');
          return `<div class="up"><img src="${G.iconURL[p.icon] || ''}" alt=""><div class="upText"><b>${p.name}</b><span>${p.desc}</span><div class="dots">${dots}</div></div>
            <button class="buy seed${can ? '' : ' no'}" data-perk="${p.id}" ${max ? 'disabled' : ''}>${max ? 'Max' : `${seedImg}${cost}`}</button></div>`;
        }).join('');
      el.querySelectorAll('button[data-perk]').forEach((b) =>
        b.addEventListener('click', () => {
          if (NET.buyPerk(b.dataset.perk)) {
            G.audio.unlock();
            this.toast('Perk learned!', 'good');
            this.renderBook();
            this.setSeeds();
            G.game.save();
          } else {
            b.classList.remove('shake');
            void b.offsetWidth;
            b.classList.add('shake');
          }
        }),
      );
    } else if (tab === 'museum') {
      this.renderMuseum(el);
    } else if (tab === 'legacy') {
      this.renderLegacy(el);
    } else if (tab === 'trophies') {
      const rows = TROPHIES.map((t) => {
        const st = NET.trophy(t);
        const medals = t.tiers.map((g, i) => `<i class="m${i}${i < st.claimed ? ' on' : i < st.reached ? ' ready' : ''}" title="${MEDALS[i]}: ${fmt(g)}"></i>`).join('');
        const can = st.reached > st.claimed;
        const goal = st.done ? t.tiers[t.tiers.length - 1] : st.next;
        const prog = st.done ? 1 : Math.min(1, st.v / goal);
        const label = st.done ? `All ${t.tiers.length} medals won!` : `${MEDALS[st.claimed]}: ${fmt(Math.min(st.v, goal))} / ${fmt(goal)} ${t.unit}`;
        const btn = can ? `<button class="buy seed" data-claim="${t.id}">${seedImg}+${TROPHY_SEEDS[st.claimed]}</button>` : '';
        return `<div class="up trophy${can ? ' can' : ''}${st.done ? ' done' : ''}"><span class="tpic"><img src="${G.iconURL[t.icon] || G.iconURL.trophy}" alt=""></span><div class="upText"><b>${t.name}</b><span>${label}</span><u class="tbar"><s style="width:${Math.round(prog * 100)}%"></s></u><div class="medals">${medals}</div></div>${btn}</div>`;
      });
      const won = TROPHIES.reduce((a, t) => a + NET.trophy(t).claimed, 0), all = TROPHIES.reduce((a, t) => a + t.tiers.length, 0);
      el.innerHTML = `<div class="seedBank"><img src="${G.iconURL.trophy}" alt=""><div><b>${won} / ${all} medals</b><span>lifetime goals across every farm · each medal pays valley seeds</span></div></div>` + rows.join('');
      el.querySelectorAll('button[data-claim]').forEach((b) =>
        b.addEventListener('click', () => {
          const n = NET.claimTrophy(b.dataset.claim);
          if (!n) return;
          G.audio.star();
          this.toast(`Medal won! +${n} seeds`, 'good');
          this.renderBook();
          const tb = $('modalBody').querySelector('.tabs button[data-t="trophies"]');
          const left = NET.trophiesReady().length;
          if (tb) tb.innerHTML = `Trophies${left ? ` <i class="tdot">${left}</i>` : ''}`;
          this.setSeeds();
          G.game.save();
        }),
      );
    } else if (tab === 'orders') {
      NET.ensureRequests();
      if (S.level < NET.ORDERS_LEVEL) {
        el.innerHTML = `<p class="hint">The market town will start sending orders when you reach level ${NET.ORDERS_LEVEL}. Orders pay cash and valley seeds.</p>`;
        return;
      }
      el.innerHTML =
        `<p class="hint">Folk in the market town want goods from your farms. Every sale on any farm counts toward these orders, and finished orders pay out at once.</p>` +
        S.requests
          .map((r) => {
            const items = r.items
              .map((it) => `<div class="ritem${it.have >= it.n ? ' ok' : ''}"><img src="${G.iconURL[it.type]}" alt=""><span>${Math.min(it.have, it.n)}/${it.n}</span><u><s style="width:${Math.round((it.have / it.n) * 100)}%"></s></u></div>`)
              .join('');
            return `<div class="req"><b>For ${r.who}</b><div class="ritems">${items}</div><div class="rrew"><img src="${G.iconURL.bill}" alt="">${fmt(r.cash)}<span>${seedImg}+${r.seeds}</span></div></div>`;
          })
          .join('') +
        `<p class="hint">Orders finished: <b>${S.stats.requests || 0}</b> · Daily gift streak: <b>${(S.daily && S.daily.streak) || 0}</b> day${(S.daily && S.daily.streak) === 1 ? '' : 's'}</p>`;
    } else if (tab === 'mastery') {
      const types = [];
      for (const id of FARM_ORDER) if (NET.owned(id)) for (const t of this.farmGoods(id)) if (!types.includes(t)) types.push(t);
      el.innerHTML =
        `<p class="hint">Sell more of a product to master it. Each tier adds ${Math.round(MASTERY.bonus * 100)}% to its price for good, plus 2 seeds.</p><div class="mastery">` +
        types
          .map((t) => {
            const m = NET.masteryNext(t);
            const stars = Array.from({ length: m.max }, (_, i) => `<i class="${i < m.tier ? 'on' : ''}"></i>`).join('');
            return `<div class="mcell"><img src="${G.iconURL[t]}" alt=""><b>${PRODUCTS[t].name}</b><span class="mst">${stars}</span><u><s style="width:${Math.round(m.prog * 100)}%"></s></u><em>${m.next ? `${fmt(m.n)} / ${fmt(m.next)} sold` : 'Mastered!'}</em></div>`;
          })
          .join('') +
        '</div>';
    } else if (tab === 'seasons') {
      const se = NET.season();
      const left = Math.ceil(((1 - se.k) * SEASON_LEN) / 60);
      el.innerHTML =
        `<p class="hint">The valley turns through the seasons as you play: one season every ${Math.round(SEASON_LEN / 60)} minutes. Goods in season sell for <b>${Math.round(SEASONS[se.i].bonus * 100)}%</b> more on every farm. It is <b>${se.name}</b> now, for about ${left} more minute${left === 1 ? '' : 's'}.</p>` +
        SEASONS.map((s, i) => {
          const goods = Object.keys(PRODUCTS).filter((t) => PRODUCTS[t].season === i && PRODUCTS[t].price > 0);
          return `<div class="seasonRow s${i}${i === se.i ? ' now' : ''}"><b><i class="sdot"></i>${s.name}</b><div>${goods.map((t) => `<img src="${G.iconURL[t]}" alt="${PRODUCTS[t].name}" title="${PRODUCTS[t].name}">`).join('')}</div></div>`;
        }).join('') +
        `<p class="hint">Golden hour comes every evening before sunset: everything sells for 10% more. After a rain shower, look for the rainbow: golden crops grow far more often while it lasts.</p>`;
    } else if (tab === 'farms') {
      el.innerHTML = FARM_ORDER.map((id) => {
        const def = FARM_DEFS[id];
        const own = NET.owned(id);
        const rec = S.farms[id];
        const n = NET.stars(id);
        const stars = [0, 1, 2].map((i) => `<i class="${i < n ? 'on' : ''}"></i>`).join('');
        return `<div class="farmRow${own ? '' : ' locked'}" style="--c:${def.color}"><img src="${G.iconURL[def.start.shelf]}" alt=""><div><b>${def.name}</b><span>${own ? `${Math.round(NET.progress(id) * 100)}% built · earned ${fmt((rec && rec.earned) || 0)}` : `Needs ${def.starsReq} stars${def.space && !rocketBuilt(S) ? ', the rocket' : ''} and ${fmt(NET.farmCost(id))}`}</span></div><span class="fst">${own ? stars : ''}</span></div>`;
      }).join('') + `<p class="hint">Earn a star on a farm for opening every stall, for hiring every helper and for building everything. Stars open new farms on the valley map, and each one brings 5 seeds. The planet farms also need the rocket from Starfield Station.</p>`;
    }
  }

  openDaily(gift) {
    const seedImg = `<img src="${G.iconURL.seeds}" alt="">`;
    const days = Array.from({ length: 7 }, (_, i) => `<i class="${i < Math.min(gift.streak, 7) ? 'on' : ''}">${i + 1}</i>`).join('');
    this.openModal(
      'Daily gift',
      `<div class="daily"><div class="streak">${days}</div><p class="hint">Day ${gift.streak} in a row. Come back tomorrow for a bigger gift.</p>
      <div class="gift"><span>${seedImg}+${gift.seeds}</span><span><img src="${G.iconURL.bill}" alt="">+${fmt(gift.cash)}</span></div>
      <button class="buy big" id="btnGift">Collect</button></div>`,
    );
    let got = false;
    const take = () => {
      if (got) return;
      got = true;
      NET.addSeeds(gift.seeds);
      G.game.earn(gift.cash, G.player.pos.clone().setY(2.4), 'big');
      G.audio.coin();
      G.game.save();
    };
    this.onClose = take;
    $('btnGift').addEventListener('click', () => this.closeModal());
  }
  // For farmers who reach the end of the valley: the way to the stars.
  openWelcome3() {
    G.S.seen3 = true;
    this.openModal(
      'To the stars',
      `<div class="welcome"><img src="${G.iconURL.rocketship}" alt=""><p>Past the grove, engineers are building <b>Starfield Station</b>: a space farm with a launch pad. Finish its rocket to fly beyond the sky.</p>
      <img src="${G.iconURL.planet}" alt=""><p>Three <b>planet farms</b> wait out there, with alien crops, alien animals and friendly <b>alien helpers</b>. Open the <b>Stars</b> view on the map to see them.</p>
      <img src="${G.iconURL.trophy}" alt=""><p>New <b>trophies</b> in the almanac pay seeds for lifetime goals, and new perks and higher upgrade levels await.</p></div>
      <button class="buy big" id="btnW3">Show me</button>`,
    );
    $('btnW3').addEventListener('click', () => {
      this.closeModal();
      G.map.show();
      G.map.setMode('valley', 'station');
    });
  }
  openWelcome2() {
    this.openModal(
      'A bigger valley',
      `<div class="welcome"><img src="${G.iconURL.map}" alt=""><p>Clover Hollow has neighbours now. Open the <b>Valley</b> map to buy new farms by the sea, in the snowy hills and in an autumn grove.</p>
      <img src="${G.iconURL.goldstar}" alt=""><p>Each farm has three <b>stars</b> to earn. Your finished Clover Hollow already has some!</p>
      <img src="${G.iconURL.seeds}" alt=""><p><b>Valley seeds</b> buy perks that help every farm. Here are a few to start.</p></div>
      <button class="buy big" id="btnW2">Let's go</button>`,
    );
    const stars = NET.checkStars('hollow');
    if (!stars) NET.addSeeds(3);
    this.refreshHud();
    $('btnW2').addEventListener('click', () => {
      this.closeModal();
      G.map.show();
    });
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
    el.className = 'bubble' + (c.vip ? ' vip' : '');
    el.innerHTML = (c.vip ? `<img class="vc" src="${G.iconURL.crown}" alt="">` : '') + `<img src="${G.iconURL[c.type]}" alt=""><span></span>`;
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
    // name tag over the compost bin while you are nearby
    if (G.player && G.started) {
      if (!this.compTag) {
        this.compTag = document.createElement('div');
        this.compTag.className = 'wtag';
        this.compTag.textContent = 'Compost bin';
        this.labels.appendChild(this.compTag);
      }
      const near = Math.hypot(G.player.pos.x - COMPOST_POS.x, G.player.pos.z - COMPOST_POS.z) < 9;
      _v.set(COMPOST_POS.x + 0.4, 2.3, COMPOST_POS.z);
      this.project(_v, p);
      const show = near && p.vis;
      this.compTag.style.display = show ? '' : 'none';
      if (show) this.compTag.style.transform = `translate(${p.x | 0}px, ${p.y | 0}px) translate(-50%, -100%)`;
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

Object.assign(UI.prototype, Panels, ShopUI);
