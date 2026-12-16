# Clover Hollow

A cozy 3D farm-and-market game for the browser and Android. Walk your farmer through sunny low-poly farms, pick crops, stock market stalls for visiting shoppers and spend your earnings to grow. Version 2.0 turns the single farm into a valley of four farms, each with its own landscape, goods and helpers, tied together by a shared wallet, valley perks and orders from the market town. There are no ads, timers or fail states.

## Play

**Android:** install `release/CloverHollow-2.0.apk` on the phone (allow installing from your browser or file manager when Android asks). The game runs fully offline and the app asks for no permissions. Version 2.0 installs over 1.0 and 1.1 and keeps your farm: it becomes Clover Hollow in the new valley, with its stars already earned.

**Browser:** open `dist/index.html` in a browser (serve the folder over HTTP, e.g. `python3 -m http.server` inside `dist/`).

- **Move:** drag anywhere on the screen, or use WASD / arrow keys. Scroll or pinch to zoom.
- **Harvest:** walk over ripe crops, and past the fishing pier, sheep, cows, mushroom logs and maple taps to collect what they make.
- **Stock and cook:** walk up to a stall, kitchen or truck while carrying the right goods.
- **Build:** stand on a price tag to pay for it bit by bit.
- **Valley:** opens the map. Buy new farms, travel between them and see what each one has saved for you.
- **Almanac:** valley perks, market-town orders, product mastery, the seasons and your farms.

## The valley

| Farm | Landscape | Goods |
|---|---|---|
| Clover Hollow | green meadow | carrots, tomatoes, corn, eggs, soup, bread, apple juice, pumpkins, honey |
| Saltwind Bay | beach and sea, with a pier and lighthouse | strawberries, watermelons, jam, lemonade, fish, smoked fish |
| Frostpine Ridge | snowy mountains | potatoes, blueberries, stew, wool scarves, milk, cheese |
| Amberleaf Grove | autumn woods | grapes, sunflowers, grape juice, mushrooms, maple syrup, roast chestnuts, pancakes |

- **Farm stars:** each farm has three: every stall open, every helper hired, everything built. Stars plus cash buy the next farm, and each star brings 5 valley seeds.
- **Savings:** farms you are not standing in keep earning through their helpers (for 2 hours, more with perks). Travel there to pick the money up at the register, or collect it from the map with the Valley courier perk.
- **Valley seeds and perks:** seeds come from levels, stars, quests, mastery and orders. They buy 12 perks that help every farm: faster helpers, quicker crops, more shoppers, golden crops, bigger savings, more clovers and more.
- **Market-town orders:** from level 5, the town asks for goods from your farms. Every sale anywhere counts, and finished orders pay cash and seeds.
- **Mastery:** every product has six mastery tiers. Each adds 6% to its price for good, plus seeds.
- **Seasons:** the valley turns from spring to winter as you play. Goods in season sell for 25% more, and each farm looks different every season: blossom in spring, falling leaves in autumn, snow in winter.
- **Golden hour and rainbows:** everything sells for 10% more in the evening light, and after a rain shower a rainbow makes golden crops far more common.
- **Daily gift:** come back each day for seeds and cash; the gift grows with your streak.
- Still here from 1.x: lucky clovers, market days, the farm dog, truck orders, helpers, golden crops, quests, day and night, rain, music, and auto-save with pay-outs for time away.

## Graphics

Everything is built from code: flat-shaded low-poly models, wind-blown grass that parts around the farmer, drifting cloud shadows, swaying trees, rippling ponds, an animated sea with foam on the shore, a turning lighthouse beam, glowing windows and lamps at night, falling petals, leaves and snow, and a 3D diorama of the whole valley for the map.

## Build

```sh
npm install
npm run build   # bundles src/ into dist/game.js and copies dist/index.html
```

Source lives in `src/`:

- `farms.js`: the four farms (fields, stations, producers, unlocks, quests).
- `data.js`: products, prices, upgrades, perks, seasons and mastery tuning.
- `network.js`: the save format, stars, savings, seeds, perks, orders and the daily gift.
- `models.js`, `models2.js`: every mesh, built procedurally.
- `world.js`: each farm's terrain and scenery.
- `nature.js`: grass, water, sea, season and sway shaders, weather and birds.
- `mapview.js`: the valley map.
- `game.js`: the rules of the farm you are in.

## Android app

`android/` is a small native app: a full-screen WebView that loads the game from the APK's own assets (`file:///android_asset/index.html`). `npm run build` writes those assets with the Fredoka font embedded, so nothing is fetched from the network. The page exposes `window.cloverApp` (`pause`, `resume`, `back`), which the activity calls to save and mute when the app goes to the background, pay out away earnings on return, and let the back button close an open window first.

Building needs JDK 17+ and the Android SDK (platform 36). Point `ANDROID_HOME` or `android/local.properties` at the SDK, then:

```sh
npm install
npm run apk     # builds the web assets, then android/app/build/outputs/apk/release/app-release.apk
npm run icons   # optional: re-renders the launcher icons from the game's models (needs Playwright)
```

Release builds are signed with the key named in `android/keystore.properties` (kept out of git). Without that file they fall back to the debug key. Android only installs an update over an existing install when it is signed with the same key, so keep the key to update the game without losing the farm.
