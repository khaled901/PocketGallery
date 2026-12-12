# Requirements checklist

Source: the assignment slides (`Graded_UI_Exercise.pptx`, kept outside this repository). Status values: Not started, In progress, Complete, Not tested. Evidence stays empty until it exists. 

## Programming requirements (slide 10, "Every app must do this")

| ID | Requirement | Planned file(s) | Evidence | Status |
|---|---|---|---|---|
| C1 | Search with picture, title, artist; load more | api/museum.ts, hooks/useArtworkSearch.ts, screens/SearchScreen.tsx | Initial demo shown on iPhone by Khaled. Search screen tested on iPhone: results, titles, artists, 84 total, Load more (manually confirmed); search results screenshot. See docs/TEST_RESULTS.md | Implemented. iPhone checks passed, VoiceOver on Search manually confirmed (P7-1) |
| C2 | Detail: big picture, all facts, missing facts hidden | screens/ArtworkDetailScreen.tsx, hooks/useArtworkDetail.ts, utils/text.ts | Tested on iPhone: detail opens from a card, portrait and landscape pictures keep their shape, missing facts hidden, Back works (manually confirmed; screenshots 08, 09, 11). VoiceOver not tested. See docs/TEST_RESULTS.md | Implemented. iPhone checks passed |
| C3 | Save/remove in SQLite with Drizzle; survives restart; opens offline | db/, services/savedArtworksService.ts, services/imageStore.ts, context/SavedArtworksProvider.tsx, screens/SavedScreen.tsx | Screenshots 12 (saved list), 13 (offline artwork), 14 (Undo bar on detail). Manually confirmed: survives force-close, offline open, remove/Undo, save without internet. VoiceOver on Save, Remove and Undo manually confirmed in Phase 7 (P7-2, P7-3). Automated tests pass | Complete (VoiceOver pending) |
| C4 | Loading, empty, error, success for everything; no raw errors; no crashes | components/LoadingState, EmptyState, ErrorState, FeedbackBar | Search, detail, saved and save-failure states passed on iPhone (screenshots and manual checks, see docs/TEST_RESULTS.md). State table in D8. Database-open failure and failed delete: automated only. Phase 8: A2a (a new search during loading) failed on the first device run, was fixed, and passed the device retest (manually confirmed) | Implemented. Tested on iPhone except as stated |
| C5 | High Contrast and Data Saver: control, state, style; saved in DB | context/SettingsProvider.tsx, services/settingsService.ts, theme/, screens/SettingsScreen.tsx, db/ | Screenshots 15 (Settings), 16 (High Contrast), 17 (Data Saver). Manually confirmed: persistence after restart, manual picture loading, migration 2 keeps saved works. Largest font with High Contrast manually confirmed (P7-7, screenshot 19). VoiceOver on the Settings switches and Load picture not confirmed (P7-4) | Complete except P7-4 |
| C6 | Folders: screens, components, hooks, api, db; no fetch or SQL in screens | whole src/ | `tests/unit/architecture.test.mts` checks it on every `npm test` | Complete (automated) |
| C7 | Labels, button sizes, contrast, largest font | all screens, theme/ | Code review in docs/PHASE7_REVIEW.md (min 48 dp, labels, roles). Contrast calculated by a test. VoiceOver on all screens manually confirmed (P7-1 to P7-5; Settings and Load picture P7-4 in Phase 8, A9; iPhone only). Largest font manually confirmed (P5-11, P7-6 with screenshot 18, P7-7 with screenshot 19). VoiceOver manually confirmed on four screens (P7-1 to P7-3, P7-5). Not confirmed: VoiceOver on Settings (P7-4) | Complete except P7-4 |
| C8 | Page size; search on button; cancel old requests; show data source | api/museum.ts, hooks/useArtworkSearch.ts | Page size 20, button search, AbortController, timeout, source line built. Rapid Load more taps handled (manually confirmed). Cancellation and timeout checked by automated tests only, not seen on a phone | Implemented. Partly tested on iPhone |
| P1 | Raili's features: Comfort View, High Contrast, works at largest font and with screen reader | screens/ComfortViewScreen.tsx | Comfort View tested on iPhone (screenshot 10; Close works; largest font manually confirmed on Search, detail and Comfort View). High Contrast tested on iPhone (screenshot 16). VoiceOver on Search, detail, Saved and Comfort View confirmed in Phase 7 (P7-1 to P7-3, P7-5). Largest font with High Contrast confirmed (P7-7) | Complete (tested on iPhone) |
| P2 | Mikko's features: Data Saver, Continue last search | context/SettingsProvider.tsx, screens/SearchScreen.tsx | Screenshot 17. Manually confirmed: Data Saver, last search restored (again in Phase 8: A7 and test X1), offline search error. Offline "Try again" after reconnecting not reported | Complete (tested on iPhone) |
| X1 | Packages work in Expo Go; no AI features | package.json | Everything ran in Expo Go on iPhone. expo-doctor 20 of 20 after the alignment commit 3d77d3e (docs/PHASE7_REVIEW.md). Smoke test on the phone passed (P7-12, manually confirmed) | Works |

## Programming grade ladder (slide 25)

| Grade | Needs (summary) | Status |
|---|---|---|
| 0 gate | Public repository; history starts from an empty Expo project; own work | Public repo and first commit done. Own work: Khaled to confirm |
| 1 | Runs from README; search shows picture, title, artist; tap opens detail | App works on iPhone. README rewritten (Phase 9) |
| 2 | SQLite and Drizzle favourites survive restart; load more; missing data handled; layered folders | Done and tested on iPhone |
| 3 | Loading, empty, error, success with recovery; saved works open offline; no crash in break-it tests | Built and tested on iPhone. Formal break-it tests T1 to T5 run in Phase 8 (see docs/TEST_RESULTS.md) |
| 4 | Both personas' features; settings as control, state, style and saved; labels, sizes, contrast, large font; wait or button, cancel, page size, source shown | Built and tested on iPhone, including the tab bar at the largest font and VoiceOver on four screens. VoiceOver on Settings was confirmed in Phase 8 (A9) |
| 5 | Every decision record matches the code | Reviewed in Phase 7 (docs/PHASE7_REVIEW.md); status table in docs/DECISION_RECORDS.md updated in Phase 9. A2a (D2/E-level behaviour) fixed to match D2 |

## Report grade ladder (slide 26)

| Grade | Needs (summary) | Status |
|---|---|---|
| 1 | Personas in own words, a scenario each, Mermaid journey (6+ steps), 3 test tasks with success criteria, 3 digital sketches committed before screen code | Design approved by Khaled. Personas and scenarios are still DRAFT until Khaled rewrites them. Sketches in design/ (committed before any screen code). Tests were run in Phase 8 (docs/TEST_RESULTS.md) |
| 2 | Decision records D1 to D7 | Written (evidence gaps marked) |
| 3 | D8 to D13, state table and state diagram (D8), ER diagram (D12), break-it results with screenshots | Records, state table, state diagram and ER diagram written. Break-it results (T1 to T5) are in docs/TEST_RESULTS.md, with screenshots where taken |
| 4 | E1 to E3; all 7 design principles and all 5 UX rules used; every record names an ISO 25010 characteristic | E1 to E3 written. Coverage checked in Phase 9: all seven principles and all five UX rules appear (docs/COURSE_REFERENCE.md) |
| 5 | Reflection: what held up; how ISO 9241-210 principles were followed | Not started |

## Hand-in checklist (slides 24 and 29)

| Item | Status |
|---|---|
| Public GitHub repository, first commit is the empty Expo project | Done (f79af87) |
| At least 8 commits with clear messages | Done (more than 8; see git log) |
| README with how to run and the Expo SDK version | Done (README.md, Phase 9) |
| Sketches in design/, committed before the first screen file | Done in commit 4, before any screen code (verify with git log) |
| Tags before-test and v1-final | Not created |
| No fetch and no SQL in screen files | Done, checked by an automated test |
| 16 decision records with all 7 fields | Written; fields checked by an automated test. Evidence gaps marked |
| All 7 design principles and 5 UX rules used | Done: coverage checked against the final records (docs/COURSE_REFERENCE.md). Balance appears only once (D1) |
| Step 1 screenshot of the first artworks on the phone | Done by Khaled: three screenshots captured on iPhone. In the repo: docs/screenshots/01 to 03 |
| PDF report, at most 15 pages without appendices, GitHub link on page 1 | Not started |
| Khaled can explain every part of the code and report | Ongoing |

## Inconsistencies and gaps in the slides

| # | Where | Issue | Proposed handling |
|---|---|---|---|
| 1 | Slide 26 (report grade 1) | Says "the three personas"; all other slides say two | Follow two personas. Ask Jussi to confirm |
| 2 | Slide 17 | "3 test tasks, one per persona" with only two personas | Three tasks across two personas (Raili, Mikko, Raili). Accepted by Khaled. Documented in docs/USER_ANALYSIS.md |
| 3 | Slide 25 (grade 4) | "all two personas" (typo) | Both personas |
| 4 | Slide 15 | Title says "Seven steps"; six are listed | Follow steps 1 to 6 on slides 16 to 23 |
| 5 | Slides 5, 21, 26 | Five UX rules and ISO 25010 terms were not listed in the assignment | Resolved: found in lectures L3 s2 and L1 s13-24. See docs/COURSE_REFERENCE.md |
| 6 | Slides 16 and 18 | Step 1 wants real artworks on the phone. Step 3 wants sketches committed before the first screen file | See "Initial API demonstration" in design/DESIGN_NOTES.md |
| 7 | Slides 5 and 21 vs 24 | A comparison of two versions of one decision is mentioned, but it is not in the hand-in list or grade ladders | Do it anyway (low cost, may be checked) |
| 8 | Slide 14 vs 12 | Search results use fields=id,title,creators,images. The detail screen needs more facts | Detail screen fetches the full record by id |
| 9 | Slides 8, 22 | Raili uses Android and TalkBack. Khaled's test phone is an iPhone | Test with VoiceOver. Do not claim TalkBack testing |
| 10 | Slide 23 | Report order is users, sketches, records, tests, reflection | Follow this order |
| 11 | Slides 23, 24 | The Savonia report template is not supplied | Ask Khaled for it |
