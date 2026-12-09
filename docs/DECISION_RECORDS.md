# Decision records

Course terms follow docs/COURSE_REFERENCE.md (UX1 to UX5 from Lecture 3, the seven design principles from Lecture 2, ISO 25010 terms from Lecture 1). Each record has the seven required fields. Evidence is split into three kinds: **screenshot** (captured by Khaled on his iPhone, stored outside the repository for now), **manually confirmed** (Khaled reported the result, no screenshot) and **automated** (a script on the computer, not a phone). Details are in docs/TEST_RESULTS.md. Where a field says Pending, no evidence exists.

Written so far (Phases 3 to 5): D2, D3, D4, D5, D6, D9, D12, E1, and the parts of D1, D8, D10 and D13 that the built screens cover. The other records will be written when their features are built.

| Record | Status |
|---|---|
| D1 Navigation | Partly written (Phase 5): bottom tabs Search and Saved (labels are words), detail and Comfort View on a stack above the tabs. Settings tab comes in Phase 6. Evidence pending |
| D2 Search timing | Written, evidence pending |
| D3 Results layout | Written, evidence pending |
| D4 Page size and loading more (comparison decision) | Written, comparison not yet measured |
| D5 Detail hierarchy and missing data | Written, evidence pending |
| D6 Save, remove, Undo | Written, tested on iPhone (VoiceOver deferred, crash recovery not tested) |
| D7 | Not written |
| D8 Feedback | Started (Search screen only) |
| D9 Errors | Written for search, evidence pending |
| D10 Accessibility | Started (Search screen only) |
| D11 | Not written |
| D12 Data storage | Written, tested on iPhone |
| D13 Architecture | Started |
| E1 Comfort View | Written, evidence pending |
| E2, E3 | Not written |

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
| Evidence | Screenshots: empty state, network error state, validation message (iPhone, P3-4, P3-5, P3-6). Manually confirmed: success state and Load more (P3-1, P3-3). Automated: the reducer moves between idle, loading, success, empty and error as designed. The full application state table and state diagram will be added when all screens exist. Phase 4 adds the detail states: loading ("Loading the artwork..."), success, error with Try again, artwork not found with Go back, and the picture states (loading, missing, failed with Try loading picture again). The detail loading, success and picture states were seen on the iPhone (screenshots 08, 09, 11; manually confirmed P4-1 to P4-5). |

## D9: Error messages and recovery (search)

| Field | Content |
|---|---|
| Need | Mikko's connection drops on the bus. He needs to know what happened and how to continue. |
| Options | 1) Show the technical message from the system. 2) A plain message that depends on the cause, with a Try again button. 3) Retry silently without telling the user. |
| Choice | Option 2. `errorMessage()` turns four causes (no connection, timeout, museum unavailable, unexpected answer) into a title and a hint. They say it is not the user's fault where that is true. `ErrorState` always shows a "Try again" button. A failed next page keeps the results already loaded and offers "Try loading more again". Raw text never reaches the screen. |
| Why | UX5: errors are the system's problem. Say what went wrong and how to fix it in plain language. ISO 25010 **Reliability: fault tolerance and recoverability**. The lecture example (L9 s24 to 25) shows the technical message; we replace it because the assignment forbids raw error text. |
| Cost | The message is less exact than a technical one. The wording needs testing with real people. |
| Code | `src/api/museum.ts` (`MuseumApiError`, timeout, abort), `src/utils/text.ts` (`errorMessage`), `src/components/ErrorState.tsx`, `src/hooks/useArtworkSearch.ts` (`retry`, `loadMore`). |
| Evidence | Screenshot: the network error message in airplane mode (iPhone, P3-6). Manually confirmed: Try again worked after the connection came back (P3-7). Automated with a fake network (`npm test`): no connection, HTTP 503, invalid JSON and unexpected JSON map to the right kind, a slow request times out, a cancelled request shows nothing, and messages contain no technical words. The timeout message has not been seen on a phone. The detail screen uses the same messages, plus "This artwork could not be found" (HTTP 404 or a bad id) with a Go back button, because trying again cannot help. On the iPhone, the airplane-mode message and Try again on the detail screen worked (manually confirmed, P4-7, no screenshot). The "not found" state is checked by automated tests only. |

## D10: Accessibility (started: Search screen)

| Field | Content |
|---|---|
| Need | Raili uses the largest font and sometimes a screen reader. Journey steps: type, search, read results. |
| Options | 1) Icon-only buttons and fixed-size layouts. 2) Text buttons, scalable text and flexible layouts. 3) Hide the visible text from the screen reader and read one summary per card. |
| Choice | Option 2. Every button has a text label and is at least 48 dp high and wide (`AccessibleButton`). Text uses the system font scale and containers use minimum heights, not fixed heights. The search box and picture have labels. The picture label is built only from the title and artist: "Picture of the artwork: Cat and Butterfly, by Min Zhen (Chinese, 1730 to after 1788)". The app does not describe what the picture looks like because the museum gives no such text. The whole screen is one scrolling list, so nothing is hidden behind a fixed bar at large font sizes. Each search card is one big button for the screen reader ("Cat and Butterfly, by Min Zhen ..., button, opens the artwork details"), so a title is not read twice (changed in Phase 4). The detail screen has a text Back button; Comfort View has a text Close button. |
| Why | Design principle: Contrast (colours in the theme). UX1: no mystery icons. ISO 25010 **Interaction Capability: inclusivity and user assistance**. |
| Cost | A picture that fails to load in a search card cannot offer a retry button (a button inside a button cannot be reached by a screen reader), so the card says to open the artwork, where "Try loading picture again" exists. The header scrolls away, so the Search button is not always visible. The detail screen is one scrolling page, so the Back button scrolls out of view when the user scrolls down (seen in a screenshot, confirmed by Khaled as normal). VoiceOver reading of the cards, detail screen and Comfort View is **not tested**. |
| Code | `src/components/AccessibleButton.tsx`, `src/components/ArtworkImage.tsx`, `src/screens/SearchScreen.tsx`, `src/utils/text.ts` (`describeArtwork`), `src/theme/theme.ts` (`touchTarget`). |
| Evidence | Manually confirmed: the Search screen, detail screen and Comfort View worked at the largest system font size (P3-8, P4-6; no screenshots recorded). **VoiceOver: not tested.** TalkBack not available. Contrast ratios are calculated in design/DESIGN_NOTES.md, not checked on a phone. |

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
| Evidence | Screenshot (iPhone): `10-comfort-view.png`. Manually confirmed: View full screen opens Comfort View, Close returns, and the detail screen and Comfort View work at the largest system font size (P4-5, P4-6; no screenshot recorded for the large font). Khaled approved the design. Formal task TT1 (taps, time and aspect ratio check on a screenshot) has not been run. |

## D6: Save, remove and Undo

| Field | Content |
|---|---|
| Need | Raili wants to keep works and find them again. Mikko may lose the connection at any moment. A removal by mistake (a large thumb, a screen reader user) must be cheap to take back. Requirement C3. |
| Options | A) Confirm dialog before every removal ("Are you sure?"). B) Remove at once, with an Undo bar. C) Remove at once, no way back. |
| Choice | Option B (UX5: Undo is better than a confirmation). The Undo bar is the same on the Saved screen and on the detail screen, and stays 10 seconds. If a screen reader is on, it does not disappear by itself: the user taps Undo or Dismiss. It is announced when it appears. Remove only **hides** the work. The row and the picture are deleted when the 10 seconds end, the user leaves the screen, the app goes to the background, or another work is removed (then the first removal is finished at once and only the latest can be undone). Undo just shows the hidden work again, so nothing has to be restored. Closing the app normally, or force-closing it, sends it to the background first, so the removal is finished at that moment and the work does not come back (revised after test P5-7, accepted by Khaled; the earlier design said the work would come back). Only an unexpected crash or power loss while the work is hidden would leave the row in the database, so it would return; this was not tested. If the database delete fails, the work is shown again with an error message. Saving: the picture is downloaded to a temp file first, then renamed, then the row is inserted. A failed download or insert leaves no row and no file. A second tap while saving does nothing, and saving a work twice never touches the existing picture. The Save bar is fixed at the bottom of the detail screen, but when it (with the Undo bar) would fill more than a third of the screen (largest fonts) it scrolls with the content. |
| Why | UX5 and UX3 (every action gets feedback: "Saving...", "Saved on this phone", the Undo bar). ISO 25010 **Interaction Capability: user error protection**, and **Reliability: fault tolerance and recoverability** (a failed save or delete never leaves a half-saved work). Fixed bar: a thumb reaches the bottom easily (Mikko); the adaptive rule protects Raili's large text. |
| Cost | The Undo bar takes space and covers part of the bottom of the screen for 10 seconds. A removal is not final for 10 seconds, but leaving the app finishes it at once, so Undo is not possible after a force-close. A screen reader user must dismiss the bar (one more action). Only one removal can be undone. |
| Code | `src/hooks/savedReducer.ts` (hidden/pending state), `src/context/SavedArtworksProvider.tsx` (timer, screen reader rule, background), `src/components/FeedbackBar.tsx`, `src/components/SaveBar.tsx`, `src/services/savedArtworksService.ts` (save and remove order), `src/utils/mutex.ts`, `src/utils/bottomBar.ts`. |
| Evidence | Screenshot: `14-remove-undo.jpeg` (Undo bar on the detail screen). Manually confirmed on iPhone (no screenshot): remove and Undo on Saved, removal after 10 seconds, two quick removals, remove and Undo from detail, double tap on Save, largest font size. Test P5-7 (force-close during the Undo time) did not give the original expectation; the behaviour is accepted and the design above is revised. Crash recovery is **not tested**. VoiceOver is **not tested** (deferred to Phase 7). Automated (computer only): reducer, service and mutex tests. See P5-* in docs/TEST_RESULTS.md. |

## D12: Data storage (offline saved artworks)

| Field | Content |
|---|---|
| Need | A saved work must open with no network (C3). Mikko has a bad network, Raili wants her works back every time. Saved data must survive an app restart. |
| Options | A) Store only the artwork id and fetch it again when opened. B) Store all detail fields in SQLite and the picture as a file on the phone. C) Store the picture inside the database as a blob. |
| Choice | Option B, with SQLite (expo-sqlite) and Drizzle ORM. One table, `saved_artworks`; the primary key is the museum's artwork id, so the same work cannot be saved twice. Only the picture's **file name** is stored (not the full path, because the app folder path can change). Pictures are files in the app's document folder (`saved-images`), written with the modern Expo FileSystem API. A saved work opens from its local copy and sends **no network request**. Migrations: numbered steps, the number kept in `PRAGMA user_version`, each step in one transaction. A step may only add things and never deletes user data. A database from a newer app version is not changed. After the database is open, files in the picture folder without a row (and temp files) are deleted. This runs in the same mutex as saving, so it cannot delete a download in progress. In CAP terms the app chooses availability on the phone: the saved copy may be older than the museum's current data, and is not updated. |
| Why | Reliability (availability: saved works open offline; recoverability: leftovers are cleaned). Functional Suitability (correctness: the stored facts are exactly what the museum sent). Performance Efficiency (no request for a saved work). Maintainability: schema and SQL are checked against each other by a test. |
| Cost | Saving uses data (one picture, about 100 to 300 KB) and phone storage. A saved copy never updates. A crash between the database delete and the file delete can leave a file until the next start. Table changes in future versions need a new numbered migration. |
| Code | `src/db/schema.ts`, `src/db/migrations.ts`, `src/db/database.ts`, `src/db/mappers.ts`, `src/db/repositories/savedArtworks.ts`, `src/services/imageStore.ts`, `src/services/savedArtworksService.ts`, `src/services/appServices.ts`. |
| Evidence | Screenshots: `12-saved-artworks.png` (saved list), `13-offline-artwork.jpeg` (a saved work opened in airplane mode). Manually confirmed on iPhone (no screenshot): the work survives force-closing the app, saving without internet gives a plain message and saves nothing. Automated (computer only, `npm test`): migrations on a real SQLite database, schema.ts and the SQL match, duplicate id rejected. |

### ER diagram

There is one table, so there are no relations yet. Settings (Phase 6) will add a second, separate table.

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
```
