// Checks the colour pairs of both themes by calculation (WCAG contrast ratio).
// This is a calculation, not a check on a real screen.
import assert from "node:assert/strict";
import test from "node:test";
import { highContrastColors, paletteFor, standardColors, type Palette } from "../../src/theme/theme.ts";
import { contrastRatio } from "../../src/utils/contrast.ts";

const textPairs = (c: Palette): [string, string, string][] => [
  ["text on background", c.text, c.background],
  ["text on card", c.text, c.surface],
  ["muted text on background", c.textMuted, c.background],
  ["muted text on card", c.textMuted, c.surface],
  ["muted text on placeholder", c.textMuted, c.imagePlaceholder],
  ["onAccent on accent", c.onAccent, c.accent],
  ["accent on background", c.accent, c.background],
  ["accent on card", c.accent, c.surface],
  ["accent on placeholder", c.accent, c.imagePlaceholder],
  ["error on background", c.error, c.background],
  ["error on card", c.error, c.surface],
];

test("the contrast formula matches known values", () => {
  assert.ok(Math.abs(contrastRatio("#000000", "#FFFFFF") - 21) < 0.01);
  assert.ok(Math.abs(contrastRatio("#FFFFFF", "#FFFFFF") - 1) < 0.01);
});

test("the standard theme text pairs are at least 4.5:1 and borders 3:1", () => {
  for (const [name, a, b] of textPairs(standardColors)) {
    assert.ok(contrastRatio(a, b) >= 4.5, `${name}: ${contrastRatio(a, b).toFixed(2)}`);
  }
  assert.ok(contrastRatio(standardColors.border, standardColors.background) >= 3);
  assert.ok(contrastRatio(standardColors.border, standardColors.surface) >= 3);
});

test("High Contrast: every text pair and border is at least 7:1", () => {
  for (const [name, a, b] of textPairs(highContrastColors)) {
    assert.ok(contrastRatio(a, b) >= 7, `${name}: ${contrastRatio(a, b).toFixed(2)}`);
  }
  assert.ok(contrastRatio(highContrastColors.border, highContrastColors.background) >= 7);
  assert.ok(contrastRatio(highContrastColors.border, highContrastColors.surface) >= 7);
});

test("the setting chooses the palette", () => {
  assert.equal(paletteFor(true), highContrastColors);
  assert.equal(paletteFor(false), standardColors);
});
