# Phase 8: formal testing plan

**Status: approved by Khaled on 2026-12-09, with conditions. Nothing here has been run, and no result is recorded.** Every result stays "Not tested" until Khaled confirms it on his iPhone. The step-by-step version for the phone is docs/DEVICE_TEST_CHECKLIST.md, which combines overlapping tests and keeps every ID and success criterion.

## 1. Baseline and rules

- **Baseline:** tag `before-test` on commit 3b0c8b2 (the verified Phase 7 state), created and pushed on 2026-12-09 after the working tree was clean and all checks passed (tsc, ESLint, 87 tests, 5 live tests, iOS export, expo-doctor 20 of 20). Fixes found by testing are separate commits after the tag (`test: document break-it testing and fixes`). History is never rewritten.
- **Device:** Khaled's iPhone, Expo Go, tunnel mode (`npx expo start --tunnel --clear`). Khaled to note the iOS version and the Expo Go version in the results. Only VoiceOver is available. **TalkBack and Android are not tested and must not be claimed.**
- **Offline method (valid for this setup):** Expo Go loads the app code from the development server, so a restart *without any network* can fail for reasons that have nothing to do with the app's database. Therefore: (a) airplane-mode tests are done with the app already loaded; (b) restart persistence is tested separately: save a work while online, force-close Expo Go, reopen the project while online, check the work is still in Saved, and only then switch on airplane mode and open it. A failure to load the bundle offline is a development-environment limit and is recorded as such, not as a database failure.
- **Data and layout:** tests use real museum data. The artworks below were found by queries on 2026-12-09 and may change, because the data is live. Khaled should re-check each one before use.
- **Result fields (for every test):** ID, persona, preconditions, steps, expected result, actual result, pass or fail, screenshot, issues found, fix, retest result. Columns that need an actual observation stay empty or "Not tested".
- **Screenshots:** numbered from 20 (18 and 19 belong to Phase 7), only where listed in section 6. Each is checked for private details before it enters the repository. A privacy check of screenshots 01 to 19 was done on 2026-12-09: three (12, 13, 14) showed a Dynamic Island Live Activity with a small personal-looking picture, so redacted copies were made (docs/EVIDENCE_INDEX.md). The originals were not changed.

### Test data found by query (2026-12-09)

| Use | Value |
|---|---|
| Very long title | Artwork 160829, "Leaf from a Psalter and Prayerbook: Ornamental Border with Pea Vines and a Girl Kneading Bread (recto) and Orn..." (209 characters). Backup: 164661 (207), 123990 (159) |
| No matching artworks | Search `zzzqqxx` (0 results). Also `narwhal`, `platypus` (0) |
| Short result lists (end of results) | `sphinx` (33 results, 2 pages), `gryphon` (50, 3 pages) |
| Many results (pagination, D4) | `cat` (84 results, 5 pages) |
| No artist | Artwork 98363 "Cat Coffin" (first result of `cat` on 2026-12-09), 122512 "Cat" |

## 2. Required break-it tests

| ID | Persona | Preconditions | Steps | Expected result | Screenshot |
|---|---|---|---|---|---|
| T1a | Mikko | Online, app loaded | Save "Cat Coffin" (98363) from the detail screen. Switch on airplane mode. Open Saved, open the work | Title, facts and the downloaded picture show, no loading, no error, no network request | 23: the saved artwork in airplane mode (airplane symbol visible). Combined with TT2 in the checklist |
| T1b | Mikko | T1a saved work exists, online | Force-close Expo Go, reopen the project online, open Saved. Then switch on airplane mode and open the work | The work is still there after the restart, and still opens offline | 22: Saved list after the restart |
| T2 | Mikko | Online | Search `zzzqqxx`. Then search `cat` | "No artworks found" with "Clear and search again"; the second search works | 20: empty state |
| T3 | Raili | Online | Search `psalter`, open artwork 160829 (or a backup) with the long title. Scroll. Use Save, Back, View full screen | Title wraps, nothing is cut off or overlapped, all controls reachable | 21: detail with the long title |
| T4 | Raili | Largest system font | Search, open a work, save it, open Saved, remove with Undo, open Settings, turn High Contrast on and off | No clipped text, no overlap, every button reachable | 25: detail with the Save bar at the largest font. 26: Saved tab with the three tab labels at the largest font |
| T5 | Mikko | Online | Tap Search, Load more, Save, Remove, Undo rapidly (several times each, also two works) | No crash, no duplicate saved work, Saved list and detail screens agree, no stuck "Saving..." | 28: Saved list after rapid taps, each work exactly once |

## 3. Additional tests

| ID | Test | Method | Expected |
|---|---|---|---|
| A1 | Network failure and Retry | Airplane mode, search, then reconnect and "Try again". Also for Load more and an unsaved detail | Plain message, retry works, loaded results stay |
| A2 | Slow answers, request cancellation and timeout | If the iPhone has Settings, Developer, Network Link Conditioner, use it. **If not (expected without a Mac), use the alternative below.** Search, then search again before it ends; leave a detail screen while it loads; make a request take longer than 15 s | Only the newest answer is shown, no error for the cancelled request, the plain "taking too long" message appears after 15 s |
| A3 | High Contrast persistence | On, force-close, reopen | Still on from the first screen |
| A4 | Data Saver persistence | Same | Still on |
| A5 | Data Saver blocks automatic picture requests | Data Saver on, search `cat`, scroll, open a detail | No picture loads by itself. Optional proof: the Expo dev-server or network log shows no image requests |
| A6 | One picture in Data Saver | Tap "Load picture" on one card | Only that picture loads |
| A7 | Last search restoration | Search, force-close, reopen (online) | Box shows the query and the results appear. **Offline restoration is not a valid Expo Go test**: after a force-close Expo Go needs the development server to load the app, so a failure to start offline is a limit of the development setup, not of the database. The offline error message itself is covered by A1 |
| A8 | Favourite persistence | See T1b | Same |
| A9 | VoiceOver | The checks P7-1 to P7-5 are done. **Open: P7-4 (Settings and Load picture)** | Each switch says name and state, change announced, Load picture names the artwork |
| A10 | TalkBack | No Android device or emulator | **Not tested. Not claimed.** |
| A11 | Missing artwork metadata | Artworks with no artist (98363, 122512): card says "Artist unknown", detail leaves the line out | No empty rows or "undefined" |
| A12 | Image download failure | Save with the connection lost during the download (airplane mode right after tapping Save) | Plain message, nothing saved, no half picture, saving works later |
| A13 | Pagination | `sphinx` (33 results): Load more once, then see the end message. `cat` for five pages | "Showing n of total" is correct, no duplicates, the end message appears |
| A14 | Data Saver at the largest font | Data Saver on, largest font, search and open a work (P6-13 gap) | Layout usable |

### A2 alternative when Network Link Conditioner is unavailable

The branch `experiment/infinite-scroll` has a test aid: `EXPO_PUBLIC_SLOW_MS` makes the app wait before sending each **museum data request** (5000 ms for cancellation tests, 20000 ms to pass the 15 s timeout). Limits, to be repeated in the report: it delays only the museum data requests; it does not limit bandwidth or cause packet loss; pictures and the Expo bundle are not delayed; so it tests how the app handles waiting, cancelling and timing out, not how a real slow connection feels. **Airplane mode is not a slow network and is not used for A2.** The same logic is also checked by automated tests with a fake network (a slow request times out, a cancelled request shows nothing).

## 4. Persona test tasks (from docs/USER_ANALYSIS.md)

| ID | Persona | Task | Success criteria (set before building) | Measurement |
|---|---|---|---|---|
| TT1 | Raili | Largest font, find a cat painting and open it full screen | At most 6 taps and 90 s. No text cut off. Comfort View picture as large as the screen allows, ratio within 1 percent of the museum's ratio | Count taps, stopwatch. Screenshot 27 of Comfort View (the ratio is checked on the screenshot) |
| TT2 | Mikko | Data Saver on, search `cat`, load one picture, save that artwork, airplane mode, open it from Saved | No picture loads by itself, exactly one loads when asked, opens offline with its picture within 3 taps | Count taps. Screenshot 23 (shared with T1a) of the saved work offline and screenshot 24 of the Data Saver results with exactly one picture loaded |
| TT3 | Raili | High Contrast on, find a saved artwork with VoiceOver | Setting on every screen and after a restart; every control has a clear label; task doable without looking | Khaled's observation. No screenshot needed (screen content does not show VoiceOver) |
| X1 | Mikko | Search `cat`, force-close, reopen | Box holds "cat", results appear without typing; offline gives a message with Try again | Reported |

Notes: the tasks are split two for Raili and one for Mikko because the assignment defines only two personas (documented ambiguity). Khaled is one tester, not the persona; the report must say so.

## 5. D4 comparison: Load more button (A) against infinite scrolling (B)

**Why it is needed:** the Load more button breaks the endless-scroll convention (UX4), so it needs evidence.

**How version B is built (done, approved by Khaled):** the branch `experiment/infinite-scroll` (commit after the `before-test` tag, pushed, **never merged into main**). One build, two modes: without `EXPO_PUBLIC_D4_MODE` it is exactly the current Load more button (version A, the current implementation preserved); with `EXPO_PUBLIC_D4_MODE=infinite` the next page loads when the list reaches the end (`onEndReached`, threshold 0.5) instead of showing the button. Same page size (20), same request code. Both modes print `[D4] request skip=... t=...` lines in the development terminal, so requests can be counted the same way, and the screen shows which version is running. Only the results and a short description of B go in the report.

**Conditions (same for both):** same phone, same network (note Wi-Fi or mobile), same query `cat` (84 results), Data Saver off, normal font size. The order of A and B alternates (A, B, B, A), 3 runs each.

**Task:** from a fresh search, find the artwork at position 45 of the list and open it. On 2026-12-09 position 45 of `cat` was "Apis Bull" (id 144280, no artist), and position 60 was "Concert of Cats". The data is live, so the title must be re-checked before the test.

**Measures:**

| Measure | How |
|---|---|
| Time to reach position 45 | Stopwatch |
| Gestures or taps needed | Counted |
| Requests sent and pages loaded | A temporary count (a log line in the branch) |
| Unwanted loading | Did a page load without the user wanting it (for example, scrolling past while looking)? |
| Reaching the footer ("source", end message) | Can the user get to it? |
| Error recovery | Airplane mode during a page load: is the retry clear? |
| VoiceOver | Can the user reach the end and the retry? |
| Largest font | Is the list usable? |
| Khaled's feeling | His own words, noted as an observation |

**Decision rule (locked on 2026-12-09, before any measurement; it must not be changed after results exist):** keep the button (A) unless B is at least 25 percent faster **and** causes no loss in accessibility or error recovery. If the results are close, A stays, because the user controls data use (Mikko) and the footer stays reachable (Raili). This rule is fixed now so the result cannot be bent to fit afterwards.

**Honest limits:** one user, one phone, a few runs: the comparison shows what happened in this test, not what is true for all users.

## 6. Evidence plan (12 screenshots, numbered from 20)

20 T2 empty search. 21 T3 long title. 22 T1b Saved after restart. 23 T1a and TT2 saved work in airplane mode. 24 A5/A6/TT2 one picture loaded in Data Saver. 25 T4 detail with the Save bar at the largest font. 26 T4 Saved tab with the tabs at the largest font. 27 TT1 Comfort View. 28 T5 Saved list after rapid taps. 29 D4 version A. 30 D4 version B. 31 A2 timeout message. 32 and higher only if a defect needs a screenshot. Every required break-it test has one: T1a (23), T1b (22), T2 (20), T3 (21), T4 (25, 26), T5 (28). Everything else is recorded as "manually confirmed".

## 7. Order of work

1. Khaled approves this plan and the baseline. The `before-test` tag is created.
2. Run T1 to T5 and the additional tests; record results, issues and fixes.
3. Run TT1 to TT3 and X1.
4. D4 experiment (after approval of the temporary branch).
5. Fix defects as separate commits, retest, record the retest result.
6. Commit `test: document break-it testing and fixes`. Then Phase 9 (README, final records, report, `v1-final` after approval).

## 8. What Khaled needs to provide or decide

- iOS version and Expo Go version for the results.
- Whether Network Link Conditioner is available on the iPhone for A2.
- Approval to build the temporary version B for D4.
- Approval of the baseline (this plan and the Phase 7 commit) before the `before-test` tag.


## Outcome of the D4 comparison (2026-12-12)

The comparison was stopped after one run of each version because of the submission deadline. The locked rule was not applied. See D4 in docs/DECISION_RECORDS.md and Block 10 in docs/TEST_RESULTS.md.
