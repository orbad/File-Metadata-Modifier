# Clover Hollow

A cozy 3D farm-and-market game for the browser and Android. Walk your farmer through a sunny low-poly valley, pick crops, stock market stalls for visiting shoppers, collect your earnings and spend them to grow the farm. There are no ads, timers or fail states.

## Play

**Android:** install `release/CloverHollow-1.1.apk` on the phone (allow installing from your browser or file manager when Android asks). The game runs fully offline and the app asks for no permissions. Version 1.1 installs over 1.0 and keeps the farm.

**Browser:** open `dist/index.html` in a browser (serve the folder over HTTP, e.g. `python3 -m http.server` inside `dist/`).

- **Move:** drag anywhere on the screen, or use WASD / arrow keys. Scroll or pinch to zoom.
- **Harvest:** walk over ripe crops.
- **Stock and cook:** walk up to a stall, pot, oven, press or truck while carrying the right goods.
- **Build:** stand on a price tag to pay for it bit by bit.
- **Lucky clovers:** a glowing four-leaf clover sometimes sprouts somewhere on the farm. Walk over it for a coin bonus; every 5 you find raise all sale prices by 3% for good.

## What's inside

- 9 products (carrots, tomatoes, corn, eggs, soup, bread, apple juice, pumpkins, honey) with three processing stations and an apiary
- 37 unlockables: fields, stalls, kitchens, a chicken coop, beehives, a delivery truck dock, helpers, a beekeeper, a farm dog, a cashier, field expansions and decorations
- A farm dog that follows you, fetches coins from the register and sniffs out lucky clovers
- Lucky clovers that add a permanent luck bonus to prices, up to +36%
- Market days: bunting goes up over the stalls, crowds arrive and everything sells for 30% more for a while
- A guided quest chain with a ground arrow, then endless generated goals
- Farm levels, six upgrade tracks, golden crops, truck orders and helpers that keep working while you're away
- A gentle day/night cycle, rain showers that speed up growth (and leave clovers behind), fireflies, butterflies and generated music
- Wind-blown grass that parts around the farmer, drifting cloud shadows, rippling water, flocks of birds and footstep dust
- Auto-save in the browser's local storage; coming back to the game pays out what your helpers earned meanwhile

## Build

```sh
npm install
npm run build   # bundles src/ into dist/game.js and copies dist/index.html
```

Source lives in `src/`: `data.js` holds all tuning (prices, costs, quests, upgrades, luck and market days), `models.js` builds every mesh procedurally, `nature.js` holds the grass, water, cloud-shadow shaders and birds, `clover.js` the lucky clovers, and `game.js` the rules.

## Android app

`android/` is a small native app: a full-screen WebView that loads the game from the APK's own assets (`file:///android_asset/index.html`). `npm run build` writes those assets with the Fredoka font embedded, so nothing is fetched from the network. The page exposes `window.cloverApp` (`pause`, `resume`, `back`), which the activity calls to save and mute when the app goes to the background, pay out away earnings on return, and let the back button close an open window first.

Building needs JDK 17+ and the Android SDK (platform 36). Point `ANDROID_HOME` or `android/local.properties` at the SDK, then:

```sh
npm install
npm run apk     # builds the web assets, then android/app/build/outputs/apk/release/app-release.apk
npm run icons   # optional: re-renders the launcher icons from the game's models (needs Playwright)
```

Release builds are signed with the key named in `android/keystore.properties` (kept out of git). Without that file they fall back to the debug key. Android only installs an update over an existing install when it is signed with the same key, so keep the key to update the game without losing the farm.
