| P6-12 | undefined | Pass | Manually confirmed ("preservation of existing saved artworks after migration 2"). No screenshot || P6-10 | undefined | Pass (error handling) | Manually confirmed ("offline search error handling"). Khaled did not say whether "Try again" was tested after reconnecting, so that part is not claimed. No screenshot || P6-9 | undefined | Pass | Manually confirmed. No screenshot || P6-8 | undefined | Pass | Manually confirmed (same report as P6-3). No screenshot || P6-7 | undefined | Pass | Manually confirmed ("local pictures remaining available for saved artworks"). Airplane mode was not mentioned, so the offline part is not claimed || P6-6 | undefined | Pass | Manually confirmed. No screenshot || P6-5 | undefined | Pass | Manually confirmed ("manual loading of individual pictures"). No screenshot || P6-4 | undefined | Pass | Screenshot `17-data-saver.png` || P6-3 | undefined | Pass | Manually confirmed. Khaled reported "settings persistence after restarting Expo Go" without naming each setting; recorded for both settings (see P6-8) || P6-2 | undefined | Pass | Screenshot `16-high-contrast.jpeg`. Returning to normal mode manually confirmed (no screenshot) || P6-1 | undefined | Pass | Screenshot `15-settings.png` |# Test results

Only real results are recorded here. "Pending" or "Not tested" means no evidence exists yet.

**Evidence types used below**

- **Screenshot:** Khaled captured a screenshot on his iPhone. The screenshots 01 to 28 are in `docs/screenshots/` (docs/EVIDENCE_INDEX.md lists them).
- **Manually confirmed:** Khaled told us the result after trying it on his iPhone. No screenshot is mentioned for it.
- **Automated:** a script ran on the computer (`npm test` or `npm run test:live`). This is not a test on a phone.

The formal break-it tests (T1 to T5) and the task tests (TT1 to TT3, X1) were run in Phase 8 (see the end of this file). The Phase 3 to 7 sections below are the checks made while building each phase.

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

Screenshots captured by Khaled (now in docs/screenshots/): `08-detail-portrait.jpeg`, `09-detail-landscape.jpeg`, `10-comfort-view.png`, `11-detail-artwork-facts.jpeg`.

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
| P6-1 | The Settings tab shows High Contrast and Data Saver, both off on a first start, each with "Off" in words | Pass | Manually confirmed in the Phase 6 round (Khaled reported all 12 checks of his list as passed; mapped by description). Screenshot 15. |
| P6-2 | Turn on High Contrast: every tab (Search, Saved, Settings) and the detail screen change to black on white at once | Pass | Manually confirmed in the Phase 6 round (Khaled reported all 12 checks of his list as passed; mapped by description). Screenshot 16. |
| P6-3 | Force-close Expo Go and reopen: High Contrast is still on from the first screen | Pass | Manually confirmed in the Phase 6 round (Khaled reported all 12 checks of his list as passed; mapped by description). No screenshot. |
| P6-4 | Turn on Data Saver, search: cards show grey boxes with "Picture not loaded. Data Saver is on." and a "Load picture" button | Pass | Manually confirmed in the Phase 6 round (Khaled reported all 12 checks of his list as passed; mapped by description). Screenshot 17. |
| P6-5 | Tap "Load picture" on one card: only that picture loads | Pass | Manually confirmed in the Phase 6 round (Khaled reported all 12 checks of his list as passed; mapped by description). No screenshot. |
| P6-6 | With Data Saver on, open an unsaved artwork: no picture until "Load picture" is tapped | Pass | Manually confirmed in the Phase 6 round (Khaled reported all 12 checks of his list as passed; mapped by description). No screenshot. |
| P6-7 | With Data Saver on, a saved artwork shows its picture without a button (also in airplane mode) | Pass | Manually confirmed in the Phase 6 round (Khaled reported all 12 checks of his list as passed; mapped by description). No screenshot. |
| P6-8 | Force-close and reopen: Data Saver is still on | Pass | Manually confirmed in the Phase 6 round (Khaled reported all 12 checks of his list as passed; mapped by description). No screenshot. |
| P6-9 | Search "cat", force-close, reopen: the box holds "cat" and the results appear without typing (test X1) | Pass | Manually confirmed in the Phase 6 round (Khaled reported all 12 checks of his list as passed; mapped by description). No screenshot. Repeated in Phase 8 (A7 and X1). |
| P6-10 | Same, but with airplane mode on before reopening: the box holds "cat" and a plain message with "Try again" shows. After reconnecting, "Try again" works | Pass | Manually confirmed: the error handling (Phase 6) and "Try again" after reconnecting (P7-10, Phase 7). No screenshot |
| P6-11 | Typing without pressing Search does not change the restored search | Pass (covered by P7-11) | Manually confirmed in the Phase 7 round. No screenshot |
| P6-12 | An update from the Phase 5 build keeps saved artworks (the app was already installed with saved works) | Pass | Manually confirmed in the Phase 6 round (Khaled reported all 12 checks of his list as passed; mapped by description). No screenshot. |
| P6-13 | Both settings at the largest system font | **Closed 2026-12-12: Passed** (manually confirmed in Phase 8, Block 6, A14) | High Contrast at the largest font was confirmed in P7-7 (screenshot 19); Data Saver with Load picture at the largest font was confirmed in A14. No screenshot shows Data Saver at the largest font |
| P6-14 | VoiceOver on the switches and "Load picture" | **Closed 2026-12-12: Passed** (manually confirmed in Phase 8, Block 7, A9) | Same check as P7-4. No screenshot, no recorded spoken phrases |
| P6-15 | Added by Khaled's report: after turning Data Saver off, pictures load automatically again | Pass | Manually confirmed. No screenshot |

Automated checks for Phase 6 (computer only): see PROJECT_PROGRESS.md for the latest counts. They cover: settings and last search stored and restored in a new service, damaged values, failed writes, migration 2 on a version 1 database keeping saved artworks, schema and SQL agreement for both tables, calculated contrast of both themes. They do not prove anything about the phone.

`npx expo install --check` (run, nothing upgraded): six packages differ slightly from the versions expected for this SDK: @expo/ui 58.1.0 (expected ~58.1.1), expo 58.1.1 (~58.1.2), expo-router 58.0.34 (~58.0.35), expo-status-bar 58.0.5 (~58.0.6), react-native 0.88.1 (0.88.2), react-native-screens 4.30.1 (~4.31.0). These are patch or minor steps. Upgrading needs Khaled's approval.

## Phase 7: accessibility and reliability, planned iPhone checks

Tested by Khaled on his iPhone (Expo Go) after the package alignment (3d77d3e). He reported 11 of 12 checks as passed. P7-4 (VoiceOver on Settings and Load picture) is **not confirmed** and stays open. All passes are manually confirmed; there is **no screenshot for Phase 7**. Screenshots 18 and 19 exist. Khaled confirmed that their original file names were reversed by mistake: **18** is the Saved screen (standard theme) for P7-6, and **19** is the Dog detail screen (High Contrast) for P7-7, both taken during his large-font testing. The originals were left as they are, and the repo-ready copies have the correct names (docs/EVIDENCE_INDEX.md). A screenshot cannot prove the system font size, so the large-font results stay **manually confirmed**; the screenshots only show the layout. The next screenshot number for Phase 8 is 20.

| ID | Check | Result | Evidence |
|---|---|---|---|
| P7-1 | VoiceOver, Search: the search box and button are named, a result card reads "Title, by Artist, button", the result count is announced | Pass | Manually confirmed by Khaled on his iPhone. No per-check detail was given. No screenshot |
| P7-2 | VoiceOver, detail: order is Back, picture, View full screen, title, facts, text, Save. Saving announces "Saved on this phone". Can Save be reached without too much effort? | Pass | Manually confirmed by Khaled on his iPhone. No per-check detail was given, so whether "Save is too hard to reach" was a problem is not recorded. No screenshot |
| P7-3 | VoiceOver, Saved and Undo: "Remove <title> from saved" is read, the Undo message is announced, the bar stays until Undo or Dismiss | Pass | Manually confirmed by Khaled on his iPhone. No per-check detail was given. No screenshot |
| P7-4 | VoiceOver, Settings and Data Saver: each switch says its name and on or off, the change is announced, "Load picture" names the artwork and announces "Loading the picture" | **Closed 2026-12-12: Passed** | Confirmed by Khaled in Phase 8, Block 7 (A9). Manually confirmed; no screenshot; the exact spoken phrases were not recorded |
| P7-5 | VoiceOver, Comfort View: the picture is labelled and Close works | Pass | Manually confirmed by Khaled on his iPhone. No per-check detail was given. No screenshot |
| P7-6 | Largest system font: the three tab labels are readable, not clipped (Search, Saved, Settings). The Save bar and Undo bar do not hide content | Pass | Manually confirmed by Khaled on his iPhone. No per-check detail was given. Manually confirmed, and supported by screenshot 18 (Saved tab, tab labels visible; original file name `19-largest-font-high-contrast.jpg`). The font setting itself is not visible in the screenshot |
| P7-7 | Largest font with High Contrast on the detail screen | Pass | Manually confirmed by Khaled on his iPhone. No per-check detail was given. Manually confirmed, and supported by screenshot 19 (Dog detail with the Save bar in High Contrast; original file name `18-largest-font.jpg`). The font setting itself is not visible in the screenshot |
| P7-8 | High Contrast: tab bar, Saved, Settings, detail and the Comfort View Close button (white edge) are all clear | Pass | Manually confirmed by Khaled on his iPhone. No per-check detail was given. No screenshot |
| P7-9 | Rapid taps: Save then Remove then Undo quickly; two Search presses; Remove two works and Undo; tap Undo just as the 10 seconds end | Pass | Manually confirmed by Khaled on his iPhone. No per-check detail was given. No screenshot |
| P7-10 | Airplane mode: Search error then "Try again" works after reconnecting (P6-10 rest); unsaved artwork error; Save fails with a plain message | Pass | Manually confirmed by Khaled on his iPhone. No per-check detail was given. No screenshot |
| P7-11 | Typing a new word without pressing Search, then restarting: the old restored search is used (P6-11) | Pass | Manually confirmed by Khaled on his iPhone. No per-check detail was given. No screenshot |
| P7-12 | Smoke test after the Expo package alignment (commit 3d77d3e): search, open, save, open offline. Also check that the Search, Saved and Settings tabs and the Back button still work | Pass | Manually confirmed by Khaled on his iPhone. No per-check detail was given. Run on the packages from commit 3d77d3e |

Automated checks for Phase 7 (computer only), run after the Phase 7 device test: TypeScript clean, ESLint clean, 87 deterministic tests, 5 live API tests, iOS bundle export, expo-doctor 20 of 20, `npx expo install --check` up to date. They include the architecture tests (no fetch or SQL in screens, no fixed colours, 16 decision records with seven fields) and the three Undo race tests. The Undo race fix itself cannot be reproduced by hand on a phone, so it is covered by automated tests only.

**Expo dependency alignment:** the six packages were aligned in a separate commit, 3d77d3e (`chore: align Expo packages with SDK 58 expected versions`), before the Phase 7 changes were restored. The Phase 7 device round (P7-12 and the others) was run on that aligned set.

**Evidence folder check (2026-12-09):** the files in `Desktop\PocketGallery_Evidence` are 01 to 17. Some real names differ slightly from the names used in these documents: `16-high-contrast.jpeg.jpg` and `17-data-saver.png.png` (double extensions), and several `.jpg` files are referred to as `.jpeg` in older text. The numbers are correct. The full list is in docs/EVIDENCE_INDEX.md.

## Phase 8: formal testing

**In progress.** The plan is docs/PHASE8_TEST_PLAN.md and the step-by-step device checklist is docs/DEVICE_TEST_CHECKLIST.md. Baseline: tag `before-test` (commit 3b0c8b2). The device tests are run one block at a time and recorded only after Khaled reports them. Screenshots from number 20.

**Test device (reported by Khaled):** iPhone, iOS 27.2.1; Expo Go SDK 58.0.0 (Expo Go app version not given). iOS only; no Android or TalkBack testing.

### Block 1 (normal settings, online), reported by Khaled on 2026-12-12

| ID | Result | Evidence | Notes |
|---|---|---|---|
| T2 | **Passed** (manually confirmed) | Screenshot 20 (`20-T2-empty-search.jpg`) | Khaled searched `jahs` instead of the planned `zzzqqxx`. The screenshot shows "No artworks found for "jahs"" with "Try a different word, or check the spelling." and the "Clear and search again" button. This is still an empty-result search, so the check is valid, but the search word differs from the plan. The follow-up search for `cat` is covered by his manual confirmation |
| A13 | **Passed** (manually confirmed) | None | End of list for `sphinx` and `cat` (counts, end message, no duplicates), as reported by Khaled |
| A11 | **Passed** (manually confirmed) | None | Missing artist ("Cat Coffin") on card and detail, as reported by Khaled |
| T3 | **Passed** (manually confirmed) | Screenshot 21 (`21-T3-long-title.jpg`) | Detail of id 160829: the long title wraps over four lines, the facts below are readable and the Save bar does not cover content. Scroll, Back, reopen and full screen/Close are manually confirmed only |

### Block 2 (rapid tapping), reported by Khaled on 2026-12-12

| ID | Result | Evidence | Notes |
|---|---|---|---|
| T5 | **Passed** (manually confirmed) | Screenshot 28 (`28-T5-saved-after-rapid-taps.jpg`) | No crash, no duplicate saved work, no stuck saving state; Save, Remove and Undo worked; the Saved list and detail screens stayed consistent. **The rapid tapping behaviour itself is manually confirmed only.** The screenshot shows just the final Saved list: the Psalter leaf and Cat Coffin, each once (the list is scrolled, so the top is not visible) |

### Block 3 (restart persistence), reported by Khaled on 2026-12-12

| ID | Result | Evidence | Notes |
|---|---|---|---|
| T1b | **Passed** (manually confirmed) | Screenshot 22 (`22-T1b-saved-after-restart.jpg`) | After force-closing Expo Go and reopening the project, both saved works were still there with pictures, titles and artist information, without duplicates. **The restart procedure is manually confirmed only.** The screenshot shows the Saved list afterwards (Psalter leaf and Cat Coffin, each once, clock 8:25 against 8:20 in screenshot 28); it cannot show that the app was force-closed. It is scrolled to the same position as screenshot 28 |
| A8 | **Passed** (manually confirmed) | Screenshot 22 (same) | Same restart as T1b |

### Block 4 (settings persistence and last search), reported by Khaled on 2026-12-12

| ID | Result | Evidence | Notes |
|---|---|---|---|
| A3 | **Passed** (manually confirmed) | None | High Contrast stayed On after force-closing and reopening Expo Go |
| A4 | **Passed** (manually confirmed) | None | Data Saver stayed On after the same restart |
| A7 | **Passed** (manually confirmed) | None | The last search "cat" was restored and the results appeared without pressing Search. The restart was done online; a restart offline is not a valid test in Expo Go (see docs/DEVICE_TEST_CHECKLIST.md) |


### Block 5 (Data Saver, saving, airplane mode), reported by Khaled on 2026-12-12

| ID | Result | Evidence | Notes |
|---|---|---|---|
| A5 | **Passed** (manually confirmed) | Screenshot 24 (partly) | No picture loaded by itself with Data Saver On while scrolling; the scrolling itself is manually confirmed |
| A6 | **Passed** (manually confirmed) | Screenshot 24 (`24-A6-one-picture-loaded.png`, note: PNG, not JPG) | Only Cat Coffin loaded after tapping Load picture. The screenshot shows Cat Coffin with its picture and the next card with "Picture not loaded. Data Saver is on." Only two cards are visible, so "all others grey" is manually confirmed, not shown |
| A12 | **Passed** (manually confirmed) | None | Outcome: saving **finished before** airplane mode was switched on, and the work was saved; no half picture, no crash. The other outcome (a plain message with nothing saved) was **not observed**, so the failed-save path stays untested by hand |
| T1a | **Passed** (manually confirmed and screenshot) | Screenshot 23 (`23-T1a-saved-in-airplane-mode.jpg`) | Cat Coffin opened in airplane mode with picture and facts. The screenshot shows the airplane symbol and the text "Saved on this phone. It opens without internet." It cannot show that the work was opened from the Saved tab |
| TT2 | **Passed, with a caveat** (manually confirmed) | Screenshot 23 (partly) | Khaled reported it as passed "assuming one tap" from the Saved tab to the open work. The tap count was **assumed, not counted**, so it is recorded as one tap (assumed). Limit is 3 taps |
| A1 | **Passed** (manually confirmed) | None | Search and pagination recovered after reconnecting. The exact error texts ("No connection to the museum", "Try loading more again") were not itemised in the report |

Airplane mode was Off at the end of the block (not reported; assumed from the later steps).


### Block 6 (largest font), reported by Khaled on 2026-12-12

| ID | Result | Evidence | Notes |
|---|---|---|---|
| TT1 | **Passed** (manually confirmed; timing is Khaled's) | Screenshot 27 (`27-TT1-comfort-view.jpg`) | **6 taps, 13 seconds** (limits: 6 taps, 90 seconds; the tap count is exactly at the limit). Screenshot 27 shows the full-screen picture (a light ink painting of a fluffy animal and a butterfly) filling the width, not cropped or stretched, with a large Close button at the largest font. The artwork title is not visible in the screenshot, so that it was "Cat and Butterfly" is Khaled's report |
| T4 | **Passed** (manually confirmed and screenshots) | Screenshots 25 (`25-T4-detail-with-save-bar.jpg`) and 26 (`26-T4-saved-with-tabs.png`, PNG) | 25: a detail screen at the largest font with the picture, a wrapped "View full screen" button and the Save bar "Save to my gallery" visible, no clipped text. 26: the Saved tab with the "Marsh Scene with Cat and Birds" card (title wraps to four lines, "Artist unknown"), the Remove button and all three tab labels (Search, Saved, Settings). The journey (search, Save, Remove, Undo, High Contrast On and Off) is manually confirmed only |
| A14 | **Passed** (manually confirmed) | None | Data Saver and Load picture at the largest font: usable layout |
| P6-13 | **Passed: closed** (manually confirmed) | See A14 and P7-7 | Both settings were tried at the largest font (High Contrast in P7-7, Data Saver in A14) |

The font size itself cannot be seen in a screenshot, but the large text in 25 to 27 matches the setting. The system font setting rests on Khaled's confirmation.

### Block 7 (VoiceOver), reported by Khaled on 2026-12-12

| ID | Result | Evidence | Notes |
|---|---|---|---|
| A9 | **Passed** (manually confirmed) | None | VoiceOver announced the setting names, the switch states, the state changes and the Load picture function. **The exact spoken phrases were not recorded**, so the wording ("Load the picture of Cat Coffin", "Loading the picture") is the designed text, not a transcript. Closes P7-4 and P6-14 |
| TT3 | **Passed** (manually confirmed) | None | With High Contrast On, Khaled opened Saved and a saved work using VoiceOver without looking at the screen. **No specific difficulties were recorded**, and no tap or time count was taken. A screen reader cannot be shown in a screenshot |

VoiceOver on iPhone only. **No Android or TalkBack testing was done.**

### Block 8 (X1: last search, formal), reported by Khaled on 2026-12-12

| ID | Result | Evidence | Notes |
|---|---|---|---|
| X1 | **Passed** (manually confirmed) | None | After force-closing Expo Go and reopening the project, the query "cat" was restored and the results appeared without typing or pressing Search. Done online; the offline case cannot be tested in Expo Go. This repeats A7 as a separate formal test. (This X1 is the test ID from docs/USER_ANALYSIS.md, not requirement X1 "packages work in Expo Go" in the requirements checklist) |

### Block 9 (slow answers and timeout, A2), reported by Khaled on 2026-12-12

Run on the temporary branch `experiment/infinite-scroll` with a 5 second delay on museum data requests only (not a slow network; airplane mode is not a slow network). Network Link Conditioner was **not checked**.

| ID | Result | Evidence | Notes |
|---|---|---|---|
| A2a | **Failed at first, then fixed and Passed on retest** (both manually confirmed) | None | The loading indicator appeared and the text could be changed from "cat" to "horse", but the **Search button was disabled until the first request finished**, so Khaled had to press Search again to get the horse results. Whether the first request was cancelled could not be verified on the device. **Cause (found in code):** `SearchScreen.tsx` passed `busy={state.status === "loading"}` to the Search button, and a busy `AccessibleButton` ignores taps. The hook `useArtworkSearch` already cancelled the older request (`runSearch` aborts the previous controller) and the reducer already ignored an answer for an older request id, so only the button blocked it. **Fix:** the Search button is no longer busy while loading (the "Searching the collection..." state still shows). **Tests added (computer only):** a reducer test that a newer search replaces a running one and the older answer is ignored, and a source check that the Search button has no busy or disabled prop. **Device retest (2026-12-12, manually confirmed by Khaled, main branch, normal speed, no screenshot):** the Search button works during loading and the second search ("horse") shows the horse results. The retest did not use the 5 second delay build and did not check the cancelled request separately; cancellation of the old request rests on the code and the computer tests. The first run stays recorded as a failure |
| A2b | **Passed** (manually confirmed) | None | Back to the list before the detail finished loading: no error, no crash |
| A2c | **Passed** (manually confirmed) | **Screenshot not found** | The timeout message and Try again appeared. **The duration was not measured.** Khaled reported saving `31-A2-timeout-message.png`, but no such file exists in `Desktop\PocketGallery_Evidence` (checked 2026-12-12), so it is **not linked**. The result rests on manual confirmation |

### Block 10 (D4 comparison): limited exploratory comparison, ended early

Khaled ended the experiment early because of the submission deadline. **The planned six runs (A, B, B, A, A, B) were not done, and the locked decision rule (B at least 25% faster over several runs) was not applied.** Only one run of each version was reported:

| Version | Seconds (search to Apis Bull open) | API requests | Unwanted page loaded |
|---|---|---|---|
| A, Load more button | 11 | 3 | No (as reported) |
| B, infinite scrolling | 8 | 3 | No (as reported) |

Both versions reached the target artwork. Gestures, the footer check, retry clarity, feelings and screenshots 29 and 30 were **not reported** and are **not recorded**. One run per version is too little to judge speed (the difference of 3 seconds is within what one person's timing can vary by), so it is **exploratory only**, not a result. See D4 in docs/DECISION_RECORDS.md.

**Extra observations reported with Block 4 (manually confirmed, informal):** with Data Saver On, saved works still showed their pictures while unsaved works showed placeholders; Khaled also opened a saved work in airplane mode once. These were not done as the Block 5 procedure, so they **do not count** as formal results for A5, A6, T1a or TT2, which stay **Not tested** until Block 5 (no screenshot, no tap count, no airplane-symbol evidence).

A10 remains **Not tested**. P7-4, P6-13 and P6-14 are closed (see Blocks 6 and 7). The Phase 7 summary above is the state on the day of that round.
