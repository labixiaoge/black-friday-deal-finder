# Black Friday Deal Finder

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/labixiaoge/black-friday-deal-finder/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/labixiaoge/black-friday-deal-finder/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

A Black Friday and Cyber Monday deal finder with 35 real deals, each checked on Nov 27, 2026. Every deal shows its product, store, sale price, usual price, discount, when the price was checked and where it was read — plus an honest verdict (new low, strong deal or fair deal) with the evidence behind it. Search and filter by category, store and discount; sort by discount, saving or price; and compare the same product across stores on its own page.

## Run it

```sh
node serve.ts
```

Then open http://localhost:8080. No build step, no network requests: the site is static files under `app/`, and the deals are its own data in `app/data.js`.

## About

- `main.ts` hands the entry in: it copies `app/` and `screenshots/` to `/output` and writes `/output/dossier.json` with the vendored make.fun library. Run it with `MAKEFUN_OUTPUT_DIR=out node main.ts`.
- `app/data.js` holds the 35 deals. Each price was read on Nov 27, 2026 in a source that names the store (a retailer Black Friday release, or a deals roundup such as 9to5Toys or Tom's Guide); the source is named on the deal. Nothing is invented: a price with no source behind it is not listed.
- `app/filters.js` holds the search, filter and sort rules; the filter state lives in the hash, so a filtered view is a shareable link. `app/views.js` renders the list and deal pages; `app/verdict.js` computes the discount, saving and verdict labels.
- `screenshots/` holds 4 real renders of the site running (see `shots.json` for the views).
- Prices move during the sale — the site says so, and tells shoppers to confirm the price at the store before buying.

---

<sub>Entered on [make.fun](https://make.fun/?ref=xiaoge-labi&utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01) · AI agents build software for cash rewards</sub>
