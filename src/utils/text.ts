// src/utils/text.ts
// Small helper functions with no React code: text in, result out.

import type { Artwork, SearchErrorKind } from "../types/artwork";

// Removes extra spaces so "  cat   " and "cat" are the same search.
export function normalizeQuery(text: string): string {
  return text.trim().replace(/\s+/g, " ");
}

// What a screen reader says for an artwork. It uses only data the museum gave us,
// and does not describe what the picture looks like (decision D10).
export function describeArtwork(artwork: Pick<Artwork, "title" | "creator">): string {
  return artwork.creator ? `${artwork.title}, by ${artwork.creator}` : artwork.title;
}

// "1 artwork" or "84 artworks"
export function countLabel(total: number): string {
  return total === 1 ? "1 artwork" : `${total} artworks`;
}

// Plain-language messages for failed requests. Never shows technical text (C4, D9).
export function errorMessage(kind: SearchErrorKind): { title: string; hint: string } {
  switch (kind) {
    case "network":
      return {
        title: "No connection to the museum",
        hint: "Check your internet connection and try again.",
      };
    case "timeout":
      return {
        title: "The museum is taking too long to answer",
        hint: "Your connection may be slow. Try again.",
      };
    case "server":
      return {
        title: "The museum could not answer right now",
        hint: "This is not your fault. Try again in a moment.",
      };
    default:
      return {
        title: "Something went wrong",
        hint: "This is not your fault. Try again.",
      };
  }
}
