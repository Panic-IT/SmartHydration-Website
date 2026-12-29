# SmartHydration-Website

The website and online shop of The Smart Hydration Company. A static site built with [Astro](https://astro.build), in English.

## Run it

Needs Node 22.23.4 or later.

```sh
npm install
npm run dev            # http://localhost:4321
npm run build          # the site, in dist/
npm test               # basket, phone number and shop rules
npm run check          # types
npm run build:preview  # dist-preview/, a copy that works from any folder
```

## Change it

| What | Where |
| --- | --- |
| Prices, flavours, sizes, product text | `src/data/drinks.ts` |
| Delivery fee per city, contact addresses, payment wording | `src/config.ts` |
| Colours, type and spacing | top of `src/styles/global.css` |
| Product pictures (`name-1200.webp` and `name-600.webp`) | `public/img/`, sizes listed in `src/data/image-sizes.json` |

## Before the shop opens

- Replace the placeholder prices in `drinks.ts` and the placeholder delivery fees in `config.ts`, then set `pricesArePlaceholders` to `false`.
- Set `PUBLIC_ORDER_ENDPOINT` (see `.env.example`). Until then the checkout runs as a preview: it says so, and sends nothing.
  The endpoint receives a JSON `POST` with the order, the customer and the item ids. **It must work out the prices and the delivery fee itself**, since anything sent from a browser can be edited.
- Fill in the contact addresses in `config.ts`.
- Complete the pages marked as drafts: terms of sale, legal notice and privacy.

## Motion

- `src/scripts/levels.ts`: water in twelve joined channels that settles to one level. It moves under the pointer and when a flavour changes.
- `src/components/Pack.astro`: a pack seen from above. Its caps drop in when a pack is chosen or added.
- Bottles carry over from page to page with view transitions, in browsers that support them.

Everything stands still for people who ask their system for reduced motion.

## Drinks that are not on sale yet

Keep them in `drafts/` (ignored by git): one JSON file per drink in the shape of `Drink`, and pictures in `drafts/public/img/`. `npm run build:preview` includes them.
