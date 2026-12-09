# Test results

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
| P3-10 | VoiceOver on the Search screen | Not tested | None |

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
| P4-9 | VoiceOver on the card, detail screen, Back, View full screen and Close | Not tested | None |
| P4-10 | Real artwork with a very long title | Pass | Manually confirmed. Khaled did not say which artwork or how it was reached, so this is not recorded in detail |

Observation: the Back button scrolls with the page, because the detail screen is one scrolling page. In a screenshot it was partly scrolled out of view. Khaled confirmed this is normal scrolling and not a layout problem. A user who has scrolled down has to scroll up to find Back (the Android back button and iPhone swipe-back also work). This is a trade-off, noted in D10.

Automated checks for Phase 4 (computer only): `npm test` 37 passed, `npm run test:live` 5 passed, TypeScript and ESLint clean, iOS bundle export succeeds.

Design approval: Khaled approved the detail screen and Comfort View design after testing.
