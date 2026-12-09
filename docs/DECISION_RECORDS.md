# Decision records

Course terms follow docs/COURSE_REFERENCE.md (UX1 to UX5 from Lecture 3, the seven design principles from Lecture 2, ISO 25010 terms from Lecture 1). Each record has the seven required fields. Evidence is split into three kinds: **screenshot** (captured by Khaled on his iPhone, stored outside the repository for now), **manually confirmed** (Khaled reported the result, no screenshot) and **automated** (a script on the computer, not a phone). Details are in docs/TEST_RESULTS.md. Where a field says Pending, no evidence exists.

Written so far (Phase 3, Search screen): D2, D3, D4, D9, and the parts of D8, D10 and D13 that the Search screen covers. The other records will be written when their features are built.

| Record | Status |
|---|---|
| D1 Navigation | Not written (tabs are built in a later phase) |
| D2 Search timing | Written, evidence pending |
| D3 Results layout | Written, evidence pending |
| D4 Page size and loading more (comparison decision) | Written, comparison not yet measured |
| D5, D6, D7 | Not written |
| D8 Feedback | Started (Search screen only) |
| D9 Errors | Written for search, evidence pending |
| D10 Accessibility | Started (Search screen only) |
| D11, D12 | Not written |
| D13 Architecture | Started |
| E1, E2, E3 | Not written |

---

## D2: When the search runs

| Field | Content |
|---|---|
| Need | Mikko has a small data plan and a bad connection, so every request costs him. Raili reads slowly, so results that change while she types are confusing. Journey step: "Type a word and press Search". |
| Options | 1) Search after the user pauses typing (debounce). 2) Search only when the user presses a Search button or the keyboard Search key. 3) Search on every key press. |
| Choice | Option 2. `SearchScreen.tsx` calls `search(text)` from `onSubmitEditing` and from the Search button. Nothing is sent while typing. An empty box shows "Type a word to search for" and sends nothing. |
| Why | Course: UX3 feedback (the user starts the action and sees the response) and the design principle of Proximity (button next to the box). ISO 25010 **Performance Efficiency: resource utilization** (fewer requests and less data) and **Interaction Capability: operability** (the user stays in control). |
| Cost | One extra tap compared with search-as-you-type. A user who forgets to press Search sees nothing happen, so the box also reacts to the keyboard Search key. |
| Code | `src/screens/SearchScreen.tsx` (`handleSearch`, `AccessibleButton` "Search"), `src/hooks/useArtworkSearch.ts` (`search`, ignores an identical search that is already running), `src/utils/text.ts` (`normalizeQuery`). |
| Evidence | Screenshot: the empty-input validation message (iPhone, check P3-5). Manually confirmed: search runs only after pressing Search (P3-1). Automated: `normalizeQuery` removes extra spaces (`npm test`). Change after testing: the old "no results" message is now hidden while the validation message is shown (retest pending). |

## D3: Search results layout

| Field | Content |
|---|---|
| Need | Raili needs big pictures and large text. Mikko wants to see many results quickly. Journey step: "Read the result cards". |
| Options | 1) A grid with two columns of small pictures. 2) One column of large cards (picture, title, artist). 3) A compact list with a small thumbnail beside the text. |
| Choice | Option 2. `ArtworkCard.tsx` is used for every result in one `FlatList` column. The picture box is 240 dp high and shows the whole picture (`resizeMode="contain"`). When the museum names no artist the card says "Artist unknown" (the detail screen leaves missing facts out instead). |
| Why | Design principles: Alignment (shared left edge), Repetition (every result is the same card), Space (gaps between cards). UX2 consistency: learning one card teaches all. ISO 25010 **Interaction Capability: inclusivity**. A side-by-side row would break at the largest font size, a column grows with the text. |
| Cost | Fewer results fit on screen, which is the conflict with Mikko. The sketch used a flatter picture box (about 100 units). After testing, Khaled found portrait pictures hard to see at 180 dp, so the box is now 240 dp. This is a small change from the approved sketch. Tall pictures are still shown narrower than the card. "Artist unknown" on every card without an artist repeats a missing fact, the price of a consistent card. |
| Code | `src/components/ArtworkCard.tsx`, `src/components/ArtworkImage.tsx`, `src/screens/SearchScreen.tsx` (`FlatList`). |
| Evidence | Screenshot: search results list (iPhone, P3-2). Manually confirmed: titles and artists shown, largest system font size worked (P3-2, P3-8; no screenshot recorded for the large font). The 240 dp box and "Artist unknown" are not yet retested on the iPhone. |

## D4: Page size and how more results load (the comparison decision)

| Field | Content |
|---|---|
| Need | Mikko must not waste data, and Raili must not lose her place or be surprised. The museum returns up to 1000 records unless a limit is sent (assignment parameter sheet). Journey step: "Load more or load one image". |
| Options | A) 20 results per page and a labelled **Load more artworks** button. B) 20 results per page and automatic loading when the user scrolls to the end (infinite scrolling, as in the lecture example, L9 s27). C) A very large page (for example 100). |
| Choice | Option A is implemented. `PAGE_SIZE = 20` in `src/api/museum.ts`. The button, the text "Showing 20 of 84" and the end message "That is every artwork for this search" are in `SearchScreen.tsx`. Two taps in a row cannot send two requests (`moreInFlight` in the hook; rapid tapping was tried on the iPhone). Duplicate artworks are removed when pages are joined (`searchReducer.ts`). |
| Why | Course: **UX4 break convention only when needed**. Infinite scrolling is the convention (the lecture uses it). The reasons for a button are (1) the user decides when data is used (Mikko, **Performance Efficiency: resource utilization and capacity**), and (2) the list does not grow while Raili is reading and the end of the page is a clear stopping point (**Interaction Capability: operability**). The measurable value is checked in the comparison below. |
| Cost | One extra tap per 20 results. Option B would feel more natural to users who know it. |
| Code | `src/api/museum.ts` (`PAGE_SIZE`, `searchArtworks`), `src/hooks/useArtworkSearch.ts` (`loadMore`), `src/hooks/searchReducer.ts` (`moreStarted`, `moreSucceeded`, `hasMore`), `src/screens/SearchScreen.tsx` (footer). |
| Evidence | Manually confirmed on the iPhone: 84 total results, Load more works, rapid repeated Load more taps were handled (P3-1, P3-3, P3-9; no screenshots recorded). Automated (live, `npm run test:live`): page 1 and page 2 each returned 20 different artworks. Comparison with infinite scrolling: not measured yet. |

### Comparison of two versions (planned, not yet run)

Khaled chose D4 as the decision to compare. No measurements exist yet and none may be invented.

- **Versions:** A = Load more button (built). B = automatic loading at the end of the list (to be built later in a temporary branch or toggle, only for the experiment).
- **Same conditions:** same phone, same network type, same query ("cat"), same page size (20), same starting screen, Data Saver off, app freshly started.
- **Task:** scroll until about 60 artworks have been seen, as a typical browsing session.
- **Measurements to record:** number of requests sent, total data downloaded (from the museum's `filesize` fields for pictures that were shown, or from a network inspector if available), time to reach 60 artworks, and whether the user lost their place. Plus Khaled's own observations and, if possible, one other tester's.
- **Result:** pending.

## D8: Feedback for every action (started: Search screen)

| Field | Content |
|---|---|
| Need | Mikko hates endless spinners and unclear states. Raili needs to know what the app is doing. |
| Options | 1) A spinner only. 2) Different messages for each state: nothing yet, loading, found, nothing found, failed. 3) Only an error pop-up. |
| Choice | Option 2. The Search screen shows exactly one of the states in `SearchState.status`: `idle`, `loading`, `success`, `empty`, `error`, plus `loadingMore` and `loadMoreError` for the next page. Pressing Search shows a spinner on the button and a "Searching the collection..." message. A screen reader is told the result ("84 artworks found for cat"). |
| Why | UX3: every action gets a visible, timely response, and silence is the wrong kind of feedback. Design principle: Hierarchy (the state message sits between the button and the list). ISO 25010 **Interaction Capability: self-descriptiveness**. |
| Cost | More screen states to build and test. |
| Code | `src/hooks/searchReducer.ts` (`SearchState`), `src/components/LoadingState.tsx`, `EmptyState.tsx`, `ErrorState.tsx`, `src/screens/SearchScreen.tsx`. |
| Evidence | Screenshots: empty state, network error state, validation message (iPhone, P3-4, P3-5, P3-6). Manually confirmed: success state and Load more (P3-1, P3-3). Automated: the reducer moves between idle, loading, success, empty and error as designed. The full application state table and state diagram will be added when all screens exist. |

## D9: Error messages and recovery (search)

| Field | Content |
|---|---|
| Need | Mikko's connection drops on the bus. He needs to know what happened and how to continue. |
| Options | 1) Show the technical message from the system. 2) A plain message that depends on the cause, with a Try again button. 3) Retry silently without telling the user. |
| Choice | Option 2. `errorMessage()` turns four causes (no connection, timeout, museum unavailable, unexpected answer) into a title and a hint. They say it is not the user's fault where that is true. `ErrorState` always shows a "Try again" button. A failed next page keeps the results already loaded and offers "Try loading more again". Raw text never reaches the screen. |
| Why | UX5: errors are the system's problem. Say what went wrong and how to fix it in plain language. ISO 25010 **Reliability: fault tolerance and recoverability**. The lecture example (L9 s24 to 25) shows the technical message; we replace it because the assignment forbids raw error text. |
| Cost | The message is less exact than a technical one. The wording needs testing with real people. |
| Code | `src/api/museum.ts` (`MuseumApiError`, timeout, abort), `src/utils/text.ts` (`errorMessage`), `src/components/ErrorState.tsx`, `src/hooks/useArtworkSearch.ts` (`retry`, `loadMore`). |
| Evidence | Screenshot: the network error message in airplane mode (iPhone, P3-6). Manually confirmed: Try again worked after the connection came back (P3-7). Automated with a fake network (`npm test`): no connection, HTTP 503, invalid JSON and unexpected JSON map to the right kind, a slow request times out, a cancelled request shows nothing, and messages contain no technical words. The timeout message has not been seen on a phone. |

## D10: Accessibility (started: Search screen)

| Field | Content |
|---|---|
| Need | Raili uses the largest font and sometimes a screen reader. Journey steps: type, search, read results. |
| Options | 1) Icon-only buttons and fixed-size layouts. 2) Text buttons, scalable text and flexible layouts. 3) Hide the visible text from the screen reader and read one summary per card. |
| Choice | Option 2. Every button has a text label and is at least 48 dp high and wide (`AccessibleButton`). Text uses the system font scale and containers use minimum heights, not fixed heights. The search box and picture have labels. The picture label is built only from the title and artist: "Picture of the artwork: Cat and Butterfly, by Min Zhen (Chinese, 1730 to after 1788)". The app does not describe what the picture looks like because the museum gives no such text. The whole screen is one scrolling list, so nothing is hidden behind a fixed bar at large font sizes. |
| Why | Design principle: Contrast (colours in the theme). UX1: no mystery icons. ISO 25010 **Interaction Capability: inclusivity and user assistance**. |
| Cost | The screen reader reads the title twice per card (picture label, then the title text). Option 3 would avoid this, but it would hide the "Try loading picture again" button. To be judged in the VoiceOver test. The header scrolls away, so the Search button is not always visible. |
| Code | `src/components/AccessibleButton.tsx`, `src/components/ArtworkImage.tsx`, `src/screens/SearchScreen.tsx`, `src/utils/text.ts` (`describeArtwork`), `src/theme/theme.ts` (`touchTarget`). |
| Evidence | Manually confirmed: the Search screen worked at the largest system font size (P3-8, no screenshot recorded). **VoiceOver: not tested.** TalkBack not available. Contrast ratios are calculated in design/DESIGN_NOTES.md, not checked on a phone. |

## D13: Code structure (started)

| Field | Content |
|---|---|
| Need | The assignment forbids fetch and SQL in screen files, and the code must be easy to explain. |
| Options | 1) Everything in the screen file. 2) Screen, hook, API and components in separate folders (MVVM-inspired). 3) A global state library. |
| Choice | Option 2. Model: `src/api/museum.ts` and `src/types`. View model: `src/hooks/useArtworkSearch.ts` with the pure state rules in `searchReducer.ts`. View: `src/screens/SearchScreen.tsx` and `src/components/`. Route file `src/app/index.tsx` only re-exports the screen. |
| Why | Lecture 2 (MVVM, slide 13) and Lecture 8 (separation of concerns, slide 3). ISO 25010 **Maintainability: modularity, analysability and testability**. The reducer has no React code, so it could be checked in isolation. |
| Cost | More files than a single-screen app needs. |
| Code | As listed above. `grep fetch src/screens src/components` finds nothing. |
| Evidence | Pending final check. Automated: `npm test` runs the reducer, API module and helper functions outside the app. A text search found no fetch calls in screens, components or hooks. |
