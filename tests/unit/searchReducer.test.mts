// Deterministic tests for the search state rules (decision D8, requirement C8).
// Run with: npm test
import assert from "node:assert/strict";
import test from "node:test";
import { hasMore, initialSearchState, searchReducer } from "../../src/hooks/searchReducer.ts";

const art = (id: number) => ({ id, title: "T" + id, creator: null, imageUrl: null, aspectRatio: null });
const page = (ids: number[], total: number, count = ids.length) => ({ items: ids.map(art), total, count });

function successState() {
  let state = searchReducer(initialSearchState, { type: "searchStarted", requestId: 1, query: "cat" });
  state = searchReducer(state, { type: "searchSucceeded", requestId: 1, page: page([1, 2], 5) });
  return state;
}

test("a search goes from loading to success", () => {
  const loading = searchReducer(initialSearchState, { type: "searchStarted", requestId: 1, query: "cat" });
  assert.equal(loading.status, "loading");
  const done = searchReducer(loading, { type: "searchSucceeded", requestId: 1, page: page([1, 2], 5) });
  assert.equal(done.status, "success");
  assert.equal(done.skip, 2);
  assert.ok(hasMore(done));
});

test("no results gives the empty state", () => {
  let state = searchReducer(initialSearchState, { type: "searchStarted", requestId: 1, query: "zzz" });
  state = searchReducer(state, { type: "searchSucceeded", requestId: 1, page: page([], 0) });
  assert.equal(state.status, "empty");
});

test("a failed search gives the error state with the reason", () => {
  let state = searchReducer(initialSearchState, { type: "searchStarted", requestId: 1, query: "x" });
  state = searchReducer(state, { type: "searchFailed", requestId: 1, error: "timeout" });
  assert.equal(state.status, "error");
  assert.equal(state.error, "timeout");
});

test("an old search answer cannot replace a newer search", () => {
  let state = searchReducer(successState(), { type: "searchStarted", requestId: 2, query: "dog" });
  state = searchReducer(state, { type: "searchSucceeded", requestId: 1, page: page([9], 1) });
  assert.equal(state.status, "loading");
  assert.equal(state.items.length, 0);
  assert.equal(state.query, "dog");
});

test("an old search failure is ignored", () => {
  let state = searchReducer(successState(), { type: "searchStarted", requestId: 2, query: "dog" });
  state = searchReducer(state, { type: "searchFailed", requestId: 1, error: "network" });
  assert.equal(state.status, "loading");
});

test("load more adds new artworks, skips duplicates and counts the records the museum sent", () => {
  let state = searchReducer(successState(), { type: "moreStarted", requestId: 3 });
  assert.ok(state.loadingMore);
  state = searchReducer(state, { type: "moreSucceeded", requestId: 3, page: page([2, 3, 4], 5) });
  assert.deepEqual(state.items.map((item) => item.id), [1, 2, 3, 4]);
  assert.equal(state.skip, 5);
  assert.equal(hasMore(state), false);
  assert.equal(state.loadingMore, false);
});

test("an old load-more answer is ignored after a new search", () => {
  let state = searchReducer(successState(), { type: "moreStarted", requestId: 3 });
  state = searchReducer(state, { type: "searchStarted", requestId: 4, query: "new" });
  state = searchReducer(state, { type: "moreSucceeded", requestId: 3, page: page([7], 5) });
  assert.equal(state.items.length, 0);
});

test("a failed load more keeps the results and allows a retry", () => {
  let state = searchReducer(successState(), { type: "moreStarted", requestId: 3 });
  state = searchReducer(state, { type: "moreFailed", requestId: 3, error: "network" });
  assert.equal(state.items.length, 2);
  assert.equal(state.loadMoreError, "network");
  assert.equal(state.loadingMore, false);
  assert.ok(hasMore(state));
});

test("an empty page stops the Load more button", () => {
  let state = searchReducer(successState(), { type: "moreStarted", requestId: 3 });
  state = searchReducer(state, { type: "moreSucceeded", requestId: 3, page: page([], 5) });
  assert.equal(hasMore(state), false);
});

test("load more is ignored when there is no successful search", () => {
  assert.equal(searchReducer(initialSearchState, { type: "moreStarted", requestId: 1 }).loadingMore, false);
});

test("a newer search replaces a running one: the older answer is ignored and the newer one is shown (A2a)", () => {
  let state = searchReducer(initialSearchState, { type: "searchStarted", requestId: 1, query: "cat" });
  state = searchReducer(state, { type: "searchStarted", requestId: 2, query: "horse" });
  state = searchReducer(state, { type: "searchSucceeded", requestId: 1, page: page([1, 2], 2) });
  assert.equal(state.status, "loading");
  assert.equal(state.query, "horse");
  state = searchReducer(state, { type: "searchSucceeded", requestId: 2, page: page([7], 1) });
  assert.equal(state.status, "success");
  assert.equal(state.query, "horse");
});
