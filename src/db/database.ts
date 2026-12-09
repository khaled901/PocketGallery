// src/db/database.ts
// Opens the SQLite file on the phone, brings it up to date with the migrations, and gives
// back a Drizzle database. This is the only file that opens the database.

import { drizzle } from "drizzle-orm/expo-sqlite";
import { openDatabaseSync } from "expo-sqlite";
import { runMigrations } from "./migrations";

export const DATABASE_NAME = "pocketgallery.db";

function createDatabase() {
  const sqlite = openDatabaseSync(DATABASE_NAME);
  try {
    runMigrations({
      exec: (sql) => sqlite.execSync(sql),
      getUserVersion: () => sqlite.getFirstSync<{ user_version: number }>("PRAGMA user_version")?.user_version ?? 0,
    });
  } catch (error) {
    sqlite.closeSync(); // a later retry opens it again
    throw error;
  }
  return drizzle(sqlite);
}

export type Database = ReturnType<typeof createDatabase>;

let database: Database | null = null;

// Opens the database the first time, then returns the same one. Throws if it cannot be opened.
export function openDatabase(): Database {
  if (!database) database = createDatabase();
  return database;
}
