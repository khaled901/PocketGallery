# Device test checklist: formal testing round (Phase 8)

**For Khaled's iPhone with Expo Go.** The tests are grouped by the state the phone needs, so you change settings as little as possible. Every test keeps its ID and success criterion from docs/PHASE8_TEST_PLAN.md and docs/USER_ANALYSIS.md. Nothing is a pass until you report it. If you did not do a step, say "not done".

Baseline: tag `before-test` (commit 3b0c8b2). Blocks 0 to 8 run on `main`. Only blocks 9 and 10 use the branch `experiment/infinite-scroll`.

## Block 0: set up (5 minutes)

1. Write down: iOS version (Settings, General, About) and Expo Go version. Send them to me with your results.
2. PC: `git checkout main`, then `npx expo start --tunnel --clear`. Open the project in Expo Go.
3. Make the start state: Settings tab: High Contrast **Off**, Data Saver **Off**. System font size normal. Saved tab: remove every saved work and wait 10 seconds so the list is empty.
4. Screenshots: before taking any, close apps that show a Live Activity in the Dynamic Island (music, voice recording, timer). Two earlier screenshots showed one, and I had to cover it. Save each file with the exact name given below, in `Desktop\PocketGallery_Evidence`. Use PNG or JPG, but only one extension per file name.

## Block 1: normal settings, online (no saving yet)

| ID | Do this | Pass if |
|---|---|---|
| **T2** | Search `zzzqqxx`. Then tap "Clear and search again" and search `cat` | "No artworks found" with the button; the new search works. **Screenshot `20-T2-empty-search`** (the empty state) |
| **A13** | Search `sphinx` (33 results): Load more once; read the end message. Then search `cat` and load more until "Showing 80 of 84" and then the end | "Showing n of total" is correct, no work appears twice, the end message appears |
| **A11** | In the `cat` results find "Cat Coffin" (no artist). Open it | Card says "Artist unknown". The detail screen has no artist line and no empty rows or the word "undefined" |
| **T3** | Search `psalter`, open "Leaf from a Psalter and Prayerbook: Ornamental Border with Pea Vines and a Girl Kneading Bread..." (id 160829). Scroll the whole page. Tap Back, open it again, tap "View full screen", then Close | Title wraps, nothing is cut off or overlapping, Back, View full screen, Close and the Save bar stay reachable. **Screenshot `21-T3-long-title`** |

If that exact title is not found, use any work with a very long title and tell me which.

## Block 2: rapid tapping (T5)

| ID | Do this | Pass if |
|---|---|---|
| **T5** | Search `cat`. Tap **Search** 5 times quickly. Tap **Load more** 5 times quickly. Open "Cat Coffin". Tap **Save** 5 times quickly. Tap **Remove from saved**, then **Undo**, then Remove, Undo, Remove quickly. Finish with it saved. Open a second work and save it too. On the Saved tab tap **Remove** on one work and **Undo** quickly, twice | No crash, no work listed twice, no stuck "Saving...", the Saved list and the detail screen agree. **Screenshot `28-T5-saved-after-rapid-taps`** (Saved list: each work exactly once) |

## Block 3: restart persistence (T1b, A8)

| ID | Do this | Pass if |
|---|---|---|
| **T1b / A8** | Online. Force-close Expo Go (swipe it away in the app switcher). Reopen the project and wait for the app. Open Saved | Both works are still there with their pictures. **Screenshot `22-T1b-saved-after-restart`** |

## Block 4: settings persistence and last search (A3, A4, A7)

| ID | Do this | Pass if |
|---|---|---|
| **A3 / A4 / A7** | Settings: turn **High Contrast On** and **Data Saver On**. Search `cat`. Force-close Expo Go and reopen | Both settings are still On from the first screen (A3, A4). The search box holds `cat` and the results appear without typing (A7) |
| A7 note | Do **not** try the restart in airplane mode | Expo Go cannot load the app from the development server without a connection. That is a limit of the development setup, not a database failure, so a restart offline is not a valid test. The offline error itself is tested in block 5 |

Then turn **High Contrast Off** again (leave **Data Saver On**).

## Block 5: Data Saver, saving and airplane mode (TT2, T1a, A5, A6, A1, A12)

TT2 and T1a are done as one journey. **Preparation:** open the Saved tab, tap Remove on Cat Coffin and wait 10 seconds, so that it is saved again during this journey. For TT2 count the **taps** from the Saved tab until the saved work is open (it must be at most 3).

| ID | Do this | Pass if |
|---|---|---|
| **A5 / A6** | Data Saver On. Search `cat`. Scroll the list without tapping anything. Then tap "Load picture" on **Cat Coffin only** | A5: no picture loads by itself. A6 / TT2: exactly one picture loads. **Screenshot `24-A6-one-picture-loaded`** (one picture shown, the others grey) |
| **TT2 part 1** | Open Cat Coffin (the picture you just loaded), tap **Save to my gallery**, then Back | "Saved on this phone" shows |
| **A12** | Open a different work that is not saved (for example "Cat and Butterfly"). Tap **Save** and immediately switch airplane mode on (Control Center) | Either: a plain message and nothing saved; or it finished before airplane mode and was saved. **Tell me which happened.** No half picture, no crash. Switch airplane mode off, and saving works again |
| **T1a / TT2 part 2** | Switch **airplane mode on**. Open the Saved tab. Open Cat Coffin | Title, facts and the picture show, no loading, no error (T1a). Opened within 3 taps from the Saved tab (TT2). **Screenshot `23-T1a-saved-in-airplane-mode`** (the airplane symbol must be visible) |
| **A1** | Still in airplane mode: Search tab, search `horse` | Plain error "No connection to the museum" with Try again |
| A1 part 2 | Switch airplane mode off. Tap **Try again** | The search works |
| A1 part 3 | With results shown, switch airplane mode on, tap **Load more** | The results stay, a message "Try loading more again" shows. Switch airplane mode off and tap it: more results load |

## Block 6: largest font (TT1, T4, A14)

First: Settings, **Data Saver Off**. Phone settings: Accessibility, Display & Text Size, Larger Text, switch on "Larger Accessibility Sizes", move the slider to the **largest**.

| ID | Do this | Pass if |
|---|---|---|
| **TT1** | Use a stopwatch. Start at the Search tab. Find a painting of a cat (for example "Cat and Butterfly", a painting by Min Zhen, near the top of `cat`) and open it full screen ("View full screen") | At most 6 taps and 90 seconds. No text cut off, all buttons readable. Count taps and seconds. **Screenshot `27-TT1-comfort-view`** (full screen; the picture must fill the width or height, and not be cropped or stretched) |
| **T4** | Continue: Close, Back, then do the main journey at this font: search, open a work, Save (if not saved), Saved tab, Remove then Undo, Settings, High Contrast On then Off | No clipped text, no overlapping, every button reachable. **Screenshot `25-T4-detail-with-save-bar`** (a detail screen with the Save bar) and **`26-T4-saved-with-tabs`** (Saved tab with the three tab labels) |
| **A14** | Settings: **Data Saver On**. Search `cat` at this font | Grey boxes, "Load picture" buttons and the layout stay usable |
| P6-13 | The same check closes P6-13 (both settings at the largest font) | as above |

Afterwards set the font back to normal.

## Block 7: VoiceOver (A9 = P7-4, TT3)

Turn on VoiceOver (Settings, Accessibility, VoiceOver, or your shortcut). Normal font.

| ID | Do this | Pass if |
|---|---|---|
| **A9 / P7-4 / P6-14** | Settings tab: swipe to each switch. Double-tap to change one. With Data Saver On, search `cat`, find "Load picture" and activate it | Each switch says its name and on or off. The change is announced. "Load picture" says "Load the picture of Cat Coffin" and announces "Loading the picture" |
| **TT3** | Settings: High Contrast **On**. Without looking at the screen, use VoiceOver to open the Saved tab and open a saved work | The theme is on every screen. Every control has a clear label. You can do the task without looking. Tell me what was hard |

Turn VoiceOver off, High Contrast Off, Data Saver Off.

## Block 8: X1 (last search, formal)

| ID | Do this | Pass if |
|---|---|---|
| **X1** | Search `cat`. Force-close Expo Go. Reopen | Box holds `cat`, the results appear without typing (the offline case is not testable, see block 4) |

## Block 9: slow answers and timeout (A2). Branch needed

On the PC: stop the server (Ctrl+C), `git checkout experiment/infinite-scroll`.
PowerShell: `$env:EXPO_PUBLIC_SLOW_MS="5000"; npx expo start --tunnel --clear`. This delays **only the museum data requests** by 5 seconds. It does **not** slow the connection, the pictures or the app download. It tests how the app handles waiting, cancelling and timeouts. It does not show what a slow connection feels like. Airplane mode is **not** a slow network.

| ID | Do this | Pass if |
|---|---|---|
| **A2a** | Search `cat`. At once, change the text to `horse` and search again (within 5 s) | Only `horse` results are shown at the end. No error message for the cancelled first search |
| **A2b** | Search `cat`, open a work, and tap Back before it loads | No error or crash on the list |
| **A2c (timeout)** | Stop the server, then `$env:EXPO_PUBLIC_SLOW_MS="20000"; npx expo start --tunnel --clear`. Search `cat` and wait | After about 15 seconds: "The museum is taking too long to answer" with Try again. **Screenshot `31-A2-timeout-message`** |

When done: `Remove-Item Env:EXPO_PUBLIC_SLOW_MS`.

If your iPhone has Settings, Developer, **Network Link Conditioner**, tell me: it simulates a real slow connection and is better for A2. Without a Mac the Developer menu usually does not exist.

## Block 10: D4 comparison (Load more button A against infinite scroll B). Branch needed

Criteria are fixed in docs/PHASE8_TEST_PLAN.md (locked before measuring). Same phone, same network (write down Wi-Fi or mobile), query `cat`, Data Saver Off, normal font, normal speed.

Task: from a fresh search, scroll or load until you find **"Apis Bull" (position 45 of the `cat` results, no artist)** and open it. Check the title is at position 45 before you start: the data is live and may change.

- Version **A (button)**: `Remove-Item Env:EXPO_PUBLIC_D4_MODE -ErrorAction SilentlyContinue; npx expo start --tunnel --clear`. The screen shows "D4 test version: Load more button".
- Version **B (infinite)**: `$env:EXPO_PUBLIC_D4_MODE="infinite"; npx expo start --tunnel --clear`. The screen shows "D4 test version: infinite scrolling".

Run order: **A, B, B, A, A, B** (3 each). For every run record:

| Run | Version | Seconds (search press to Apis Bull open) | Gestures (taps and swipes) | `[D4] request` lines in the PC terminal | Unwanted page loaded? (yes/no) | Notes |
|---|---|---|---|---|---|---|
| 1 | A | | | | | |
| 2 | B | | | | | |
| 3 | B | | | | | |
| 4 | A | | | | | |
| 5 | A | | | | | |
| 6 | B | | | | | |

Also answer: could you reach the footer (source line)? Was the retry clear if loading failed (airplane mode during a page load, once per version)? How did each feel (your own words)? VoiceOver and largest font checks for D4 are optional and only count if you really do them.

**Screenshots `29-D4-version-A` and `30-D4-version-B`:** one each, at the moment "Apis Bull" is on screen.

When finished: Ctrl+C, `Remove-Item Env:EXPO_PUBLIC_D4_MODE`, `git checkout main`. The data in the app stays (same database).

## What to send me

Copy this and fill it in (Pass, Fail, or not done, plus a short note):

```
iOS: ___   Expo Go: ___   Network during D4: ___
T1a __  T1b __  T2 __  T3 __  T4 __  T5 __
A1 __  A2a __  A2b __  A2c __  A3 __  A4 __  A5 __  A6 __  A7 __  A8 __  A9(P7-4,P6-14) __
A11 __  A12 (what happened) __  A13 __  A14 (P6-13) __
TT1 (taps __, seconds __)  TT2 (taps __)  TT3 __  X1 __
D4 table: ...
Screenshots taken: 20 21 22 23 24 25 26 27 28 29 30 31 (list the ones that exist)
Anything that looked wrong:
```

## Screenshot list (20 to 31, one file each)

20 T2 empty search, 21 T3 long title, 22 T1b Saved after restart, 23 T1a/TT2 saved work in airplane mode, 24 A5/A6 one picture loaded, 25 T4 detail with Save bar at the largest font, 26 T4 Saved with tabs at the largest font, 27 TT1 Comfort View, 28 T5 Saved after rapid taps, 29 D4 version A, 30 D4 version B, 31 A2 timeout message. If a defect appears, take a screenshot and number it 32 or higher. Screenshots 18 and 19 belong to Phase 7.
