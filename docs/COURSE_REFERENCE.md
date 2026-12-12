# Course reference for decision records and the report

These are original paraphrased notes with lecture and slide numbers, so each claim can be found again. They contain no copied slides, diagrams or code. The only quoted text is the short names of the rules and the standard ISO 25010 and ISO 9241 term names, which are needed to cite them correctly. The lecture files stay outside this repository. Lecture numbers follow the file names (`1_Theory_lesson` to `9_Theory_lesson_Expo_Notes_API`). Slide numbers are the position in each file and were checked against the slide order.

| Lecture | Topic |
|---|---|
| L1 | Course intro, usability and user experience, ISO 25010, ISO 9241, journey mapping |
| L2 | UI versus UX, the seven design principles, MVC, MVVM, publish-subscribe, observer |
| L3 | Five UX rules |
| L4 | Databases, where data lives, CAP, Mermaid |
| L5, L6 | React Native basics, Expo setup, which npm packages work |
| L7 | Flexbox, state, events, control to state to style |
| L8 | Separation of concerns, hooks, SQLite, Drizzle ORM, live queries |
| L9 | Expo and Expo Go problems, notes example app, fetch and API, loading and error states |

## The five UX rules (L3, slide 2; detail on slides 3 to 11)

| # | Rule | Main points | Slides |
|---|---|---|---|
| UX1 | Learn from real-world navigation, no gimmicks | Mystery-meat navigation (icons or menus that hide where they lead) is a gimmick | L3 s3 |
| UX2 | Design for learnability, not only for novices | Simple defaults first, depth later, shortcuts and customization for regular users, consistency | L3 s4 to 5 |
| UX3 | Provide feedback | Every action gets a visible, timely response (loading, success, failure). Silence is also feedback, usually the wrong kind | L3 s6 to 7 |
| UX4 | Break convention only when you need it | Conventions are free design. Valid reasons: a new kind of task, a convention that fails in your case, a measurable value. "It looks fresh" is not a reason | L3 s8 to 9 |
| UX5 | Errors are the system's problem, not the user's | Prevent errors first, say what went wrong and how to fix it, make actions reversible: undo is better than "Are you sure?" | L3 s10 to 11 |

L7 slide 3 names three practice rules (clear structure, feedback, user control). They support UX1, UX3 and UX2, but the report should use the five from L3.

## The seven design principles (L2 slides 4 to 10)

Alignment (s4), Hierarchy (s5), Contrast (s6), Repetition (s7), Proximity (s8), Balance (s9), Space (s10). These match the seven used in the wireframes. L2 s4 adds that alignment needs a rationale, and a full screen is not automatically aligned. L2 s10 says space can itself carry meaning (sectioned, nothing here, more later).

## ISO 25010 terms used in the course (L1 slides 13 to 24)

The course uses the newer model, so the usability family is called **Interaction Capability**. Use these exact terms in decision records.

| Characteristic | Sub-characteristics | Slide |
|---|---|---|
| Functional Suitability | Functional completeness, functional correctness, functional appropriateness | L1 s17 |
| Performance Efficiency | Time behaviour, resource utilization, capacity | L1 s18 |
| Compatibility | Co-existence, interoperability | L1 s19 |
| Interaction Capability | Appropriateness recognizability, learnability, operability, user error protection, user engagement, inclusivity, user assistance, self-descriptiveness | L1 s20 |
| Reliability | Faultlessness, availability, fault tolerance, recoverability | L1 s16 |
| Security | Confidentiality, integrity, non-repudiation, accountability, authenticity, resistance | L1 s21 |
| Maintainability | Modularity, reusability, analysability, modifiability, testability | L1 s22 |
| Flexibility | Adaptability, scalability, installability, replaceability | L1 s23 |
| Safety | Operational constraint, risk identification, fail safe, hazard warning, safe integration | L1 s24 |

## ISO 9241-210 (for the reflection)

L1 slide 10 lists six key principles of human-centred design, attributed there to ISO 9241-210 and 110. In short:

1. Know the users, their tasks and their surroundings well.
2. Involve users during the whole design work.
3. Let user feedback drive design choices.
4. Work in repeated rounds, not once.
5. Look at the whole experience, not one screen.
6. Bring in several fields of skill.

The assignment (slides 24 and 26) asks for a reflection on how these were followed and what testing alone could not show. Honest points to make: we have only imagined personas, one tester (Khaled), one iPhone and no real users, so principles 2 and 3 are only partly met. L1 s8 also defines user experience and L1 s26 describes journey mapping (compare expected steps with what testing shows).

## Proposed mapping of decisions to course theory

Proposal only. Each record must still match the final code and have real evidence.

| Decision | Principles | UX rule | ISO 25010 characteristic (sub-characteristic) |
|---|---|---|---|
| D1 Navigation | Alignment, Balance | UX1, UX4 (bottom tabs are a convention; L7 s3 also names bottom navigation) | Interaction Capability (operability, self-descriptiveness) |
| D2 Search timing | Proximity | UX3 | Performance Efficiency (time behaviour, resource utilization) |
| D3 Results layout | Alignment, Repetition, Space | UX2 (consistency) | Interaction Capability (inclusivity) |
| D4 Page size, Load more | Space | UX4 (button instead of endless scroll) | Performance Efficiency (resource utilization, capacity) |
| D5 Detail hierarchy, missing data | Hierarchy, Proximity | UX2 | Functional Suitability (functional correctness) |
| D6 Save, remove, Undo | Contrast, Balance | UX5 | Interaction Capability (user error protection) |
| D7 Theme | Contrast, Repetition, Space | UX2 (consistency) | Interaction Capability (inclusivity) |
| D8 Feedback and states | Hierarchy, Proximity | UX3 | Interaction Capability (self-descriptiveness) |
| D9 Error messages | Proximity | UX5 | Reliability (fault tolerance, recoverability) |
| D10 Accessibility | Contrast, Space | UX1 | Interaction Capability (inclusivity, user assistance) |
| D11 Settings and defaults | Alignment | UX2 | Interaction Capability (learnability, operability) |
| D12 Data storage | none specific | UX3 (stale data must be visible) | Reliability (availability), Functional Suitability (correctness) |
| D13 Architecture | none specific | none | Maintainability (modularity, testability, analysability) |
| E1 Comfort View | Space, Contrast | UX1 | Interaction Capability (inclusivity) |
| E2 Data Saver | Space | UX2 (customization) | Performance Efficiency (resource utilization) |
| E3 Continue last search | Repetition | UX2 | Reliability (recoverability) |

Coverage (checked 2026-12-12 against the "Why" field of the final records in docs/DECISION_RECORDS.md): Alignment (D1, D3), Hierarchy (D5, D8), Contrast (D7, D10, E1), Repetition (D3, D7), Proximity (D2, D5), Balance (D1), Space (D3, D5, E1, E2) and UX1 to UX5 (UX1: D1, D10, E1; UX2: D3, D5, D7, D11, E2, E3; UX3: D2, D6, D8, E2; UX4: D1, D4; UX5: D6, D9) all appear at least once. Every record names an ISO 25010 characteristic. Balance is used only once, and some principles in the proposal table above were not kept in the final records; the records are the final word.

## Technical lectures: what to reuse (read again when implementing)

| Topic | Where | What the lecturer shows | Use in Pocket Gallery |
|---|---|---|---|
| Folders next to `app/` | L8 s3 to 4 | `utils`, `hooks`, `db` go beside the route folder. Every file in `app/` becomes a screen | Matches our plan (`src/` layers). Keep route files thin |
| Hooks | L8 s6 to 8 | Name starts with `use`. Hooks only at the top level of a component or hook | Our four hooks |
| Pure helper functions | L8 s5 | Rules without React go in `utils/`, easy to test | Query cleaning, image dimension parsing, label building |
| Database setup | L8 s10, L9 s17 to 18 | `openDatabaseSync(..., { enableChangeListener: true })`, `execSync` with `CREATE TABLE IF NOT EXISTS`, a matching Drizzle schema, `drizzle(sqlite)` | Same pattern. SQL and schema must match |
| Migrations | L8 s13 (bonus) | Only mentioned: changing a table needs a new file name or migrations | Needs a decision in Phase 5 (see below) |
| Data functions | L8 s15, L9 s19 | `db/items.ts` with insert and delete; `.where(eq(...))` is required | Repositories in `src/db/repositories/` |
| Live list | L8 s14 to 15, L9 s20 | `useLiveQuery` re-runs when the table changes | Saved screen list, inside a hook |
| `INSERT OR IGNORE` | L8 s13 | Prevents duplicate rows on every start | Useful for settings and search-state rows |
| Control, state, style | L7 s7 | Switch to state to colours and visibility | High Contrast and Data Saver (C5) |
| Fetch with loading and error | L9 s24 to 25 | `fetch`, `response.ok`, try, catch, finally, spinner, error with Try again | Baseline for C4. We must improve it (no raw error text) |
| Load more | L9 s27 | `onEndReached` and page state. Warns about two loads starting at once | Our duplicate-request guard (C8) |
| Image size | L9 s25, s28 | A network image needs a size, so the layout does not jump | `width` plus `aspectRatio` from numeric dimensions |
| Which packages work | L5 s4 | Only Expo SDK native modules work in Expo Go | Check each new package |
| Expo Go problems | L9 s3 to 14 | SDK must match Expo Go. iPhone needs the same Expo account. Tunnel is slower and public | README troubleshooting, without credentials |
| Node version | L9 s4 | SDK 58 needs Node 22.13 or newer, or 24.3 or newer | Our Node 24.14.0 is fine |
| Notes example | my-app.zip | `drizzle-orm ^0.45.4`, `expo-sqlite ~58.0.15`, `expo ~58.0.23` | Use `npx expo install expo-sqlite` and a compatible `drizzle-orm` |

## Checks of the current plan against the lectures

The approved design stays. These points need attention:

1. **Wording.** Use "Interaction Capability", not "usability", for ISO 25010 in all records.
2. **Load more button (D4).** The lecture example uses endless scrolling (L9 s27). Our button is a deliberate break from that convention. UX4 says a break needs a valid reason and a measurable value, so D4 must give one (data use for Mikko, predictability for Raili) and show evidence. This is a good candidate for the "compare two versions" requirement.
3. **Raw errors.** The lecture example shows the technical message (L9 s24 to 25). Our assignment forbids this, so we replace it with plain-language messages.
4. **Queries in screens.** The lecture puts `useLiveQuery(db.select()...)` in the screen (L8 s15). Our rule is no SQL in screens, so it goes in a hook.
5. **Migrations.** The lecture only uses `CREATE TABLE IF NOT EXISTS`. Our master prompt asks for migrations. Proposal for Phase 5: a small `PRAGMA user_version` based update in `db/database.ts` that is simple to explain. **Not decided.** We decide with Khaled before implementation.
6. **UX rule lists.** L7 s3 names three rules, L3 s2 names five. We use the five.
7. **Tabs, back and Undo.** Bottom tabs match the lecture conventions (L7 s3). Undo bar matches L3 s10.
