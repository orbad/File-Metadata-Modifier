// The shop and rewarded videos. The game talks to one of three providers:
//  - native: the phone app (the Flutter app in mobile/ on Android and iOS, or the older Java app in
//    android/) with Google Play or App Store purchases and AdMob rewarded videos. A purchase is
//    granted only when the store reports it as paid, and it is confirmed back to the store
//    (consumed, acknowledged or finished) only after the reward is saved,
//    so a crash in between can never lose a purchase or pay it twice.
//    An app built without your own IDs (see mobile/monetization.example.json) is a demo: it says
//    so, plays Google's test videos and hands out shop items for free.
//  - test: add ?store=test to the address to try everything in a browser: videos are a short card
//    and purchases are free. Never on by default.
//  - none: the plain web and one-file HTML versions: no shop and no video offers.
import { G } from './state.js';
import { SHOP, SHOP_BY_ID, AD_SPOTS, OUTFITS, COATS } from './shopdata.js';
import { BOOSTS } from './data4.js';
import { addBoost } from './bonus.js';

// The Java Android app adds window.CloverNative itself. The Flutter app (Android and iOS) adds a
// CloverChannel that carries JSON messages instead; this wraps it in the same six methods.
function native() {
  if (typeof window === 'undefined') return null;
  if (window.CloverNative) return window.CloverNative;
  const ch = window.CloverChannel;
  if (!ch || typeof ch.postMessage !== 'function') return null;
  const send = (m, ...a) => ch.postMessage(JSON.stringify({ m, a }));
  window.CloverNative = {
    ready: (products) => send('ready', products),
    buy: (id) => send('buy', id),
    finish: (token, consumable) => send('finish', token, !!consumable),
    restore: () => send('restore'),
    showAd: (spot) => send('showAd', spot),
    privacyOptions: () => send('privacyOptions'),
  };
  return window.CloverNative;
}
let provider = 'none';
const state = { ads: false, billing: false, privacy: false, demo: false, store: 'Google Play' };
// 'Google Play' or 'App Store', as the app reports it, ready for a sentence: "Google Play", "the App Store".
const storeName = () => (state.store === 'App Store' ? 'the App Store' : 'Google Play');
const StoreName = () => storeName().replace(/^t/, 'T');
const prices = {};
let adPending = null; // { spot, done }

export const storeOn = () => provider !== 'none';
export const providerName = () => provider;
export const adsOn = () => provider === 'test' || (provider === 'native' && state.ads);
export const privacyChoices = () => provider === 'native' && state.privacy;
export const isTest = () => provider === 'test' || (provider === 'native' && state.demo);
// Real store purchases (not the browser test shop or a demo build).
const playStore = () => provider === 'native' && !state.demo;
// The line under the shop: what kind of shop this is, or why nothing has a price yet.
export function shopNote() {
  if (provider === 'test') return 'Test shop: nothing is charged and videos are a short stand-in.';
  if (state.demo) return 'Demo build: nothing is charged, and the videos are Google’s test videos.';
  if (!state.billing && !Object.keys(prices).length)
    return `The shop opens when ${storeName()} is reachable. Check that you are online and signed in to it.`;
  return `Purchases are made through ${storeName()}. Everything you buy stays yours if you start the valley again or hold a Grand Harvest.`;
}

export function shopState() {
  const S = G.S;
  if (!S.shop) S.shop = {};
  const sh = S.shop;
  sh.owned = sh.owned || {};
  sh.tokens = sh.tokens || [];
  sh.outfit = sh.outfit || 'classic';
  sh.coat = sh.coat || 'golden';
  sh.ads = sh.ads || { day: '', n: {}, last: {} };
  return sh;
}
export const owns = (id) => !!shopState().owned[id];
export const hasPass = () => owns('farmers_pass');
export const ownsOutfit = (o) => o === 'classic' || Object.values(SHOP_BY_ID).some((p) => p.outfit === o && owns(p.id));
export const ownsCoat = (c) => c === 'golden' || Object.values(SHOP_BY_ID).some((p) => p.coat === c && owns(p.id));
export const outfitLook = () => (OUTFITS[shopState().outfit] || OUTFITS.classic).look;
export const coatLook = () => COATS[shopState().coat] || COATS.golden;
export const price = (id) => prices[id] || (isTest() ? SHOP_BY_ID[id].price : null);

// ---------- rewarded videos ----------
const today = () => {
  const d = new Date();
  return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
};
function adBook() {
  const a = shopState().ads;
  if (a.day !== today()) {
    a.day = today();
    a.n = {};
  }
  a.last = a.last || {};
  return a;
}
export const adUsed = (spot) => adBook().n[spot] || 0;
export const adLeft = (spot) => Math.max(0, AD_SPOTS[spot].cap - adUsed(spot));
// Seconds until the spot can be used again (for spots with a wait between uses).
export const adWait = (spot) => {
  const cool = AD_SPOTS[spot].cool || 0;
  const last = adBook().last[spot] || 0;
  return Math.max(0, Math.ceil((last + cool * 1000 - Date.now()) / 1000));
};
// Whether to show an offer at all: videos can play here (or the pass makes them free) and
// today's limit is not used up.
export const canOffer = (spot) => (adsOn() || hasPass()) && adLeft(spot) > 0;
export const adReady = (spot) => canOffer(spot) && adWait(spot) === 0;
export const adLabel = () => (hasPass() ? 'Free' : 'Watch');

// Runs `reward` after a finished video (or at once with the Farmer's pass). Returns false if the
// offer is not available now.
export function rewarded(spot, reward) {
  if (!adReady(spot) || adPending) return false;
  const pay = () => {
    const a = adBook();
    a.n[spot] = (a.n[spot] || 0) + 1;
    a.last[spot] = Date.now();
    reward();
    G.game.save();
    G.ui.refreshAds && G.ui.refreshAds();
  };
  if (hasPass()) {
    pay();
    return true;
  }
  adPending = { spot, pay };
  muteForAd(true);
  if (provider === 'native') native().showAd(spot);
  else testAd(spot);
  return true;
}
function adResult(spot, earned, reason) {
  const p = adPending;
  adPending = null;
  muteForAd(false);
  if (!p) return;
  if (earned) p.pay();
  else if (reason === 'unavailable') G.ui.toast('No video is ready right now. Try again in a little while', 'warn');
  else G.ui.toast('The video ended early, so there is no reward this time', 'warn');
}
function muteForAd(on) {
  G.adShowing = on;
  const ctx = G.audio && G.audio.ctx;
  if (!ctx) return;
  if (on && ctx.state === 'running') ctx.suspend().catch(() => {});
  if (!on && ctx.state === 'suspended') ctx.resume().catch(() => {});
}

// ---------- purchases ----------
export function buy(id) {
  if (!SHOP_BY_ID[id] || !storeOn()) return false;
  const p = SHOP_BY_ID[id];
  if (p.kind === 'once' && owns(id)) return false;
  if (playStore()) {
    if (!state.billing || !prices[id]) {
      G.ui.toast(`The shop is still connecting to ${storeName()}. Try again in a moment`, 'warn');
      return false;
    }
    native().buy(id);
  } else setTimeout(() => onPurchase({ id, token: provider + '-' + id + '-' + Date.now() }), 400);
  return true;
}
export function restore() {
  if (playStore()) native().restore();
  G.ui.toast(playStore() ? `Checking ${storeName()} for your purchases…` : `Nothing to restore in the ${state.demo ? 'demo' : 'test'} shop`, 'good');
}

// Gives what a product holds. Safe to call again for the same purchase: a pack's token is
// remembered, and a once-item is only given the first time.
function onPurchase({ id, token, restored, qty }) {
  const p = SHOP_BY_ID[id];
  if (!p || !token) return;
  // Google Play can let a player buy several of a pack at once.
  const n = Math.max(1, Math.min(99, qty | 0));
  const sh = shopState();
  let fresh = false;
  if (p.kind === 'once') {
    fresh = !sh.owned[id];
    sh.owned[id] = true;
    if (fresh) give(p);
  } else if (!sh.tokens.includes(token)) {
    fresh = true;
    for (let i = 0; i < n; i++) give(p);
    sh.tokens.push(token);
    if (sh.tokens.length > 40) sh.tokens.splice(0, sh.tokens.length - 40);
  }
  G.game.save();
  if (playStore()) native().finish(token, p.kind === 'pack');
  if (fresh) {
    if (p.outfit && !restored) wear('outfit', p.outfit);
    if (p.coat && !restored) wear('coat', p.coat);
    G.ui.purchased && G.ui.purchased(p, restored, n);
  }
  G.ui.refreshShop && G.ui.refreshShop();
}
function give(p) {
  const S = G.S;
  if (p.boostsEach) for (const b of BOOSTS) addBoost(b.id, p.boostsEach);
  if (p.seeds) {
    S.seeds = (S.seeds || 0) + p.seeds;
    G.ui.setSeeds && G.ui.setSeeds(true);
  }
  if (p.id === 'extra_balloon' && G.ui.setTrips) G.ui.setTrips();
}

// Puts on an owned outfit or dog coat.
export function wear(kind, id) {
  const sh = shopState();
  if (kind === 'outfit' && OUTFITS[id] && ownsOutfit(id)) {
    sh.outfit = id;
    if (G.player && G.player.dress) G.player.dress();
  } else if (kind === 'coat' && COATS[id] && ownsCoat(id)) {
    sh.coat = id;
    if (G.dog && G.dog.recoat) G.dog.recoat();
  } else return false;
  G.game.save();
  return true;
}

// ---------- start-up ----------
function fromNative(type, d) {
  if (type === 'state') {
    Object.assign(state, d);
    G.ui.refreshShop && G.ui.refreshShop();
    G.ui.refreshAds && G.ui.refreshAds();
  } else if (type === 'products') {
    for (const p of d) prices[p.id] = p.price;
    G.ui.refreshShop && G.ui.refreshShop();
  } else if (type === 'purchase') onPurchase(d);
  else if (type === 'pending') G.ui.toast('Your purchase is waiting for payment. It arrives as soon as it goes through', 'good');
  else if (type === 'failed') {
    if (d.reason !== 'canceled') G.ui.toast('That purchase did not go through. Nothing was charged', 'warn');
  } else if (type === 'ad') adResult(d.spot, !!d.earned, d.reason);
  else if (type === 'adLoading') {
    if (adPending) G.ui.toast('Getting a video ready…', 'good');
  } else if (type === 'restored') {
    if (d.error) G.ui.toast(`${StoreName()} could not be reached. Try again when you are online`, 'warn');
    else if (!d.count) G.ui.toast('No purchases to restore on this account', 'good');
  }
}

export function initStore() {
  shopState();
  const test = /[?&]store=test\b/.test(location.search);
  if (native()) provider = 'native';
  else if (test) provider = 'test';
  else provider = 'none';
}
// Called once the game is built: from here the Android app may send prices and purchases.
export function connectStore() {
  if (provider !== 'native') return;
  window.cloverStore = { fromNative: (type, json) => fromNative(type, typeof json === 'string' ? JSON.parse(json) : json) };
  native().ready(JSON.stringify(SHOP.map((p) => ({ id: p.id, consumable: p.kind === 'pack' }))));
}
export function openPrivacyChoices() {
  if (provider === 'native') native().privacyOptions();
}

// The browser test shop's stand-in for a video: a short card that can be closed early.
function testAd(spot) {
  const card = document.getElementById('adCard');
  let left = 3;
  const tick = () => {
    card.querySelector('b').textContent = left > 0 ? `Test video · ${left}` : 'Test video · done';
  };
  card.hidden = false;
  tick();
  const iv = setInterval(() => {
    left--;
    tick();
    if (left <= 0) finish(true);
  }, 700);
  const finish = (earned) => {
    clearInterval(iv);
    card.hidden = true;
    card.querySelector('button').onclick = null;
    adResult(spot, earned);
  };
  card.querySelector('button').onclick = () => finish(false);
}
