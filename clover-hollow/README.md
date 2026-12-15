# Clover Hollow

A cozy 3D farm-and-market game for the browser. Walk your farmer through a sunny low-poly valley, pick crops, stock market stalls for visiting shoppers, collect your earnings and spend them to grow the farm. There are no ads, timers or fail states.

## Play

Open `dist/index.html` in a browser (serve the folder over HTTP, e.g. `python3 -m http.server` inside `dist/`).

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
- Auto-save in the browser's local storage

## Build

```sh
npm install
npm run build   # bundles src/ into dist/game.js and copies dist/index.html
```

Source lives in `src/`: `data.js` holds all tuning (prices, costs, quests, upgrades), `models.js` builds every mesh procedurally, and `game.js` holds the rules.
