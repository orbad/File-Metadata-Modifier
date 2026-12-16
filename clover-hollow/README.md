# Clover Hollow

A cozy 3D farm-and-market game for the browser and Android. Walk your farmer through sunny low-poly farms, pick crops, stock market stalls for visiting shoppers and spend your earnings to grow. Version 2.0 turned the single farm into a valley of four farms. Version 3.0 goes to space: Starfield Station, a launch-site farm with a rocket, then three farms on other planets with alien crops, alien animals and alien helpers. All eight farms share one wallet, valley perks, trophies and orders from the market town. There are no ads, timers or fail states.

## Play

**Android:** install `release/CloverHollow-3.0.apk` on the phone (allow installing from your browser or file manager when Android asks). The game runs fully offline and the app asks for no permissions. Version 3.0 installs over 1.x and 2.0 and keeps your farms, stars, seeds and perks.

**Browser:** open `dist/index.html` in a browser (serve the folder over HTTP, e.g. `python3 -m http.server` inside `dist/`).

- **Move:** drag anywhere on the screen, or use WASD / arrow keys. Scroll or pinch to zoom.
- **Harvest:** walk over ripe crops, and past the fishing pier, sheep, cows, mushroom logs and maple taps to collect what they make.
- **Stock and cook:** walk up to a stall, kitchen or truck while carrying the right goods.
- **Build:** stand on a price tag to pay for it bit by bit.
- **Valley / Stars:** opens the map. Buy new farms, travel between them and see what each one has saved for you. Once you reach the grove, the **Stars** button switches to the star map of the planets.
- **Almanac:** valley perks, trophies, market-town orders, product mastery, the seasons and your farms.

## The valley

| Farm | Landscape | Goods |
|---|---|---|
| Clover Hollow | green meadow | carrots, tomatoes, corn, eggs, soup, bread, apple juice, pumpkins, honey |
| Saltwind Bay | beach and sea, with a pier and lighthouse | strawberries, watermelons, jam, lemonade, fish, smoked fish |
| Frostpine Ridge | snowy mountains | potatoes, blueberries, stew, wool scarves, milk, cheese |
| Amberleaf Grove | autumn woods | grapes, sunflowers, grape juice, mushrooms, maple syrup, roast chestnuts, pancakes |

## Beyond the sky (3.0)

| Farm | Landscape | Goods | Animals |
|---|---|---|---|
| Starfield Station | launch site with a habitat, radar dishes and a rocket pad, worked by astronauts | fizzberries, solar squash, fizzpop, astro snacks, galaxy cupcakes, moon eggs, star honey | moon hens, star bees |
| Planet Lumina | glowing violet world under two moons | glowberries, moonmelons, glow jam, cosmic sweaters, moon sorbet, glowshrooms | fluffles, plus a glowshroom grotto |
| Planet Bubblon | pink ocean world of bubbles and coral | jelly kelp, candy coral, bubblefruit, kelp noodles, bubble tea, jelly parfaits, bubble pearls | jellyfish, pearl puffers |
| Planet Crystara | crystal desert under a ringed giant | crystal carrots, comet corn, sun pears, crystal candy, nebula nectar, star jewels, stardust | rock rollers, stardust moths |

- **The rocket:** the last thing to build at Starfield Station. The planet farms need it, plus farm stars and cash. Flights between worlds get their own starry launch screen.
- **Alien helpers:** the planet farms hire friendly aliens; shoppers there are aliens and astronaut tourists. Your farmer wears a space helmet off Earth.
- **Star map:** the sun, the orbits, Earth and the three planets with their moons, with a pin for each farm and one back to the home valley.
- **Trophies:** twelve lifetime goals (money earned, shoppers, crops, trucks, orders, market days, stars, farms, planets, mastery, clovers, level), each with up to five medals from bronze to starlight. Every medal pays valley seeds.
- **New perks:** Star fame (prices on every farm), Hover backpack (carry more) and Warp savings (planet farms save more while you are away).
- **More levels:** the level curve is gentler past level 15, so levels keep coming on the far farms, and upgrades go higher (up to 20 basket levels, 25 market-charm levels).
- **Orders:** each market-town order now asks for goods from one farm, often the one you are on.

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

Everything is built from code: flat-shaded low-poly models, wind-blown grass that parts around the farmer, drifting cloud shadows, swaying trees, rippling ponds, an animated sea with foam on the shore, a turning lighthouse beam, glowing windows and lamps at night, falling petals, leaves and snow, a 3D diorama of the whole valley for the map, glowing alien plants, floating bubbles, crystal spires and a ringed giant in the sky, and a star map with the sun, orbits and planets.

## Build

```sh
npm install
npm run build   # bundles src/ into dist/game.js and copies dist/index.html
```

Source lives in `src/`:

- `farms.js`, `farms3.js`: the valley farms and the space farms (fields, stations, producers, unlocks, quests).
- `data.js`: products, prices, upgrades, perks, seasons and mastery tuning.
- `network.js`: the save format, stars, savings, seeds, perks, orders and the daily gift.
- `models.js`, `models2.js`, `models3.js`: every mesh, built procedurally (`models3.js` holds the space crops, alien animals, stations, rocket, scenery and planets).
- `world.js`: each farm's terrain and scenery.
- `nature.js`: grass, water, sea, season and sway shaders, weather and birds.
- `mapview.js`: the valley map and the star map.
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
