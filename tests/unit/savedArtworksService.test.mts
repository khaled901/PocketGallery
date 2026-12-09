// Deterministic tests for saving and removing, with a fake database and fake picture files.
import assert from "node:assert/strict";
import test from "node:test";
import { createSavedArtworksService, type ImageStore, type SavedArtworksRepository } from "../../src/services/savedArtworksService.ts";
import type { ArtworkDetail, SavedArtwork } from "../../src/types/artwork.ts";
import { createMutex } from "../../src/utils/mutex.ts";

const detail = (id: number, imageUrl: string | null = "https://img/" + id): ArtworkDetail => ({
  id, title: "T" + id, creator: null, imageUrl, aspectRatio: 1, date: null, type: null, technique: null,
  culture: null, department: null, measurements: null, location: null, creditLine: null, caption: null,
  description: null, museumUrl: null,
});

function setup(options: { failDownload?: boolean; failInsert?: boolean; failRemove?: boolean; downloadMs?: number } = {}) {
  const rows = new Map<number, SavedArtwork>();
  const files = new Set<string>();
  const repository: SavedArtworksRepository = {
    list: () => [...rows.values()],
    get: (id) => rows.get(id) ?? null,
    insert(item) {
      if (options.failInsert) throw new Error("disk full");
      if (rows.has(item.id)) return false;
      rows.set(item.id, item);
      return true;
    },
    remove(id) {
      if (options.failRemove) throw new Error("locked");
      return rows.delete(id);
    },
  };
  const images: ImageStore = {
    async download(_url, tempName) {
      files.add(tempName); // a half-written file exists while downloading
      if (options.downloadMs) await new Promise((resolve) => setTimeout(resolve, options.downloadMs));
      if (options.failDownload) throw new Error("offline");
    },
    promote(tempName, finalName) {
      files.delete(tempName);
      files.add(finalName);
    },
    remove: (name) => void files.delete(name),
    list: () => [...files],
    uri: (name) => "file:///images/" + name,
  };
  const service = createSavedArtworksService({ repository, images, mutex: createMutex(), now: () => 1000 });
  return { service, rows, files };
}

test("saving stores the row and the picture", async () => {
  const { service, rows, files } = setup();
  const result = await service.save(detail(1));
  assert.equal(result.status, "saved");
  assert.equal(rows.get(1)?.imageFile, "1.jpg");
  assert.deepEqual([...files], ["1.jpg"]);
  assert.equal(service.imageUri(rows.get(1)!), "file:///images/1.jpg");
});

test("an artwork without a picture is saved without a file", async () => {
  const { service, rows, files } = setup();
  assert.equal((await service.save(detail(2, null))).status, "saved");
  assert.equal(rows.get(2)?.imageFile, null);
  assert.equal(files.size, 0);
});

test("a failed download saves nothing and leaves no temp file", async () => {
  const { service, rows, files } = setup({ failDownload: true });
  assert.deepEqual(await service.save(detail(1)), { status: "failed", reason: "download" });
  assert.equal(rows.size, 0);
  assert.equal(files.size, 0);
});

test("a failed database insert removes the picture that was just made", async () => {
  const { service, files } = setup({ failInsert: true });
  assert.deepEqual(await service.save(detail(1)), { status: "failed", reason: "database" });
  assert.equal(files.size, 0);
});

test("saving the same artwork again does not touch the existing picture", async () => {
  const { service, rows, files } = setup();
  await service.save(detail(1));
  assert.equal((await service.save(detail(1))).status, "alreadySaved");
  assert.equal(rows.size, 1);
  assert.deepEqual([...files], ["1.jpg"]);
});

test("two taps at the same time save once and keep the picture", async () => {
  const { service, rows, files } = setup({ downloadMs: 10 });
  const [a, b] = await Promise.all([service.save(detail(1)), service.save(detail(1))]);
  assert.deepEqual([a.status, b.status].sort(), ["alreadySaved", "saved"]);
  assert.equal(rows.size, 1);
  assert.deepEqual([...files], ["1.jpg"]);
});

test("removing deletes the row and the picture", async () => {
  const { service, rows, files } = setup();
  await service.save(detail(1));
  assert.deepEqual(await service.remove(1), { ok: true });
  assert.equal(rows.size, 0);
  assert.equal(files.size, 0);
});

test("if the database delete fails, the row and the picture stay", async () => {
  const fake = setup({ failRemove: true });
  await fake.service.save(detail(1));
  assert.deepEqual(await fake.service.remove(1), { ok: false });
  assert.equal(fake.rows.size, 1);
  assert.deepEqual([...fake.files], ["1.jpg"]);
});

test("clean-up deletes files with no row, including temp files, and keeps the rest", async () => {
  const { service, files } = setup();
  await service.save(detail(1));
  files.add("9.jpg"); // left over from a crash
  files.add("5-1.tmp"); // an incomplete download
  await service.cleanUp();
  assert.deepEqual([...files], ["1.jpg"]);
});

test("clean-up waits for a download in progress and does not delete its temp file", async () => {
  const { service, files, rows } = setup({ downloadMs: 20 });
  const saving = service.save(detail(1));
  const cleaning = service.cleanUp(); // started while the download runs
  await Promise.all([saving, cleaning]);
  assert.equal(rows.size, 1);
  assert.deepEqual([...files], ["1.jpg"]);
});
