# Mīrāth — Islamic Inheritance Studio

A detailed four-school Islamic inheritance (mīrāth / farāʾiḍ) calculator. Family and estate details you enter are processed locally in your own browser and are never transmitted anywhere; no account is needed. (The page loads its fonts from Google Fonts; your entries are not sent to any server.)

Live app: https://mirath-inheritance-studio.pages.dev

## What it does

- Computes exact-fraction inheritance shares under the Hanafi, Maliki, Shafiʿi and Hanbali schools, with a side-by-side school comparison for the same family.
- Covers 30 heir categories, including great-grandfather, great-grandchildren through sons, and remote grandmothers.
- Handles ʿawl and radd (with an explicit later-radd policy option), grandfather sharing and muʿadda, ʿUmariyyatayn, Mushtaraka, Akdariyya, the documented Malikiyya configurations, distant kindred (dhawu al-arham; Hanafi qarabah and raḥim, Hanbali and later tanzil), pregnancy reserve, missing heir, and simultaneous deaths.
- Estate deductions first: funeral expenses, debts, taxes, and the bequest (waṣiyyah) ceiling.
- Exact rational arithmetic (BigInt fractions) with largest-remainder currency allocation, designed so each distribution reconciles to the full estate. Sampled engine outputs were checked against hand-worked cases during development; that is engineering evidence, not certification.
- Worked examples, a learning center, and per-rule source references.
- Save/load cases locally, CSV export, print/PDF.

## Review status

Source-linked, not independently certified. The app implements a deterministic interpretation of the cited classical and secondary sources, listed in the app's Sources & methodology page. Citations allow inspection; they do not mean any source author has reviewed this software. Cases the model cannot source are labelled "review" instead of being given an invented result.

Real estate distributions need qualified scholarly and local legal review. Do not use this tool as the sole basis for distributing an estate.

## Running it

It is a static site. Serve this folder with any static file server and open index.html, or deploy the folder to any static host (Cloudflare Pages, GitHub Pages, Netlify).

## Files

index.html (shell), styles.css (styling), app.js (UI layer), engine.js (inheritance rule engine, pure functions), content.js (sources, worked examples, guide articles).

## License

MIT (see LICENSE).
