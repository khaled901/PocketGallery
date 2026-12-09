// src/api/museum.ts
// The only file that talks to the Cleveland Museum of Art Open Access API.
// Screens never see the raw JSON: they only get the Artwork shape below.
//
// This is the first, simple version (initial API demonstration). Cancelling old
// requests, timeouts and "load more" are added later, in the search phase.

const BASE = "https://openaccess-api.clevelandart.org/api/artworks/";

// The raw fields we read from the API (only what we ask for with &fields=...).
type ApiImage = { url: string; width: string; height: string };
type ApiArtwork = {
  id: number;
  title: string;
  creators: { description: string }[]; // often an empty list
  images: { web?: ApiImage } | null;
};

// The shape the rest of the app uses.
export type Artwork = {
  id: number;
  title: string;
  creator: string | null;
  imageUrl: string | null;
  // width divided by height. Null when the API gives no usable size.
  aspectRatio: number | null;
};

// The API sends width and height as text, so we turn them into numbers safely.
function toAspectRatio(image?: ApiImage): number | null {
  if (!image) return null;
  const width = Number(image.width);
  const height = Number(image.height);
  if (!Number.isFinite(width) || !Number.isFinite(height) || width <= 0 || height <= 0) {
    return null;
  }
  return width / height;
}

function toArtwork(raw: ApiArtwork): Artwork {
  const web = raw.images?.web; // web size (about 900 px), not the heavy print size
  return {
    id: raw.id,
    title: raw.title,
    creator: raw.creators?.[0]?.description ?? null,
    imageUrl: web?.url ?? null,
    aspectRatio: toAspectRatio(web),
  };
}

// Search for artworks. Example: searchArtworks("cat", 0, 6)
export async function searchArtworks(query: string, skip: number, limit: number) {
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

  const response = await fetch(url);
  if (!response.ok) {
    throw new Error("The museum answered with status " + response.status);
  }
  const json: { info: { total: number }; data: ApiArtwork[] } = await response.json();

  const items: Artwork[] = json.data.map(toArtwork);
  return { total: json.info.total, items };
}
