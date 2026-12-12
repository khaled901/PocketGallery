# Pocket Gallery: User analysis

> **DRAFT.** The personas (section 1) and scenarios (section 2) were written by Claude from the assignment slides. They stay drafts until Khaled has rewritten them in his own words and approved them. The assignment requires the personas and scenarios to be in the student's own words.

**Status of tests in this document:** the tests below were run in Phase 8 and their results are in docs/TEST_RESULTS.md (Blocks 1 to 8), with the kind of evidence for each. This file keeps the test descriptions and success criteria as planned.

## 1. Personas (DRAFT)

The assignment gives two personas. The app has to work for both of them.

### Raili, 72 (DRAFT)

| Topic | Description |
|---|---|
| Who | A retired teacher from Kuopio. She has always loved art and visited museums when she travelled. |
| Eyes | Her central vision is reduced. She uses the largest font on her phone and sometimes the screen reader (TalkBack). |
| Phone and place | An Android phone that her grandson set up. She uses it at home in the evening, sitting down, with both hands. |
| Wants | To browse art calmly, see pictures big and clear, and save favourites to look at again. |
| Hard for her | Tiny buttons, icons without words, grey text on white, and getting lost in menus. |
| Easy for her | Big pictures, big buttons with words, a calm screen with few things on it. |

### Mikko, 19 (DRAFT)

| Topic | Description |
|---|---|
| Who | A first-year student who likes art and photography. He browses and saves artworks on the bus. |
| Trip | He rides between Siilinjärvi and Kuopio. The mobile connection drops in places. |
| Phone and place | An older Android phone and a small data plan that runs out fast. He stands and holds the phone in one hand. |
| Wants | Quick browsing, saved works that open without a network, and to continue where he left off. |
| Hard for him | Endless spinners, apps that forget his place, apps that eat his data, unclear error messages. |
| Easy for him | Controls his thumb can reach, clear messages, and saved works that always open. |

## 2. Scenarios (DRAFT)

**S1: Raili, an evening at home.** Raili sits in her armchair. The phone's font is set to the largest size. She types "cat" and presses the big Search button. Each result is one large card, so she can read the title without squinting. She taps a card, reads the facts, and taps "View full screen" to see the picture as large as the screen allows. She likes it and presses "Save to favourites".

**S2: Mikko, on the bus.** Mikko opens the app and it shows his last search, "photography". Data Saver is on, so the results show grey boxes instead of pictures. He taps "Load image" on one card that looks interesting. Halfway to Kuopio the signal drops while he loads more results. The app tells him in plain words that there is no connection and gives him a Retry button. He taps Retry a few minutes later, once the connection has returned. He then opens a work he liked, whose picture was never downloaded because of Data Saver, and taps "Save to favourites". The app needs the connection to download the picture, so it saves only now that the network is back, and it shows that the work is saved. (If the network were still down, the app would say that saving needs a connection and would save nothing.)

**S3: Raili, the next day.** Raili turns on High Contrast because the afternoon light makes the screen hard to read. With the screen reader on, she goes to the Saved tab and finds yesterday's work. Her grandson has turned off the Wi-Fi, but the picture and the facts still open.

## 3. User journey (Mermaid)

Scores show how easy or pleasant each step is **expected** to be (1 = poor, 5 = good). They are predictions, not results. Testing later shows where reality differs.

```mermaid
journey
    title Finding and saving an artwork (expected experience)
    section Start
      Open the app (Mikko: last search comes back): 4: Raili, Mikko
    section Search
      Type a word and press Search: 4: Raili, Mikko
    section Browse results
      Read the result cards (Raili: big text, Mikko: Data Saver boxes): 3: Raili, Mikko
      Load more or load one image (Mikko, on weak network): 2: Mikko
    section Detail
      Open an artwork and read the facts: 4: Raili, Mikko
      View the picture full screen (Comfort View): 5: Raili
    section Keep
      Save to favourites (needs a connection to download the picture): 3: Raili, Mikko
      Open it again later without a network: 4: Raili, Mikko
```

### Where the personas differ

| Journey step | Raili needs | Mikko needs | Possible conflict |
|---|---|---|---|
| Start | A calm, clear first screen | The last search restored | None |
| Read results | Large cards, large text | Many results, little data used | Big cards show fewer results (D3) |
| Load pictures | Pictures shown by themselves | Pictures only on request | Data Saver must be a setting (E2) |
| Network drops | Rarely a problem | A plain message and Retry | None |
| Detail and Comfort View | Biggest picture possible | Small download | Large image is more data (use the web size) |
| Save | A big button with a word | A button he can reach with a thumb | A fixed bottom bar uses space (D6) |
| Open saved works | Large text, screen reader | Works offline | Images must be stored on the phone (C3) |

## 4. Test tasks (results in docs/TEST_RESULTS.md)

The slides ask for 3 tasks "one per persona", but there are only two personas. The three tasks below are split two for Raili and one for Mikko. Mikko's task is the longest because it covers Data Saver, saving and offline use.

The targets (taps and seconds) are proposals, set before building as the slides require. Khaled can change them.

| ID | Persona | Task | It works if | Status |
|---|---|---|---|---|
| TT1 | Raili | With the largest system font, find a painting of a cat and open it full screen (Comfort View). | Done in at most 6 taps and 90 seconds. No text is cut off and all buttons are readable. In Comfort View the picture is shown as large as the screen allows: it reaches the screen width or the screen height, whichever limit comes first. It is not cropped or stretched: the width-to-height ratio of the shown picture matches the ratio from the museum's image data within 1 percent (checked on the screenshot). | Planned, not run |
| TT2 | Mikko | With Data Saver on, search "cat", load one picture, save that artwork, then switch to airplane mode and open it from Saved. | No result picture loads by itself. Exactly one picture loads when asked. The saved artwork opens in airplane mode with its picture, within 3 taps. | Planned, not run |
| TT3 | Raili | Turn on High Contrast, then find a saved artwork using the screen reader. | The setting is applied on every screen and stays after restart. The screen reader reads each control with a clear label. The task can be done without looking at the screen. | Planned, not run |

### Additional test: restoring the last search (not one of the three required tasks)

| ID | Persona | Preconditions | Steps | Expected result | Status |
|---|---|---|---|---|---|
| X1 | Mikko | Phone online. A search for "cat" has been submitted and its results were shown. | 1. Fully close the app: force-close Expo Go. 2. Reopen the project in Expo Go while the development server is running. 3. Look at the Search screen without typing anything. | The search box contains "cat" and the results for "cat" appear without any typing. If the phone is offline, the search box still contains "cat" and a plain message with a Retry button is shown. No crash. | Planned, not run |

Notes on X1:

- Restoring the query needs only the database. Showing the results again needs the network, because we plan to store only the query, not the results. This trade-off is for E3 and D12.
- In Expo Go the app code is loaded from the development server. If Expo Go cannot reach the server, that is a development-environment limit, not a failure of the app's database. The test only counts when the app has loaded.

### Documented ambiguity in the assignment (accepted by Khaled)

Slide 17 asks for three test tasks "one per persona", but the assignment defines only two personas (slides 2, 7, 8, 9, 25). Slide 26 mentions "three personas", which looks like a mistake. I did not invent a third persona. The three tasks are split across Raili and Mikko. The report will state this and the lecturer can correct it.

### Open questions for Khaled

1. Optional: ask Jussi to confirm the persona count.
2. Raili uses TalkBack on Android. Your phone is an iPhone, so tests can only use VoiceOver. The report must say this plainly.
3. Please rewrite the personas and scenarios in your own words, then approve them.
