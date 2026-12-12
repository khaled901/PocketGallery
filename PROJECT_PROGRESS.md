# Project progress

| Phase | Status |
|---|---|
| 1. Environment and empty project | Complete. Commits f79af87 and bb7f938 pushed. Initial API demonstration is part of Phase 3 |
| 2. User analysis and design | Design approved by Khaled and committed. Personas and scenarios remain DRAFT until Khaled rewrites them |
| 3. API and search | Initial API demonstration done and tested on iPhone (see below). Search screen tested on iPhone, small fixes made. Phase 3 committed and pushed (39e779e) |
| 4. Artwork details | Complete. Tested on iPhone, VoiceOver confirmed in Phase 7. Committed (c8883fe) |
| 5. Database and offline favourites | Complete. Tested on iPhone and approved. Committed and pushed (7b3f7d0, f3cdce4) |
| 6. Settings and continuity | Complete. Tested on iPhone and approved. Committed and pushed (56f2bf8) |
| 7. Accessibility and reliability | Complete. VoiceOver on Settings (P7-4) was confirmed later, in Phase 8 (A9). Package alignment 3d77d3e (separate commit) |
| 8. Formal testing | Device Blocks 0 to 9 reported and recorded in docs/TEST_RESULTS.md (manually confirmed, with screenshots 20 to 28 and 23 to 27 as listed in docs/EVIDENCE_INDEX.md). A2a failed, was fixed and passed the device retest; A10 not tested; D4 comparison ended early as a limited exploratory test (one run per version), button kept. Tag `before-test` on 3b0c8b2. Nothing from Phase 8 is committed yet |
| 9. Final documentation | In progress: README rewritten; consistency review done; report not written (needs the Savonia template and Khaled's own personas, scenarios and reflection); `v1-final` not created until Khaled approves |

Estimated completion: about 90 percent. Left: the PDF report, Khaled's own personas, scenarios and reflection, his explanation check of the code, a decision on adding screenshots to the repository, and the `v1-final` tag after his approval.

## Initial API demonstration (Step 1): tested on iPhone

Tested by Khaled on his iPhone with Expo Go over a 4G connection. Khaled confirmed by looking at the screen:

- Real artwork images are displayed.
- Artwork titles are displayed.
- Artist information is displayed when available.
- The list scrolls.

Khaled captured three screenshots as evidence. They are in docs/screenshots/ (01 to 03), with the others up to 28.

Development note: the first tunnel connection showed a 502 error. It was fixed by restarting with `npx expo start --tunnel --clear`. This was a development connectivity problem, not an application API error.

Not tested in this demonstration: slow or failing networks inside the app (offline message and Try again), request cancellation, pagination, screen reader, largest font size, Android.

## Search screen: tested on iPhone (Phase 3)

Built: search box and button, result cards, result count, 20 per page with a Load more button, loading, empty, error and success states, Try again, cancellation of outdated requests, request timeout, source line.

**Screenshot evidence** (captured by Khaled, now in docs/screenshots/): search results, empty state, empty input validation, network error state.

**Manually confirmed by Khaled** (no screenshot recorded): "cat" gives 84 total results, artwork images, titles and artists, Load more, retry after the connection came back, largest system font size, rapid repeated Load more taps.

**Not tested:** VoiceOver, Android, TalkBack, a very slow network, the request timeout message, and the three small fixes made after testing (240 dp picture box, validation message no longer shown with the old empty message, "Artist unknown" on cards).

**Automated (computer only):** `npm test` (25 deterministic tests), `npm run test:live` (3 live museum API checks), TypeScript and ESLint all pass. Details in docs/TEST_RESULTS.md.

## Phase 4: detail screen and Comfort View: tested on iPhone

Built: navigation from a search card to the detail screen, loading one artwork by id, large picture with its own aspect ratio, facts (missing ones left out), museum source line, text Back button, Comfort View with a Close button, loading, error and retry states, "artwork not found" state. No SQLite or favourites yet.

**Screenshot evidence** (captured by Khaled, now in docs/screenshots/): `08-detail-portrait.jpeg`, `09-detail-landscape.jpeg`, `10-comfort-view.png`, `11-detail-artwork-facts.jpeg`.

**Manually confirmed by Khaled** (no screenshot recorded): all non-VoiceOver checks P4-1 to P4-8 and P4-10 passed (tap card opens detail, shapes kept, missing facts hidden, Back, Comfort View and Close, largest font, airplane mode and retry, source line and website button, long title).

**Not tested:** VoiceOver, Android, TalkBack, the "not found" state on a device.

**Note:** the Back button scrolls with the page. Khaled confirmed the partly visible Back button in a screenshot is normal scrolling.

Automated (computer only): 37 deterministic tests and 5 live API checks pass, TypeScript, ESLint and an iOS bundle export are clean.

## Phase 5: saved artworks and offline: tested on iPhone and approved

Implemented: SQLite and Drizzle, numbered migrations, local picture files, Saved tab, Save bar, Undo bar (10 seconds, no auto-dismiss with a screen reader), one mutex for save/remove/cleanup, cleanup after database start, saved works open without a network request. Automated checks pass (67 tests, TypeScript, ESLint, iOS export). Khaled tested 12 of 13 checks on his iPhone (screenshots 12 to 14, the rest manually confirmed). VoiceOver is deferred to Phase 7. Force-closing during the Undo time finishes the removal (accepted, design revised); crash recovery is not tested. Decision records D6 and D12 (with ER diagram) written. See docs/TEST_RESULTS.md (P5-1 to P5-13).

## Phase 6: settings and search continuity: tested on iPhone and approved

Implemented: Settings tab, persistent High Contrast (theme palette through useColors), persistent Data Saver (grey boxes and "Load picture" on cards and the detail screen; saved artworks always show their picture), the last submitted search restored after a restart, SQLite migration 2 (adds app_settings, keeps saved artworks). Decision records D7, D11, E2, E3 written, D1, D8, D10, D12, D13 updated. Automated checks pass (80 deterministic tests, 5 live, TypeScript, ESLint, iOS export). Khaled tested on his iPhone: all 12 checks of his practical list passed (screenshots 15 to 17, the rest manually confirmed) and the UI design is approved. Not tested: P6-11, largest font (P6-13), VoiceOver (P6-14). See docs/TEST_RESULTS.md.

Phase 5 was committed as 7b3f7d0 ("feat: add persistent offline favourites with SQLite and Undo") and a follow-up fix f3cdce4 (typed route path). Both are pushed.

## Phase 7: accessibility and reliability (tested on iPhone, one check not confirmed)

Review document: docs/PHASE7_REVIEW.md (C1 to C8, personas, accessibility, reliability, all 16 records, package proposal). Fixes: Undo race (removal is "committing" once finished), VoiceOver announcements for save and Load picture, white edge for the Close button on the dark Comfort View. D1 written, D8 to D10 and D13 rewritten with the state table and state diagram. New automated checks: architecture and decision-record tests. Khaled tested on his iPhone: 11 of 12 checks passed (manually confirmed; screenshots 18 and 19 support P7-6 and P7-7). **P7-4 (VoiceOver on Settings and Load picture) is not confirmed and stays open.** The six Expo package mismatches were aligned and committed alone (3d77d3e, a separate commit); expo-doctor is now 20 of 20. See docs/TEST_RESULTS.md (P7-1 to P7-12).

## Phase 8: formal testing (prepared, waiting for the device round)

Done: tag `before-test` on commit 3b0c8b2 (clean tree, all checks passed, pushed); branch `experiment/infinite-scroll` with the infinite-scroll mode and a slow-request aid (pushed, not merged); plan and criteria locked (D4 decision rule written before any measurement); consolidated device checklist; evidence index with a privacy check of screenshots 01 to 19 and redacted repo-ready copies (not yet in the repository). Screenshots 18 (P7-6, Saved tab) and 19 (P7-7, Dog detail in High Contrast) are linked after Khaled confirmed that their original file names were reversed; the originals are untouched and the correct names are on the repo-ready copies. No formal test has been run and nothing is marked passed. Network Link Conditioner is probably not available without a Mac; the alternative is documented with its limits.

## Tests

Formal tests T1 to T5, TT1 to TT3, X1 and A1 to A14 were run on the iPhone in Phase 8. Results and evidence types are in docs/TEST_RESULTS.md; only A10 is not tested. Automated: 89 unit tests and 5 live tests pass.

## Open items

- Savonia report template (Khaled will provide).
- Khaled to rewrite personas and scenarios in his own words.
- Database migration approach: decided (numbered steps with PRAGMA user_version), built in Phase 5.
- Package versions: aligned with SDK 58 in commit 3d77d3e. expo-doctor 20 of 20.
- D4 comparison (Load more versus endless scrolling): limited exploratory test, one run per version (A 11 s, B 8 s, 3 requests each); the button stays. Not a full experiment (see D4).
- npm audit: 3 moderate findings, not yet reviewed (Phase 7).
