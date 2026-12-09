// src/types/artwork.ts
// The shape of an artwork inside our app. Screens use this, never the raw API JSON.

export type Artwork = {
  id: number;
  title: string;
  creator: string | null;
  imageUrl: string | null;
  // Width divided by height. Null when the museum gives no usable image size.
  aspectRatio: number | null;
};

// What the user can be told when a request fails. Cancelled requests are never shown.
export type SearchErrorKind = "network" | "timeout" | "server" | "unexpected";

// Everything the detail screen can show. Facts the museum does not have are null
// and are left out of the screen (decision D5).
export type ArtworkDetail = Artwork & {
  date: string | null; // for example "1788" or "664-30 BCE"
  type: string | null; // for example "Painting"
  technique: string | null; // materials and method
  culture: string | null;
  department: string | null;
  measurements: string | null;
  location: string | null; // the gallery in the museum, empty for many works
  creditLine: string | null;
  caption: string | null; // the museum's ready-made caption (called "tombstone" in the API)
  description: string | null; // longer text about the work
  museumUrl: string | null; // the artwork's page on clevelandart.org
};

// The detail screen has one more reason for failure: the artwork does not exist.
export type DetailErrorKind = SearchErrorKind | "notFound";

// A work saved on the phone. It has everything the detail screen needs, so it can open
// without a network. imageFile is the name of the stored picture file (not a full path).
export type SavedArtwork = ArtworkDetail & {
  imageFile: string | null;
  savedAt: number; // milliseconds since 1970
};
