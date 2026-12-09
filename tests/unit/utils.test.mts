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
