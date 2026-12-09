// src/api/museum.ts
// The only file that talks to the Cleveland Museum of Art Open Access API.
// Screens never see the raw JSON: they only get the shapes in src/types/artwork.ts.
//
// Careful API use (C8): a page size is always sent, only the fields we need are asked,
// the web-size picture is used (not the heavy print size), old requests can be
// cancelled with an AbortSignal, and a slow request ends with a timeout error.

import type { Artwork, ArtworkDetail, DetailErrorKind } from "../types/artwork";

const BASE = "https://openaccess-api.clevelandart.org/api/artworks/";

export const PAGE_SIZE = 20; // decision D4
export const REQUEST_TIMEOUT_MS = 15000;

// TEMPORARY test aids, only on the branch experiment/infinite-scroll (never merged into main).
// EXPO_PUBLIC_SLOW_MS=5000 waits 5 seconds before every museum request is sent. This makes the
// app's own handling of slow answers, cancelling and the 15 second timeout visible. It does NOT
// simulate a slow connection: no bandwidth limit, no packet loss, and the pictures and the
// Expo bundle are not delayed. With no value set, nothing changes.
const SLOW_MS = Number(process.env.EXPO_PUBLIC_SLOW_MS ?? 0) || 0;

// What went wrong, in a form the app can turn into a plain message.
// "cancelled" means we stopped the request on purpose, so nothing is shown.
export class MuseumApiError extends Error {
  kind: DetailErrorKind | "cancelled";
  constructor(kind: DetailErrorKind | "cancelled") {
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
type ApiArtworkDetail = ApiArtwork & {
  creation_date?: string | null;
  type?: string | null;
  technique?: string | null;
  culture?: string[] | null;
  department?: string | null;
  measurements?: string | null;
  current_location?: string | null;
  creditline?: string | null;
  tombstone?: string | null;
  description?: string | null;
  url?: string | null;
};
type ApiSearchResponse = { info: { total: number }; data: ApiArtwork[] };

// Empty or blank text becomes null, so missing facts are easy to leave out.
function clean(text?: string | null): string | null {
  const trimmed = text?.trim();
  return trimmed ? trimmed : null;
}

// Some descriptions contain simple HTML. We keep only the plain text.
function plainText(text?: string | null): string | null {
  if (!text) return null;
  const withoutTags = text
    .replace(/<\/p>\s*<p[^>]*>/gi, "\n\n")
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<[^>]+>/g, "")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">");
  return clean(withoutTags);
}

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
  return {
    id: raw.id,
    title: clean(raw.title) ?? "Untitled",
    creator: clean(raw.creators?.[0]?.description),
    imageUrl: clean(web?.url),
    aspectRatio: toAspectRatio(web),
  };
}

function toArtworkDetail(raw: ApiArtworkDetail): ArtworkDetail {
  return {
    ...toArtwork(raw),
    date: clean(raw.creation_date),
    type: clean(raw.type),
    technique: clean(raw.technique),
    culture: clean(raw.culture?.filter((part) => clean(part)).join(", ")),
    department: clean(raw.department),
    measurements: clean(raw.measurements),
    location: clean(raw.current_location),
    creditLine: clean(raw.creditline),
    caption: clean(raw.tombstone),
    description: plainText(raw.description),
    museumUrl: clean(raw.url),
  };
}

function isSearchResponse(json: unknown): json is ApiSearchResponse {
  const candidate = json as ApiSearchResponse | null;
  return !!candidate && Array.isArray(candidate.data) && typeof candidate.info?.total === "number";
}

type RequestOptions = {
  signal?: AbortSignal; // lets the caller cancel an outdated request
  timeoutMs?: number;
};

// Sends one request and returns the JSON answer. All failures become a MuseumApiError.
async function getJson(
  url: string,
  { signal, timeoutMs = REQUEST_TIMEOUT_MS }: RequestOptions
): Promise<{ status: number; json: unknown }> {
  if (signal?.aborted) throw new MuseumApiError("cancelled");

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
    if (SLOW_MS > 0) {
      await new Promise<void>((resolve) => {
        const wait = setTimeout(resolve, SLOW_MS);
        controller.signal.addEventListener("abort", () => {
          clearTimeout(wait);
          resolve(); // the fetch below then fails at once, and the normal abort handling runs
        });
      });
    }
    const response = await fetch(url, { signal: controller.signal });
    if (response.status === 404) throw new MuseumApiError("notFound");
    if (!response.ok) throw new MuseumApiError("server");
    return { status: response.status, json: await response.json() };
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

// Search for artworks. Example: searchArtworks("cat", 0, 20)
// Returns { total, count, items }. "count" is how many records the museum sent for this
// page (the next page starts at skip + count).
export async function searchArtworks(
  query: string,
  skip: number,
  limit: number = PAGE_SIZE,
  options: RequestOptions = {}
) {
  console.log("[D4] request skip=" + skip + " limit=" + limit + " t=" + Date.now());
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

  let json: unknown;
  try {
    json = (await getJson(url, options)).json;
  } catch (error) {
    // A search cannot be "not found". If the museum says so, treat it as a server problem.
    if (error instanceof MuseumApiError && error.kind === "notFound") throw new MuseumApiError("server");
    throw error;
  }
  if (!isSearchResponse(json)) throw new MuseumApiError("unexpected");
  return {
    total: json.info.total,
    count: json.data.length,
    items: json.data.map(toArtwork),
  };
}

// The fields the detail screen shows. Asking only for these keeps the answer small.
const DETAIL_FIELDS =
  "id,title,creators,images,creation_date,type,technique,culture,department," +
  "measurements,current_location,creditline,tombstone,description,url";

// Get one artwork by its id. Example: getArtwork(152829)
export async function getArtwork(id: number, options: RequestOptions = {}): Promise<ArtworkDetail> {
  if (!Number.isInteger(id) || id <= 0) throw new MuseumApiError("notFound"); // no request needed
  const { json } = await getJson(BASE + id + "?fields=" + DETAIL_FIELDS, options);
  const data = (json as { data?: ApiArtworkDetail } | null)?.data;
  if (!data || typeof data.id !== "number") throw new MuseumApiError("unexpected");
  return toArtworkDetail(data);
}
