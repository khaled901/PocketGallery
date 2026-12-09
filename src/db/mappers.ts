// src/db/mappers.ts
// Turns a database row into the app's SavedArtwork and back. No database code here.

import type { SavedArtwork } from "../types/artwork";
import type { savedArtworks } from "./schema";

export type SavedArtworkRow = typeof savedArtworks.$inferSelect;

export function rowToSaved(row: SavedArtworkRow): SavedArtwork {
  return {
    id: row.id,
    title: row.title,
    creator: row.creator,
    imageUrl: row.remoteImageUrl,
    aspectRatio: row.aspectRatio,
    date: row.date,
    type: row.type,
    technique: row.technique,
    culture: row.culture,
    department: row.department,
    measurements: row.measurements,
    location: row.location,
    creditLine: row.creditLine,
    caption: row.caption,
    description: row.description,
    museumUrl: row.museumUrl,
    imageFile: row.imageFile,
    savedAt: row.savedAt,
  };
}

export function savedToRow(item: SavedArtwork): SavedArtworkRow {
  return {
    id: item.id,
    title: item.title,
    creator: item.creator,
    date: item.date,
    type: item.type,
    technique: item.technique,
    culture: item.culture,
    department: item.department,
    measurements: item.measurements,
    location: item.location,
    creditLine: item.creditLine,
    caption: item.caption,
    description: item.description,
    museumUrl: item.museumUrl,
    remoteImageUrl: item.imageUrl,
    imageFile: item.imageFile,
    aspectRatio: item.aspectRatio,
    savedAt: item.savedAt,
  };
}
