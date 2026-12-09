// src/db/repositories/savedArtworks.ts
// All reading and writing of saved artworks. Screens and hooks never write SQL.
// Drizzle's sync functions (as in the lecture) run straight away, so no await is needed.

import { desc, eq } from "drizzle-orm";
import type { SavedArtworksRepository } from "../../services/savedArtworksService";
import type { Database } from "../database";
import { rowToSaved, savedToRow } from "../mappers";
import { savedArtworks } from "../schema";

export function createSavedArtworksRepository(db: Database): SavedArtworksRepository {
  return {
    list() {
      return db.select().from(savedArtworks).orderBy(desc(savedArtworks.savedAt)).all().map(rowToSaved);
    },

    get(id) {
      const row = db.select().from(savedArtworks).where(eq(savedArtworks.id, id)).get();
      return row ? rowToSaved(row) : null;
    },

    // Returns false when this artwork was already saved (nothing is changed then).
    insert(item) {
      const result = db.insert(savedArtworks).values(savedToRow(item)).onConflictDoNothing().run();
      return result.changes > 0;
    },

    remove(id) {
      return db.delete(savedArtworks).where(eq(savedArtworks.id, id)).run().changes > 0;
    },
  };
}
