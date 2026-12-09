# Pocket Gallery: first design notes

These notes go with the three wireframes in this folder (SVG and PNG). They are first decisions, approved by Khaled as the design to build, and still to be tested. Formal decision records will be written in docs/DECISION_RECORDS.md while building. Course terms follow docs/COURSE_REFERENCE.md.

## Units and text size

- All sizes are React Native density-independent units (dp). The sketches are drawn on a 360 dp wide screen, so 1 sketch unit is 1 dp.
- Touch targets are at least 48 x 48 dp.
- Text uses the system font and scales with the system font size. We will not turn font scaling off.
- Text containers use a minimum height, not a fixed height, so they grow with the text.
- Fixed bottom bars (the Save bar on the detail screen, the Undo bar, the tab bar) must never hide content:
  - The scrolling content gets bottom padding equal to the measured bar height (`onLayout`), not a guessed number.
  - Planned for the largest font size: if the Save bar would fill more than a third of the screen height, it scrolls with the content instead of staying fixed.
  - Status: planned, not yet built or tested. It will be checked in break-it test T4.

## Navigation (D1)

Three bottom tabs, always with text: **Search**, **Saved**, **Settings**. Detail and Comfort View open on top of the tabs and have a labelled Back or Close button.

| Option | For | Against |
|---|---|---|
| Bottom tabs with text (chosen) | Reachable with a thumb (Mikko). Words, no mystery icons (Raili). A common convention | Uses some screen height |
| Drawer menu | More room on screen | Hidden, needs a gesture. Bad for Raili. Far from the thumb |
| Settings as a gear icon in the header | Saves a tab | Icon without word. Hard to reach |

## Undo bar (D6)

Approved by Khaled. The bar appears after a work is removed from the Saved list.

**Timing**

- It stays for **10 seconds**.
- If a screen reader is active, there is no automatic dismissal. The bar stays until the user taps Undo, dismisses it, removes another work, or leaves the Saved screen.
- The bar is announced to the screen reader when it appears.
- The Undo button has a text label and is at least 48 dp high.

**What the user sees**

- The removed work leaves the list at once, and the count in the subtitle drops (wireframe 3 shows 1 work left).

**Safe handling of data (also for consecutive removals)**

1. When Remove is tapped, the work is only hidden from the list. Its database row and image file are still there.
2. When the 10 seconds end, or the user leaves the screen or the app goes to the background, the removal is finished: the database row is deleted first, then the image file.
3. If the user removes a second work while the first bar is still showing, the first removal is finished immediately and the bar now offers Undo for the second one. Only the latest removal can be undone.
4. Undo simply shows the hidden work again. Nothing was deleted, so nothing has to be restored.
5. Revised after test P5-7: leaving the app (including a force-close) finishes the removal, so the work does not come back. Only an unexpected crash would leave the row, and that case is untested.
6. If deleting the image file fails after the row is gone, the file is an orphan. On app start, files in the image folder that have no database row are deleted.

Status: built and tested on iPhone (phase 5), except VoiceOver (Phase 7) and crash recovery (not tested).

## Visual theme (D7)

| Pair | Calculated contrast ratio |
|---|---|
| Text #1F2421 on background #FAF7F0 | 14.73:1 |
| Text #1F2421 on white card #FFFFFF | 15.76:1 |
| Muted text #5A5F5B on background | 6.09:1 |
| Muted text #5A5F5B on white card | 6.52:1 |
| Muted text #5A5F5B on image placeholder #E4DFD2 | 4.90:1 |
| White text on green #1F5C45 | 7.85:1 |
| Green #1F5C45 on background | 7.34:1 |
| Green #1F5C45 on white card | 7.85:1 |
| Green #1F5C45 on image placeholder | 5.90:1 |
| White text on Undo bar #2B2F2C | 13.59:1 |
| Border #8A8576 on background | 3.45:1 |
| Border #8A8576 on white card | 3.69:1 |

How these were obtained: a small script applied the WCAG relative-luminance formula to the hex colours, on 2026-12-08. These are **calculated values for the design colours**. They have **not** been checked on a real screen, and a phone's brightness and display settings change what the user sees. The WCAG AA targets we use as a practical reference are 4.5:1 for normal text and 3:1 for large text and control borders. By calculation all pairs above meet them, with the muted-on-placeholder pair the closest at 4.90:1. 

**High Contrast theme (Phase 6).** Calculated with the same formula (src/utils/contrast.ts, checked by tests/unit/theme.test.mts). Calculated, not checked on a real screen.

| Pair | Calculated contrast ratio |
|---|---|
| Text #000000 on background #FFFFFF | 21.00:1 |
| Muted text #2B2B2B on background | 14.16:1 |
| Muted text on image placeholder #E8E8E8 | 11.56:1 |
| White text on green #00461F | 11.08:1 |
| Green on background | 11.08:1 |
| Green on image placeholder | 9.04:1 |
| Error #8A0000 on background | 10.09:1 |
| Border #000000 on background | 21.00:1 |

All pairs are above 7:1 (WCAG AAA for normal text).

Typography starting values (title 28, card title 19, body 15 to 17) are in scalable units. Spacing: a 4 dp base, 16 dp page margin, 10 dp between cards.

## How the seven principles appear

Each wireframe lists where the seven principles are used (numbered circles). The two conflicts between Raili and Mikko that shape the design:

1. **Big cards or many results.** Raili benefits from large cards, Mikko from seeing more. Chosen: one large card per row. Cost: fewer results visible.
2. **Pictures or data.** Raili wants big pictures, Mikko needs to save data. Chosen: pictures load by default, and Data Saver is a setting. The web-size image (about 900 px on the long side, per the assignment's parameter sheet) is always used, never the print size.

## D4 and the comparison of two versions

Khaled approved D4 (Load more button versus infinite scrolling) as the decision we compare. The Load more button is a deliberate break from the endless-scroll convention (UX4), so it needs a valid reason and measured evidence. Measurements will be taken later under comparable conditions (same query, same network, same phone, same page size). No results exist yet.

## Initial API demonstration (Step 1) and sketch order

Slide 16 of the assignment asks for the example code in api/museum.ts and a screenshot of the first artworks on the phone. Slide 18 says sketches must be committed "before your first screen file". The agreed order:

1. Commit docs and sketches first. No code changes.
2. Then make a small demonstration: the example search function in `src/api/museum.ts` and a temporary list on the existing `src/app/index.tsx`. Khaled takes the Step 1 screenshot on his phone.
3. The demonstration screen is replaced by the real Search screen in Phase 3.

The Git history will therefore show the demonstration after the sketches. The report should say this openly.

## Database migration (Phase 5)

Not decided. Proposal: a small update step based on `PRAGMA user_version` in `db/database.ts`. We decide before implementation.
