# Clover Hollow

A cozy 3D farm-and-market game for the browser, Android and iPhone. Walk your farmer through sunny low-poly farms, pick crops, stock market stalls for visiting shoppers and spend your earnings to grow. Version 2.0 turned the single farm into a valley of four farms. Version 3.0 goes to space: Starfield Station, a launch-site farm with a rocket, then three farms on other planets with alien crops, alien animals and alien helpers. Version 4.0 adds daily tasks, boosters, real-time expeditions, a museum of curios, VIP guests, helpers who level up and the Grand Harvest, a fresh start that makes every farm richer for good. All eight farms share one wallet, valley perks, trophies and orders from the market town. There are no timers, fail states or forced ads. Version 4.1 gives the phone app a shop and optional short videos, which only play when you tap one. The web version has neither. Version 4.2 moves the phone app to Flutter, so one app runs on both Android and iPhone.

## Play

**Android:** install `release/CloverHollow-4.2.apk` on the phone (allow installing from your browser or file manager when Android asks). The game itself runs offline. Only the optional videos and the shop go online. This APK is a **demo build** of the shop: it plays Google's test videos and gives shop items for free, and it says so in the shop. See [Turning on real videos and purchases](#turning-on-real-videos-and-purchases) to make it a store build. Version 4.2 installs over every earlier version, signed with the same key, and loads the game from the same kind of address, so your farms, stars, seeds, perks and trophies should carry over.

**iPhone and iPad:** the same app builds for iOS from `mobile/` on a Mac with Xcode. See [Phone app](#phone-app-flutter-android-and-ios).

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

## Shop and videos (phone app)

The **Shop** button (a gift box, on the right) and the video buttons only appear in the phone app (Android and iPhone). The browser, the one-file HTML and the shared web link stay free of both.

- **Videos you choose:** a short rewarded video, played only when you tap a button with a ▶ on it. You can watch one to double what your helpers saved while you were away (on the title screen or on return, 3 a day), hurry a balloon home (it halves the trip, or brings short trips home at once, 3 a day), get a free booster (4 a day, 4 hours apart), open a bonus chest after the daily chest (once a day) or dig deeper at a dig spot where you found a duplicate (5 a day). A video closed early gives nothing and does not count. Game sound pauses during a video.
- **Shop:** the starter pack (a booster of each kind, 30 seeds and the Sunday best outfit), the Farmer's pass (every video reward without the video), an extra balloon (one more expedition at a time), the harvest charm (25% more golden acorns from each Grand Harvest), booster crates, seed pouches, four farmer outfits and three dog coats.
- **Fair by design:** nothing is locked behind a purchase, no prices are hidden, and there are no loot boxes or timers that push you to pay. Purchases and your chosen outfit stay through a Grand Harvest and a fresh start of the valley. **Restore purchases** in the shop brings them back on a new phone.
- **Privacy:** where the law asks for it (the EU, the UK and some US states) Google's consent form appears on first start (and on iPhone, Apple's tracking question if you set it up in AdMob), and a **Privacy and ad choices** button appears in the settings and the shop. Videos are limited to content suitable for all ages.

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

## Phone app (Flutter, Android and iOS)

`mobile/` is a Flutter app that runs the game full screen in a web view, on Android and iOS from one code base. It loads the one-file game (`mobile/assets/game/index.html`, written by `npm run build`) from the app's own files, so the game plays offline. On Android it is loaded from `file:///android_asset/...`, the same kind of address as the earlier Java app, so saved farms carry over. On iOS it gets a fixed made-up `https://cloverhollow.invalid/` home, which gives the save a stable place to live and is never contacted. The page exposes `window.cloverApp` (`pause`, `resume`, `back`): the app calls them to save and mute in the background, pay out away earnings on return, and let Android's back button close an open window first.

- `lib/main.dart`: the game screen, app lifecycle, back button, full screen and portrait.
- `lib/store_bridge.dart`: the shop and the videos. It runs Google's consent form, AdMob rewarded videos (Google Mobile Ads plugin) and in-app purchases (Google Play Billing or StoreKit, through the `in_app_purchase` plugin). The page talks to it through a `CloverChannel` JavaScript channel, which `src/store.js` wraps as `window.CloverNative`.
- `lib/config.dart`: which ad unit to use, and whether this is a demo build.
- `test/store_bridge_test.dart`: tests for the purchase and message logic against a stand-in store (`flutter test`).

On the game side, `src/store.js` holds the rules and `src/shopdata.js` the catalog. A purchase is given only when the store reports it as paid. It is confirmed back to the store (consumed, acknowledged or finished) only after the farm is saved. Anything not yet confirmed is reported again later, and the game remembers what it already gave, so a crash can neither lose a purchase nor pay it twice. Add `?store=test` to the browser address to try the shop and videos on the web: purchases are free and a video is a three-second card.

Building needs Node, the Flutter SDK (3.50 or newer) and, for Android, JDK 17+ and the Android SDK; for iOS, a Mac with Xcode.

```sh
npm install
npm run app:apk   # Android APK: mobile/build/app/outputs/flutter-apk/app-release.apk
npm run app:aab   # Play Store bundle: mobile/build/app/outputs/bundle/release/app-release.aab
npm run app:ios   # on a Mac: App Store build (mobile/build/ios/ipa); or open mobile/ios/Runner.xcworkspace in Xcode
npm run icons     # optional: re-renders the Android and iOS icons from the game's models (needs Playwright)
```

Each `app:` script rebuilds the game first and passes `mobile/monetization.json` to Flutter when it exists. Android release builds are signed with the key named in `android/keystore.properties` (kept out of git), the same key as the earlier Java app, so the Flutter app installs over it as an update. Without that file they fall back to the debug key. Keep the key: Android only updates an app signed with the same key. For iOS, pick your Apple developer team under Signing & Capabilities in Xcode the first time.

`npm run app:aab` refuses to build until your own IDs are in `mobile/monetization.json`, so a demo build cannot reach the Play Store by mistake. For the App Store, always build with `npm run app:ios`, which passes the same file.

**The earlier Java app:** `android/` is the 4.1 Android app (a WebView with `StoreBridge.java`, built with `npm run apk` / `npm run aab` and `android/monetization.properties`). It works the same way on the page side and is kept until the Flutter app has proved itself on real phones; after that it can go.

## Turning on real videos and purchases

Until `mobile/monetization.json` exists, every build is a demo: Google's test videos, and a shop that gives items for free and says so. Debug builds always use Google's test videos, even with your IDs, so your own AdMob account never sees test traffic. Copy `mobile/monetization.example.json` to `mobile/monetization.json` (it stays out of git) and fill it in as you go.

**Both stores**

1. **AdMob** (admob.google.com): add the app twice, once for Android and once for iOS (bundle and package ID `com.cloverhollow.game`), and create one **Rewarded** ad unit in each. Put the two App IDs (they have a `~`) and the two ad unit IDs (they have a `/`) into `monetization.json`, then run `npm run build`.
2. **Privacy messages:** in AdMob, open Privacy & messaging and publish a European regulations (GDPR) message, a US states message and, for iOS, an IDFA explainer message. The app shows them by itself where needed; the last one leads into Apple's tracking question.
3. **Products:** create these 17 IDs, exactly as written, in both stores. The prices are suggestions; each store shows players their local price.

   | Product ID | Name | Type | Suggested price |
   |---|---|---|---|
   | `starter_pack` | Starter pack | One-time | $1.99 |
   | `farmers_pass` | Farmer's pass | One-time | $4.99 |
   | `extra_balloon` | Extra balloon | One-time | $2.99 |
   | `harvest_charm` | Harvest charm | One-time | $3.99 |
   | `boosters_5` | Booster crate | Consumable | $0.99 |
   | `boosters_15` | Big booster crate | Consumable | $2.99 |
   | `boosters_40` | Giant booster crate | Consumable | $6.99 |
   | `seeds_25` | Seed pouch | Consumable | $0.99 |
   | `seeds_90` | Seed sack | Consumable | $2.99 |
   | `seeds_350` | Seed barrel | Consumable | $9.99 |
   | `outfit_gardener` | Green thumb outfit | One-time | $0.99 |
   | `outfit_beekeeper` | Beekeeper outfit | One-time | $0.99 |
   | `outfit_starry` | Starry night outfit | One-time | $1.99 |
   | `outfit_royal` | Farm royalty outfit | One-time | $2.99 |
   | `coat_midnight` | Midnight dog coat | One-time | $0.99 |
   | `coat_snowy` | Snowy dog coat | One-time | $0.99 |
   | `coat_chocolate` | Chocolate dog coat | One-time | $0.99 |

   "Consumable" packs can be bought again and again; the app uses each one up after giving it. "One-time" items are bought once and kept.
4. **Privacy policy:** a page on the web that names AdMob and the store's billing, linked from both store listings. Both stores require it for apps with ads.
5. **app-ads.txt:** put the line AdMob gives you in `app-ads.txt` at the root of the website listed on your store pages.

**Google Play**

1. **Play Console** (play.google.com/console, one-time $25 fee): create the app, build with `npm run app:aab` and upload the bundle to the Internal testing track. Play Console only lets you create products after a build that uses billing has been uploaded.
2. Under Monetize with Play, then In-app products, create the 17 products and activate them. Play Console does not ask for consumable or one-time: the app decides.
3. **Test for free:** add your Google account under Settings, then License testing, and install from the internal testing link. Test purchases are not charged.
4. **Paperwork:** the Data safety form (the AdMob SDK collects the advertising ID, approximate location from IP, and app interactions; Google Play handles payments), Ads: yes, and the target audience. Choose 13+ unless you plan for Google Play's Families policy, which needs more changes (child-directed ad requests and no advertising ID).

**App Store**

1. **Apple Developer Program** (developer.apple.com, $99 a year) and a Mac with Xcode. Accept the Paid Apps agreement and add banking and tax details in App Store Connect, or in-app purchases stay unavailable.
2. **App Store Connect:** create the app with bundle ID `com.cloverhollow.game`. Under In-App Purchases, create the 17 products: the packs as **Consumable**, everything else as **Non-Consumable**, each with a price, a display name and a review screenshot (a picture of the shop is fine).
3. **Build and upload:** `npm run app:ios`, then upload the `.ipa` with Xcode's Organizer or the Transporter app, and test it through TestFlight. Sign in with a Sandbox account (Settings, App Store, Sandbox Account on the phone) to buy without being charged.
4. **Paperwork:** the App Privacy details (the same data as for Google Play, plus "used for tracking" only if players allow it in Apple's question), the age rating, and a note for review that videos are optional and rewarded. `Info.plist` already holds the tracking question text, the AdMob app ID setting and Google's ad network ID; AdMob's iOS guide lists more partner ad network IDs that can raise earnings.

Then build with `npm run app:aab` and `npm run app:ios` and send each build to production. Keep `android/clover-hollow.jks` safe: with Play App Signing it is your upload key.
