// src/utils/text.ts
// Small helper functions with no React code: text in, result out.

import type { Artwork, ArtworkDetail, DetailErrorKind } from "../types/artwork";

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
export function errorMessage(kind: DetailErrorKind): { title: string; hint: string } {
  switch (kind) {
    case "notFound":
      return {
        title: "This artwork could not be found",
        hint: "The museum may have removed it. Go back and choose another artwork.",
      };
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

export type Fact = { label: string; value: string };

// The facts shown on the detail screen, in order of importance (decision D5).
// A fact the museum does not have is left out, never shown as empty or "unknown".
export function buildFacts(detail: ArtworkDetail): Fact[] {
  const candidates: [string, string | null][] = [
    ["Date", detail.date],
    ["Type", detail.type],
    ["Materials", detail.technique],
    ["Culture", detail.culture],
    ["Size", detail.measurements],
    ["Department", detail.department],
    ["Gallery", detail.location],
    ["Credit", detail.creditLine],
  ];
  return candidates.flatMap(([label, value]) => (value ? [{ label, value }] : []));
}
