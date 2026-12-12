# Decision records

Course terms follow docs/COURSE_REFERENCE.md (UX1 to UX5 from Lecture 3, the seven design principles from Lecture 2, ISO 25010 terms from Lecture 1). Each record has the seven required fields. Evidence is split into three kinds: **screenshot** (captured by Khaled on his iPhone, in docs/screenshots/), **manually confirmed** (Khaled reported the result, no screenshot) and **automated** (a script on the computer, not a phone). Details are in docs/TEST_RESULTS.md. Where a field says Pending, no evidence exists.

All 16 records (D1 to D13, E1 to E3) are written and each has the seven fields (checked by `tests/unit/architecture.test.mts`). They were reviewed against the code in Phase 7 (docs/PHASE7_REVIEW.md). D4's comparison was ended early as a limited exploratory test (see D4), and evidence stays marked Pending or Not tested where no test has been done.

| Record | Status |
|---|---|
| D1 Navigation | Written, used in all device tests; tab bar at the largest font confirmed (P7-6) |
| D2 Search timing | Written, tested on iPhone (P3-1, A2a fixed in Phase 8) |
| D3 Results layout | Written, tested on iPhone (P3-2, P3-8, T3) |
| D4 Page size and loading more (comparison decision) | Written. Limited exploratory comparison only (one run per version); button kept |
| D5 Detail hierarchy and missing data | Written, tested on iPhone (P4-1 to P4-7, A11, T3) |
| D6 Save, remove, Undo | Written, tested on iPhone including VoiceOver and rapid taps (P7-3, P7-9). Crash recovery not tested |
| D7 Theme and High Contrast | Written, tested on iPhone including largest font. VoiceOver on the switches confirmed in Phase 8 (A9) |
| D8 Feedback | Written for all screens, with the state table and state diagram (VoiceOver confirmed on all screens; Settings in Phase 8, A9) |
| D9 Errors | Written for search, detail, saving, removing, settings and the database |
| D10 Accessibility | Written for all screens. VoiceOver confirmed on all screens (Settings: P7-4, closed in Phase 8, A9). iPhone only, no TalkBack |
| D11 Settings and defaults | Written, tested on iPhone |
| D12 Data storage | Written, tested on iPhone |
| D13 Architecture | Written, layer rules checked by a test |
| E1 Comfort View | Written, tested on iPhone (screenshots 10 and 27, P4-5, TT1) |
| E2 Data Saver | Written, tested on iPhone. VoiceOver on "Load picture" confirmed in Phase 8 (A9) |
| E3 Continue last search | Written, tested on iPhone (A7 and formal test X1 in Phase 8, online) |

---

## D1: Navigation

| Field | Content |
|---|---|
| Need | Both personas must reach Search, Saved and Settings from anywhere with one tap. Mikko often uses one hand, so the main places should be at the bottom. Raili needs every destination named in words. |
| Options | A) A drawer menu behind a three-line icon. B) Bottom tabs with words. C) One long screen with sections and a gear icon in the header for settings. |
| Choice | Option B. Three tabs: Search, Saved, Settings (`src/app/(tabs)`). The artwork detail and Comfort View are pushed above the tabs on the root stack, so the fixed Save bar on the detail screen does not stack with the tab bar, and each has a text button to go back ("Back", "Close"). The Search tab stays alive when the user switches tabs, so the results and the scroll position are still there on return. All screens draw their own title, so there is no header bar. |
| Why | UX1: no gimmick navigation (no hidden drawer, no icon-only entries). UX4: bottom tabs are the convention on phones (L7 s3), so we follow it. ISO 25010 **Interaction Capability: operability and self-descriptiveness**. Design principles: Alignment (the same place for the main destinations on every tab screen) and Balance (three tabs of equal width and weight, evenly spread along the bottom, as in screenshot 26). |
| Cost | Three tabs use the bottom of the screen at all times. At the largest font size the tab labels could be tight; the largest-font check (P7-6) passed. The tab bar is hidden on the detail screen, so the user must use "Back" to return. Settings is one tap further than a gear icon would be for a user who looks for it in the header, but it has a word. |
| Code | `src/app/_layout.tsx` (stack and providers), `src/app/(tabs)/_layout.tsx` (tabs), `src/app/(tabs)/index.tsx`, `saved.tsx`, `settings.tsx`, `src/app/artwork/[id].tsx`, `src/app/comfort-view.tsx`. Route files own navigation, screens receive callbacks (D13). |
| Evidence | Manually confirmed (no separate navigation test was recorded): moving between Search, Saved and Settings and opening the detail screen and Comfort View were part of the Phase 4, 5 and 6 device tests, and all passed. Tab bar at the largest font size: manually confirmed in P7-6 (no screenshot). VoiceOver on the tab bar itself was not reported separately (P7-1 to P7-3 covered the screens). |

## D2: When the search runs

| Field | Content |
|---|---|
| Need | Mikko has a small data plan and a bad connection, so every request costs him. Raili reads slowly, so results that change while she types are confusing. Journey step: "Type a word and press Search". |
| Options | 1) Search after the user pauses typing (debounce). 2) Search only when the user presses a Search button or the keyboard Search key. 3) Search on every key press. |
| Choice | Option 2. `SearchScreen.tsx` calls `search(text)` from `onSubmitEditing` and from the Search button. Nothing is sent while typing. An empty box shows "Type a word to search for" and sends nothing. One exception, by decision E3: after the app starts, the last submitted search runs once by itself. |
| Why | Course: UX3 feedback (the user starts the action and sees the response) and the design principle of Proximity (button next to the box). ISO 25010 **Performance Efficiency: resource utilization** (fewer requests and less data) and **Interaction Capability: operability** (the user stays in control). |
| Cost | One extra tap compared with search-as-you-type. A user who forgets to press Search sees nothing happen, so the box also reacts to the keyboard Search key. |
| Code | `src/screens/SearchScreen.tsx` (`handleSearch`, `AccessibleButton` "Search"), `src/hooks/useArtworkSearch.ts` (`search`, ignores an identical search that is already running), `src/utils/text.ts` (`normalizeQuery`). |
| Evidence | Screenshot: the empty-input validation message (iPhone, check P3-5). Manually confirmed: search runs only after pressing Search (P3-1). Automated: `normalizeQuery` removes extra spaces (`npm test`). Change after testing: the old "no results" message is now hidden while the validation message is shown (retest pending). Phase 8 (A2a): the first device run showed the Search button blocked while a search was loading, against this choice (a new search must replace a running one). Fixed in `SearchScreen.tsx`, with computer tests; the device retest passed (manually confirmed, 2026-12-12, no screenshot). |

## D3: Search results layout

| Field | Content |
|---|---|
| Need | Raili needs big pictures and large text. Mikko wants to see many results quickly. Journey step: "Read the result cards". |
| Options | 1) A grid with two columns of small pictures. 2) One column of large cards (picture, title, artist). 3) A compact list with a small thumbnail beside the text. |
| Choice | Option 2. `ArtworkCard.tsx` is used for every result in one `FlatList` column. The picture box is 240 dp high and shows the whole picture (`resizeMode="contain"`). When the museum names no artist the card says "Artist unknown" (the detail screen leaves missing facts out instead). |
| Why | Design principles: Alignment (shared left edge), Repetition (every result is the same card), Space (gaps between cards). UX2 consistency: learning one card teaches all. ISO 25010 **Interaction Capability: inclusivity**. A side-by-side row would break at the largest font size, a column grows with the text. |
| Cost | Fewer results fit on screen, which is the conflict with Mikko. The sketch used a flatter picture box (about 100 units). After testing, Khaled found portrait pictures hard to see at 180 dp, so the box is now 240 dp. This is a small change from the approved sketch. Tall pictures are still shown narrower than the card. "Artist unknown" on every card without an artist repeats a missing fact, the price of a consistent card. |
| Code | `src/components/ArtworkCard.tsx`, `src/components/ArtworkImage.tsx`, `src/screens/SearchScreen.tsx` (`FlatList`). |
| Evidence | Screenshot: search results list (iPhone, P3-2). Manually confirmed: titles and artists shown, largest system font size worked (P3-2, P3-8; no screenshot recorded for the large font). Phase 8 (manually confirmed): a missing artist ("Cat Coffin") on the card and detail passed (A11), a 209-character title wrapped correctly (T3, screenshot 21), and the main journey at the largest font passed (T4, screenshots 25, 26). The 240 dp picture box was not retested on its own. |

## D4: Page size and how more results load (the comparison decision)

| Field | Content |
|---|---|
| Need | Mikko must not waste data, and Raili must not lose her place or be surprised. The museum returns up to 1000 records unless a limit is sent (assignment parameter sheet). Journey step: "Load more or load one image". |
| Options | A) 20 results per page and a labelled **Load more artworks** button. B) 20 results per page and automatic loading when the user scrolls to the end (infinite scrolling, as in the lecture example, L9 s27). C) A very large page (for example 100). |
| Choice | Option A is implemented. `PAGE_SIZE = 20` in `src/api/museum.ts`. The button, the text "Showing 20 of 84" and the end message "That is every artwork for this search" are in `SearchScreen.tsx`. Two taps in a row cannot send two requests (`moreInFlight` in the hook; rapid tapping was tried on the iPhone). Duplicate artworks are removed when pages are joined (`searchReducer.ts`). |
| Why | Course: **UX4 break convention only when needed**. Infinite scrolling is the convention (the lecture uses it). The reasons for a button are (1) the user decides when data is used (Mikko, **Performance Efficiency: resource utilization and capacity**), and (2) the list does not grow while Raili is reading and the end of the page is a clear stopping point (**Interaction Capability: operability**). The measurable value is checked in the comparison below. |
| Cost | One extra tap per 20 results. Option B would feel more natural to users who know it. |
| Code | `src/api/museum.ts` (`PAGE_SIZE`, `searchArtworks`), `src/hooks/useArtworkSearch.ts` (`loadMore`), `src/hooks/searchReducer.ts` (`moreStarted`, `moreSucceeded`, `hasMore`), `src/screens/SearchScreen.tsx` (footer). |
| Evidence | Manually confirmed on the iPhone: 84 total results, Load more works, rapid repeated Load more taps were handled (P3-1, P3-3, P3-9; no screenshots recorded). Automated (live, `npm run test:live`): page 1 and page 2 each returned 20 different artworks. Phase 8: the end of the list for 33 and 84 results, with no duplicates, passed (A13, manually confirmed). A limited exploratory comparison with infinite scrolling was done once per version (see below): A 11 s and B 8 s, 3 requests each; the planned six runs were not completed and the locked rule was not applied. |

### Comparison of two versions: limited exploratory comparison (ended early)

Khaled chose D4 as the decision to compare. The full plan (six runs in the order A, B, B, A, A, B, with a locked rule: keep the button unless B is at least 25% faster with no loss in accessibility or error recovery) is in docs/PHASE8_TEST_PLAN.md. **Because of the submission deadline the experiment was stopped after one run of each version. The planned experiment was not completed and the locked rule was not applied.**

- **Versions:** A = Load more button (the app). B = automatic loading at the end of the list, built only on the temporary branch `experiment/infinite-scroll` (not merged).
- **Task:** from a fresh search for "cat", reach "Apis Bull" (position 45) and open it. Same phone, query and page size (20).
- **Reported by Khaled (manual timing, one run each):** Version A 11 seconds, 3 API requests. Version B 8 seconds, 3 API requests. Both reached the target without unnecessary page requests.
- **Not measured, not claimed:** number of gestures, data downloaded, whether the user lost their place, retry after a failed page load, footer access, VoiceOver and largest-font behaviour, screenshots 29 and 30. Network speed was normal and no delay was used.
- **What the data allows:** B was 3 seconds quicker in one run each and both sent the same number of requests. One run per version cannot show a reliable difference, so this is exploratory.
- **Decision:** the **Load more button (option A) stays**. The evidence is too limited to justify switching, and the reasons in "Why" (the user decides when data is used, a predictable footer, no surprise page loads, a clear retry) were not tested against B. This follows UX4: break convention only when needed.
- **Effect on the original record:** none. The design, code and cost of D4 are unchanged.

## D8: Feedback for every action

| Field | Content |
|---|---|
| Need | Mikko hates endless spinners and unclear states. Raili needs to know what the app is doing. |
| Options | 1) A spinner only. 2) Different messages for each state: nothing yet, loading, found, nothing found, failed. 3) Only an error pop-up. |
| Choice | Option 2. Every screen shows exactly one clear state at a time, in words. Search: `idle`, `loading`, `success`, `empty`, `error` plus `loadingMore` and `loadMoreError` (the full table is below). Detail: loading, success, error, not found. Saved: loading, empty, error, list. Saving shows "Saving..." on the button, then "Saved on this phone". Removing shows the Undo bar. A failed save, delete or setting shows a plain message. A screen reader is told the result of an action (search result count, "Saved on this phone", "Loading the picture", "High Contrast on", the Undo bar text). |
| Why | UX3: every action gets a visible, timely response, and silence is the wrong kind of feedback. Design principle: Hierarchy (the state message sits between the button and the list). ISO 25010 **Interaction Capability: self-descriptiveness**. |
| Cost | More screen states to build and test. |
| Code | `src/hooks/searchReducer.ts` (`SearchState`), `src/hooks/savedReducer.ts`, `src/components/LoadingState.tsx`, `EmptyState.tsx`, `ErrorState.tsx`, `FeedbackBar.tsx`, `SaveBar.tsx`, `src/screens/*.tsx`. |
| Evidence | Screenshots: empty state, network error state, validation message (iPhone, P3-4, P3-5, P3-6), Undo bar (`14-remove-undo.jpeg`), Settings (`15`), High Contrast (`16`), Data Saver (`17`). Manually confirmed: search success and Load more, detail states (P4-1 to P4-7), saving and removing (P5-*), settings (P6-*). Automated: the search and saved reducers move between states as designed. VoiceOver announcements on Search, detail and Undo were confirmed in the Phase 7 round (P7-1 to P7-3, manually); Settings announcements were confirmed in Phase 8 (A9, closes P7-4; manually confirmed, the spoken phrases were not recorded). Phase 8 also tried the error and recovery states on the phone: offline search and Load more recovered (A1), leaving the detail page while loading caused no error (A2b), and the timeout message and Try again appeared (A2c). A2a first failed (the Search button was disabled) and passed after the fix (record D2). The failed-save path was not seen on the phone (A12). |

### Application state table (D8)

| Screen | State | What the user sees | Announced to a screen reader |
|---|---|---|---|
| Search | idle | "Find an artwork" with a hint | Read when focused |
| Search | loading | Spinner on the Search button, "Searching the collection..." | The loading text |
| Search | success | Count ("84 artworks for cat"), cards, "Showing 20 of 84", Load more | "84 artworks found for cat" |
| Search | empty | "No artworks found for ...", "Clear and search again" | "No artworks found for ..." |
| Search | error | Plain message and "Try again" | The error title |
| Search | loadingMore / loadMoreError | Spinner on Load more / the results stay, "Try loading more again" | Live region "Showing n of total" |
| Search | restoring (after start) | The last query in the box, then the same states as above | Same |
| Detail | loading | "Loading the artwork..." | The loading text |
| Detail | success (network) | Picture, facts, Save bar "Save to my gallery" | Read in order |
| Detail | success (saved copy) | Same from the phone, no request; Save bar "Saved on this phone" | Read in order |
| Detail | error / not found | Plain message and "Try again" / "Go back" | Alert |
| Detail | picture held (Data Saver) | Grey box and "Load picture" | "Loading the picture" when tapped |
| Detail | picture failed | "The picture could not be loaded", "Try loading picture again" | Read when focused |
| Save | saving | Button shows "Saving..." and ignores taps | State "busy" |
| Save | saved | "Saved on this phone. It opens without internet." and "Remove from saved" | "Saved on this phone" |
| Save | failed | Dark message with "OK": download failed or database failed, nothing saved | The message |
| Saved | loading / error / empty / list | "Opening your saved artworks...", error with Try again, explanation, cards with Remove | Same pattern |
| Undo | pending | Message "... removed from saved." and Undo (10 s, or Dismiss with a screen reader) | The message |
| Undo | finishing | The message is gone; Undo is no longer possible | None |
| Settings | switch on / off | "On" or "Off" in words, switch | "High Contrast on" |
| Settings | save failed | Red message, the switch does not change | The message |

### State diagram: search, detail, save and Undo

```mermaid
stateDiagram-v2
    [*] --> Idle
    Idle --> Loading: Search pressed (query not empty)
    Loading --> Success: results
    Loading --> Empty: no results
    Loading --> Error: no connection, timeout, server
    Error --> Loading: Try again
    Success --> LoadingMore: Load more
    LoadingMore --> Success: next page
    LoadingMore --> LoadMoreError: failed
    LoadMoreError --> LoadingMore: Try loading more again
    Success --> Detail: tap a card
    Detail --> Saving: Save to my gallery
    Saving --> Saved: row and picture stored
    Saving --> SaveFailed: download or database failed
    SaveFailed --> Detail: OK
    Saved --> UndoPending: Remove
    UndoPending --> Saved: Undo
    UndoPending --> Removed: 10 s, leave screen, background, another removal
    UndoPending --> Saved: delete failed (shown again with a message)
    Removed --> [*]
```

## D9: Error messages and recovery

| Field | Content |
|---|---|
| Need | Mikko's connection drops on the bus. He needs to know what happened and how to continue. |
| Options | 1) Show the technical message from the system. 2) A plain message that depends on the cause, with a Try again button. 3) Retry silently without telling the user. |
| Choice | Option 2. `errorMessage()` turns four causes (no connection, timeout, museum unavailable, unexpected answer) plus "not found" into a title and a hint. They say it is not the user's fault where that is true. `ErrorState` always shows a button ("Try again", or "Go back" when trying again cannot help). A failed next page keeps the results already loaded. The same rule covers the later features: a failed save says nothing was saved and why (picture could not be downloaded, or the phone could not store it); a failed delete shows the work again with a message; a failed setting does not change and says so; if the database cannot be opened, the Saved tab shows an error with Try again and says nothing was deleted; a picture that fails to load offers "Try loading picture again". Raw text never reaches the screen. |
| Why | UX5: errors are the system's problem. Say what went wrong and how to fix it in plain language. ISO 25010 **Reliability: fault tolerance and recoverability**. The lecture example (L9 s24 to 25) shows the technical message; we replace it because the assignment forbids raw error text. |
| Cost | The message is less exact than a technical one. The wording needs testing with real people. |
| Code | `src/api/museum.ts` (`MuseumApiError`, timeout, abort), `src/utils/text.ts` (`errorMessage`), `src/components/ErrorState.tsx`, `src/components/FeedbackBar.tsx`, `src/hooks/useArtworkSearch.ts`, `src/hooks/useArtworkDetail.ts`, `src/context/SavedArtworksProvider.tsx`, `src/context/SettingsProvider.tsx`, `src/services/savedArtworksService.ts`. |
| Evidence | Screenshot: the network error message in airplane mode (iPhone, P3-6). Manually confirmed: Try again worked after the connection came back (P3-7). Automated with a fake network (`npm test`): no connection, HTTP 503, invalid JSON and unexpected JSON map to the right kind, a slow request times out, a cancelled request shows nothing, and messages contain no technical words. The timeout message and Try again were seen on the phone in Phase 8 (A2c, manually confirmed; the duration was not measured). The detail screen uses the same messages, plus "This artwork could not be found" (HTTP 404 or a bad id) with a Go back button, because trying again cannot help. On the iPhone, the airplane-mode message and Try again on the detail screen worked (manually confirmed, P4-7, no screenshot). The "not found" state is checked by automated tests only. |

## D10: Accessibility

| Field | Content |
|---|---|
| Need | Raili uses the largest font and sometimes a screen reader. Journey steps: type, search, read results. |
| Options | 1) Icon-only buttons and fixed-size layouts. 2) Text buttons, scalable text and flexible layouts. 3) Hide the visible text from the screen reader and read one summary per card. |
| Choice | Option 2, applied to every screen. Buttons have a visible word and are at least 48 dp high (`AccessibleButton`; the switch rows, the Remove buttons and the search box are at least 48 dp too). Text uses the system font scale (no `allowFontScaling` is turned off anywhere) and containers use minimum heights. Roles: buttons are `button`, settings are `switch` with an on/off state, headings use `header`, errors use `alert`. Labels: a search card is one button reading "Title, by Artist"; "Remove" and "Load picture" have longer labels with the title for the screen reader; pictures are labelled only from the title and artist (the museum gives no description of the image, and the app does not invent one). Focus order follows the visual order: Back, picture, actions, title, facts, text, then the fixed Save bar at the end. Announcements: search result count, "Saved on this phone", "Loading the picture", the Undo message, setting changes and errors. The fixed bottom bars (Save, Undo) get space equal to their measured height, and scroll with the page when they would fill more than a third of the screen. High Contrast raises every text pair to at least 7:1 (calculated). A button on the dark Comfort View has a white edge. |
| Why | Design principle: Contrast (colours in the theme). UX1: no mystery icons. ISO 25010 **Interaction Capability: inclusivity and user assistance**. |
| Cost | A picture that fails to load in a search card cannot offer a retry button (a button inside a button cannot be reached by a screen reader), so the card says to open the artwork. The detail screen is one scrolling page, so Back scrolls out of view (confirmed by Khaled as normal). For a screen reader the Save button is the last stop on the detail screen, so the user passes all the text first. The tab bar has a fixed height set by the navigation library. The largest-font check (P7-6) passed, so no clipping was reported; no per-label detail was given. Not every sentence is tuned for screen reader pauses. |
| Code | `src/components/AccessibleButton.tsx`, `SettingToggle.tsx`, `ArtworkCard.tsx`, `ArtworkImage.tsx`, `FeedbackBar.tsx`, `SaveBar.tsx`, `src/screens/*.tsx`, `src/utils/text.ts` (`describeArtwork`), `src/utils/bottomBar.ts`, `src/theme/theme.ts` (`touchTarget`, `highContrastColors`), `src/utils/contrast.ts`. |
| Evidence | Manually confirmed on iPhone: the Search, detail and Comfort View screens at the largest system font size (P3-8, P4-6; no screenshots); Phase 5 largest font check (P5-11). Screenshot 16 shows High Contrast. Automated: contrast pairs of both themes are calculated by a test; a test checks that no screen or component draws a fixed colour apart from the dark Comfort View and Undo bar. Phase 7 device round (manually confirmed by Khaled; screenshots only for P7-6 and P7-7): VoiceOver on Search (P7-1), detail (P7-2), Saved and Undo (P7-3) and Comfort View (P7-5) passed; the largest system font (P7-6, screenshot 18) and the largest font with High Contrast (P7-7, screenshot 19) passed (manually confirmed; the screenshots show the layout, not the font setting); High Contrast across screens (P7-8) passed. VoiceOver on Settings and "Load picture" (P7-4) was not confirmed on the day of Phase 7 and was **closed in Phase 8** (A9, manually confirmed; the spoken phrases were not recorded). Data Saver with Load picture at the largest font also passed (A14). TalkBack is not available on the iPhone and is not claimed. |

## D13: Code structure

| Field | Content |
|---|---|
| Need | The assignment forbids fetch and SQL in screen files, and the code must be easy to explain. |
| Options | 1) Everything in the screen file. 2) Screen, hook, API and components in separate folders (MVVM-inspired). 3) A global state library. |
| Choice | Option 2. Layers: **api** (`src/api/museum.ts`), **db** (`schema`, `migrations`, `database`, `repositories`), **services** (rules for saving, removing, settings; they receive the database and the file store as parameters, so they can be tested with fakes), **context** (`SavedArtworksProvider`, `SettingsProvider`: shared state), **hooks** (view models and pure reducers), **screens** (display only), **components**, **theme**, **utils**, **types**. Route files in `src/app` own navigation and pass callbacks to the screens. Screens never call fetch, SQL or the services directly. |
| Why | Lecture 2 (MVVM, slide 13) and Lecture 8 (separation of concerns, slide 3). ISO 25010 **Maintainability: modularity, analysability and testability**. The reducer has no React code, so it could be checked in isolation. |
| Cost | More files than a single-screen app needs. |
| Code | The folders in `src/` as listed above. `tests/unit/architecture.test.mts` checks the layer rules on every `npm test`. |
| Evidence | Automated, repeatable: `npm test` fails if fetch, SQL, expo-sqlite, drizzle, expo-file-system or a `db/` import appears in screens, components, hooks, context or routes, or if screens and components import services or the API directly. Dependencies are given to services as parameters, which allowed the deterministic tests of save, remove, clean-up and settings with fakes. |

## D5: Detail screen: order of information and missing data

| Field | Content |
|---|---|
| Need | Raili wants to read about a work calmly, with the picture first. The museum has very different amounts of data for each work (many have no artist, gallery or description). Journey step: "Open an artwork and read the facts". |
| Options | A) Show every field with a label and "Unknown" when empty. B) Show only the facts that exist, in a fixed order of importance. C) Show one long caption text only. |
| Choice | Option B. Order: Back button, picture, "View full screen", title, artist, facts (date, type, materials, culture, size, department, gallery, credit), "About this artwork", "Museum caption", museum website button, source line. `buildFacts()` returns only the facts that have a value, so a missing fact leaves no empty row. Text from the museum is trimmed and a blank value counts as missing. The artist line is left out when the museum has none (search cards say "Artist unknown" instead, as in the sketch). |
| Why | Design principles: Hierarchy (picture and title are the biggest), Proximity (a label sits in the same line as its value), Space (sections have gaps). ISO 25010 **Functional Suitability: functional correctness**, because the app never invents or fills in data the museum does not give. UX2: a consistent order is learned once. |
| Cost | Detail pages have different lengths, and the user cannot tell "the museum has no date" from "the app hides it". Facts are written as "Label: value" in one line, not in two columns as in the sketch, so they still wrap at the largest font size. The "Museum caption" repeats some of the facts. |
| Code | `src/screens/ArtworkDetailScreen.tsx`, `src/utils/text.ts` (`buildFacts`), `src/api/museum.ts` (`getArtwork`, `toArtworkDetail`, `clean`, `plainText`), `src/hooks/useArtworkDetail.ts`, `src/types/artwork.ts` (`ArtworkDetail`). |
| Evidence | Screenshots (iPhone): `08-detail-portrait.jpeg`, `09-detail-landscape.jpeg`, `11-detail-artwork-facts.jpeg`. Manually confirmed (no screenshot): artwork with missing facts shows no empty rows, a very long title works (P4-1 to P4-3, P4-10). Khaled approved the design. Automated (`npm test`): missing facts become null and are left out, culture is joined, simple HTML is reduced to plain text, a missing artwork gives "not found". Live: artwork 152829 loads with its artist, web-size picture and date 1788. |

The fixed Save bar from the sketch was added in Phase 5 (see D6).

## E1: Comfort View (Raili)

| Field | Content |
|---|---|
| Need | Raili has reduced central vision and wants the picture as large and clear as possible. Journey step: "View the picture full screen". |
| Options | A) A tap or pinch on the picture with no label (a hidden gesture). B) A labelled "View full screen" button that opens a screen with the picture and a Close button. C) Make the picture bigger in place on the detail screen. |
| Choice | Option B. `ArtworkDetailScreen` has the button "View full screen". `ComfortViewScreen` shows only the picture on a dark background and a "Close" button. The picture box fills the free space and the picture keeps its own shape (`resizeMode="contain"`, never cropped or stretched). The Close button is at the bottom, where a thumb can reach it, and always has the word. If there is no picture the screen says so, and a picture that fails to load offers "Try loading picture again". The picture is the web size (about 900 px), not the print size, to save data (C8). |
| Why | UX1: a labelled button, no hidden gesture (no mystery meat navigation). Design principles: Space (nothing around the picture) and Contrast (a dark background behind the artwork). ISO 25010 **Interaction Capability: inclusivity**. |
| Cost | The web-size picture may look soft when stretched to a large screen. There is no zoom. A dark screen differs from the light palette of the rest of the app. The Close button uses some picture height, more at the largest font size. |
| Code | `src/screens/ComfortViewScreen.tsx`, `src/app/comfort-view.tsx` (route), `src/components/ArtworkImage.tsx` (`dark`, `height="100%"`), `src/screens/ArtworkDetailScreen.tsx` ("View full screen"). |
| Evidence | Screenshot (iPhone): `10-comfort-view.png`. Manually confirmed: View full screen opens Comfort View, Close returns, and the detail screen and Comfort View work at the largest system font size (P4-5, P4-6; no screenshot recorded for the large font). Khaled approved the design. VoiceOver on Comfort View: manually confirmed (P7-5). Formal task TT1 (taps, time and aspect ratio check on a screenshot) has not been run. |

## D6: Save, remove and Undo

| Field | Content |
|---|---|
| Need | Raili wants to keep works and find them again. Mikko may lose the connection at any moment. A removal by mistake (a large thumb, a screen reader user) must be cheap to take back. Requirement C3. |
| Options | A) Confirm dialog before every removal ("Are you sure?"). B) Remove at once, with an Undo bar. C) Remove at once, no way back. |
| Choice | Option B (UX5: Undo is better than a confirmation). The Undo bar is the same on the Saved screen and on the detail screen, and stays 10 seconds. If a screen reader is on, it does not disappear by itself: the user taps Undo or Dismiss. It is announced when it appears. Remove only **hides** the work. The row and the picture are deleted when the 10 seconds end, the user leaves the screen, the app goes to the background, or another work is removed (then the first removal is finished at once and only the latest can be undone). Undo just shows the hidden work again, so nothing has to be restored. Closing the app normally, or force-closing it, sends it to the background first, so the removal is finished at that moment and the work does not come back (revised after test P5-7, accepted by Khaled; the earlier design said the work would come back). Only an unexpected crash or power loss while the work is hidden would leave the row in the database, so it would return; this was not tested. If the database delete fails, the work is shown again with an error message. Saving: the picture is downloaded to a temp file first, then renamed, then the row is inserted. A failed download or insert leaves no row and no file. A second tap while saving does nothing, and saving a work twice never touches the existing picture. The Save bar is fixed at the bottom of the detail screen, but when it (with the Undo bar) would fill more than a third of the screen (largest fonts) it scrolls with the content. |
| Why | UX5 and UX3 (every action gets feedback: "Saving...", "Saved on this phone", the Undo bar). ISO 25010 **Interaction Capability: user error protection**, and **Reliability: fault tolerance and recoverability** (a failed save or delete never leaves a half-saved work). Fixed bar: a thumb reaches the bottom easily (Mikko); the adaptive rule protects Raili's large text. |
| Cost | The Undo bar takes space and covers part of the bottom of the screen for 10 seconds. A removal is not final for 10 seconds, but leaving the app finishes it at once, so Undo is not possible after a force-close. A screen reader user must dismiss the bar (one more action). Only one removal can be undone. |
| Code | `src/hooks/savedReducer.ts` (hidden/pending state), `src/context/SavedArtworksProvider.tsx` (timer, screen reader rule, background), `src/components/FeedbackBar.tsx`, `src/components/SaveBar.tsx`, `src/services/savedArtworksService.ts` (save and remove order), `src/utils/mutex.ts`, `src/utils/bottomBar.ts`. |
| Evidence | Screenshot: `14-remove-undo.jpeg` (Undo bar on the detail screen). Manually confirmed on iPhone (no screenshot): remove and Undo on Saved, removal after 10 seconds, two quick removals, remove and Undo from detail, double tap on Save, largest font size. Test P5-7 (force-close during the Undo time) did not give the original expectation; the behaviour is accepted and the design above is revised. Phase 7 round: VoiceOver on Saved and Undo (P7-3) and rapid Save, Remove and Undo taps (P7-9) passed (manually confirmed, no screenshots). Crash recovery is **not tested**. The Undo race fix of Phase 7 is covered by automated tests only. Automated (computer only): reducer, service and mutex tests. See P5-* in docs/TEST_RESULTS.md. |

## D12: Data storage (offline saved artworks)

| Field | Content |
|---|---|
| Need | A saved work must open with no network (C3). Mikko has a bad network, Raili wants her works back every time. Saved data must survive an app restart. |
| Options | A) Store only the artwork id and fetch it again when opened. B) Store all detail fields in SQLite and the picture as a file on the phone. C) Store the picture inside the database as a blob. |
| Choice | Option B, with SQLite (expo-sqlite) and Drizzle ORM. One table, `saved_artworks`; the primary key is the museum's artwork id, so the same work cannot be saved twice. Only the picture's **file name** is stored (not the full path, because the app folder path can change). Pictures are files in the app's document folder (`saved-images`), written with the modern Expo FileSystem API. A saved work opens from its local copy and sends **no network request**. Migrations: numbered steps, the number kept in `PRAGMA user_version`, each step in one transaction. A step may only add things and never deletes user data. A database from a newer app version is not changed. After the database is open, files in the picture folder without a row (and temp files) are deleted. This runs in the same mutex as saving, so it cannot delete a download in progress. In CAP terms the app chooses availability on the phone: the saved copy may be older than the museum's current data, and is not updated. |
| Why | Reliability (availability: saved works open offline; recoverability: leftovers are cleaned). Functional Suitability (correctness: the stored facts are exactly what the museum sent). Performance Efficiency (no request for a saved work). Maintainability: schema and SQL are checked against each other by a test. |
| Cost | Saving uses data (one picture, about 100 to 300 KB) and phone storage. A saved copy never updates. A crash between the database delete and the file delete can leave a file until the next start. Table changes in future versions need a new numbered migration. If the operating system deletes a picture file while its row exists, the saved artwork opens with "The picture could not be loaded" and the app does not repair it (the facts still open). |
| Code | `src/db/schema.ts`, `src/db/migrations.ts`, `src/db/database.ts`, `src/db/mappers.ts`, `src/db/repositories/savedArtworks.ts`, `src/db/repositories/settings.ts`, `src/services/imageStore.ts`, `src/services/savedArtworksService.ts`, `src/services/appServices.ts`. |
| Evidence | Screenshots: `12-saved-artworks.png` (saved list), `13-offline-artwork.jpeg` (a saved work opened in airplane mode). Manually confirmed on iPhone (no screenshot): the work survives force-closing the app, saving without internet gives a plain message and saves nothing. Automated (computer only, `npm test`): migrations on a real SQLite database, schema.ts and the SQL match, duplicate id rejected. |

### ER diagram

Two tables, with no relation between them. `saved_artworks` was created by migration 1 (Phase 5). `app_settings` was added by migration 2 (Phase 6), which only adds the table and does not touch saved artworks (a test checks that a version 1 database keeps its saved works).

```mermaid
erDiagram
    SAVED_ARTWORKS {
        integer id PK "museum artwork id"
        text title "required"
        text creator
        text date
        text type
        text technique
        text culture
        text department
        text measurements
        text location
        text credit_line
        text caption
        text description
        text museum_url
        text remote_image_url
        text image_file "file name in saved-images, not a path"
        real aspect_ratio
        integer saved_at "required, milliseconds"
    }
    APP_SETTINGS {
        text key PK "high_contrast, data_saver, last_query"
        text value "required, 1 or 0 for switches"
    }
```

## D7: Visual theme and High Contrast

| Field | Content |
|---|---|
| Need | Raili has low vision and reads in changing light (scenario S3). The normal theme is calm, but a stronger option must exist. Requirement C5: control, state and style. |
| Options | A) Follow the phone's dark mode only. B) One theme only. C) A normal theme and a separate High Contrast theme, switched by an in-app setting. |
| Choice | Option C. Control: a switch row in Settings. State: shown in words ("On"/"Off") and announced. Style: High Contrast uses black text on white, black borders and a dark green accent. All colours come from one place (`src/theme/theme.ts`), and every screen gets them through `useColors()`, so the theme changes everywhere at once and cannot be forgotten on one screen. The saved value is read before the first screen is drawn, so the theme is right from the first frame after a restart. Comfort View stays dark in both themes, as approved in E1. The Undo bar is always dark with white text. |
| Why | Design principles Contrast and Repetition (the same colour roles on every screen), UX2 (consistency). ISO 25010 **Interaction Capability: inclusivity**. The setting is explicit because the system cannot know the user's need for contrast. |
| Cost | Every component builds its styles from the palette, which is more code than fixed colours. High Contrast is a second look to maintain. The phone's own dark mode is not followed. |
| Code | `src/theme/theme.ts`, `src/theme/useColors.ts`, `src/utils/contrast.ts`, `src/components/SettingToggle.tsx`, all components and screens (`createStyles(colors)`). |
| Evidence | Screenshot: `16-high-contrast.jpeg`. Manually confirmed on iPhone: High Contrast applies across the screens, returns to normal when turned off, and stays after restarting Expo Go. Automated (computer only): `tests/unit/theme.test.mts` calculates every pair of both themes. Largest font with High Contrast: manually confirmed (P7-7, no screenshot). VoiceOver on the Settings switches passed in Phase 8 (A9, closes P7-4; manually confirmed, the spoken phrases were not recorded). |

## D11: Settings and defaults

| Field | Content |
|---|---|
| Need | Two persona-specific options must be easy to find and must stay set. Mikko and Raili should not set them again after every start. |
| Options | A) Settings in a gear icon in the header. B) A third bottom tab, "Settings". C) Settings inside the Search screen. |
| Choice | Option B, a tab with the word "Settings" (approved in the navigation design; the gear icon was rejected because an icon without a word is hard to find). Defaults: both settings are off, so a new user sees the normal app. Settings are stored in the `app_settings` table (key and value as text) and read before the first screen. A stored value counts as on only if it is exactly "1"; anything missing or damaged means off. A change is stored first, and the screen changes only when storing worked, so the screen never shows a setting that would be lost at restart. If storing fails, a plain message says so. If the database cannot be read at start, the defaults are used and the Settings screen says that changes may not be kept. |
| Why | UX2 (the same place and style for every setting), UX3 (feedback: the state in words, an announcement, an error message). ISO 25010 **Interaction Capability: learnability and operability** and **Reliability**. |
| Cost | Three tabs use more of the bottom bar. The Settings screen has only two items for now. |
| Code | `src/screens/SettingsScreen.tsx`, `src/components/SettingToggle.tsx`, `src/context/SettingsProvider.tsx`, `src/services/settingsService.ts`, `src/db/repositories/settings.ts`, migration 2 in `src/db/migrations.ts`. |
| Evidence | Screenshot: `15-settings.png`. Manually confirmed on iPhone: settings persist after restarting Expo Go. Automated: settings stored and restored, damaged values mean off, a failed write throws. The failed-write message was not tested on a device. |

## E2: Data Saver (Mikko)

| Field | Content |
|---|---|
| Need | Mikko is on a bad or limited mobile connection (scenario S2). Pictures are the heaviest part of the app. |
| Options | A) Always load pictures. B) Load smaller pictures automatically. C) A setting: with Data Saver on, no picture loads until the user asks for it. |
| Choice | Option C. With Data Saver on, search result cards show a grey box with the words "Picture not loaded. Data Saver is on." and a separate "Load picture" button under the card (not inside it, because a button inside the card button cannot be reached by a screen reader). On the detail screen the same button loads the picture; "View full screen" appears when the picture is shown. The pictures that were asked for stay loaded while the app is open. Saved artworks always show their picture, because it is a file on the phone and costs no data. Saving an artwork still downloads its picture, because that is an explicit action and offline use needs it. The web-size picture is used in all cases. |
| Why | UX2 (customisation) and UX3 (the state is visible in words). ISO 25010 **Performance Efficiency: resource utilisation** (fewer bytes) and **Interaction Capability** (the user stays in control of data use). Space principle: boxes keep the layout stable. |
| Cost | One more tap per picture. Titles and artists still load, so Data Saver saves picture data only, not all data. The user cannot see what a work looks like before loading it. |
| Code | `src/components/ArtworkImage.tsx` (`held`), `src/components/ArtworkCard.tsx` (`imageHeld`), `src/screens/SearchScreen.tsx`, `src/screens/ArtworkDetailScreen.tsx`, `src/context/SettingsProvider.tsx`. |
| Evidence | Screenshot: `17-data-saver.png`. Manually confirmed on iPhone: individual pictures load on request, an unsaved artwork's picture loads on request, saved artworks keep their local picture, pictures load automatically again after Data Saver is turned off, the setting persists. VoiceOver on "Load picture" passed in Phase 8 (A9, closes P7-4 and P6-14; manually confirmed, the spoken phrases were not recorded). Phase 8 also confirmed that no picture loaded by itself and one loaded on request (A5, A6, screenshot 24) and that Data Saver with Load picture works at the largest font (A14). Data use was not measured. |

## E3: Continue the last search (Mikko)

| Field | Content |
|---|---|
| Need | Mikko returns to the app often and wants to continue where he was (scenario S2, test X1). |
| Options | A) Start empty each time. B) Store the last query and run it again at start. C) Store the whole result list. |
| Choice | Option B. When the user submits a search, the normalised query is stored (typing alone does not store anything, and neither does "Try again"). After the app starts, the search box contains that query and the search runs once by itself. Only the query is stored, not the results, so the results need the network. With no connection the box still holds the query and the normal error message with "Try again" appears. A storing failure is ignored, because the search itself still works. |
| Why | UX2 (the app is where the user left it), UX3. ISO 25010 **Reliability: recoverability**. Storing the query is small and needs no extra storage. This is a trade-off in the CAP sense: the app favours availability of the query over fresh results. |
| Cost | The app sends a search request at every start, which uses data. This also happens when Data Saver is on, but Data Saver still prevents pictures from loading. The restored search may show different results from last time. Results are not stored for offline use. |
| Code | `src/screens/SearchScreen.tsx` (restore once after start, `rememberQuery`), `src/context/SettingsProvider.tsx`, `src/services/settingsService.ts` (`saveLastQuery`, `load`). |
| Evidence | Manually confirmed on iPhone (no screenshot): the last submitted search is restored after a restart, and the offline error is handled. Phase 8: restored again after a force-close with the results shown without pressing Search (A7 and X1, online only; the offline restart cannot be tested in Expo Go). Not reported: "Try again" after reconnecting, typing without submitting (P6-11). Automated: query stored trimmed, replaced, cleared. |

## Updates to earlier records in Phase 6

- **D1 Navigation:** the Settings tab was added (three tabs). A tab label is a word, with an accessibility label such as "Settings tab".
- **D8 Feedback:** a setting shows its state in words and announces the change. A failed save of a setting shows an error message and the setting does not change. A restored search shows the normal loading state.
- **D10 Accessibility:** each setting row is one switch control with a name, a hint and an on/off state, at least 48 dp high. In Data Saver the "Load picture" button has a label with the artwork title. High Contrast raises every text pair to at least 7:1 by calculation. VoiceOver is still untested and is planned for Phase 7.
- **D12 Data storage:** migration 2 adds `app_settings`. The migration tests check that schema.ts and the SQL agree for both tables and that saved artworks of a version 1 database survive.
- **D13 Code structure:** settings follow the same layers as saved artworks: `SettingsProvider` (context), `settingsService` (rules, no SQLite), `db/repositories/settings.ts` (storage). Colours reach components only through `useColors()`.
