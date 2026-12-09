// src/db/schema.ts
// The tables, described for Drizzle. The SQL in migrations.ts must match this file
// (a test in tests/unit/migrations.test.mts checks that they agree).

import { integer, real, sqliteTable, text } from "drizzle-orm/sqlite-core";

export const savedArtworks = sqliteTable("saved_artworks", {
  id: integer("id").primaryKey(), // the museum's artwork id: the same work cannot be saved twice
  title: text("title").notNull(),
  creator: text("creator"),
  date: text("date"),
  type: text("type"),
  technique: text("technique"),
  culture: text("culture"),
  department: text("department"),
  measurements: text("measurements"),
  location: text("location"),
  creditLine: text("credit_line"),
  caption: text("caption"),
  description: text("description"),
  museumUrl: text("museum_url"),
  remoteImageUrl: text("remote_image_url"),
  imageFile: text("image_file"), // file name inside the images folder, not a full path
  aspectRatio: real("aspect_ratio"),
  savedAt: integer("saved_at").notNull(),
});

// Settings and the last search, one row each (key and value as text). Added in migration 2.
export const appSettings = sqliteTable("app_settings", {
  key: text("key").primaryKey(),
  value: text("value").notNull(),
});
