# Evidence index

Screenshots are stored **outside the repository** in `C:\Users\khale\Desktop\PocketGallery_Evidence` (checked 2026-12-09). They are not committed yet. Before they are copied into the repository, each one must be checked for private details (Phase 9). The "File on disk" column is the real name found in the folder. Documents elsewhere sometimes use a different extension (`.jpeg`), but the numbers are the same.

| No. | File on disk | What it shows | Used for |
|---|---|---|---|
| 01 | `- 01-api-demo-iphone.jpg` | Initial API demo on the iPhone | Step 1 |
| 02 | `- 02-api-demo-iphone.jpg` | Initial API demo on the iPhone | Step 1 |
| 03 | `- 03-api-demo-iphone.jpg` | Initial API demo on the iPhone | Step 1 |
| 04 | `04-search-success.png` | Search results | P3-2, C1 |
| 05 | `05-search-no-results.png` | Search with no results | P3-4 |
| 06 | `06-search-empty-input.png` | Empty input message | P3-5 |
| 07 | `07-search-network-error.png` | Network error in airplane mode | P3-6, D9 |
| 08 | `08-detail-portrait.jpg` | Detail with a portrait picture | P4-1, P4-2 |
| 09 | `09-detail-landscape.jpeg` | Detail with a landscape picture | P4-2 |
| 10 | `10-comfort-view.png` | Comfort View | P4-5, E1 |
| 11 | `11-detail-artwork-facts.jpg` | Detail with facts | P4-1, D5 |
| 12 | `12-saved-artworks.png` | Saved list | P5-1, D12 |
| 13 | `13-offline-artwork.jpg` | A saved artwork opened offline | P5-3, D12 |
| 14 | `14-remove-undo.jpg` | Undo bar on the detail screen | P5-8, D6 |
| 15 | `15-settings.png` | Settings tab | P6-1, D11 |
| 16 | `16-high-contrast.jpeg.jpg` | High Contrast (double extension in the file name) | P6-2, D7 |
| 17 | `17-data-saver.png.png` | Data Saver grey boxes (double extension in the file name) | P6-4, E2 |
| 18 | `18-largest-font.jpg` | Detail screen "Dog" with the Save bar ("Saved on this phone", "Remove from saved"). By pixel colour the background is pure white (#FFFFFF), which is the **High Contrast** theme | Phase 7. **Not linked to a test yet** (see below) |
| 19 | `19-largest-font-high-contrast.jpg` | Saved tab with two works and the three tab labels. By pixel colour the background is the cream standard theme (#FAF7F0), so it is **not** High Contrast | Phase 7. **Not linked to a test yet** (see below) |

## Check of screenshots 18 and 19 (2026-12-09)

Both files exist and were viewed. **Their content does not match their file names:** 18 is called "largest-font" but looks like High Contrast; 19 is called "largest-font-high-contrast" but shows the standard theme. The file times (19 at 9:24, 18 at 9:25) suggest the names may have been swapped, but I cannot tell from the files. The font size setting itself cannot be seen in a screenshot. So I have **not** linked 18 or 19 to P7-6 or P7-7. Khaled should say which test each one was taken for, or retake them. The passes of P7-6 and P7-7 were reported manually and do not depend on these files.

## Notes on the earlier screenshots

- 04 and 06 were taken **before** later fixes: 04 shows "Cat Coffin" without "Artist unknown", and 06 shows the validation message and the old "no results" message together (the later fix hides the old message). Do not use them as evidence of the final behaviour. 05 shows "No artworks found for zzaaa".
- 12 was taken in Phase 5, when there were only two tabs.
- Screenshots 18 and 19 and all others show the blue Expo Go developer button and, on some, a grey side handle. They are part of Expo Go, not of the app.

## Privacy check (2026-12-09)

All 19 screenshots were viewed. No names, account details, notifications, Wi-Fi names, phone numbers or personal data were found, apart from:

- **12, 13, 14:** the Dynamic Island shows a Live Activity with a small image that looks like a person and an audio waveform. This was covered with a black box in the copies in `Desktop\PocketGallery_Evidence\repo-ready`. The originals are unchanged.
- All screenshots show the time, battery level, signal bars and sometimes "Camera" (the app the phone came from). These were judged harmless.

For the next screenshots: close apps with a Live Activity before taking them.

## Repo-ready copies

`Desktop\PocketGallery_Evidence\repo-ready` holds copies with clean names (no leading "- ", no double extensions, one real extension each: `09-detail-landscape.jpg`, `16-high-contrast.jpg`, `17-data-saver.png`) and the three redactions. **They are not in the repository yet.** They will be committed only after Khaled has looked at the redacted copies and agreed, because a public repository cannot easily take images back.

