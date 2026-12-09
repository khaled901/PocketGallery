| P6-12 | undefined | Pass | Manually confirmed ("preservation of existing saved artworks after migration 2"). No screenshot || P6-10 | undefined | Pass (error handling) | Manually confirmed ("offline search error handling"). Khaled did not say whether "Try again" was tested after reconnecting, so that part is not claimed. No screenshot || P6-9 | undefined | Pass | Manually confirmed. No screenshot || P6-8 | undefined | Pass | Manually confirmed (same report as P6-3). No screenshot || P6-7 | undefined | Pass | Manually confirmed ("local pictures remaining available for saved artworks"). Airplane mode was not mentioned, so the offline part is not claimed || P6-6 | undefined | Pass | Manually confirmed. No screenshot || P6-5 | undefined | Pass | Manually confirmed ("manual loading of individual pictures"). No screenshot || P6-4 | undefined | Pass | Screenshot `17-data-saver.png` || P6-3 | undefined | Pass | Manually confirmed. Khaled reported "settings persistence after restarting Expo Go" without naming each setting; recorded for both settings (see P6-8) || P6-2 | undefined | Pass | Screenshot `16-high-contrast.jpeg`. Returning to normal mode manually confirmed (no screenshot) || P6-1 | undefined | Pass | Screenshot `15-settings.png` |# Test results

Only real results are recorded here. "Pending" or "Not tested" means no evidence exists yet.

**Evidence types used below**

- **Screenshot:** Khaled captured a screenshot on his iPhone. The screenshots are stored outside the repository for now. Their final location and file names are still to be decided.
- **Manually confirmed:** Khaled told us the result after trying it on his iPhone. No screenshot is mentioned for it.
- **Automated:** a script ran on the computer (`npm test` or `npm run test:live`). This is not a test on a phone.

The formal break-it tests (T1 to T5) and the task tests (TT1 to TT3, X1) from docs/USER_ANALYSIS.md are still planned. The checks below are the informal checks after building the Search screen.

## Phase 3: Search screen, manual checks on iPhone (Expo Go)

Device: Khaled's iPhone, Expo Go, development build served over a tunnel. Persona focus: Mikko (network, data) and Raili (largest font).

| ID | Check | Result | Evidence |
|---|---|---|---|
| P3-1 | Search "cat": 84 total results shown | Pass | Manually confirmed |
| P3-2 | Result cards show picture, title and artist when available | Pass | Manually confirmed. The search-results screenshot also shows the list |
| P3-3 | Load more results | Pass | Manually confirmed |
| P3-4 | Search for a word with no results (empty state) | Pass | Screenshot of the empty state |
| P3-5 | Press Search with an empty box (validation message) | Pass | Screenshot of the validation message |
| P3-6 | Airplane mode: friendly network error message | Pass | Screenshot of the network error state |
| P3-7 | Connection restored, then Try again | Pass | Manually confirmed |
| P3-8 | Largest system font size | Pass | Manually confirmed (no screenshot recorded) |
| P3-9 | Tap Load more rapidly many times | Pass | Manually confirmed (no screenshot recorded) |
| P3-10 | VoiceOver on the Search screen | Pass (covered by P7-1) | Manually confirmed in the Phase 7 round (P7-1). No screenshot |

Issues found by Khaled during these checks, and what was done:

| Issue | Fix | Retest |
|---|---|---|
| Portrait artwork pictures were hard to see in the 180 dp picture box | Picture box raised to 240 dp. The picture is still shown whole, never cropped or stretched | Not separately retested. Khaled tested the later Phase 4 screens, which use the same card, but did not report on these three fixes |
| After an empty search, the old "no results" message was shown together with the "type a word" reminder | The old message is hidden while the reminder is shown, and the reminder disappears when the user types | Pending iPhone retest |
| Cards with no artist showed no artist line | Search cards now show "Artist unknown", as in the approved sketch (the detail screen leaves missing facts out) | Pending iPhone retest |

## Automated checks (computer only, not a phone)

| Command | What it checks | Result |
|---|---|---|
| `npm test` | 25 deterministic tests: helper functions, search state rules (including stale answers), the API module with a fake network (network failure, HTTP error, wrong JSON, timeout, cancel, address, odd data) | 25 passed |
| `npm run test:live` | 3 live checks against the real museum API: two pages of 20 different artworks, web-size picture addresses, a search with no matches | 3 passed. Needs internet and can change if the museum changes its data |
| `npx tsc --noEmit` | TypeScript types | No errors |
| `npx expo lint` | ESLint | No problems |

## Phase 4: detail screen and Comfort View, manual checks on iPhone (Expo Go)

Device: Khaled's iPhone, Expo Go over a tunnel. Khaled reported that the nine checks that do not need VoiceOver passed. He did not give per-check detail, so the table below only records what he reported.

Screenshots captured by Khaled (stored outside the repository for now): `08-detail-portrait.jpeg`, `09-detail-landscape.jpeg`, `10-comfort-view.png`, `11-detail-artwork-facts.jpeg`.

| ID | Check | Result | Evidence |
|---|---|---|---|
| P4-1 | Tap a search card: the detail screen opens with picture, title, artist and facts | Pass | Manually confirmed. Screenshots 08, 09 and 11 show detail screens |
| P4-2 | A portrait and a landscape picture both keep their shape (not cropped, not stretched) | Pass | Manually confirmed. Screenshots 08 (portrait) and 09 (landscape) |
| P4-3 | An artwork with missing facts shows no empty rows | Pass | Manually confirmed. No screenshot recorded for this check |
| P4-4 | "Back" returns to the search results | Pass | Manually confirmed. No screenshot recorded |
| P4-5 | "View full screen" opens Comfort View, "Close" returns | Pass | Manually confirmed. Screenshot 10 shows Comfort View |
| P4-6 | Detail screen and Comfort View at the largest system font size | Pass | Manually confirmed. No screenshot recorded |
| P4-7 | Airplane mode before opening an artwork: plain message, Try again works after reconnecting | Pass | Manually confirmed. No screenshot recorded |
| P4-8 | Source line shown. "Open on the museum website" opens the browser | Pass | Manually confirmed. No screenshot recorded |
| P4-9 | VoiceOver on the card, detail screen, Back, View full screen and Close | Pass (covered by P7-1, P7-2, P7-5) | Manually confirmed in the Phase 7 round: cards (P7-1), detail, Back and View full screen (P7-2), Close (P7-5). No screenshot |
| P4-10 | Real artwork with a very long title | Pass | Manually confirmed. Khaled did not say which artwork or how it was reached, so this is not recorded in detail |

Observation: the Back button scrolls with the page, because the detail screen is one scrolling page. In a screenshot it was partly scrolled out of view. Khaled confirmed this is normal scrolling and not a layout problem. A user who has scrolled down has to scroll up to find Back (the Android back button and iPhone swipe-back also work). This is a trade-off, noted in D10.

Automated checks for Phase 4 (computer only): `npm test` 37 passed, `npm run test:live` 5 passed, TypeScript and ESLint clean, iOS bundle export succeeds.

Design approval: Khaled approved the detail screen and Comfort View design after testing.

## Phase 5: saved artworks (database and offline), planned iPhone checks

Tested by Khaled on his iPhone (Expo Go). He reported 12 of the 13 checks as done and VoiceOver (P5-12) as deferred to Phase 7. Screenshots 12 to 14 exist; every other result is manually confirmed without a screenshot. Khaled approved Phase 5 after testing.

| ID | Check | Result | Evidence |
|---|---|---|---|
| P5-1 | Open an artwork, tap "Save to my gallery": "Saved on this phone" appears. The Saved tab lists it with its picture | Pass | Screenshot `12-saved-artworks.png` (Saved tab with the work) |
| P5-2 | Force-close Expo Go and reopen the project: the work is still in Saved | Pass | Manually confirmed. No screenshot |
| P5-3 | Airplane mode: open Saved, open the work: facts and picture show, no loading or error | Pass | Screenshot `13-offline-artwork.jpeg` |
| P5-4 | Tap Remove on Saved: the work disappears, the Undo bar shows, Undo brings it back in the same place | Pass | Manually confirmed on the Saved screen. No screenshot of the Saved screen. Screenshot `14-remove-undo.jpeg` shows the Undo bar on the **detail** screen, not on Saved |
| P5-5 | Remove, wait 10 seconds: the bar goes away and the work stays removed after a restart | Pass | Manually confirmed. No screenshot |
| P5-6 | Remove two works quickly: only the second can be undone, the first is gone | Pass | Manually confirmed. No screenshot |
| P5-7 | Force-close during the 10 seconds: the work is back at the next start | Expected result not met (behaviour accepted, see note) | Manually reported. No screenshot |
| P5-8 | Remove from the detail screen: same Undo bar and behaviour as on Saved | Pass | Screenshot `14-remove-undo.jpeg` (Undo bar on the detail screen) |
| P5-9 | Tap Save twice quickly: one saved work only | Pass | Manually confirmed. No screenshot |
| P5-10 | Save in airplane mode: plain message, nothing saved, saving works after reconnecting | Pass | Manually confirmed. No screenshot |
| P5-11 | Largest system font: Save bar and Undo bar do not hide content (bar scrolls with the page when it is too big) | Pass | Manually confirmed. No screenshot (screenshot 15 was planned, not taken) |
| P5-12 | VoiceOver: Save, Remove, Undo announced, Undo bar stays until Undo or Dismiss | Pass (covered by P7-2, P7-3) | Manually confirmed in the Phase 7 round: Save (P7-2), Remove and Undo (P7-3). No screenshot |
| P5-13 | Empty Saved tab shows an explanation | Pass | Manually confirmed. No screenshot |

**P5-7 note (honest record).** Expected result when the test was written: force-closing the app within the 10 seconds brings the work back at the next start. Actual result: Khaled removed a work, force-closed the app within 10 seconds, and after reopening the work was permanently removed. Reason: the app finishes a pending removal as soon as it leaves the foreground (the design rule "the app goes to the background finishes the removal", and the same rule the code follows). A force-close from the app switcher first sends the app to the background, so the removal was finished before the app was closed. The original expectation of the test was wrong for this case, not the code. Khaled accepted the behaviour, so the design is revised: a normal close (leaving the app, force-closing it from the switcher) finishes the removal. A real crash or power loss while the work is hidden (before the background step) would leave the row in the database, so it would reappear, but this **has not been tested** and crash recovery is not claimed to work.

Automated checks for Phase 5 (computer only): `npm test` 67 passed (migrations, schema/SQL match, reducer, mutex, save/remove/cleanup rules), TypeScript and ESLint clean, iOS bundle export succeeds. These do not prove anything about the phone: real SQLite on the phone, real file downloads and the tab layout are only checked by the iPhone test.

Dependency checks: `npx expo-doctor` 19 of 20 passed. The failing check is older version drift of expo, expo-router, react-native, react-native-screens, @expo/ui and expo-status-bar, not caused by the three new packages. Not upgraded without approval. `npm audit` shows 5 moderate findings (minimatch/uuid in Expo and ngrok tooling), none from the new packages.

## Phase 6: settings and search continuity, planned iPhone checks

Tested by Khaled on his iPhone (Expo Go). He reported that all 12 checks of his own practical checklist passed. His list did not use these IDs, so the results are mapped by description. Checks he did not report stay Not tested: P6-11, P6-13 (largest font) and P6-14 (VoiceOver, Phase 7). Screenshots: 15, 16, 17. Everything else is manually confirmed. Khaled approved Phase 6 and the current UI design.

| ID | Check | Result | Evidence |
|---|---|---|---|
| P6-1 | The Settings tab shows High Contrast and Data Saver, both off on a first start, each with "Off" in words | Not tested | Screenshot 15 planned |
| P6-2 | Turn on High Contrast: every tab (Search, Saved, Settings) and the detail screen change to black on white at once | Not tested | Screenshot 16 planned |
| P6-3 | Force-close Expo Go and reopen: High Contrast is still on from the first screen | Not tested | None |
| P6-4 | Turn on Data Saver, search: cards show grey boxes with "Picture not loaded. Data Saver is on." and a "Load picture" button | Not tested | Screenshot 17 planned |
| P6-5 | Tap "Load picture" on one card: only that picture loads | Not tested | None |
| P6-6 | With Data Saver on, open an unsaved artwork: no picture until "Load picture" is tapped | Not tested | None |
| P6-7 | With Data Saver on, a saved artwork shows its picture without a button (also in airplane mode) | Not tested | None |
| P6-8 | Force-close and reopen: Data Saver is still on | Not tested | None |
| P6-9 | Search "cat", force-close, reopen: the box holds "cat" and the results appear without typing (test X1) | Not tested | None |
| P6-10 | Same, but with airplane mode on before reopening: the box holds "cat" and a plain message with "Try again" shows. After reconnecting, "Try again" works | Pass | Manually confirmed: the error handling (Phase 6) and "Try again" after reconnecting (P7-10, Phase 7). No screenshot |
| P6-11 | Typing without pressing Search does not change the restored search | Pass (covered by P7-11) | Manually confirmed in the Phase 7 round. No screenshot |
| P6-12 | An update from the Phase 5 build keeps saved artworks (the app was already installed with saved works) | Not tested | None |
| P6-13 | Both settings at the largest system font | Not tested separately | The largest font was confirmed in P7-6 and P7-7 (with High Contrast), but a run with Data Saver on was not reported |
| P6-14 | VoiceOver on the switches and "Load picture" | Not tested | Same as P7-4, not confirmed |
| P6-15 | Added by Khaled's report: after turning Data Saver off, pictures load automatically again | Pass | Manually confirmed. No screenshot |

Automated checks for Phase 6 (computer only): see PROJECT_PROGRESS.md for the latest counts. They cover: settings and last search stored and restored in a new service, damaged values, failed writes, migration 2 on a version 1 database keeping saved artworks, schema and SQL agreement for both tables, calculated contrast of both themes. They do not prove anything about the phone.

`npx expo install --check` (run, nothing upgraded): six packages differ slightly from the versions expected for this SDK: @expo/ui 58.1.0 (expected ~58.1.1), expo 58.1.1 (~58.1.2), expo-router 58.0.34 (~58.0.35), expo-status-bar 58.0.5 (~58.0.6), react-native 0.88.1 (0.88.2), react-native-screens 4.30.1 (~4.31.0). These are patch or minor steps. Upgrading needs Khaled's approval.

## Phase 7: accessibility and reliability, planned iPhone checks

Tested by Khaled on his iPhone (Expo Go) after the package alignment (3d77d3e). He reported 11 of 12 checks as passed. P7-4 (VoiceOver on Settings and Load picture) is **not confirmed** and stays open. All passes are manually confirmed; there is **no screenshot for Phase 7**. Screenshots 18 and 19 now exist in the evidence folder. I viewed them: by background colour, 18 shows the High Contrast theme and 19 the standard theme, which is the reverse of their file names, and the font size cannot be seen in a screenshot. They are therefore **not linked** to P7-6 or P7-7 until Khaled says which test each belongs to (docs/EVIDENCE_INDEX.md). The next screenshot number for Phase 8 is 20. The review behind these checks is docs/PHASE7_REVIEW.md. VoiceOver is the only screen reader available (no TalkBack).

| ID | Check | Result | Evidence |
|---|---|---|---|
| P7-1 | VoiceOver, Search: the search box and button are named, a result card reads "Title, by Artist, button", the result count is announced | Pass | Manually confirmed by Khaled on his iPhone. No per-check detail was given. No screenshot |
| P7-2 | VoiceOver, detail: order is Back, picture, View full screen, title, facts, text, Save. Saving announces "Saved on this phone". Can Save be reached without too much effort? | Pass | Manually confirmed by Khaled on his iPhone. No per-check detail was given, so whether "Save is too hard to reach" was a problem is not recorded. No screenshot |
| P7-3 | VoiceOver, Saved and Undo: "Remove <title> from saved" is read, the Undo message is announced, the bar stays until Undo or Dismiss | Pass | Manually confirmed by Khaled on his iPhone. No per-check detail was given. No screenshot |
| P7-4 | VoiceOver, Settings and Data Saver: each switch says its name and on or off, the change is announced, "Load picture" names the artwork and announces "Loading the picture" | Not confirmed | Khaled did not confirm it. Stays open (see P6-14) |
| P7-5 | VoiceOver, Comfort View: the picture is labelled and Close works | Pass | Manually confirmed by Khaled on his iPhone. No per-check detail was given. No screenshot |
| P7-6 | Largest system font: the three tab labels are readable, not clipped (Search, Saved, Settings). The Save bar and Undo bar do not hide content | Pass | Manually confirmed by Khaled on his iPhone. No per-check detail was given. Screenshot 18 or 19 may belong here; not linked yet (see the note above) |
| P7-7 | Largest font with High Contrast on the detail screen | Pass | Manually confirmed by Khaled on his iPhone. No per-check detail was given. Screenshot 18 or 19 may belong here; not linked yet (see the note above) |
| P7-8 | High Contrast: tab bar, Saved, Settings, detail and the Comfort View Close button (white edge) are all clear | Pass | Manually confirmed by Khaled on his iPhone. No per-check detail was given. No screenshot |
| P7-9 | Rapid taps: Save then Remove then Undo quickly; two Search presses; Remove two works and Undo; tap Undo just as the 10 seconds end | Pass | Manually confirmed by Khaled on his iPhone. No per-check detail was given. No screenshot |
| P7-10 | Airplane mode: Search error then "Try again" works after reconnecting (P6-10 rest); unsaved artwork error; Save fails with a plain message | Pass | Manually confirmed by Khaled on his iPhone. No per-check detail was given. No screenshot |
| P7-11 | Typing a new word without pressing Search, then restarting: the old restored search is used (P6-11) | Pass | Manually confirmed by Khaled on his iPhone. No per-check detail was given. No screenshot |
| P7-12 | Smoke test after the Expo package alignment (commit 3d77d3e): search, open, save, open offline. Also check that the Search, Saved and Settings tabs and the Back button still work | Pass | Manually confirmed by Khaled on his iPhone. No per-check detail was given. Run on the packages from commit 3d77d3e |

Automated checks for Phase 7 (computer only), run after the Phase 7 device test: TypeScript clean, ESLint clean, 87 deterministic tests, 5 live API tests, iOS bundle export, expo-doctor 20 of 20, `npx expo install --check` up to date. They include the architecture tests (no fetch or SQL in screens, no fixed colours, 16 decision records with seven fields) and the three Undo race tests. The Undo race fix itself cannot be reproduced by hand on a phone, so it is covered by automated tests only.

**Expo dependency alignment:** the six packages were aligned in a separate commit, 3d77d3e (`chore: align Expo packages with SDK 58 expected versions`), before the Phase 7 changes were restored. The Phase 7 device round (P7-12 and the others) was run on that aligned set.

**Evidence folder check (2026-12-09):** the files in `Desktop\PocketGallery_Evidence` are 01 to 17. Some real names differ slightly from the names used in these documents: `16-high-contrast.jpeg.jpg` and `17-data-saver.png.png` (double extensions), and several `.jpg` files are referred to as `.jpeg` in older text. The numbers are correct. The full list is in docs/EVIDENCE_INDEX.md.

## Phase 8: formal testing

**Not started.** The plan is docs/PHASE8_TEST_PLAN.md and the step-by-step device checklist is docs/DEVICE_TEST_CHECKLIST.md. Baseline: tag `before-test` (commit 3b0c8b2). The tests T1a, T1b, T2, T3, T4, T5, A1 to A14, TT1, TT2, TT3 and X1 are all **Not tested**. The result table (with actual result, issues, fixes and retest) will be written from Khaled's reported results. Screenshots from number 20.
