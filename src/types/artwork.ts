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
