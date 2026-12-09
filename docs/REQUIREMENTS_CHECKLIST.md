# Requirements checklist

Source: the assignment slides (`Graded_UI_Exercise.pptx`, kept outside this repository). Status values: Not started, In progress, Complete, Not tested. Evidence stays empty until it exists. 

## Programming requirements (slide 10, "Every app must do this")

| ID | Requirement | Planned file(s) | Evidence | Status |
|---|---|---|---|---|
| C1 | Search with picture, title, artist; load more | api/museum.ts, hooks/useArtworkSearch.ts, screens/SearchScreen.tsx | Initial demo shown on iPhone by Khaled. Search screen tested on iPhone: results, titles, artists, 84 total, Load more (manually confirmed); search results screenshot. See docs/TEST_RESULTS.md | Implemented. iPhone checks passed. VoiceOver not tested |
| C2 | Detail: big picture, all facts, missing facts hidden | screens/ArtworkDetailScreen.tsx, hooks/useArtworkDetail.ts, utils/text.ts | Tested on iPhone: detail opens from a card, portrait and landscape pictures keep their shape, missing facts hidden, Back works (manually confirmed; screenshots 08, 09, 11). VoiceOver not tested. See docs/TEST_RESULTS.md | Implemented. iPhone checks passed |
| C3 | Save/remove in SQLite with Drizzle; survives restart; opens offline | db/, services/savedArtworksService.ts, services/imageStore.ts, context/SavedArtworksProvider.tsx, screens/SavedScreen.tsx | Screenshots 12 (saved list), 13 (offline artwork), 14 (Undo bar on detail). Manually confirmed: survives force-close, offline open, remove/Undo, save without internet. VoiceOver not tested (Phase 7). Automated tests pass | Complete (VoiceOver pending) |
| C4 | Loading, empty, error, success for everything; no raw errors; no crashes | components/LoadingState, EmptyState, ErrorState | Search states: empty, validation and network error screenshots; retry after reconnecting and success confirmed manually. Detail and saved states not built yet | Partly implemented (search only). Search states passed on iPhone |
| C5 | High Contrast and Data Saver: control, state, style; saved in DB | context/SettingsProvider.tsx, services/settingsService.ts, theme/, screens/SettingsScreen.tsx, db/ | Screenshots 15 (Settings), 16 (High Contrast), 17 (Data Saver). Manually confirmed: persistence after restart, manual picture loading, migration 2 keeps saved works. VoiceOver and largest font not tested | Complete (VoiceOver and largest font pending) |
| C6 | Folders: screens, components, hooks, api, db; no fetch or SQL in screens | whole src/ | | Not started |
| C7 | Labels, button sizes, contrast, largest font | all screens, theme/ | | Not started |
| C8 | Page size; search on button; cancel old requests; show data source | api/museum.ts, hooks/useArtworkSearch.ts | Page size 20, button search, AbortController, timeout, source line built. Rapid Load more taps handled (manually confirmed). Cancellation and timeout checked by automated tests only, not seen on a phone | Implemented. Partly tested on iPhone |
| P1 | Raili's features: Comfort View, High Contrast, works at largest font and with screen reader | screens/ComfortViewScreen.tsx | Comfort View tested on iPhone (screenshot 10; Close works; largest font manually confirmed on Search, detail and Comfort View). High Contrast tested on iPhone (screenshot 16). VoiceOver not tested | In progress |
| P2 | Mikko's features: Data Saver, Continue last search | context/SettingsProvider.tsx, screens/SearchScreen.tsx | Screenshot 17. Manually confirmed: Data Saver, last search restored, offline search error. Offline "Try again" after reconnecting not reported | Complete (tested on iPhone) |
| X1 | Packages work in Expo Go; no AI features | package.json | | Not started |

## Programming grade ladder (slide 25)

| Grade | Needs (summary) | Status |
|---|---|---|
| 0 gate | Public repository; history starts from an empty Expo project; own work | Public repo and first commit done. Own work: Khaled to confirm |
| 1 | Runs from README; search shows picture, title, artist; tap opens detail | Not started |
| 2 | SQLite and Drizzle favourites survive restart; load more; missing data handled; layered folders | Not started |
| 3 | Loading, empty, error, success with recovery; saved works open offline; no crash in break-it tests | Not started |
| 4 | Both personas' features; settings as control, state, style and saved; labels, sizes, contrast, large font; wait or button, cancel, page size, source shown | Not started |
| 5 | Every decision record matches the code | Not started |

## Report grade ladder (slide 26)

| Grade | Needs (summary) | Status |
|---|---|---|
| 1 | Personas in own words, a scenario each, Mermaid journey (6+ steps), 3 test tasks with success criteria, 3 digital sketches committed before screen code | Design approved by Khaled. Personas and scenarios are still DRAFT until Khaled rewrites them. Sketches in design/ (committed before any screen code). Tests are planned, none run |
| 2 | Decision records D1 to D7 | Not started |
| 3 | D8 to D13, state table and state diagram (D8), ER diagram (D12), break-it results with screenshots | Not started |
| 4 | E1 to E3; all 7 design principles and all 5 UX rules used; every record names an ISO 25010 characteristic | Not started. UX rules and ISO terms now in docs/COURSE_REFERENCE.md |
| 5 | Reflection: what held up; how ISO 9241-210 principles were followed | Not started |

## Hand-in checklist (slides 24 and 29)

| Item | Status |
|---|---|
| Public GitHub repository, first commit is the empty Expo project | Done (f79af87) |
| At least 8 commits with clear messages | 4 after the design commits |
| README with how to run and the Expo SDK version | Template README only; to be rewritten |
| Sketches in design/, committed before the first screen file | Done in commit 4, before any screen code (verify with git log) |
| Tags before-test and v1-final | Not created |
| No fetch and no SQL in screen files | Not started |
| 16 decision records with all 7 fields | Not started |
| All 7 design principles and 5 UX rules used | Not started |
| Step 1 screenshot of the first artworks on the phone | Done by Khaled: three screenshots captured on iPhone. Still outside the repo; location to be decided |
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
