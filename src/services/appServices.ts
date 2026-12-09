// src/services/appServices.ts
// Puts the real database, the real file store and the service together, once.

import { openDatabase } from "../db/database";
import { createSavedArtworksRepository } from "../db/repositories/savedArtworks";
import { createMutex } from "../utils/mutex";
import { createImageStore } from "./imageStore";
import { createSavedArtworksService, type SavedArtworksService } from "./savedArtworksService";

let service: SavedArtworksService | null = null;

// Throws if the database cannot be opened. The caller shows an error and may try again.
export function getSavedArtworksService(): SavedArtworksService {
  if (!service) {
    const database = openDatabase();
    service = createSavedArtworksService({
      repository: createSavedArtworksRepository(database),
      images: createImageStore(),
      mutex: createMutex(),
    });
  }
  return service;
}
