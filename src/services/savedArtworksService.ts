// src/services/savedArtworksService.ts
// The rules for saving and removing artworks. It does not know about SQLite or the file
// system: both are given to it (see the two types below), so tests can use simple fakes.
//
// Every job that changes the database or the picture files runs inside one mutex, one
// after the other. That is what keeps rows and files in step (reliability, C3).

import type { ArtworkDetail, SavedArtwork } from "../types/artwork";
import type { Mutex } from "../utils/mutex";

export type SavedArtworksRepository = {
  list(): SavedArtwork[];
  get(id: number): SavedArtwork | null;
  insert(item: SavedArtwork): boolean; // false = this artwork is already saved
  remove(id: number): boolean;
};

export type ImageStore = {
  download(url: string, tempName: string): Promise<void>;
  promote(tempName: string, finalName: string): void; // rename: complete download -> final name
  remove(name: string): void; // no error if the file does not exist
  list(): string[]; // every file name in the folder
  uri(name: string): string;
};

export type SaveResult =
  | { status: "saved"; item: SavedArtwork }
  | { status: "alreadySaved" }
  | { status: "failed"; reason: "download" | "database" };

export type SavedArtworksService = {
  list(): SavedArtwork[];
  get(id: number): SavedArtwork | null;
  imageUri(item: SavedArtwork): string | null;
  save(detail: ArtworkDetail): Promise<SaveResult>;
  // Really deletes the row and the picture. Used when the Undo time is over.
  remove(id: number): Promise<{ ok: true } | { ok: false }>;
  // Deletes picture files that no saved artwork uses (left over from a crash or a failure).
  cleanUp(): Promise<void>;
};

type Dependencies = {
  repository: SavedArtworksRepository;
  images: ImageStore;
  mutex: Mutex;
  now?: () => number;
};

export function createSavedArtworksService({
  repository,
  images,
  mutex,
  now = Date.now,
}: Dependencies): SavedArtworksService {
  const finalName = (id: number) => `${id}.jpg`;
  let tempCounter = 0;

  return {
    list: () => repository.list(),
    get: (id) => repository.get(id),

    imageUri(item) {
      return item.imageFile ? images.uri(item.imageFile) : null;
    },

    save(detail) {
      return mutex.run(async (): Promise<SaveResult> => {
        if (repository.get(detail.id)) return { status: "alreadySaved" };

        let imageFile: string | null = null;
        if (detail.imageUrl) {
          const tempName = `${detail.id}-${++tempCounter}.tmp`;
          try {
            await images.download(detail.imageUrl, tempName);
          } catch {
            safely(() => images.remove(tempName)); // never leave a half picture behind
            return { status: "failed", reason: "download" };
          }
          try {
            images.promote(tempName, finalName(detail.id));
            imageFile = finalName(detail.id);
          } catch {
            safely(() => images.remove(tempName));
            return { status: "failed", reason: "download" };
          }
        }

        const item: SavedArtwork = { ...detail, imageFile, savedAt: now() };
        let inserted: boolean;
        try {
          inserted = repository.insert(item);
        } catch {
          // The row was not written, so the picture we just made belongs to nobody.
          if (imageFile) safely(() => images.remove(imageFile));
          return { status: "failed", reason: "database" };
        }
        // Inside the mutex a row cannot appear after our check, but if the database says
        // "already there", that row owns the picture file, so we must not delete it.
        if (!inserted) return { status: "alreadySaved" };
        return { status: "saved", item };
      });
    },

    remove(id) {
      return mutex.run(() => {
        const existing = repository.get(id);
        if (!existing) return { ok: true as const };
        try {
          repository.remove(id);
        } catch {
          return { ok: false as const }; // the row is still there, so the file stays too
        }
        if (existing.imageFile) {
          const name = existing.imageFile;
          safely(() => images.remove(name)); // a leftover file is cleaned up at the next start
        }
        return { ok: true as const };
      });
    },

    cleanUp() {
      return mutex.run(() => {
        const used = new Set(
          repository
            .list()
            .map((item) => item.imageFile)
            .filter((name): name is string => name !== null)
        );
        for (const name of images.list()) {
          if (!used.has(name)) safely(() => images.remove(name));
        }
      });
    },
  };
}

function safely(action: () => void): void {
  try {
    action();
  } catch {
    // Cleaning up must never create a new problem.
  }
}
