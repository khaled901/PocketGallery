# Phase 7 review: accessibility and reliability

Written by Claude, 2026-12-09, as a code and documentation review. **The tables below describe the source code and the automated checks. They are not device evidence.** What Khaled tested on the iPhone in the Phase 7 round (11 of 12 checks passed, VoiceOver on Settings not confirmed) is recorded in docs/TEST_RESULTS.md, and section 9 below summarises it.

## 1. Requirements C1 to C8 against the implementation

| ID | What the code does | Evidence that exists | Gap or risk |
|---|---|---|---|
| C1 Search, load more | Search by button or keyboard submit, 20 per page, Load more, duplicates removed, stale answers ignored | iPhone P3-1 to P3-9, automated reducer and API tests, live tests | VoiceOver not tested |
| C2 Detail | Big picture with its own aspect ratio, facts only when present, source line | iPhone P4-1 to P4-10, screenshots 08, 09, 11 | VoiceOver not tested |
| C3 Save, offline | SQLite and Drizzle, picture files, saved works open with no request | iPhone P5-1 to P5-13 (P5-7 expectation not met, accepted), screenshots 12 to 14 | Crash recovery and VoiceOver not tested |
| C4 Loading, empty, error, success | State table in D8 covers every screen | iPhone checks for search, detail, saved, save failure without internet | Database-open failure and failed delete are tested only by automated tests (no way to trigger on a phone) |
| C5 High Contrast, Data Saver | Control (switch row), state (words), style (palette, grey boxes), stored in SQLite | iPhone P6, screenshots 15 to 17 | Largest font and VoiceOver not tested |
| C6 Folders, no fetch or SQL in screens | Layers as listed in D13 | `tests/unit/architecture.test.mts` (repeatable) | None known |
| C7 Labels, sizes, contrast, largest font | Section 3 below | Largest font manually confirmed on Search, detail, Comfort View, Saved (P5-11). Contrast calculated | VoiceOver, tab bar at the largest font |
| C8 Careful API use | Page size 20, search on button, AbortController, 15 s timeout, source line | Automated tests and live tests, rapid Load more on iPhone | Cancellation and timeout not seen on a phone |

## 2. Persona features

| Persona | Feature | Status |
|---|---|---|
| Raili | Comfort View | Tested on iPhone (screenshot 10) |
| Raili | High Contrast | Tested on iPhone (screenshot 16). Largest font with High Contrast not tested |
| Raili | Screen reader use | **Not tested** (Phase 7 checklist) |
| Raili | Saved works at night without Wi-Fi | Tested (P5-3, screenshot 13) |
| Mikko | Data Saver | Tested on iPhone (screenshot 17) |
| Mikko | Continue last search | Tested on iPhone, except "Try again" after reconnecting (P6-10) and P6-11 |
| Mikko | Save and open offline | Tested (P5-*) |

## 3. Accessibility audit of the code

| Area | Finding | Action |
|---|---|---|
| Touch targets | Every `Pressable` is either `AccessibleButton` (min 48 dp), a whole card, or a switch row (min 48 dp). Search box min 52 dp. No fixed heights or widths in any style | None needed |
| Roles and labels | Buttons, switches (with state), headers, alerts are set. Search cards, Remove, Load picture have labels with the title | None needed |
| Announcements | Search count, Undo message, settings and errors were announced. **Missing:** "Saved on this phone" and "Loading the picture" | **Fixed in Phase 7** (SaveBar, Load picture buttons) |
| Focus order | Detail screen: Back, picture, actions, text, then the fixed Save bar last | Kept. Checked on device (P7-2). If VoiceOver users find Save too hard to reach, the Save bar can be moved earlier |
| High Contrast | All screens and components use the palette. Fixed colours only in the Undo bar (dark, white text) and Comfort View (dark). **Gap:** the Close button on Comfort View had a green edge on a near-black background | **Fixed in Phase 7** (white edge on dark). A test now guards against new fixed colours |
| Largest font | No font scaling is turned off. The bottom bars measure themselves and scroll with the page when over a third of the screen | Tab bar labels not yet seen at the largest size (P7-6) |
| Colour not the only signal | Switch state is also "On" or "Off" in words. Errors use words, not only red | None needed |
| VoiceOver | Not tested | P7-1 to P7-5 |

## 4. Reliability review (rapid taps, races, offline, database, files)

| Case | How it is handled | Test |
|---|---|---|
| Two Search presses or two Load more taps | In-flight guards plus requestId; old answers ignored | Reducer tests; rapid Load more on iPhone |
| Old request while a new one starts | The old request is aborted | API tests with a fake network |
| Save tapped twice | Second tap ignored while saving; service checks for an existing row inside the mutex | Service test "two taps at the same time"; iPhone P5-9 |
| Save fails half-way | Temp file removed, no row, or picture removed if the insert fails; an existing picture is never deleted | Service tests |
| Save, remove and clean-up overlap | One mutex runs them in order; clean-up cannot touch a download in progress | Mutex and service tests |
| Remove, then Undo | Item is only hidden; Undo shows it again | Reducer tests; iPhone P5-4 |
| Two quick removals | The first is finished, only the latest is undoable | Reducer test; iPhone P5-6 |
| **Undo tapped while the final delete is waiting in the queue** | **Found in this review.** The delete could be queued behind a slow download, Undo was still offered, and a reload could bring the work back. Now the removal is marked "committing" the moment it is finished: no Undo, hidden from reloads, restored with a message if the delete fails | **Fixed in Phase 7.** Three new reducer tests. Not reproducible on a phone by hand |
| Delete fails | The work is shown again with a message | Service and reducer tests (cannot be triggered on a phone) |
| Force-close during Undo time | Removal is finished when the app leaves the foreground (accepted after P5-7) | iPhone P5-7. Crash recovery not tested |
| Database cannot be opened | Saved tab shows an error with Try again; settings use defaults and say changes may not be kept | Automated only |
| Migration fails | Rolled back, version unchanged; a newer database is refused, never changed | Migration tests; iPhone P6-12 (update with saved works) |
| Picture file missing but row exists | Facts open; picture shows "could not be loaded". No repair | Known limitation, written in D12 |
| Offline | Search and unsaved detail show the plain error. Saved works open with no request | iPhone P3-6, P4-7, P5-3 |

## 5. Decision records against the implementation

| Record | Matches the code | Notes |
|---|---|---|
| D1 Navigation | Yes. **The record did not exist** | Written in Phase 7 |
| D2 Search timing | Yes | Noted the E3 exception |
| D3 Results layout | Yes | Data Saver grey boxes are in E2 |
| D4 Page size | Yes | Comparison measured in Phase 8 |
| D5 Detail | Yes | The old note about no Save bar is replaced |
| D6 Undo | Yes after the P5-7 revision | "Committing" rule added in Phase 7 (this review) |
| D7 Theme | Yes | Comfort View stays dark in both themes |
| D8 Feedback | **Was Search only.** Now all screens, with state table and state diagram | |
| D9 Errors | **Was search only.** Now all screens | |
| D10 Accessibility | **Was Search only.** Rewritten | VoiceOver evidence still missing |
| D11 Settings | Yes | |
| D12 Storage | Yes | Missing-file limitation added |
| D13 Architecture | **Was stale** (mentioned `src/app/index.tsx`). Rewritten | Layer rules are now a test |
| E1 Comfort View | Yes | |
| E2 Data Saver | Yes | |
| E3 Last search | Yes | |

## 6. The six Expo package mismatches: approved and done (commit 3d77d3e)

**Result.** Khaled approved the proposal below. Release notes were read first: react-native 0.88.2 has bug fixes only (a scheduler deadlock, a touch responder release, Android items); react-native-screens 4.31.0 is a minor release with new features and raises its minimum React Native to 0.86 (we use 0.88); expo-router 58.0.35 contains routing and deep-link fixes (we use no redirects or deep links); expo 58.1.2 only upgrades react-native-screens to 4.31.0 and its tools; expo-status-bar 58.0.6 and @expo/ui 58.1.1 are small patches (@expo/ui is not used by the app). `npx expo install --fix` changed exactly the six packages and also added the `expo-status-bar` config plugin to app.json (the new version ships one). After it: TypeScript, ESLint, 80 tests, 5 live tests, iOS export and expo-doctor (20 of 20) all passed. It was committed alone, before the Phase 7 changes were restored. Not yet seen on the phone: P7-12.

The original proposal follows.

`npx expo install --check` lists: @expo/ui 58.1.0 (expected ~58.1.1), expo 58.1.1 (~58.1.2), expo-router 58.0.34 (~58.0.35), expo-status-bar 58.0.5 (~58.0.6), react-native 0.88.1 (0.88.2), react-native-screens 4.30.1 (~4.31.0).

- **Size of the change:** five patch steps and one minor step (react-native-screens). Expo's check compares with the versions the current Expo Go is built for, so being behind can mean a JavaScript and native-code mismatch. The app has worked in every device test so far, so this is a risk to remove, not a bug.
- **Proposal, if approved:** (1) run `npx expo install --fix` once, on a clean working tree, which changes only these six packages (and the lock file); (2) commit alone as `chore: align Expo packages with SDK 58 expected versions`; (3) run all automated checks, the iOS bundle export and `npx expo-doctor` (expected 20 of 20); (4) include one short smoke test in the device round (P7-12); (5) if anything breaks, `git revert` that one commit.
- **Timing:** before the `before-test` tag, so the formal tests of Phase 8 run on the final package set.
- **Not verified:** I have not read the release notes of these versions. I would read them for react-native 0.88.2 and react-native-screens 4.31 before running the command.
- **Alternative:** leave them as they are and document the mismatch. This is lower effort and the app works, but Expo Go may warn and the doctor check stays at 19 of 20.

## 7. Changes made in Phase 7

1. Undo is no longer offered once a removal is being finished (race fix, savedReducer, three tests).
2. VoiceOver announcements for a successful save and for "Load picture".
3. A white edge for buttons on the dark Comfort View.
4. D1 written; D8 (state table and diagram), D9, D10, D13 rewritten for the current app; D2, D12 notes.
5. Repeatable architecture and decision-record tests.

## 8. Known limits (not changed, no redesign)

- Detail screen: Save is the last VoiceOver stop. The VoiceOver check of the detail screen (P7-2) passed, with no per-check detail given.
- Tab bar at the largest font size: the check passed (P7-6), no screenshot.
- A saved artwork with a deleted picture file is not repaired.
- The restored search sends a request at every start (decision E3).
- Crash recovery during the Undo time is untested and not claimed.

## 9. Result of the Phase 7 device round and what is still open

Manually confirmed by Khaled on his iPhone after the package alignment (screenshots 18 and 19 support P7-6 and P7-7; the rest have none): P7-1, P7-2, P7-3, P7-5 (VoiceOver on Search, detail, Saved with Undo, Comfort View), P7-6 (largest font), P7-7 (largest font with High Contrast), P7-8 (High Contrast), P7-9 (rapid taps), P7-10 (airplane mode), P7-11 (last search), P7-12 (smoke test). **Not confirmed: P7-4 (VoiceOver on Settings and "Load picture").**

### Assignment requirements that are still incomplete

*Status note (2026-12-12): this table is the Phase 7 state. Since then the README was rewritten, Phase 8 tests were run and P7-4 was closed. See docs/REQUIREMENTS_CHECKLIST.md for the current status.*

| Area | What is missing | Planned in |
|---|---|---|
| C7 | VoiceOver on Settings and Data Saver "Load picture" (P7-4). Also P6-13 with Data Saver on at the largest font | Re-test in Phase 8 |
| C8 | Cancellation and timeout have only been checked by automated tests. A slow-network test on the phone has not been run | Phase 8 (slow network test) |
| C3, T1 | The restart test and the airplane-mode test were done in one round each. The formal T1 write-up (restart tested separately) is not done. Crash recovery is not tested and not claimed | Phase 8 |
| Programming grade 3 | The formal break-it tests T1 to T5 with screenshots | Phase 8 |
| Test tasks | TT1, TT2, TT3 and X1 are planned but not run with the stated taps and time limits | Phase 8 |
| D4 | The comparison of Load more and infinite scrolling has no measurements yet | Phase 8 |
| Programming grade 1 | README is still the Expo template | Phase 9 |
| Tags | `before-test` and `v1-final` do not exist. They need Khaled's approval | After the baseline is approved |
| Report grade 1 | Personas and scenarios are DRAFT until Khaled rewrites them in his own words | Khaled |
| Report | The Savonia template is not supplied. Reflection needs Khaled's own observations | Khaled, Phase 9 |
| Report grades 4 and 5 | The check that all seven design principles and five UX rules are used, and the ISO 9241-210 reflection | Phase 9 |
| Evidence | Screenshots were outside the repository at the time of this review; they are now in docs/screenshots/ (2026-12-12). The assignment wants appropriate evidence in the repository, so the screenshots must be checked for private details and copied. File names differ slightly from the documents (see docs/EVIDENCE_INDEX.md) | Phase 9, with Khaled |
| Platforms | Only an iPhone was used. TalkBack and Android are not tested and must not be claimed | Report |
| Gate | "Own work" is for Khaled to confirm | Khaled |
