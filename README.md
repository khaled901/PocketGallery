# Pocket Gallery

A mobile app for browsing the [Cleveland Museum of Art Open Access](https://openaccess.clevelandart.org/) collection (public data, CC0, no API key). Built for the Savonia UAS UI Programming course with Expo and React Native.

- Search artworks by a word and see the picture, title and artist.
- Open an artwork to see the large picture and all its facts. A full-screen Comfort View shows the picture alone.
- Save artworks to the phone (SQLite with Drizzle). Saved artworks, with their pictures, open without internet and survive restarts.
- Remove with a 10 second Undo.
- Settings: High Contrast (white background, text at least 7:1 by calculation) and Data Saver (pictures load only when asked). Both are stored in the database.
- The last search is restored when the app starts.

Two personas shaped the design: Raili (needs large text, clear contrast and a screen reader) and Mikko (small data plan, comes back often). See [docs/USER_ANALYSIS.md](docs/USER_ANALYSIS.md).

## Run it

Requirements: Node.js 20 or newer, and the **Expo Go** app on a phone (the project targets **Expo SDK 58**, `expo ~58.1.2`, React Native 0.88.2). Expo Go must support SDK 58.

```bash
npm install
npx expo start            # scan the QR code with Expo Go
npx expo start --tunnel   # if the phone and the computer are not on the same network
```

It was tested on an iPhone (iOS 27.2.1) in Expo Go SDK 58.0.0. **It was not tested on Android, with TalkBack, or in a development build.** The museum data needs an internet connection. Saved artworks open offline.

Restarting the app offline is not possible in Expo Go (it loads the app from the development server), so that case was not tested.

## Checks

```bash
npx tsc --noEmit    # type check
npx expo lint       # lint
npm test            # 89 unit tests, no network needed
npm run test:live   # 5 tests that call the real museum API
```

The tests use Node's built-in test runner and run `.mts` files directly, so they need a recent Node (written and run with Node 24). They cover the search and saved-list rules, the museum API client (with a fake `fetch`), the one-at-a-time queue, saving and removing, database migrations (using `node:sqlite`), settings, colour contrast, and the layering rules (no `fetch` or SQL in screens, no fixed colours, all decision records complete).

## Structure

```
src/
  app/         Expo Router routes only: (tabs) Search, Saved, Settings; artwork/[id]; comfort-view
  screens/     what the user sees; no network and no SQL
  components/  buttons, cards, state messages, Save bar
  hooks/       search and detail logic; pure reducers (searchReducer, savedReducer)
  context/     Saved artworks and Settings providers
  services/    saving, removing, picture files, settings, app wiring
  db/          Drizzle schema, numbered migrations, mappers, repositories
  api/         the museum client (timeout, cancel, error kinds)
  theme/       colour palettes (standard and High Contrast) and useColors
  utils/       text, contrast, queue (mutex), bottom bar
tests/         unit/ and live/
design/        sketches and design notes
docs/          analysis, decisions, tests, evidence
```

Rules kept by the layers: screens only show state; hooks decide; services and repositories touch the database and files; only `src/api` calls `fetch`. An automated test checks this.

## Documents

| File | Content |
|---|---|
| [docs/USER_ANALYSIS.md](docs/USER_ANALYSIS.md) | Personas, scenarios, journey (Mermaid) and test tasks |
| [report/Pocket-Gallery-Report.pdf](report/Pocket-Gallery-Report.pdf) | The learning assignment report (Word source: report/Pocket-Gallery-Report.docx) |
| [design/DESIGN_NOTES.md](design/DESIGN_NOTES.md) | Sketches and design notes |
| [docs/DECISION_RECORDS.md](docs/DECISION_RECORDS.md) | 16 decision records (D1 to D13, E1 to E3), state table and diagram, ER diagram |
| [docs/TEST_RESULTS.md](docs/TEST_RESULTS.md) | Test results by phase, with the kind of evidence for each |
| [docs/EVIDENCE_INDEX.md](docs/EVIDENCE_INDEX.md) | Screenshot list and what each shows |
| [docs/PHASE8_TEST_PLAN.md](docs/PHASE8_TEST_PLAN.md) and [docs/DEVICE_TEST_CHECKLIST.md](docs/DEVICE_TEST_CHECKLIST.md) | The formal test plan and device checklist |
| [docs/REQUIREMENTS_CHECKLIST.md](docs/REQUIREMENTS_CHECKLIST.md) | Assignment requirements and their status |
| [docs/PHASE7_REVIEW.md](docs/PHASE7_REVIEW.md) | Review of requirements, accessibility and reliability |
| [docs/REPORT_MATERIALS.md](docs/REPORT_MATERIALS.md) | Map from the report sections to the files, and what is missing |
| [PROJECT_PROGRESS.md](PROJECT_PROGRESS.md) | Progress log |

## Evidence and limits

Test results are marked as **screenshot**, **manually confirmed** (by the author on the phone), or **automated** (computer tests only). Anything not tested is marked so. Screenshots 01 to 28 are in [docs/screenshots/](docs/screenshots/) (privacy-checked copies, with a black box over any Live Activity) and are listed in [docs/EVIDENCE_INDEX.md](docs/EVIDENCE_INDEX.md). There are no screenshots for the D4 versions or the A2 timeout message.

Known limits: iPhone and Expo Go only; no Android or TalkBack; the D4 comparison (Load more button against infinite scrolling) was a limited exploratory test of one run per version, so the Load more button stayed by default; a crash between the database delete and the picture file delete can leave an unused picture file, which the cleanup after the next start removes.

## Data and licence

Artwork data and images: Cleveland Museum of Art Open Access (CC0). The app shows the source on the Search screen. The project files come from the Expo template (MIT licence, see LICENSE).
