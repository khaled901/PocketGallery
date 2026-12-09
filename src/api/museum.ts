// src/api/museum.ts
// The only file that talks to the Cleveland Museum of Art Open Access API.
// Screens never see the raw JSON: they only get the Artwork shape (src/types/artwork.ts).
//
// Careful API use (C8): a page size is always sent, only the fields we need are asked,
// the web-size picture is used (not the heavy print size), old requests can be
// cancelled with an AbortSignal, and a slow request ends with a timeout error.

import type { Artwork, SearchErrorKind } from "../types/artwork";

const BASE = "https://openaccess-api.clevelandart.org/api/artworks/";

export const PAGE_SIZE = 20; // decision D4
export const REQUEST_TIMEOUT_MS = 15000;

// What went wrong, in a form the app can turn into a plain message.
// "cancelled" means we stopped the request on purpose, so nothing is shown.
export class MuseumApiError extends Error {
  kind: SearchErrorKind | "cancelled";
  constructor(kind: SearchErrorKind | "cancelled") {
    super(kind);
    this.name = "MuseumApiError";
    this.kind = kind;
  }
}

// The raw fields we read from the API (only what we ask for with &fields=...).
type ApiImage = { url?: string | null; width?: string | number | null; height?: string | number | null };
type ApiArtwork = {
  id: number;
  title?: string | null;
  creators?: { description?: string | null }[] | null; // often an empty list
  images?: { web?: ApiImage | null } | null;
};
type ApiSearchResponse = { info: { total: number }; data: ApiArtwork[] };

// The API sends width and height as text, so we turn them into numbers safely.
function toAspectRatio(image?: ApiImage | null): number | null {
  if (!image) return null;
  const width = Number(image.width);
  const height = Number(image.height);
  if (!Number.isFinite(width) || !Number.isFinite(height) || width <= 0 || height <= 0) {
    return null;
  }
  return width / height;
}

function toArtwork(raw: ApiArtwork): Artwork {
  const web = raw.images?.web; // web size (about 900 px)
  const creator = raw.creators?.[0]?.description?.trim();
  return {
    id: raw.id,
    title: raw.title?.trim() || "Untitled",
    creator: creator ? creator : null,
    imageUrl: web?.url ? web.url : null,
    aspectRatio: toAspectRatio(web),
  };
}

function isSearchResponse(json: unknown): json is ApiSearchResponse {
  const candidate = json as ApiSearchResponse | null;
  return (
    !!candidate &&
    Array.isArray(candidate.data) &&
    typeof candidate.info?.total === "number"
  );
}

type SearchOptions = {
  signal?: AbortSignal; // lets the caller cancel an outdated search
  timeoutMs?: number;
};

// Search for artworks. Example: searchArtworks("cat", 0, 20)
// Returns { total, count, items }. "count" is how many records the museum sent for this
// page (the next page starts at skip + count).
export async function searchArtworks(
  query: string,
  skip: number,
  limit: number = PAGE_SIZE,
  { signal, timeoutMs = REQUEST_TIMEOUT_MS }: SearchOptions = {}
) {
  if (signal?.aborted) throw new MuseumApiError("cancelled");

  const url =
    BASE +
    "?q=" +
    encodeURIComponent(query) +
    "&has_image=1&cc0=1" + // only works with a picture, and free to use (CC0)
    "&skip=" +
    skip +
    "&limit=" +
    limit + // always send limit
    "&fields=id,title,creators,images";

  // One controller for both reasons to stop: the caller cancels, or the time runs out.
  const controller = new AbortController();
  let timedOut = false;
  const stop = () => controller.abort();
  signal?.addEventListener("abort", stop);
  const timer = setTimeout(() => {
    timedOut = true;
    controller.abort();
  }, timeoutMs);

  try {
    const response = await fetch(url, { signal: controller.signal });
    if (!response.ok) throw new MuseumApiError("server");

    const json: unknown = await response.json();
    if (!isSearchResponse(json)) throw new MuseumApiError("unexpected");

    return {
      total: json.info.total,
      count: json.data.length,
      items: json.data.map(toArtwork),
    };
  } catch (error) {
    if (error instanceof MuseumApiError) throw error;
    if (controller.signal.aborted) {
      throw new MuseumApiError(timedOut ? "timeout" : "cancelled");
    }
    if (error instanceof SyntaxError) throw new MuseumApiError("unexpected"); // answer was not JSON
    throw new MuseumApiError("network"); // no connection, DNS failure, and so on
  } finally {
    clearTimeout(timer);
    signal?.removeEventListener("abort", stop);
  }
}
