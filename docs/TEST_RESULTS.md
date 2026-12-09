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
| Portrait artwork pictures were hard to see in the 180 dp picture box | Picture box raised to 240 dp. The picture is still shown whole, never cropped or stretched | Pending iPhone retest |
| After an empty search, the old "no results" message was shown together with the "type a word" reminder | The old message is hidden while the reminder is shown, and the reminder disappears when the user types | Pending iPhone retest |
| Cards with no artist showed no artist line | Search cards now show "Artist unknown", as in the approved sketch (the detail screen leaves missing facts out) | Pending iPhone retest |

## Automated checks (computer only, not a phone)

| Command | What it checks | Result |
|---|---|---|
| `npm test` | 25 deterministic tests: helper functions, search state rules (including stale answers), the API module with a fake network (network failure, HTTP error, wrong JSON, timeout, cancel, address, odd data) | 25 passed |
| `npm run test:live` | 3 live checks against the real museum API: two pages of 20 different artworks, web-size picture addresses, a search with no matches | 3 passed. Needs internet and can change if the museum changes its data |
| `npx tsc --noEmit` | TypeScript types | No errors |
| `npx expo lint` | ESLint | No problems |
