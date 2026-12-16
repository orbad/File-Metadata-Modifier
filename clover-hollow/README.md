# Clover Hollow

A cozy 3D farm-and-market game for the browser and Android. Walk your farmer through sunny low-poly farms, pick crops, stock market stalls for visiting shoppers and spend your earnings to grow. Version 2.0 turned the single farm into a valley of four farms. Version 3.0 goes to space: Starfield Station, a launch-site farm with a rocket, then three farms on other planets with alien crops, alien animals and alien helpers. Version 4.0 adds daily tasks, boosters, real-time expeditions, a museum of curios, VIP guests, helpers who level up and the Grand Harvest, a fresh start that makes every farm richer for good. All eight farms share one wallet, valley perks, trophies and orders from the market town. There are no ads, timers or fail states.

## Play

**Android:** install `release/CloverHollow-4.0.apk` on the phone (allow installing from your browser or file manager when Android asks). The game runs fully offline and the app asks for no permissions. Version 4.0 installs over every earlier version and keeps your farms, stars, seeds, perks and trophies.

**Share with friends:** send them `release/CloverHollow-4.0.html`. It is the whole game in one file (game, 3D engine and font included) and runs with no internet. Each person who opens it in their own browser gets their own farm, saved in that browser, so nobody shares or overwrites anyone else's progress. To keep their farm, friends should open the file in Chrome, Safari, Firefox or Edge rather than a chat app's built-in preview; the title screen says so if it cannot save. You can also put the file on any static web host and send the link: that is the easiest way for phones, and every visitor still gets their own save. On Android the APK works too.

**Browser:** open `dist/index.html` in a browser (serve the folder over HTTP, e.g. `python3 -m http.server` inside `dist/`). `npm run build` also writes the one-file version to `dist/CloverHollow.html`.

- **Move:** drag anywhere on the screen, or use WASD / arrow keys. Scroll or pinch to zoom.
- **Harvest:** walk over ripe crops, and past the fishing pier, sheep, cows, mushroom logs and maple taps to collect what they make.
- **Stock and cook:** walk up to a stall, kitchen or truck while carrying the right goods.
- **Build:** stand on a price tag to pay for it bit by bit.
- **Valley / Stars:** opens the map. Buy new farms, travel between them and see what each one has saved for you. Once you reach the grove, the **Stars** button switches to the star map of the planets.
- **Almanac:** valley perks, trophies, the curio museum, market-town orders, product mastery, the seasons, your farms and the Grand Harvest.
- **Today, Boosts, Trips:** the buttons on the right: daily tasks, boosters and expeditions.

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

## Deeper farming (4.0)

- **Daily tasks:** from level 3, three tasks a day (sell, serve, harvest, finish orders, dig, send an expedition, host a VIP and more). Each pays 2 seeds; all three open the daily chest with 2 boosters, 4 seeds and cash.
- **Boosters:** Growth spurt (crops and animals twice as fast), Town crier (twice the shoppers), Golden glow (golden crops far more common), Coffee break (you and your helpers move faster) and Sale fever (everything sells for 50% more). Each runs for a few minutes, and using one again stacks more time up to 10 minutes. They come from tasks, expeditions, VIP guests, dig spots and every fifth level.
- **Expeditions:** from level 6, send a hot-air balloon to one of eight destinations, from the Whispering Woods (5 minutes) to the Comet Tail (4 hours), each opened by owning its farm. They travel in real time, even with the game closed, and bring home cash, seeds, boosters and curios. Owning Saltwind Bay and building the rocket each add a vessel, and the Explorer’s map heirloom adds up to two more.
- **Curios and the museum:** 32 curios in eight sets, one per farm, from Common to Legendary. Find them at sparkling dig spots that appear on your farm from level 4, on expeditions and as VIP gifts. Each new curio adds 1% to all prices; finishing a set gives a lasting bonus (faster crops, richer trucks, quicker helpers, more order seeds, bigger savings, more golden crops, more shoppers, higher prices).
- **VIP guests:** from level 6, a food critic, the mayor, a travelling queen, a star admiral, alien royalty or a space celebrity may come by. They want a lot, pay three times the price and leave a gift.
- **Crew levels:** every helper has a name and learns with each load, up to level 10: faster at every level, one more carry every two levels, and their farm saves more while you are away. See your crew in the tool shed.
- **Grand Harvest:** once you own Frostpine Ridge, the Legacy tab of the almanac can trade your farms for golden acorns (more the more you earned this run). You keep your level, seeds, perks, trophies, mastery, curios, boosters and heirlooms; farms, buildings, upgrades and money start over. Every acorn ever gathered adds 1% to prices for good, and acorns buy 13 heirlooms: higher prices, faster crops, a loyal crew, cheaper land, a nest egg to start with, more expedition room and more.
- **Steadier climb:** each farm now costs more than the one before, and its cheap first builds cost a little more, so a new farm opens up one building at a time instead of all at once. Market charm and town orders pay a little less. Boosters, expeditions and the museum give the extra push.
- **Easier to read:** larger text everywhere, darker text colours, and the compost bin moved away from the stalls with its own sign.

## Graphics

Everything is built from code: flat-shaded low-poly models, wind-blown grass that parts around the farmer, drifting cloud shadows, swaying trees, rippling ponds, an animated sea with foam on the shore, a turning lighthouse beam, glowing windows and lamps at night, falling petals, leaves and snow, a 3D diorama of the whole valley for the map, glowing alien plants, floating bubbles, crystal spires and a ringed giant in the sky, and a star map with the sun, orbits and planets.

## Build

```sh
npm install
npm run build   # bundles src/ into dist/game.js and copies dist/index.html
```

Source lives in `src/`:

- `farms.js`, `farms3.js`: the valley farms and the space farms (fields, stations, producers, unlocks, quests).
- `pace.js`: how unlock and farm prices climb from farm to farm.
- `data4.js`, `bonus.js`: 4.0 tuning (boosters, curios, expeditions, VIP guests, crew, heirlooms) and every lasting bonus in one place.
- `tasks.js`, `trips.js`, `curios.js`, `legacy.js`, `panels.js`: daily tasks, expeditions, dig spots and the museum, the Grand Harvest, and their screens.
- `data.js`: products, prices, upgrades, perks, seasons and mastery tuning.
- `network.js`: the save format, stars, savings, seeds, perks, orders and the daily gift.
- `models.js`, `models2.js`, `models3.js`, `models4.js`: every mesh, built procedurally (`models3.js` holds the space crops, alien animals, stations, rocket, scenery and planets; `models4.js` the curios, booster and expedition icons).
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
