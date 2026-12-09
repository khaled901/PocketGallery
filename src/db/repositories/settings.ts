// src/db/repositories/settings.ts
// Reads and writes the key/value settings. No rules here, only storage.

import { eq } from "drizzle-orm";
import type { SettingsRepository } from "../../services/settingsService";
import type { Database } from "../database";
import { appSettings } from "../schema";

export function createSettingsRepository(db: Database): SettingsRepository {
  return {
    getAll() {
      return Object.fromEntries(db.select().from(appSettings).all().map((row) => [row.key, row.value]));
    },
    set(key, value) {
      db.insert(appSettings)
        .values({ key, value })
        .onConflictDoUpdate({ target: appSettings.key, set: { value } })
        .run();
    },
    remove(key) {
      db.delete(appSettings).where(eq(appSettings.key, key)).run();
    },
  };
}
