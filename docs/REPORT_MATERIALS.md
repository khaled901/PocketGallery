# Report materials (for the PDF report)

Not the report itself. It maps the report order from the assignment (users, sketches, decision records, tests, reflection; slide 23) to the existing files, and lists what is still missing. Limit: at most 15 pages without appendices, with the GitHub link on page 1 (https://github.com/khaled901/PocketGallery).

## 1. Users
- Source: docs/USER_ANALYSIS.md (two personas, scenarios, journey as a Mermaid diagram, three test tasks TT1 to TT3 with success criteria, additional test X1).
- **Missing:** the personas and scenarios are **drafts written from the slides**. Khaled must rewrite them in his own words (report grade 1). The Mermaid diagram must be shown as an image or code in the PDF.
- Note for the text: the slides mention "three personas" once and "two" elsewhere. The project follows two (docs/REQUIREMENTS_CHECKLIST.md, gap 1). Ask the lecturer if unsure.

## 2. Sketches
- Source: design/ (three wireframes as PNG and SVG) and design/DESIGN_NOTES.md. Committed in 4ac25f3, before the first screen code.

## 3. Decision records
- Source: docs/DECISION_RECORDS.md (D1 to D13, E1 to E3, each with seven fields; state table and state diagram in D8; ER diagram in D12).
- Pick the most useful records for the page limit and put the rest in an appendix. D4 must be described honestly as a limited exploratory comparison (one run per version), not a completed experiment.
- Principle and rule coverage: docs/COURSE_REFERENCE.md ("Coverage").

## 4. Tests
- Source: docs/TEST_RESULTS.md (Phase 8 results: T1 to T5, TT1 to TT3, X1, A1 to A14; each result states whether it is a screenshot, manually confirmed, or automated). Plan: docs/PHASE8_TEST_PLAN.md. Screenshots: docs/EVIDENCE_INDEX.md (files in docs/screenshots/).
- Break-it screenshots available: 20 (T2), 21 (T3), 22 (T1b), 23 (T1a), 24 (A6), 25 and 26 (T4), 27 (TT1), 28 (T5). **No screenshot exists for:** 29 and 30 (D4), 31 (A2 timeout; the reported file was not found).
- Findings to mention: A2a failed on the device (Search button blocked while loading), was fixed and passed the retest. T5 and T1 behaviour is manually confirmed; the screenshots show only end states.
- Limits to state: one tester, one iPhone, Expo Go, no Android or TalkBack (A10 not tested), airplane mode is not a slow network, the offline restart cannot be tested in Expo Go, the TT2 tap count was assumed (one tap).

## 5. Reflection (report grade 5)
- **Missing, and only Khaled can write it:** what held up, what did not, how the ISO 9241-210 principles were followed, and what testing alone could not show. Honest points are listed in docs/COURSE_REFERENCE.md (ISO 9241-210 section) and the limits above.

## Missing mandatory items
| Item | Needed from |
|---|---|
| Savonia report template | Khaled |
| Personas and scenarios in his own words | Khaled |
| Reflection text | Khaled |
| Confirmation that the work is his own and that he can explain the code | Khaled |
| PDF (at most 15 pages, GitHub link on page 1) | after the above |
| Tag `v1-final` | after Khaled approves the final submission |

## Draft report (prepared 2026-12-12)
- `report/Pocket-Gallery-Report.pdf` is a **draft** report built from this project's documents: summary, users, sketches, the 16 decision records (table, state diagram, ER diagram), tests, reflection and status, then Appendices A (decision records), B (test results) and C (evidence index). The main part is about 5 pages; the appendices are not counted in the 15 page limit.
- `report/report.html` is the editable source. To change the text, edit the HTML file (the diagrams are already drawn into it), open it in a browser and print it to PDF (A4, no headers). The yellow DRAFT line at the top must be removed first.
- **Sections 1.1 to 1.3 (personas, scenarios) and 5 (reflection) are written from the project documents, not from the author's own thinking.** The assignment wants them in the author's own words, so they must be read, corrected and rewritten by Khaled.
- The Savonia template was not supplied, so the layout does not follow it. The date, lecturer and author lines should be checked.
- The diagrams were drawn with Mermaid from the diagram code in docs/USER_ANALYSIS.md and docs/DECISION_RECORDS.md.
