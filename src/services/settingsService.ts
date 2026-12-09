// src/services/settingsService.ts
// The rules for settings and the last search. It does not know SQLite (a repository is given
// to it), so tests can use a simple fake.

export type Settings = {
  highContrast: boolean; // decision D7
  dataSaver: boolean; // decision E2
};

export const defaultSettings: Settings = { highContrast: false, dataSaver: false };

export type SettingsRepository = {
  getAll(): Record<string, string>;
  set(key: string, value: string): void;
  remove(key: string): void;
};

export type SettingsService = {
  // Everything needed at start. A missing or strange stored value gives the default.
  load(): { settings: Settings; lastQuery: string | null };
  setHighContrast(value: boolean): void; // throws if it could not be stored
  setDataSaver(value: boolean): void; // throws if it could not be stored
  saveLastQuery(query: string): void;
};

const KEYS = { highContrast: "high_contrast", dataSaver: "data_saver", lastQuery: "last_query" } as const;

// Only "1" means on. Anything else (missing, "0", damaged) means off, the safe default.
const parseFlag = (value: string | undefined) => value === "1";

export function createSettingsService(repository: SettingsRepository): SettingsService {
  return {
    load() {
      const stored = repository.getAll();
      const query = stored[KEYS.lastQuery]?.trim();
      return {
        settings: { highContrast: parseFlag(stored[KEYS.highContrast]), dataSaver: parseFlag(stored[KEYS.dataSaver]) },
        lastQuery: query ? query : null,
      };
    },
    setHighContrast: (value) => repository.set(KEYS.highContrast, value ? "1" : "0"),
    setDataSaver: (value) => repository.set(KEYS.dataSaver, value ? "1" : "0"),
    saveLastQuery(query) {
      const trimmed = query.trim();
      if (trimmed === "") repository.remove(KEYS.lastQuery);
      else repository.set(KEYS.lastQuery, trimmed);
    },
  };
}
