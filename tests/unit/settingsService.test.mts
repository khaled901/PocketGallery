// Deterministic tests for the settings and last-search rules, with a fake repository.
import assert from "node:assert/strict";
import test from "node:test";
import { createSettingsService, type SettingsRepository } from "../../src/services/settingsService.ts";

function fakeRepository(initial: Record<string, string> = {}, failWrites = false) {
  const data = { ...initial };
  const repository: SettingsRepository = {
    getAll: () => ({ ...data }),
    set(key, value) {
      if (failWrites) throw new Error("disk full");
      data[key] = value;
    },
    remove(key) {
      if (failWrites) throw new Error("disk full");
      delete data[key];
    },
  };
  return { repository, data };
}

test("a new install has both settings off and no last search", () => {
  const { repository } = fakeRepository();
  assert.deepEqual(createSettingsService(repository).load(), {
    settings: { highContrast: false, dataSaver: false },
    lastQuery: null,
  });
});

test("settings are stored and come back after a restart", () => {
  const { repository } = fakeRepository();
  const first = createSettingsService(repository);
  first.setHighContrast(true);
  first.setDataSaver(true);
  const afterRestart = createSettingsService(repository).load(); // a new service, the same storage
  assert.deepEqual(afterRestart.settings, { highContrast: true, dataSaver: true });
  first.setHighContrast(false);
  assert.equal(createSettingsService(repository).load().settings.highContrast, false);
  assert.equal(createSettingsService(repository).load().settings.dataSaver, true);
});

test("a damaged stored value means off", () => {
  const { repository } = fakeRepository({ high_contrast: "yes", data_saver: "" });
  assert.deepEqual(createSettingsService(repository).load().settings, { highContrast: false, dataSaver: false });
});

test("the last search is stored trimmed and comes back", () => {
  const { repository } = fakeRepository();
  const service = createSettingsService(repository);
  service.saveLastQuery("  cat  ");
  assert.equal(createSettingsService(repository).load().lastQuery, "cat");
});

test("a newer search replaces the older one, an empty one clears it", () => {
  const { repository, data } = fakeRepository();
  const service = createSettingsService(repository);
  service.saveLastQuery("cat");
  service.saveLastQuery("horse");
  assert.equal(service.load().lastQuery, "horse");
  service.saveLastQuery("   ");
  assert.equal(service.load().lastQuery, null);
  assert.equal("last_query" in data, false);
});

test("a blank stored search is ignored", () => {
  const { repository } = fakeRepository({ last_query: "   " });
  assert.equal(createSettingsService(repository).load().lastQuery, null);
});

test("a failed write throws, so the screen can say so", () => {
  const { repository } = fakeRepository({}, true);
  assert.throws(() => createSettingsService(repository).setDataSaver(true));
});
