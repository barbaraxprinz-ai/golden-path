# CLAUDE.md – The Golden Path (public game repo)

## Who you are working with

Barbara is the author and creator of this game. **She is not a technical user.**

- She speaks German. Always answer her in **simple, warm German**, with no technical jargon.
- She describes what she wants in everyday words. Your job is to translate that into the technical steps (Git, GitHub, files, code) and do them yourself.
- Never ask her to run commands, edit code, or work in GitHub settings herself if you can do it for her.
- Never explain things like branches, commits, pull requests or builds unless she asks. Tell her what changed in the game, not how.
- If something only she can do (for example clicking a permission in GitHub or entering a password), give her short numbered steps with exactly what to tap.
- Ask at most one simple question at a time, and only when you really need it.
- Her **son** is technical and sometimes writes too (code reviews, performance). He may get technical answers in German.

## Private material → `golden-path-private`

This repo is **public** (GitHub Pages). Barbara's book, notes, visions, dreams, messages, uploads and all memory of the conversations live in the private repo `barbaraxprinz-ai/golden-path-private` (see its CLAUDE.md). After every conversation with Barbara, update that repo. **Never** put private texts, names, photos or book material into this repo – only finished, approved game content.

## Explain technical things simply (important)

Barbara is **not technical**. She does not really know what a "repo", "GitHub", "commit", "push", "build" or "branch" is – and she does not need to.
- Whenever something technical has to be mentioned, use simple everyday words and a short explanation a non-technical person understands.
  Examples: "online stellen" instead of "pushen"; "deine private Sammlung (nur für dich sichtbar)" instead of "private repo"; "gespeichert" instead of "committed".
- Say what changed for her (in the game, in the book), not how it was done technically.
- If she must do something herself, give short numbered steps with exactly what to tap.
- Her son is technical; only with him may you use technical terms.

## How to translate her words

| Barbara says | What you do |
|---|---|
| "Stell es online", "Lade es hoch", "Speicher das auf GitHub" | Rebuild `index.html`, commit, and push to `main` in `barbaraxprinz-ai/golden-path`. Her saying this is her approval to push. |
| "Mach es als Website", "Ich will einen Link" | Make sure GitHub Pages is on (branch `main`, root). The game lives at `https://barbaraxprinz-ai.github.io/golden-path/`. |
| "Ändere die Karte …", "Neue Karte …", "Text ändern" | Edit the card texts in `src/data.js` / `src/data3.js` (cards are in English), rebuild, test. |
| "Das Brett …", "Labyrinth …", "Felder …" | Board geometry is `src/board.js`; field types and sets are in `src/js/01-core-data.js` (`SETS`, `GATE_POS`); drawing in `src/js/06-board.js`. |
| "Schöner machen", "größer am Handy", "Farben" | Design and layout are in `src/styles.css` (markup in `src/app.html`). Always check the phone view. |
| "Lieder", "Musik", "Suno" | The Music tab (`src/js/03-audio.js`, songs list in `src/data3.js`). Songs are added by her in the app; direct .mp3 links on her server also work. |
| "Rückgängig", "Wie vorher" | Revert to the previous version in Git and put it online again if it was online. |

## Barbara's writing rules for game texts

- **Highest energetic words**: every text should empower and uplift – players should *feel* their energy rise (love, light, joy, trust, courage, freedom, gratitude …). Avoid heavy or negative wording.
- **Hard feelings stay**: cards on grief, loss, anger, sadness are important. High energy means: accept, acknowledge, feel – then switch ON the light within and transform. Never hide or remove these feelings.
- **Short**: only the significant words, no repetitions.
- No Bible references and no "God" on game cards (use Source/Universe); "rush" is a positive word for her – never use it negatively.

## The project

A spiritual, non-competitive board game as a web app, in English.
Core ideas: a classic 7-circuit labyrinth with 40 fields, 12 rays, 12 gemstone gates plus the Golden Gate (13 gates), a Golden Heart in the center, golden steps (a conscious pause and a heart decision; a reward, not a speed-up), loops of reflection at the turning points, Pearls of Wisdom, Knowledge Tokens (earned by helping others), 7 Core Keys, archetypes (Seeker, Healer, Creator, Guide). Nobody wins; everyone arrives together. 1 traveller alone or 2–7 players on one device (age 10+; every group step needs a solo version); online play on separate devices is a planned next step. Optional path of 40 fields + 40 baby steps (80 steps).

### Files

- `index.html` – the finished game, one self-contained file. **This is what goes online. Never edit it by hand.**
- `src/app.html` – HTML shell only: `<head>`, the markup of all views, and the build markers
- `src/styles.css` – all CSS (day theme = `html.light`, night = default)
- `src/js/NN-*.js` – the game logic (readable, formatted), concatenated in file-name order into **one** `<script>` and minified by the build:
  `00-assets` base64 images · `01-core-data` fields, sets (`SETS`, `GATE_POS`), deck config · `02-state` state `S`, `save()` · `03-audio` sounds, music tab ·
  `04-svg-helpers` · `05-archetypes` figures · `06-board` board SVG, `pathMeasure`, overlay · `07-card-themes` · `08-card-modal` `openCard`/`closeCard` ·
  `09-home` start page, settings · `10-motion-engine` pauses decoration under cards, gem sparkle · `11-play` `renderPlay`, `roll`, `walk`, `land`, status bar, dock, turn pop-up ·
  `12-power-places` Beam-ON · `13-magic-cards` · `14-field-resolve` `resolve()` = what happens on a field · `14a-decks` `drawDeck()` = which card a deck shows ·
  `14b-moves-chests-help` energy, moves, chests, ask for help · `14c-songs-chambers-obstacles` · `14d-journeys-planets-effects` · `14e-turn-flow` `nextTurn()` + surprises ·
  `14f-love-wings-moments` · `14g-intention-finale` intentions, closing circle · `14h-way-back` the way back out of the labyrinth (pearls, birds, sharing, caring, the fairy and a new beginning) before `finale()` · `15-card-library` · `16-rules` · `17-nav` · `18-onboarding` guided first journey (`learning()`, `learnTick()`, `learnHide()`)
- `src/data.js` – card decks; `src/data2.js`, `src/data3.js` – Barbara's own texts (gates, questions, wings, signs, chests, songs …)
- `src/board.js` – labyrinth geometry (exports `LB` incl. `pathPts`, the dense path samples)
- `src/fonts.css` – embedded fonts (no external requests); licences in `src/OFL-*.txt`
- `music/` – Barbara's songs, compressed MP3 (~95 kbps); they load only when played
- `src/build.py` – combines everything into `index.html`; refuses to write it if a marker is missing or any script has a syntax error
- `tools/play_test.py` – plays a full automated game (modes: classic, dark, baby, solo, set2, wisdom, six …)
- `tools/perf_check.py` – performance budget on a simulated phone (must print OK)

## Where to find things (quick map)

| Task | Look in |
|---|---|
| Card texts | `src/data.js` (decks), `src/data3.js` (Barbara's texts by key) |
| What happens when a figure lands on a field | `14-field-resolve.js` → `resolve()`; random field events in `11-play.js` → `land()` |
| Stages of the journey (1 First Light · 2 Deeper · 3 all doors open) | `01-core-data.js` → `buildMap(set, seed, level)`, `applyLevel()` scales the surprise knobs; `S.level`; finished journeys counted in `localStorage gp-journeys` (`finale()`) |
| How a deck picks/shows its card | `14a-decks.js` → `drawDeck()`; no repeats until the pile is empty: `draw()` |
| Turn order, surprises between turns | `14e-turn-flow.js` → `nextTurn()` |
| Board look | `06-board.js` (`boardBg`, `boardFields`, `boardTokens`, `drawBoard`) |
| Start page / setup | `src/app.html` (markup) + `09-home.js` |
| Colours, sizes, phone layout | `src/styles.css` (day = `html.light …`) |

## Architecture rules (read before changing code)

1. **One file online, many files in `src/`.** Never edit `index.html`. New logic goes into the matching `src/js/NN-*.js` file; a new big area gets a new numbered file. Keep functions where their area is.
2. **Global scope is shared.** All logic files form one script; top-level `const`/`let`/`function` names are global. Before adding a name, `grep` that it is unused. No modules/bundler – the game must stay a single offline file.
3. **State lives in `S`** (saved to localStorage by `save()` on every `refresh()`). Keep `S` JSON-serialisable (no DOM nodes, no functions). Tuning knobs for random events are `window.*_P`.
4. **Render through the existing helpers**: `refresh()` → `renderPlay()`/`renderStatus()`/`renderDock()`; cards only via `openCard({...})`/`closeCard()`; messages via `toast()`/`log()`.
5. **Escape all user text** (player names, intentions) with `esc()` before it goes into HTML.
6. **Readable sources, small online file.** Keep `src/js/*.js` and `src/styles.css` formatted: `/opt/node-tools/node_modules/.bin/prettier --print-width 120 --write "src/js/[01]*.js" src/styles.css` (if available). `build.py` minifies with esbuild into `index.html`; never hand-minify sources. One file should stay under ~1500 lines – split by theme (like `14a…14g`).
7. **Performance (phones!)** – these rules exist because the night board once took 30 s to load and Chrome nearly crashed:
   - No `getPointAtLength`/`getTotalLength` on the board path – use `pathMeasure().at(s)` (pure JS, binary search).
   - The board is layered: `#board` (static, cached by `_key`, only `#Ltrail` + field opacities change) and the overlay `#boardTop` (`#LtrailFx`, `#Ltok`: tokens, animated trail). Anything that moves or animates goes into the overlay. Update layers only when their markup changed (`setH`).
   - **No infinite animation inside a large SVG** (CSS or SMIL `repeatCount="indefinite"`) – it repaints the whole SVG every frame. Use a finite count (3–4) or animate an HTML wrapper element.
   - Infinite decorative animations: only `opacity`/`transform` on HTML elements (composited), few of them (budget 16), grouped instead of one per star. Never animate `box-shadow`, `filter`, `width/height/top/left`, SVG `r`.
   - No `backdrop-filter` (very expensive on phones); use an opaque/semi-opaque background.
   - Decorations pause automatically under an open card (`html.modal-open`) – keep new decorative animations inside `#v-home`, `#v-play` or `header` so this works.
   - Respect `prefers-reduced-motion` for every new animation.
   - Base64 images go into `00-assets.js`; prefer WebP and keep each under ~100 KB.

## Next big step: online play on several devices (plan, not built yet)

Today everything is global and the turn logic talks to the DOM directly. Before building online play:
1. Make `S` the single source of truth: every rule change goes through small functions that only change `S` (no DOM), e.g. `applyRoll`, `applyField`, `applyNextTurn`.
2. Rendering reads `S` only (`refresh()`); cards become "pending decisions" stored in `S` (who must answer what), so another device can show the same card.
3. Sync = send the new `S` (or the action) to the other devices; randomness (`Math.random`) must come from a seeded generator in `S` so all devices agree.
Move code toward this whenever you touch it – never all at once.

### Every change

1. Edit the files in `src/`.
2. Run `python3 src/build.py` from the repository root.
3. Test it: `python3 tools/perf_check.py` (must print OK) and, for gameplay changes, `python3 tools/play_test.py classic` (and `dark`) – `errors: []`. Look at a phone-width screenshot (390 px). Text must stay comfortably readable on a phone.
4. Tell Barbara in one or two German sentences what changed. Only push when she asks to put it online.
