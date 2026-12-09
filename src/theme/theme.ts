// src/theme/theme.ts
// One place for colours, spacing, text sizes and touch target size (decision D7).
// All numbers are dp (density-independent units). Text sizes scale with the
// phone's font size setting, so layouts must grow and never use fixed text heights.
// Contrast ratios are listed in design/DESIGN_NOTES.md (calculated, not yet checked on a phone).

export type Palette = {
  background: string;
  surface: string;
  text: string;
  textMuted: string;
  accent: string;
  onAccent: string;
  border: string;
  imagePlaceholder: string;
  error: string;
};

// The normal look.
export const standardColors: Palette = {
  background: "#FAF7F0", // warm off-white
  surface: "#FFFFFF", // cards
  text: "#1F2421",
  textMuted: "#5A5F5B",
  accent: "#1F5C45", // deep green
  onAccent: "#FFFFFF", // text on the green
  border: "#8A8576",
  imagePlaceholder: "#E4DFD2",
  error: "#B3261E", // calculated 6.1:1 on the background
};

// High Contrast (decision D7): black on white, strong borders. Every text pair is 7:1 or
// more (WCAG AAA), and borders are 7:1 or more. Checked by tests/unit/theme.test.mts.
export const highContrastColors: Palette = {
  background: "#FFFFFF",
  surface: "#FFFFFF",
  text: "#000000",
  textMuted: "#2B2B2B",
  accent: "#00461F",
  onAccent: "#FFFFFF",
  border: "#000000",
  imagePlaceholder: "#E8E8E8",
  error: "#8A0000",
};

export function paletteFor(highContrast: boolean): Palette {
  return highContrast ? highContrastColors : standardColors;
}

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16, // page margin
  xl: 24,
};

export const radius = {
  sm: 6,
  md: 10,
  lg: 12,
};

export const typography = {
  title: 28,
  heading: 19,
  body: 16,
  small: 14,
};

// Smallest size of anything the user taps (decision D10).
export const touchTarget = 48;
