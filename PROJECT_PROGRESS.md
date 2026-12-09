# Project progress

| Phase | Status |
|---|---|
| 1. Environment and empty project | Complete. Commits f79af87 and bb7f938 pushed. Initial API demonstration is part of Phase 3 |
| 2. User analysis and design | Design approved by Khaled and committed. Personas and scenarios remain DRAFT until Khaled rewrites them |
| 3. API and search | Initial API demonstration done and tested on iPhone (see below). Search screen tested on iPhone, small fixes made. Phase 3 committed and pushed (39e779e) |
| 4. Artwork details | Complete. Tested on iPhone (VoiceOver not tested), design approved by Khaled |
| 5. Database and offline favourites | Not started |
| 6. Settings and continuity | Not started |
| 7. Accessibility and reliability | Not started |
| 8. Formal testing | Not started |
| 9. Final documentation | Not started |

Estimated completion: about 45 percent.

## Initial API demonstration (Step 1): tested on iPhone

Tested by Khaled on his iPhone with Expo Go over a 4G connection. Khaled confirmed by looking at the screen:

- Real artwork images are displayed.
- Artwork titles are displayed.
- Artist information is displayed when available.
- The list scrolls.

Khaled captured three screenshots as evidence. They are stored outside the repository for now. Their final location and names are still to be decided.

Development note: the first tunnel connection showed a 502 error. It was fixed by restarting with `npx expo start --tunnel --clear`. This was a development connectivity problem, not an application API error.

Not tested in this demonstration: slow or failing networks inside the app (offline message and Try again), request cancellation, pagination, screen reader, largest font size, Android.

## Search screen: tested on iPhone (Phase 3)

Built: search box and button, result cards, result count, 20 per page with a Load more button, loading, empty, error and success states, Try again, cancellation of outdated requests, request timeout, source line.

**Screenshot evidence** (captured by Khaled, stored outside the repository for now): search results, empty state, empty input validation, network error state.

**Manually confirmed by Khaled** (no screenshot recorded): "cat" gives 84 total results, artwork images, titles and artists, Load more, retry after the connection came back, largest system font size, rapid repeated Load more taps.

**Not tested:** VoiceOver, Android, TalkBack, a very slow network, the request timeout message, and the three small fixes made after testing (240 dp picture box, validation message no longer shown with the old empty message, "Artist unknown" on cards).

**Automated (computer only):** `npm test` (25 deterministic tests), `npm run test:live` (3 live museum API checks), TypeScript and ESLint all pass. Details in docs/TEST_RESULTS.md.

## Phase 4: detail screen and Comfort View: tested on iPhone

Built: navigation from a search card to the detail screen, loading one artwork by id, large picture with its own aspect ratio, facts (missing ones left out), museum source line, text Back button, Comfort View with a Close button, loading, error and retry states, "artwork not found" state. No SQLite or favourites yet.

**Screenshot evidence** (captured by Khaled, stored outside the repository for now): `08-detail-portrait.jpeg`, `09-detail-landscape.jpeg`, `10-comfort-view.png`, `11-detail-artwork-facts.jpeg`.

**Manually confirmed by Khaled** (no screenshot recorded): all non-VoiceOver checks P4-1 to P4-8 and P4-10 passed (tap card opens detail, shapes kept, missing facts hidden, Back, Comfort View and Close, largest font, airplane mode and retry, source line and website button, long title).

**Not tested:** VoiceOver, Android, TalkBack, the "not found" state on a device.

**Note:** the Back button scrolls with the page. Khaled confirmed the partly visible Back button in a screenshot is normal scrolling.

Automated (computer only): 37 deterministic tests and 5 live API checks pass, TypeScript, ESLint and an iOS bundle export are clean.

## Phase 5: saved artworks and offline: tested on iPhone and approved

Implemented: SQLite and Drizzle, numbered migrations, local picture files, Saved tab, Save bar, Undo bar (10 seconds, no auto-dismiss with a screen reader), one mutex for save/remove/cleanup, cleanup after database start, saved works open without a network request. Automated checks pass (67 tests, TypeScript, ESLint, iOS export). Khaled tested 12 of 13 checks on his iPhone (screenshots 12 to 14, the rest manually confirmed). VoiceOver is deferred to Phase 7. Force-closing during the Undo time finishes the removal (accepted, design revised); crash recovery is not tested. Decision records D6 and D12 (with ER diagram) written. See docs/TEST_RESULTS.md (P5-1 to P5-13).

## Tests

All tests are planned. None has been run. See docs/USER_ANALYSIS.md (TT1 to TT3, X1) and the planned break-it tests in the master prompt (T1 to T5).

## Open items

- Savonia report template (Khaled will provide).
- Khaled to rewrite personas and scenarios in his own words.
- Database migration approach: decided (numbered steps with PRAGMA user_version), built in Phase 5.
- expo-doctor: 19 of 20. Older package versions differ from the SDK (not from Phase 5). Decide whether to run npx expo install --check.
- D4 comparison (Load more versus endless scrolling): measure under comparable conditions later. No results yet.
- npm audit: 3 moderate findings, not yet reviewed (Phase 7).
