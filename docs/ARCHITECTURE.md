# Truco: how it works

Moved out of `CLAUDE.md` on 2026-12-19.

Truco Argentino matchbox scoreboard PWA: local score counter with celebration effects, no persistent stats. Vite 7, React 19, TS, Tailwind v4, `vite-plugin-pwa`. Spanish or English UI, green and yellow "card table" palette, hand-rolled SVG, no UI libs.

## Language

Every user facing string lives in `src/lib/i18n.ts` (`es` and `en` dictionaries, `useT()` in components, `strings()` outside React). Settings > "Idioma · Language" stores the pick in localStorage `truco-lang`; first visit follows the phone language (Spanish phones get Spanish, the rest English). Default team names (Nosotros/Us...) follow the language via `localizeTeamName`; typed names stay. Skin names in `skins.ts` stay Spanish, English overrides sit in `skinNames`/`stickHints`.

## App

App logic lives in `src/App.tsx`: single screen, optional 3rd "Otros" mode, team picker (`src/components/TeamPicker.tsx`: tap a team name to pick saved players or type a name; the saved player list is local only, in localStorage `truco-players` via `src/lib/players.ts`), wake lock via `src/hooks/useWakeLock.ts`.

Extras kept from the July 2026 PRs: streak badges, the 67 ceremony, bowling-alley win celebration, end-of-game summary chart (`src/components/GameSummary.tsx`, fed by an in-game event log in localStorage; its "Compartir resultado" button shares a 1080x1920 story PNG drawn on canvas in `src/lib/shareCard.ts`), and snapshot restore after an accidental "Nueva Partida" tap.

`index.css` pins `#root { overflow:hidden; position:fixed }` so the screen stays full-bleed.

## Settings and skins

Settings (`src/components/Settings.tsx`, gear in the header) is a full screen page: card order tile on top, grouped rows (3 teams and streak switches, then links to the Skins, share and install subpages). The card order also has its own header button, left of the title.

Skins (Settings > Skins, `src/lib/skins.ts`): backgrounds re-theme the app by overriding Tailwind's `--color-green-*` variables on `<html>`. Stick styles render in `src/components/MatchBox.tsx` and take a `color` (per style pick in `stickColors`, else the style's own; for matches it tints the head). The 'custom' background builds its whole scale from one picked colour (`scaleFrom` in `src/lib/color.ts`, lightness clamped so text stays readable).

The streak toggle only hides streak celebrations; the score 6 to 7 chip stays. A separate "67 loco" switch (`crazy67` in skins, default on) turns a 7 point streak into the full screen 67 takeover; off, a 7 streak only drops the chip (when streaks are on).
