// src/db/migrations.ts
// Numbered database changes. SQLite keeps the number of the last change that was applied
// in "PRAGMA user_version". When the app starts, every change with a higher number is
// applied, each inside one transaction (all of it or nothing).
//
// Rules for adding a change:
//  - Add a new item at the end with the next number. Never edit an old item.
//  - A change may only ADD things (tables, columns). It must never drop or delete user data.
//  - Update src/db/schema.ts in the same commit.

export type Migration = { version: number; statements: string[] };

export const MIGRATIONS: Migration[] = [
  {
    version: 1,
    statements: [
      `CREATE TABLE IF NOT EXISTS saved_artworks (
        id INTEGER PRIMARY KEY NOT NULL,
        title TEXT NOT NULL,
        creator TEXT,
        date TEXT,
        type TEXT,
        technique TEXT,
        culture TEXT,
        department TEXT,
        measurements TEXT,
        location TEXT,
        credit_line TEXT,
        caption TEXT,
        description TEXT,
        museum_url TEXT,
        remote_image_url TEXT,
        image_file TEXT,
        aspect_ratio REAL,
        saved_at INTEGER NOT NULL
      )`,
    ],
  },
  {
    // Phase 6: settings and the last search. Adds a table only; saved artworks are not touched.
    version: 2,
    statements: [
      `CREATE TABLE IF NOT EXISTS app_settings (
        key TEXT PRIMARY KEY NOT NULL,
        value TEXT NOT NULL
      )`,
    ],
  },
];

// The smallest thing the runner needs from a database. expo-sqlite is wrapped to match it
// in database.ts, and the tests use Node's built-in SQLite.
export type MigrationDb = {
  exec(sql: string): void;
  getUserVersion(): number;
};

export function latestVersion(migrations: Migration[] = MIGRATIONS): number {
  return migrations.length === 0 ? 0 : migrations[migrations.length - 1].version;
}

export function runMigrations(db: MigrationDb, migrations: Migration[] = MIGRATIONS): void {
  // The list itself must be 1, 2, 3, ... in order.
  migrations.forEach((migration, index) => {
    if (migration.version !== index + 1) {
      throw new Error("Migrations must be numbered 1, 2, 3 in order.");
    }
  });

  const current = db.getUserVersion();
  if (current > latestVersion(migrations)) {
    // The database was made by a newer version of the app. We do not touch it.
    throw new Error("The database is newer than this version of the app.");
  }

  for (const migration of migrations) {
    if (migration.version <= current) continue;
    db.exec("BEGIN");
    try {
      for (const statement of migration.statements) db.exec(statement);
      db.exec(`PRAGMA user_version = ${migration.version}`);
      db.exec("COMMIT");
    } catch (error) {
      try {
        db.exec("ROLLBACK");
      } catch {
        // nothing more can be done
      }
      throw error;
    }
  }
}
