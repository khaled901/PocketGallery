// Deterministic tests for the helper functions. No network, no phone needed.
// Run with: npm test
import assert from "node:assert/strict";
import test from "node:test";
import { countLabel, describeArtwork, errorMessage, normalizeQuery } from "../../src/utils/text.ts";

test("normalizeQuery removes extra spaces", () => {
  assert.equal(normalizeQuery("  cat   dog "), "cat dog");
});

test("normalizeQuery gives an empty text for spaces only", () => {
  assert.equal(normalizeQuery("   "), "");
});

test("describeArtwork uses title and artist when both exist", () => {
  assert.equal(describeArtwork({ title: "Cat and Butterfly", creator: "Min Zhen" }), "Cat and Butterfly, by Min Zhen");
});

test("describeArtwork uses only the title when there is no artist", () => {
  assert.equal(describeArtwork({ title: "Cat", creator: null }), "Cat");
});

test("countLabel uses singular and plural", () => {
  assert.equal(countLabel(1), "1 artwork");
  assert.equal(countLabel(84), "84 artworks");
});

test("error messages are plain language with no technical words", () => {
  for (const kind of ["network", "timeout", "server", "unexpected"] as const) {
    const { title, hint } = errorMessage(kind);
    assert.ok(title.length > 0 && hint.length > 0);
    assert.doesNotMatch(title + " " + hint, /error|exception|status|fetch|json|http/i);
  }
});

// ---- facts for the detail screen ----

import { buildFacts } from "../../src/utils/text.ts";

const emptyDetail = {
  id: 1, title: "T", creator: null, imageUrl: null, aspectRatio: null,
  date: null, type: null, technique: null, culture: null, department: null,
  measurements: null, location: null, creditLine: null, caption: null, description: null, museumUrl: null,
};

test("buildFacts leaves out every fact the museum does not have", () => {
  assert.deepEqual(buildFacts(emptyDetail), []);
});

test("buildFacts keeps the order and only the facts that exist", () => {
  const facts = buildFacts({ ...emptyDetail, location: "107 Egyptian", date: "1788", type: "Painting" });
  assert.deepEqual(facts, [
    { label: "Date", value: "1788" },
    { label: "Type", value: "Painting" },
    { label: "Gallery", value: "107 Egyptian" },
  ]);
});

test("the not-found message is plain language", () => {
  const { title, hint } = errorMessage("notFound");
  assert.doesNotMatch(title + " " + hint, /error|404|status|http/i);
});

test("a bottom bar scrolls with the content only when it fills over a third of the screen", async () => {
  const { shouldScrollWithContent } = await import("../../src/utils/bottomBar.ts");
  assert.equal(shouldScrollWithContent(200, 800), false);
  assert.equal(shouldScrollWithContent(300, 800), true);
  assert.equal(shouldScrollWithContent(100, 0), false);
});
