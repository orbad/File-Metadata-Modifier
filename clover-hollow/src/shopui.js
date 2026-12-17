// 4.1 screens, mixed into the UI class: the shop with its wardrobe, and the small "watch a video"
// offers. Nothing here shows in versions without a shop (the plain web and HTML builds).
import { G } from './state.js';
import { fmt } from './util.js';
import { SHOP, OUTFITS, COATS, AD_SPOTS } from './shopdata.js';
import { BOOSTS } from './data4.js';
import * as ST from './store.js';

const $ = (id) => document.getElementById(id);
const img = (k, cls = '') => `<img src="${G.iconURL[k] || ''}" alt=""${cls ? ` class="${cls}"` : ''}>`;
const PLAY = '<svg class="play" viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="9.5" fill="rgba(255,255,255,.28)"/><path d="M8 5.6v8.8l7-4.4z" fill="#fff"/></svg>';
const shake = (b) => {
  b.classList.remove('shake');
  void b.offsetWidth;
  b.classList.add('shake');
};
const hm = (s) => (s >= 3600 ? `${Math.floor(s / 3600)}h ${Math.floor((s % 3600) / 60)}m` : `${Math.max(1, Math.ceil(s / 60))} min`);

export const ShopUI = {
  bindShop() {
    $('btnShop').addEventListener('click', () => {
      G.audio.init();
      G.audio.click();
      this.openShop();
    });
    $('adOffer').addEventListener('click', () => {
      const o = this._offer;
      this.hideOffer();
      if (!o || !ST.rewarded(o.spot, o.reward)) return;
    });
  },
  setShop() {
    $('btnShop').hidden = !ST.storeOn();
  },
  refreshShop() {
    this.setShop();
    if (this.modalKind === 'shop') this.renderShop();
  },
  // Re-draws whatever shows a video button, after a video or a change in what is offered.
  refreshAds() {
    if (this.modalKind === 'boosts') this.renderBoosts();
    if (this.modalKind === 'trips') this.renderTrips();
    if (this.modalKind === 'tasks') this.renderTasks();
    if (this.modalKind === 'shop') this.renderShop();
    if (this._offer && !ST.adReady(this._offer.spot)) this.hideOffer();
    if (G.titleAds) G.titleAds();
  },

  // A video button for one of the AD_SPOTS, or '' when that offer is not available now.
  adButton(spot, extra = '') {
    if (!ST.canOffer(spot)) return '';
    const wait = ST.adWait(spot);
    if (wait > 0) return `<span class="lockTxt">Again in ${hm(wait)}</span>`;
    return `<button class="buy ad${ST.hasPass() ? ' pass' : ''}" data-ad="${spot}"${extra}>${ST.hasPass() ? img('pass') : PLAY}${ST.adLabel()}</button>`;
  },
  // A pill above the HUD for a few seconds: "watch a video for …".
  adOffer(spot, text, reward) {
    if (!ST.adReady(spot)) return;
    this._offer = { spot, reward };
    const el = $('adOffer');
    el.innerHTML = `${ST.hasPass() ? img('pass') : PLAY}<span>${text}</span><em>${ST.hasPass() ? 'Free' : 'Video'}</em>`;
    el.hidden = false;
    el.classList.remove('on');
    void el.offsetWidth;
    el.classList.add('on');
    clearTimeout(this._offerT);
    this._offerT = setTimeout(() => this.hideOffer(), 12000);
  },
  hideOffer() {
    this._offer = null;
    clearTimeout(this._offerT);
    const el = $('adOffer');
    el.classList.remove('on');
    el.hidden = true;
  },

  // ---------- the shop ----------
  openShop() {
    this.modalKind = 'shop';
    this.openModal('Shop', '<div id="shopBody"></div>', 'sheet');
    this.renderShop();
  },
  renderShop() {
    const el = $('shopBody');
    if (!el) return;
    const sh = ST.shopState();
    const priceBtn = (p) => {
      if (p.kind === 'once' && ST.owns(p.id)) return '<span class="tick">✓</span>';
      const pr = ST.price(p.id);
      return pr ? `<button class="buy shopBuy" data-buy="${p.id}">${pr}</button>` : '<button class="buy no" disabled>…</button>';
    };
    const row = (p) => `<div class="up shopRow${p.kind === 'once' && ST.owns(p.id) ? ' got' : ''}">${img(p.icon)}<div class="upText"><b>${p.name}</b><span>${p.desc}</span></div>${priceBtn(p)}</div>`;
    const group = (g) => SHOP.filter((p) => p.group === g && !(p.id === 'starter_pack' && ST.owns(p.id)));
    const wearCard = (kind, id, def, product) => {
      const on = kind === 'outfit' ? sh.outfit === id : sh.coat === id;
      const have = kind === 'outfit' ? ST.ownsOutfit(id) : ST.ownsCoat(id);
      let act;
      if (on) act = '<span class="wearing">Wearing</span>';
      else if (have) act = `<button class="buy" data-wear="${kind}:${id}">Wear</button>`;
      else if (product) act = ST.price(product.id) ? `<button class="buy shopBuy" data-buy="${product.id}">${ST.price(product.id)}</button>` : '<button class="buy no" disabled>…</button>';
      else act = '<span class="lockTxt">In the starter pack</span>';
      return `<div class="wcard${on ? ' on' : ''}">${img((kind === 'outfit' ? 'o_' : 'd_') + id)}<b>${def.name}</b>${act}</div>`;
    };
    const productFor = (kind, id) => SHOP.find((p) => (kind === 'outfit' ? p.outfit === id : p.coat === id) && p.group === 'wear');
    const outfits = Object.keys(OUTFITS).map((id) => wearCard('outfit', id, OUTFITS[id], productFor('outfit', id))).join('');
    const coats = Object.keys(COATS).map((id) => wearCard('coat', id, COATS[id], productFor('coat', id))).join('');
    const pass = ST.hasPass()
      ? `<div class="seedBank passOn">${img('pass')}<div><b>Farmer’s pass</b><span>Every video reward is free for you. Thank you for supporting the valley!</span></div></div>`
      : '';
    const vids = ST.adsOn() || ST.hasPass()
      ? `<p class="hint">${ST.hasPass() ? 'Your pass gives' : 'Short videos, only when you choose, give'} ${Object.values(AD_SPOTS).map((a) => a.what).join(', ')}. Look for ${PLAY.replace('class="play"', 'class="play inl"')} buttons around the farm.</p>`
      : '';
    el.innerHTML =
      pass +
      group('special').map(row).join('') +
      `<h3 class="sec">Boosters <em>· ${BOOSTS.length} kinds in every crate</em></h3>` +
      group('boosts').map(row).join('') +
      `<h3 class="sec">Valley seeds <em>· for perks in the almanac</em></h3>` +
      group('seeds').map(row).join('') +
      `<h3 class="sec">Wardrobe <em>· your farmer</em></h3><div class="wgrid">${outfits}</div>` +
      `<h3 class="sec">Wardrobe <em>· your dog</em></h3><div class="wgrid">${coats}</div>` +
      vids +
      `<div class="shopFoot"><p class="hint${ST.isTest() ? ' test' : ''}">${ST.shopNote()}</p>
        <button class="buy alt" id="btnRestore">Restore purchases</button>${ST.privacyChoices() ? '<button class="buy alt" id="btnPrivacy2">Privacy and ad choices</button>' : ''}</div>`;
    el.querySelectorAll('button[data-buy]').forEach((b) =>
      b.addEventListener('click', () => {
        if (!ST.buy(b.dataset.buy)) return shake(b);
        b.classList.add('no');
        b.textContent = '…';
      }),
    );
    el.querySelectorAll('button[data-wear]').forEach((b) =>
      b.addEventListener('click', () => {
        const [kind, id] = b.dataset.wear.split(':');
        if (!ST.wear(kind, id)) return shake(b);
        G.audio.unlock();
        this.renderShop();
      }),
    );
    $('btnRestore').addEventListener('click', () => ST.restore());
    const pv = $('btnPrivacy2');
    if (pv) pv.addEventListener('click', () => ST.openPrivacyChoices());
  },
  // Called once a purchase is saved.
  purchased(p, restored, n = 1) {
    this.setBoosts(true);
    this.setSeeds(true);
    this.setTrips();
    if (restored) {
      this.toast(`Restored: ${p.name || (p.outfit ? OUTFITS[p.outfit].name : COATS[p.coat].name)}`, 'good');
      return;
    }
    G.audio.fanfare();
    if (G.player) G.fx.confetti(G.player.pos.clone().setY(2), 60);
    let text;
    if (p.outfit && p.group === 'wear') text = `The ${OUTFITS[p.outfit].name} outfit is yours. Looking good!`;
    else if (p.coat) text = `Your dog loves the ${COATS[p.coat].name.toLowerCase()} coat!`;
    else if (p.kind === 'pack') text = n > 1 ? `Your ${p.name.toLowerCase()} ×${n} has arrived` : `Your ${p.name.toLowerCase()} is here`;
    else text = `${p.name} is yours, for good`;
    this.toast(`Thank you! ${text}`, 'good');
  },
};

// Shared click handling for video buttons inside panels: each panel passes its own rewards.
export function bindAdButtons(root, rewards) {
  root.querySelectorAll('button[data-ad]').forEach((b) =>
    b.addEventListener('click', () => {
      const spot = b.dataset.ad;
      const f = rewards[spot];
      if (!f || !ST.rewarded(spot, () => f(b))) shake(b);
    }),
  );
}
