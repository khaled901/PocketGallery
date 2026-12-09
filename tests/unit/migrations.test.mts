// Deterministic tests for the database migrations, using Node's built-in SQLite
// (no extra packages). They also check that schema.ts and the SQL agree.
import assert from "node:assert/strict";
import test from "node:test";
import { DatabaseSync } from "node:sqlite";
import { getTableColumns } from "drizzle-orm";
import { MIGRATIONS, latestVersion, runMigrations, type Migration, type MigrationDb } from "../../src/db/migrations.ts";
import { appSettings, savedArtworks } from "../../src/db/schema.ts";

function wrap(db: DatabaseSync): MigrationDb {
  return {
    exec: (sql) => db.exec(sql),
    getUserVersion: () => (db.prepare("PRAGMA user_version").get() as { user_version: number }).user_version,
  };
}

test("a new database is brought to the latest version", () => {
  const db = new DatabaseSync(":memory:");
  runMigrations(wrap(db));
  assert.equal(wrap(db).getUserVersion(), latestVersion());
});

test("running the migrations twice changes nothing", () => {
  const db = new DatabaseSync(":memory:");
  runMigrations(wrap(db));
  db.prepare("INSERT INTO saved_artworks (id, title, saved_at) VALUES (1, 'Keep me', 5)").run();
  runMigrations(wrap(db));
  assert.equal((db.prepare("SELECT COUNT(*) AS n FROM saved_artworks").get() as { n: number }).n, 1);
});

test("a later migration keeps the user's saved data", () => {
  const db = new DatabaseSync(":memory:");
  runMigrations(wrap(db));
  db.prepare("INSERT INTO saved_artworks (id, title, saved_at) VALUES (7, 'Old work', 5)").run();
  const withNewVersion: Migration[] = [
    ...MIGRATIONS,
    { version: MIGRATIONS.length + 1, statements: ["ALTER TABLE saved_artworks ADD COLUMN note TEXT"] },
  ];
  runMigrations(wrap(db), withNewVersion);
  const row = db.prepare("SELECT title, note FROM saved_artworks WHERE id = 7").get() as { title: string; note: null };
  assert.equal(row.title, "Old work");
  assert.equal(row.note, null);
  assert.equal(wrap(db).getUserVersion(), withNewVersion.length);
});

test("a failing migration is rolled back completely and the version stays", () => {
  const db = new DatabaseSync(":memory:");
  runMigrations(wrap(db));
  const bad: Migration[] = [
    ...MIGRATIONS,
    { version: MIGRATIONS.length + 1, statements: ["CREATE TABLE extra (x INTEGER)", "THIS IS NOT SQL"] },
  ];
  assert.throws(() => runMigrations(wrap(db), bad));
  assert.equal(wrap(db).getUserVersion(), MIGRATIONS.length);
  const tables = db.prepare("SELECT name FROM sqlite_master WHERE name = 'extra'").all();
  assert.equal(tables.length, 0);
});

test("a database from a newer app version is not touched", () => {
  const db = new DatabaseSync(":memory:");
  db.exec("PRAGMA user_version = 99");
  assert.throws(() => runMigrations(wrap(db)), /newer/);
});

test("migration numbers must be 1, 2, 3 in order", () => {
  const db = new DatabaseSync(":memory:");
  assert.throws(() => runMigrations(wrap(db), [{ version: 2, statements: [] }]), /numbered/);
});

for (const [tableName, table] of [
  ["saved_artworks", savedArtworks],
  ["app_settings", appSettings],
] as const) {
  test(`the SQL and schema.ts describe the same table: ${tableName}`, () => {
    const db = new DatabaseSync(":memory:");
    runMigrations(wrap(db));
    const sqlColumns = db.prepare(`PRAGMA table_info(${tableName})`).all() as {
      name: string; notnull: number; pk: number;
    }[];
    const schemaColumns = Object.values(getTableColumns(table));

    assert.deepEqual(
      sqlColumns.map((c) => c.name).sort(),
      schemaColumns.map((c) => c.name).sort()
    );
    for (const column of schemaColumns) {
      const sql = sqlColumns.find((c) => c.name === column.name)!;
      assert.equal(sql.notnull === 1 || sql.pk === 1, column.notNull, `NOT NULL of ${column.name}`);
      assert.equal(sql.pk === 1, column.primary, `primary key of ${column.name}`);
    }
  });
}

test("migration 2 keeps the saved artworks of a version 1 database", () => {
  const db = new DatabaseSync(":memory:");
  runMigrations(wrap(db), MIGRATIONS.slice(0, 1)); // an app that only knew version 1
  db.prepare("INSERT INTO saved_artworks (id, title, saved_at) VALUES (5, 'Saved before the update', 9)").run();
  assert.equal(wrap(db).getUserVersion(), 1);

  runMigrations(wrap(db)); // the update
  assert.equal(wrap(db).getUserVersion(), latestVersion());
  const row = db.prepare("SELECT title, saved_at FROM saved_artworks WHERE id = 5").get() as { title: string; saved_at: number };
  assert.deepEqual({ ...row }, { title: "Saved before the update", saved_at: 9 });
  db.prepare("INSERT INTO app_settings (key, value) VALUES ('high_contrast', '1')").run();
  assert.equal((db.prepare("SELECT COUNT(*) AS n FROM app_settings").get() as { n: number }).n, 1);
});

test("the same artwork cannot be inserted twice", () => {
  const db = new DatabaseSync(":memory:");
  runMigrations(wrap(db));
  db.prepare("INSERT INTO saved_artworks (id, title, saved_at) VALUES (1, 'A', 1)").run();
  assert.throws(() => db.prepare("INSERT INTO saved_artworks (id, title, saved_at) VALUES (1, 'B', 2)").run());
});
