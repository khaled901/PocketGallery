// src/services/imageStore.ts
// Keeps saved pictures as files in the app's own document folder (modern Expo FileSystem API).
// Only file names are stored in the database, because the folder path can change between
// app updates. A picture is first downloaded to a ".tmp" file and renamed when complete,
// so a half-finished download is never mistaken for a picture.

import { Directory, File, Paths } from "expo-file-system";
import type { ImageStore } from "./savedArtworksService";

function imagesDirectory(): Directory {
  const directory = new Directory(Paths.document, "saved-images");
  directory.create({ intermediates: true, idempotent: true });
  return directory;
}

export function createImageStore(): ImageStore {
  return {
    async download(url, tempName) {
      const target = new File(imagesDirectory(), tempName);
      if (target.exists) target.delete();
      await File.downloadFileAsync(url, target, { idempotent: true });
    },

    promote(tempName, finalName) {
      const directory = imagesDirectory();
      new File(directory, tempName).move(new File(directory, finalName), { overwrite: true });
    },

    remove(name) {
      const file = new File(imagesDirectory(), name);
      if (file.exists) file.delete();
    },

    list() {
      return imagesDirectory()
        .list()
        .filter((entry): entry is File => entry instanceof File)
        .map((file) => file.name);
    },

    uri(name) {
      return new File(imagesDirectory(), name).uri;
    },
  };
}
