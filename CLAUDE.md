# Truco

Truco Argentino matchbox scoreboard PWA: a local score counter with celebration effects, Spanish or English UI. Vite, React, TS, Tailwind v4, hand-rolled SVG, no UI libs.

* How it works (language, app screen, settings, skins): `docs/ARCHITECTURE.md`
* History and why stats were removed: `docs/DECISIONS.md`

## Rules and gotchas

* No persistent stats and no backend. Two stats efforts were rolled back on 2026-08-29 at Pablo's request. Everything saved lives in localStorage on the device.
* Every user facing string goes in `src/lib/i18n.ts`, in both the `es` and `en` dictionaries. Skin names in `src/lib/skins.ts` stay Spanish; English overrides sit in `skinNames` and `stickHints`.
* Skins re-theme the app by overriding Tailwind's `--color-green-*` variables on `<html>`. Use `green-*` utilities for themable surfaces and do not hardcode greens, or that surface stops following the skin.
* The share image in `src/lib/shareCard.ts` is rendered when the summary opens, not on tap, because iOS only opens the share sheet straight from a tap.
* `index.css` pins `#root` (`overflow:hidden; position:fixed`) to keep the screen full-bleed; leave it.

## Commands and deploy

`npm run dev`, `npm run build` (type checks first), `npm run lint`. There are no tests.

Vercel project `truco`, team `pablos-projects-38f708cc`, deploys from GitHub `master`. Use the token, not `vercel login`.
