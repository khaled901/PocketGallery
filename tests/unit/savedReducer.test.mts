// Deterministic tests for the saved list and the Undo rules (decision D6).
import assert from "node:assert/strict";
import test from "node:test";
import { initialSavedState, savedReducer, type SavedState } from "../../src/hooks/savedReducer.ts";
import type { SavedArtwork } from "../../src/types/artwork.ts";

const item = (id: number, savedAt = id): SavedArtwork => ({
  id, title: "T" + id, creator: null, imageUrl: null, aspectRatio: null, date: null, type: null,
  technique: null, culture: null, department: null, measurements: null, location: null,
  creditLine: null, caption: null, description: null, museumUrl: null, imageFile: null, savedAt,
});
const ids = (state: SavedState) => state.items.map((x) => x.id);
const ready = (...items: SavedArtwork[]) => savedReducer(initialSavedState, { type: "loaded", items });

test("loading the list makes the state ready", () => {
  assert.equal(ready(item(1)).status, "ready");
  assert.equal(savedReducer(initialSavedState, { type: "loadFailed" }).status, "error");
});

test("a newly saved work goes first, and is never listed twice", () => {
  let state = ready(item(1, 100));
  state = savedReducer(state, { type: "saved", item: item(2, 200) });
  state = savedReducer(state, { type: "saved", item: item(2, 200) });
  assert.deepEqual(ids(state), [2, 1]);
});

test("removing hides the work and keeps it pending", () => {
  const state = savedReducer(ready(item(1), item(2)), { type: "removeRequested", item: item(1) });
  assert.deepEqual(ids(state), [2]);
  assert.equal(state.pending?.id, 1);
});

test("Undo puts the work back at its place", () => {
  let state = ready(item(3), item(2), item(1));
  state = savedReducer(state, { type: "removeRequested", item: item(2) });
  state = savedReducer(state, { type: "undone" });
  assert.deepEqual(ids(state), [3, 2, 1]);
  assert.equal(state.pending, null);
});

test("a second removal replaces the pending one: only the latest can be undone", () => {
  let state = ready(item(3), item(2), item(1));
  state = savedReducer(state, { type: "removeRequested", item: item(3) });
  state = savedReducer(state, { type: "removeFinished", id: 3 }); // the provider finishes the first
  state = savedReducer(state, { type: "removeRequested", item: item(2) });
  state = savedReducer(state, { type: "undone" });
  assert.deepEqual(ids(state), [2, 1]);
});

test("finishing an old removal does not clear a newer pending one", () => {
  let state = ready(item(2), item(1));
  state = savedReducer(state, { type: "removeRequested", item: item(1) });
  state = savedReducer(state, { type: "removeFinished", id: 99 });
  assert.equal(state.pending?.id, 1);
});

test("if deleting fails, the work is shown again", () => {
  let state = ready(item(2), item(1));
  state = savedReducer(state, { type: "removeRequested", item: item(1) });
  state = savedReducer(state, { type: "removeFailed", item: item(1) });
  assert.deepEqual(ids(state), [2, 1]);
  assert.equal(state.pending, null);
});

test("a failed old removal restores it without touching the newer pending one", () => {
  let state = ready(item(3), item(2), item(1));
  state = savedReducer(state, { type: "removeRequested", item: item(1) });
  state = savedReducer(state, { type: "removeRequested", item: item(2) });
  state = savedReducer(state, { type: "removeFailed", item: item(1) });
  assert.deepEqual(ids(state), [3, 1]);
  assert.equal(state.pending?.id, 2);
});

test("a reload keeps the pending work hidden", () => {
  let state = ready(item(2), item(1));
  state = savedReducer(state, { type: "removeRequested", item: item(1) });
  state = savedReducer(state, { type: "loaded", items: [item(2), item(1)] });
  assert.deepEqual(ids(state), [2]);
});

test("once a removal is being finished there is no Undo, and a reload cannot bring the work back", () => {
  let state = ready(item(2), item(1));
  state = savedReducer(state, { type: "removeRequested", item: item(1) });
  state = savedReducer(state, { type: "removeCommitting" });
  assert.equal(state.pending, null);
  state = savedReducer(state, { type: "undone" }); // a late Undo tap does nothing
  assert.deepEqual(ids(state), [2]);
  state = savedReducer(state, { type: "loaded", items: [item(2), item(1)] }); // the row is still stored
  assert.deepEqual(ids(state), [2]);
  state = savedReducer(state, { type: "removeFinished", id: 1 });
  assert.deepEqual(state.committing, []);
});

test("a failed finish brings the work back and clears the committing mark", () => {
  let state = ready(item(2), item(1));
  state = savedReducer(state, { type: "removeRequested", item: item(1) });
  state = savedReducer(state, { type: "removeCommitting" });
  state = savedReducer(state, { type: "removeFailed", item: item(1) });
  assert.deepEqual(ids(state), [2, 1]);
  assert.deepEqual(state.committing, []);
});

test("removing a second work while the first is being finished keeps only the second undoable", () => {
  let state = ready(item(3), item(2), item(1));
  state = savedReducer(state, { type: "removeRequested", item: item(1) });
  state = savedReducer(state, { type: "removeCommitting" });
  state = savedReducer(state, { type: "removeRequested", item: item(2) });
  state = savedReducer(state, { type: "undone" });
  assert.deepEqual(ids(state), [3, 2]);
});
