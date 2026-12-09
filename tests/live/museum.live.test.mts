// Live checks against the real Cleveland Museum of Art API. They need an internet connection
// and can fail when the museum changes its data or is offline, so they are kept apart from
// the deterministic tests. Run with: npm run test:live
import assert from "node:assert/strict";
import test from "node:test";
import { PAGE_SIZE, searchArtworks } from "../../src/api/museum.ts";

test("live: page 1 and page 2 each have 20 different artworks", async () => {
  const first = await searchArtworks("cat", 0);
  const second = await searchArtworks("cat", PAGE_SIZE);
  assert.equal(first.items.length, 20);
  assert.equal(second.items.length, 20);
  assert.equal(first.total, second.total);
  const ids = new Set([...first.items, ...second.items].map((item) => item.id));
  assert.equal(ids.size, 40);
});

test("live: every result has a title and the web-size picture address", async () => {
  const { items } = await searchArtworks("cat", 0);
  for (const item of items) {
    assert.ok(item.title.length > 0);
    assert.ok(item.imageUrl?.includes("_web."), `not a web-size picture: ${item.imageUrl}`);
    assert.ok(item.aspectRatio && item.aspectRatio > 0);
  }
});

test("live: a search with no matches gives an empty list", async () => {
  const result = await searchArtworks("zzzqqqxxnomatch", 0);
  assert.equal(result.items.length, 0);
  assert.equal(result.total, 0);
});
