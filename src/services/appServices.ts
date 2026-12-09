// src/services/appServices.ts
// Puts the real database, the real file store and the services together, once.

import { openDatabase } from "../db/database";
import { createSavedArtworksRepository } from "../db/repositories/savedArtworks";
import { createSettingsRepository } from "../db/repositories/settings";
import { createMutex } from "../utils/mutex";
import { createImageStore } from "./imageStore";
import { createSavedArtworksService, type SavedArtworksService } from "./savedArtworksService";
import { createSettingsService, type SettingsService } from "./settingsService";

let savedService: SavedArtworksService | null = null;
let settingsService: SettingsService | null = null;

// Both throw if the database cannot be opened. The caller shows a message and may try again.
export function getSavedArtworksService(): SavedArtworksService {
  if (!savedService) {
    savedService = createSavedArtworksService({
      repository: createSavedArtworksRepository(openDatabase()),
      images: createImageStore(),
      mutex: createMutex(),
    });
  }
  return savedService;
}

export function getSettingsService(): SettingsService {
  if (!settingsService) settingsService = createSettingsService(createSettingsRepository(openDatabase()));
  return settingsService;
}
