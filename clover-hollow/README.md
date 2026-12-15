# Clover Hollow

A cozy 3D farm-and-market game for the browser and Android. Walk your farmer through a sunny low-poly valley, pick crops, stock market stalls for visiting shoppers, collect your earnings and spend them to grow the farm. There are no ads, timers or fail states.

## Play

**Android:** install `release/CloverHollow-1.0.apk` on the phone (allow installing from your browser or file manager when Android asks). The game runs fully offline and the app asks for no permissions.

**Browser:** open `dist/index.html` in a browser (serve the folder over HTTP, e.g. `python3 -m http.server` inside `dist/`).

- **Move:** drag anywhere on the screen, or use WASD / arrow keys. Scroll or pinch to zoom.
- **Harvest:** walk over ripe crops.
- **Stock and cook:** walk up to a stall, pot, oven, press or truck while carrying the right goods.
- **Build:** stand on a price tag to pay for it bit by bit.

## What's inside

- 8 products (carrots, tomatoes, corn, eggs, soup, bread, apple juice, pumpkins) with three processing stations
- 34 unlockables: fields, stalls, kitchens, a chicken coop, a delivery truck dock, helpers, a cashier, field expansions and decorations
- A guided quest chain with a ground arrow, then endless generated goals
- Farm levels, six upgrade tracks, golden crops, truck orders and helpers that keep working while you're away
- A gentle day/night cycle, rain showers that speed up growth, fireflies, butterflies and generated music
- Auto-save in the browser's local storage; coming back to the game pays out what your helpers earned meanwhile

## Build

```sh
npm install
npm run build   # bundles src/ into dist/game.js and copies dist/index.html
```

Source lives in `src/`: `data.js` holds all tuning (prices, costs, quests, upgrades), `models.js` builds every mesh procedurally, and `game.js` holds the rules.

## Android app

`android/` is a small native app: a full-screen WebView that loads the game from the APK's own assets (`file:///android_asset/index.html`). `npm run build` writes those assets with the Fredoka font embedded, so nothing is fetched from the network. The page exposes `window.cloverApp` (`pause`, `resume`, `back`), which the activity calls to save and mute when the app goes to the background, pay out away earnings on return, and let the back button close an open window first.

Building needs JDK 17+ and the Android SDK (platform 36). Point `ANDROID_HOME` or `android/local.properties` at the SDK, then:

```sh
npm install
npm run apk     # builds the web assets, then android/app/build/outputs/apk/release/app-release.apk
npm run icons   # optional: re-renders the launcher icons from the game's models (needs Playwright)
```

Release builds are signed with the key named in `android/keystore.properties` (kept out of git). Without that file they fall back to the debug key. Android only installs an update over an existing install when it is signed with the same key, so keep the key to update the game without losing the farm.
