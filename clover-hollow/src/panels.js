// 4.0 screens, mixed into the UI class: daily tasks, boosters, expeditions, the curio museum,
// the Grand Harvest, the crew list, the right-hand HUD buttons and the find banner.
import { G } from './state.js';
import { fmt } from './util.js';
import { PRODUCTS, FARM, FARM_DEFS, UNLOCKS, TROPHIES } from './data.js';
import { BOOSTS, BOOST_MAX_SECS, CURIOS, CURIO_SETS, CURIO_COUNT, RARITY, TRIPS, HEIRLOOMS, heirCost, HARVEST_REQ, TRIP_LEVEL, TASK_LEVEL, ACORN_BONUS, CREW_MAX, crewNeed } from './data4.js';
import { boostLeft, boostCount, useBoost, boostDef, heir, uniqueCurios, setDone, addBoost, randomBoost } from './bonus.js';
import { haveCurio, setCount } from './curios.js';
import * as TR from './trips.js';
import * as TK from './tasks.js';
import * as LG from './legacy.js';
import * as NET from './network.js';
import { bindAdButtons } from './shopui.js';

const $ = (id) => document.getElementById(id);
const img = (k, cls = '') => `<img src="${G.iconURL[k] || ''}" alt=""${cls ? ` class="${cls}"` : ''}>`;
const mmss = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
const shake = (b) => {
  b.classList.remove('shake');
  void b.offsetWidth;
  b.classList.add('shake');
};

export const Panels = {
  // ---------- right-hand HUD ----------
  bindPanels() {
    const click = (id, f) =>
      $(id).addEventListener('click', () => {
        G.audio.init();
        G.audio.click();
        f();
      });
    click('btnTasks', () => this.openTasks());
    click('btnBoost', () => this.openBoosts());
    click('btnTrips', () => this.openTrips());
    $('chips').addEventListener('click', (e) => {
      if (e.target.closest('.chip.boost')) {
        G.audio.click();
        this.openBoosts();
      }
    });
  },
  refreshSide2() {
    this.setTasks();
    this.setBoosts();
    this.setTrips();
  },
  setTasks() {
    const btn = $('btnTasks');
    if (!TK.tasksUnlocked() || !G.S.tasks) {
      btn.hidden = true;
      return;
    }
    btn.hidden = false;
    $('tasksText').textContent = `${TK.tasksDone()}/3`;
    btn.classList.toggle('dot', TK.tasksReady() > 0);
    if (this.modalKind === 'tasks') this.renderTasks();
  },
  setBoosts(bump = false) {
    const btn = $('btnBoost');
    const n = boostCount();
    const any = n > 0 || BOOSTS.some((b) => boostLeft(b.id) > 0) || (G.S.stats.boosts || 0) > 0;
    btn.hidden = !any;
    $('boostText').textContent = n;
    if (bump && !btn.hidden) {
      btn.classList.remove('bump');
      void btn.offsetWidth;
      btn.classList.add('bump');
    }
    if (this.modalKind === 'boosts') this.renderBoosts();
  },
  setTrips() {
    const btn = $('btnTrips');
    if (!TR.tripsUnlocked()) {
      btn.hidden = true;
      return;
    }
    if (btn.hidden && G.started && !G.S.tripSeen) {
      G.S.tripSeen = true;
      setTimeout(() => this.toast('The balloon port is open: send expeditions under Trips', 'good'), 1500);
    }
    btn.hidden = false;
    const ready = TR.readyCount(), busy = TR.busyCount(), free = TR.freeSlot() >= 0;
    $('tripsText').textContent = ready ? `${ready} back` : busy ? `${busy} out` : 'ready';
    btn.classList.toggle('dot', ready > 0);
    if (this.modalKind === 'trips') this.renderTrips(true);
    return free;
  },
  // Active boosters show as chips above the season chip.
  updateBoostChips() {
    this._bcT = (this._bcT || 0) - G.dt;
    if (this._bcT > 0) return;
    this._bcT = 0.5;
    const on = BOOSTS.filter((b) => boostLeft(b.id) > 0);
    const key = on.map((b) => b.id).join(',');
    const box = $('boostChips');
    if (key !== this._bcKey) {
      this._bcKey = key;
      box.innerHTML = on.map((b) => `<button class="chip boost" data-b="${b.id}">${img(b.icon)}<b>${b.name}</b><span></span></button>`).join('');
    }
    for (const el of box.children) el.querySelector('span').textContent = mmss(boostLeft(el.dataset.b));
    if (this.modalKind === 'boosts') this.renderBoosts(true);
    if (this.modalKind === 'trips') this.renderTrips(true);
  },
  // A banner for something new: a curio, a finished set.
  findBanner(icon, title, sub) {
    const b = $('findBanner');
    b.innerHTML = `<span class="fpic">${img('c_' + icon)}</span><div><b>${title}</b><span>${sub}</span></div>`;
    b.classList.remove('on');
    void b.offsetWidth;
    b.classList.add('on');
    clearTimeout(this._fb);
    this._fb = setTimeout(() => b.classList.remove('on'), 3600);
  },

  // ---------- daily tasks ----------
  openTasks() {
    this.modalKind = 'tasks';
    TK.ensureTasks();
    this.openModal('Today', '<div id="taskBody"></div>', 'sheet');
    this.renderTasks();
  },
  renderTasks() {
    const el = $('taskBody');
    if (!el) return;
    if (!TK.tasksUnlocked() || !G.S.tasks) {
      el.innerHTML = `<p class="hint">Daily tasks start at level ${TASK_LEVEL}.</p>`;
      return;
    }
    const T = G.S.tasks;
    const rows = T.list
      .map((t, i) => {
        const btn = t.got ? '<span class="tick">✓</span>' : t.done ? `<button class="buy seed" data-task="${i}">${img('seeds')}+${TK.TASK_SEEDS}</button>` : '';
        return `<div class="up task${t.done ? ' done' : ''}${t.got ? ' got' : ''}">${img(TK.taskIcon(t))}<div class="upText"><b>${TK.taskText(t)}</b><u class="tbar"><s style="width:${Math.round((t.p / t.n) * 100)}%"></s></u><span>${fmt(t.p)} / ${fmt(t.n)}</span></div>${btn}</div>`;
      })
      .join('');
    const chest = T.chest
      ? '<span class="tick">✓</span>'
      : `<button class="buy${TK.chestReady() ? '' : ' no'}" data-chest="1" ${TK.chestReady() ? '' : 'disabled'}>Open</button>`;
    el.innerHTML =
      `<div class="seedBank">${img('clipboard')}<div><b>Daily tasks</b><span>Three new tasks every day · each one pays ${TK.TASK_SEEDS} seeds</span></div></div>` +
      rows +
      `<div class="up chestRow${TK.chestReady() ? ' can' : ''}">${img('chest')}<div class="upText"><b>Daily chest</b><span>Finish all three for 2 boosters, 4 seeds and ${img('bill', 'inl')}${fmt(TK.chestCash())}</span></div>${chest}</div>` +
      (T.chest && this.adButton('chest') ? `<div class="up adRow">${img('chest')}<div class="upText"><b>Bonus chest</b><span>A booster, 2 seeds and ${img('bill', 'inl')}${fmt(Math.round(TK.chestCash() / 2))}</span></div>${this.adButton('chest')}</div>` : '') +
      `<p class="hint">Tasks done in all: <b>${G.S.stats.tasks || 0}</b>. New tasks arrive at midnight.</p>`;
    el.querySelectorAll('button[data-task]').forEach((b) =>
      b.addEventListener('click', () => {
        if (!TK.claimTask(+b.dataset.task)) return shake(b);
        G.audio.star();
        this.toast(`+${TK.TASK_SEEDS} seeds`, 'good');
        this.setTasks();
        this.renderTasks();
        G.game.save();
      }),
    );
    bindAdButtons(el, {
      chest: () => {
        const id = randomBoost();
        addBoost(id);
        NET.addSeeds(2);
        const cash = Math.round(TK.chestCash() / 2);
        G.game.earn(cash, G.player.pos.clone().setY(2.4), 'big');
        G.audio.fanfare();
        this.toast(`Bonus chest: ${boostDef(id).name}, 2 seeds and ${fmt(cash)}!`, 'good');
        this.setBoosts(true);
        this.setSeeds(true);
      },
    });
    const cb = el.querySelector('button[data-chest]');
    if (cb)
      cb.addEventListener('click', () => {
        const r = TK.claimChest();
        if (!r) return shake(cb);
        G.audio.fanfare();
        G.fx.confetti(G.player.pos.clone().setY(2), 60);
        this.toast(`Chest opened: ${r.boosts.map((id) => boostDef(id).name).join(' and ')}, ${r.seeds} seeds and ${fmt(r.cash)}!`, 'good');
        this.setTasks();
        this.renderTasks();
        G.game.save();
      });
  },

  // ---------- boosters ----------
  openBoosts() {
    this.modalKind = 'boosts';
    this.openModal('Boosters', '<div id="boostBody"></div>', 'sheet');
    this.renderBoosts();
  },
  renderBoosts(tick = false) {
    const el = $('boostBody');
    if (!el) return;
    if (tick) {
      el.querySelectorAll('[data-left]').forEach((s) => {
        const l = boostLeft(s.dataset.left);
        s.textContent = l > 0 ? `Running · ${mmss(l)} left` : '';
      });
      return;
    }
    const free = this.adButton('booster');
    el.innerHTML =
      `<p class="hint">A booster runs for a few minutes while you play. Using one that is already running adds more time.</p>` +
      (free ? `<div class="up adRow">${img('gift')}<div class="upText"><b>Free booster</b><span>A surprise booster, up to 4 a day</span></div>${free}</div>` : '') +
      BOOSTS.map((b) => {
        const n = (G.S.boosts && G.S.boosts[b.id]) || 0;
        const full = boostLeft(b.id) >= BOOST_MAX_SECS - 1;
        const can = n > 0 && !full;
        return `<div class="up${boostLeft(b.id) > 0 ? ' running' : ''}">${img(b.icon)}<div class="upText"><b>${b.name} <em class="cnt">×${n}</em></b><span>${b.desc} · ${Math.round(b.secs / 60 * 10) / 10} min</span><span class="run" data-left="${b.id}">${boostLeft(b.id) > 0 ? `Running · ${mmss(boostLeft(b.id))} left` : ''}</span></div>
          <button class="buy${can ? '' : ' no'}" data-boost="${b.id}" ${can ? '' : 'disabled'}>Use</button></div>`;
      }).join('') +
      `<p class="hint">Find boosters in the daily chest, on expeditions, with VIP guests, in dig spots and every 5 levels.</p>`;
    bindAdButtons(el, {
      booster: () => {
        const id = randomBoost();
        addBoost(id);
        G.audio.star();
        this.toast(`Free booster: ${boostDef(id).name}!`, 'good');
        this.setBoosts(true);
      },
    });
    el.querySelectorAll('button[data-boost]').forEach((b) =>
      b.addEventListener('click', () => {
        if (!useBoost(b.dataset.boost)) return shake(b);
        G.audio.unlock();
        G.fx.confetti(G.player.pos.clone().setY(1.8), 30);
        this.toast(`${boostDef(b.dataset.boost).name}! ${boostDef(b.dataset.boost).desc}`, 'good');
        G.game.event('boost', b.dataset.boost, 1);
        this._bcT = 0;
        this.setBoosts();
        this.renderBoosts();
        G.game.save();
      }),
    );
  },

  // ---------- expeditions ----------
  openTrips() {
    this.modalKind = 'trips';
    this.openModal('Expeditions', '<div id="tripBody"></div>', 'sheet');
    this.renderTrips();
  },
  renderTrips(tick = false) {
    const el = $('tripBody');
    if (!el) return;
    const slots = TR.tripSlots();
    const key = slots.map((s) => (s ? s.id + (TR.tripReady(s) ? '!' : '') : '-')).join(',') + ':' + G.S.cash;
    if (tick && key.split(':')[0] === (this._tripKey || '').split(':')[0]) {
      el.querySelectorAll('[data-slot]').forEach((v) => {
        const s = slots[+v.dataset.slot];
        if (!s || TR.tripReady(s)) return;
        const k = Math.min(1, (Date.now() - s.start) / (s.end - s.start));
        v.querySelector('s').style.width = Math.round(k * 100) + '%';
        v.querySelector('.left').textContent = TR.timeLeft(s);
      });
      el.querySelectorAll('button[data-trip]').forEach((b) => {
        const t = TR.tripDef(b.dataset.trip);
        b.classList.toggle('no', TR.freeSlot() < 0 || G.S.cash < TR.tripCost(t));
      });
      return;
    }
    this._tripKey = key;
    const vessels = slots
      .map((s, i) => {
        const name = TR.vesselName(i);
        if (!s) return `<div class="vessel" data-slot="${i}">${img('balloon')}<div><b>${name}</b><span>Ready to go · pick a trip below</span></div></div>`;
        const t = TR.tripDef(s.id);
        if (TR.tripReady(s)) return `<div class="vessel back" data-slot="${i}">${img('balloon')}<div><b>${name}</b><span>Back from ${t.name}!</span></div><button class="buy" data-open="${i}">Open</button></div>`;
        const k = Math.min(1, (Date.now() - s.start) / (s.end - s.start));
        const hurry = this.adButton('trip', ` data-i="${i}"`);
        return `<div class="vessel out" data-slot="${i}">${img('balloon')}<div><b>${name}</b><span>Exploring ${t.name} · <em class="left">${TR.timeLeft(s)}</em></span><u class="tbar"><s style="width:${Math.round(k * 100)}%"></s></u>${hurry ? `<span class="hurry">${s.end - s.start <= 3600e3 ? 'Bring it home now' : 'Halve the time left'}</span>` : ''}</div>${hurry}</div>`;
      })
      .join('');
    const free = TR.freeSlot() >= 0;
    const dests = TRIPS.map((t) => {
      const open = TR.tripOpen(t);
      const set = CURIO_SETS.find((s) => s.id === t.set);
      const cost = TR.tripCost(t);
      const mins = Math.round(TR.tripMins(t));
      const time = mins >= 60 ? `${Math.floor(mins / 60)}h${mins % 60 ? ` ${mins % 60}m` : ''}` : `${mins} min`;
      const btn = open
        ? `<button class="buy${free && G.S.cash >= cost ? '' : ' no'}" data-trip="${t.id}">${img('bill')}${fmt(cost)}</button>`
        : `<span class="lockTxt">Own ${FARM_DEFS[t.gate].name}${t.gate === 'station' ? ' and its rocket' : ''}</span>`;
      return `<div class="up trip${open ? '' : ' locked'}"><span class="tpic">${img('c_' + set.items[3][0])}</span><div class="upText"><b>${t.name}</b><span>${t.blurb} · ${time}</span><span>Finds: ${set.name.toLowerCase()} (${setCount(t.set)}/4)</span></div>${btn}</div>`;
    }).join('');
    el.innerHTML =
      `<p class="hint">Trips go on in real time, even with the game closed. They bring home curios, boosters, seeds and more money than they cost.</p>` +
      `<h3 class="sec">Your vessels <em>· ${slots.length} at a time</em></h3>${vessels}<h3 class="sec">Where to?</h3>${dests}` +
      `<p class="hint">You get a sailboat with Saltwind Bay and a star shuttle once the rocket flies.</p>`;
    el.querySelectorAll('button[data-trip]').forEach((b) =>
      b.addEventListener('click', () => {
        if (!TR.sendTrip(b.dataset.trip)) return shake(b);
        G.audio.travel();
        this.toast(`Off to ${TR.tripDef(b.dataset.trip).name}!`, 'good');
        this.bumpCash();
        this.setTrips();
        this.renderTrips();
      }),
    );
    bindAdButtons(el, {
      trip: (b) => {
        if (!TR.hurryTrip(+b.dataset.i)) return;
        G.audio.travel();
        this.toast('A tailwind! Your balloon is hurrying home', 'good');
        this.setTrips();
      },
    });
    el.querySelectorAll('button[data-open]').forEach((b) =>
      b.addEventListener('click', () => {
        const r = TR.claimTrip(+b.dataset.open);
        if (!r) return shake(b);
        this.showLoot(r);
      }),
    );
  },
  showLoot(r) {
    const items = r.loot
      .map((l) => {
        if (l.kind === 'cash') return `<div class="loot">${img('bill')}<b>${fmt(l.n)}</b></div>`;
        if (l.kind === 'seeds') return `<div class="loot">${img('seeds')}<b>+${l.n} seeds</b></div>`;
        if (l.kind === 'boost') return `<div class="loot">${img(boostDef(l.id).icon)}<b>${boostDef(l.id).name}</b></div>`;
        const c = CURIOS[l.id];
        return `<div class="loot curio${l.fresh ? ' new' : ''}" style="--rc:${RARITY[c.r].color}">${img('c_' + l.id)}<b>${c.name}</b><span>${l.fresh ? 'New!' : 'Duplicate'} · ${RARITY[c.r].name}</span></div>`;
      })
      .join('');
    const sets = r.loot.filter((l) => l.completed).map((l) => CURIO_SETS.find((s) => s.id === l.set));
    this.openModal(
      `Back from ${r.trip.name}`,
      `<div class="lootGrid">${items}</div>${sets.map((s) => `<p class="setDone">${img('museum')}<b>${s.name} complete!</b> ${s.bonus}.</p>`).join('')}<button class="buy big" id="btnLoot">Lovely!</button>`,
    );
    this.modalKind = 'loot';
    G.audio.fanfare();
    G.fx.confetti(G.player.pos.clone().setY(2), 50);
    this.setTrips();
    this.setBoosts(true);
    this.setSeeds(true);
    $('btnLoot').addEventListener('click', () => this.openTrips());
  },

  // ---------- almanac tabs: museum and legacy ----------
  renderMuseum(el) {
    const n = uniqueCurios();
    el.innerHTML =
      `<div class="seedBank">${img('museum')}<div><b>${n} / ${CURIO_COUNT} curios</b><span>Every curio found makes everything sell for 1% more · now +${n}%</span></div></div>` +
      CURIO_SETS.map((s) => {
        const done = setDone(s.id);
        const cells = s.items
          .map(([id, name], r) => {
            const have = (G.S.curios && G.S.curios[id]) || 0;
            return `<div class="mcur${have ? ' have' : ''}" style="--rc:${RARITY[r].color}">${img('c_' + id)}<b>${have ? name : '???'}</b><em>${RARITY[r].name}${have > 1 ? ` · ×${have}` : ''}</em></div>`;
          })
          .join('');
        return `<div class="mset${done ? ' done' : ''}"><div class="mhead"><b>${s.name}</b><span>${done ? '✓ ' : ''}${s.bonus}</span><em>${setCount(s.id)}/4</em></div><div class="mgrid">${cells}</div></div>`;
      }).join('') +
      `<p class="hint">Dig where the ground sparkles, send expeditions and keep VIP guests happy to find more. Each farm hides its own set.</p>`;
  },
  renderLegacy(el) {
    const S = G.S;
    const acornImg = img('acorn');
    const preview = LG.acornPreview();
    const open = LG.harvestOpen();
    const can = LG.canHarvest();
    let card;
    if (!open) card = `<p class="hint">The Grand Harvest opens once you own ${FARM_DEFS[HARVEST_REQ].name}.</p>`;
    else
      card = `<div class="harvest"><b>The Grand Harvest</b><p>Throw the biggest feast the valley has seen. Your farms go back to the wild and you start again in Clover Hollow, with golden acorns that make every farm richer for good.</p>
        <p class="keep"><b>You keep:</b> your level, seeds, perks, trophies, mastery, clovers, curios, boosters, expeditions and heirlooms.<br><b>You start over:</b> farms, buildings, upgrades and money.</p>
        <div class="acornPreview">${acornImg}<span>Right now you would gather <b>${preview}</b> golden acorn${preview === 1 ? '' : 's'}</span></div>
        <p class="hint">Acorns grow with everything you earn in this valley (${fmt(S.stats.runEarned || 0)} so far). ${preview < 5 ? 'You need at least 5.' : ''}</p>
        <button class="danger gh${can ? '' : ' no'}" id="btnHarvest" ${can ? '' : 'disabled'}>Hold the Grand Harvest</button></div>`;
    el.innerHTML =
      `<div class="seedBank">${acornImg}<div><b>${fmt(S.acorns || 0)} golden acorns</b><span>${fmt(S.acornsEarned || 0)} earned in all · prices +${Math.round((S.acornsEarned || 0) * ACORN_BONUS * 100)}% for good · ${S.harvests || 0} Grand Harvest${S.harvests === 1 ? '' : 's'}</span></div></div>` +
      card +
      `<h3 class="sec">Heirlooms <em>· bought with acorns, kept forever</em></h3>` +
      HEIRLOOMS.map((h) => {
        const l = heir(h.id);
        const max = l >= h.max;
        const cost = heirCost(h, l);
        const ok = !max && (S.acorns || 0) >= cost;
        const dots = Array.from({ length: h.max }, (_, i) => `<i class="${i < l ? 'f' : ''}"></i>`).join('');
        return `<div class="up">${img(h.icon)}<div class="upText"><b>${h.name}</b><span>${h.desc}</span><div class="dots">${dots}</div></div><button class="buy acorn${ok ? '' : ' no'}" data-heir="${h.id}" ${max ? 'disabled' : ''}>${max ? 'Max' : `${acornImg}${cost}`}</button></div>`;
      }).join('');
    el.querySelectorAll('button[data-heir]').forEach((b) =>
      b.addEventListener('click', () => {
        if (!LG.buyHeir(b.dataset.heir)) return shake(b);
        G.audio.unlock();
        this.toast('Heirloom kept for good!', 'good');
        this.renderBook();
        G.game.save();
      }),
    );
    const hb = $('btnHarvest');
    if (hb)
      hb.addEventListener('click', () => {
        if (!LG.canHarvest()) return shake(hb);
        if (!hb.dataset.sure) {
          hb.dataset.sure = '1';
          hb.textContent = `Tap again: start anew with ${preview} acorns`;
          return;
        }
        G.game.save();
        LG.grandHarvest();
        hb.textContent = 'Here comes the feast…';
      });
  },

  // ---------- crew in the tool shed ----------
  crewHtml() {
    const helpers = UNLOCKS.filter((d) => d.kind === 'helper' && G.F.unlocked[d.id]);
    if (!helpers.length) return '';
    const rows = helpers
      .map((d) => {
        const h = G.helpers.find((x) => x.def.id === d.id);
        const c = h ? h.crew() : (G.F.crew && G.F.crew[d.id]) || { name: '…', lvl: 1, xp: 0 };
        const max = c.lvl >= CREW_MAX;
        const prog = max ? 1 : c.xp / crewNeed(c.lvl);
        return `<div class="crew"><span class="clvl">${c.lvl}</span><div><b>${c.name}</b><span>${d.name}${max ? ' · top of the class' : ` · ${fmt(c.xp)}/${fmt(crewNeed(c.lvl))} loads to level ${c.lvl + 1}`}</span><u class="tbar"><s style="width:${Math.round(prog * 100)}%"></s></u></div></div>`;
      })
      .join('');
    return `<h3 class="sec">Your crew <em>· helpers learn with every load: +5% speed per level, +1 carry every 2 levels</em></h3>${rows}`;
  },

  // ---------- welcomes ----------
  openWelcome4(gift) {
    G.S.seen4 = true;
    this.openModal(
      'New in the valley',
      `<div class="welcome">${img('clipboard')}<p><b>Daily tasks</b> under Today: three goals a day, seeds for each and a chest for all three.</p>
      ${img('b_grow')}<p><b>Boosters</b> speed up crops, shoppers and more for a few minutes. Here are ${gift} to start.</p>
      ${img('balloon')}<p><b>Expeditions</b> travel in real time and bring home curios, boosters and seeds.</p>
      ${img('museum')}<p><b>Curios</b>: dig where the ground sparkles and fill the museum for lasting bonuses.</p>
      ${img('crown')}<p><b>VIP guests</b> buy big and leave gifts, and your <b>helpers level up</b> as they work.</p>
      ${img('acorn')}<p>Ready for a fresh start? The <b>Grand Harvest</b> in the almanac trades your farms for golden acorns. Later farms now cost more, so every step counts.</p></div>
      <button class="buy big" id="btnW4">Let's see</button>`,
    );
    $('btnW4').addEventListener('click', () => this.closeModal());
  },
  openHarvestNote(note) {
    this.openModal(
      'A new valley',
      `<div class="welcome">${img('acorn')}<p>What a feast! You gathered <b>${note.acorns} golden acorns</b>. Everything now sells for <b>${Math.round((G.S.acornsEarned || 0) * ACORN_BONUS * 100)}%</b> more, on every farm, for good.</p>
      ${img('tag')}<p>Spend acorns on <b>heirlooms</b> in the almanac’s Legacy tab. Clover Hollow is waiting to be planted again.</p></div>
      <button class="buy big" id="btnHN">Start planting</button>`,
    );
    $('btnHN').addEventListener('click', () => this.closeModal());
  },
};
export { PRODUCTS, FARM, TROPHIES, TRIP_LEVEL, NET };
