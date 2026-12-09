// Deterministic tests for src/api/museum.ts. The network is replaced by a fake fetch,
// so these tests need no internet. Run with: npm test
import assert from "node:assert/strict";
import { afterEach, test } from "node:test";
import { MuseumApiError, searchArtworks } from "../../src/api/museum.ts";

const realFetch = globalThis.fetch;
afterEach(() => {
  globalThis.fetch = realFetch;
});

// Replaces fetch for one test.
function fakeFetch(handler: (url: string, init?: { signal?: AbortSignal }) => unknown) {
  globalThis.fetch = handler as unknown as typeof fetch;
}
const answer = (body: unknown, status = 200) => ({ ok: status < 400, status, json: async () => body });

// A fetch that never answers and only stops when it is aborted.
const hangingFetch = (_url: string, init?: { signal?: AbortSignal }) =>
  new Promise((_resolve, reject) => {
    init?.signal?.addEventListener("abort", () => reject(Object.assign(new Error("aborted"), { name: "AbortError" })));
  });

test("a network failure becomes the network error", async () => {
  fakeFetch(async () => {
    throw new TypeError("Network request failed");
  });
  await assert.rejects(searchArtworks("cat", 0), (e: unknown) => e instanceof MuseumApiError && e.kind === "network");
});

test("an HTTP error status becomes the server error", async () => {
  fakeFetch(async () => answer({}, 503));
  await assert.rejects(searchArtworks("cat", 0), (e: unknown) => (e as MuseumApiError).kind === "server");
});

test("an answer in the wrong shape becomes the unexpected error", async () => {
  fakeFetch(async () => answer({ nothing: true }));
  await assert.rejects(searchArtworks("cat", 0), (e: unknown) => (e as MuseumApiError).kind === "unexpected");
});

test("an answer that is not JSON becomes the unexpected error", async () => {
  fakeFetch(async () => ({
    ok: true,
    status: 200,
    json: async () => {
      throw new SyntaxError("bad json");
    },
  }));
  await assert.rejects(searchArtworks("cat", 0), (e: unknown) => (e as MuseumApiError).kind === "unexpected");
});

test("a slow request ends with the timeout error", async () => {
  fakeFetch(hangingFetch);
  await assert.rejects(searchArtworks("cat", 0, 20, { timeoutMs: 30 }), (e: unknown) => (e as MuseumApiError).kind === "timeout");
});

test("a cancelled request ends with the cancelled error", async () => {
  fakeFetch(hangingFetch);
  const controller = new AbortController();
  const request = searchArtworks("cat", 0, 20, { signal: controller.signal });
  setTimeout(() => controller.abort(), 20);
  await assert.rejects(request, (e: unknown) => (e as MuseumApiError).kind === "cancelled");
});

test("an already cancelled request sends nothing", async () => {
  let called = false;
  fakeFetch(async () => {
    called = true;
    return answer({});
  });
  const controller = new AbortController();
  controller.abort();
  await assert.rejects(searchArtworks("cat", 0, 20, { signal: controller.signal }), (e: unknown) => (e as MuseumApiError).kind === "cancelled");
  assert.equal(called, false);
});

test("the request address has the encoded query, page size, offset, filters and fields", async () => {
  let address = "";
  fakeFetch(async (url) => {
    address = url;
    return answer({ info: { total: 0 }, data: [] });
  });
  await searchArtworks("cat & dog", 40);
  assert.ok(address.includes("q=cat%20%26%20dog"));
  assert.ok(address.includes("limit=20"));
  assert.ok(address.includes("skip=40"));
  assert.ok(address.includes("has_image=1"));
  assert.ok(address.includes("cc0=1"));
  assert.ok(address.includes("fields=id,title,creators,images"));
});

test("missing and odd data is cleaned up", async () => {
  fakeFetch(async () =>
    answer({
      info: { total: 3 },
      data: [
        { id: 1, title: "  ", creators: [], images: null },
        { id: 2, title: "Ok", creators: [{ description: "  " }], images: { web: { url: "", width: "x", height: "0" } } },
        { id: 3, title: "Good", creators: [{ description: "Artist (X)" }], images: { web: { url: "https://u/a.jpg", width: "500", height: "1000" } } },
      ],
    })
  );
  const result = await searchArtworks("cat", 0);
  assert.equal(result.count, 3);
  assert.deepEqual(result.items[0], { id: 1, title: "Untitled", creator: null, imageUrl: null, aspectRatio: null });
  assert.equal(result.items[1].creator, null);
  assert.equal(result.items[1].imageUrl, null);
  assert.equal(result.items[1].aspectRatio, null);
  assert.equal(result.items[2].aspectRatio, 0.5);
  assert.equal(result.items[2].creator, "Artist (X)");
});

// ---- getArtwork (detail screen) ----

import { getArtwork } from "../../src/api/museum.ts";

test("getArtwork asks for one artwork by id with only the fields the screen needs", async () => {
  let address = "";
  fakeFetch(async (url) => {
    address = url;
    return answer({ data: { id: 152829, title: "Cat and Butterfly" } });
  });
  const artwork = await getArtwork(152829);
  assert.ok(address.includes("/api/artworks/152829?fields="));
  assert.ok(address.includes("creation_date") && address.includes("images") && address.includes("tombstone"));
  assert.equal(artwork.title, "Cat and Butterfly");
});

test("getArtwork leaves missing facts as null", async () => {
  fakeFetch(async () => answer({ data: { id: 5, title: "Plain", creators: [], images: null, culture: [], current_location: null, creation_date: "  " } }));
  const artwork = await getArtwork(5);
  assert.equal(artwork.creator, null);
  assert.equal(artwork.imageUrl, null);
  assert.equal(artwork.aspectRatio, null);
  assert.equal(artwork.date, null);
  assert.equal(artwork.culture, null);
  assert.equal(artwork.location, null);
  assert.equal(artwork.description, null);
  assert.equal(artwork.museumUrl, null);
});

test("getArtwork fills the facts, joins culture and turns text into numbers for the picture", async () => {
  fakeFetch(async () =>
    answer({
      data: {
        id: 7,
        title: "Cat and Butterfly",
        creators: [{ description: "Min Zhen (Chinese, 1730-after 1788)" }],
        images: { web: { url: "https://u/w.jpg", width: "572", height: "893" } },
        creation_date: "1788",
        type: "Painting",
        technique: "album leaf, ink on paper",
        culture: ["China", "Qing dynasty"],
        department: "Chinese Art",
        measurements: "Sheet: 29 x 18.4 cm",
        current_location: "107 Egyptian",
        creditline: "John L. Severance Fund",
        tombstone: "A caption",
        url: "https://clevelandart.org/art/1985.71.5",
      },
    })
  );
  const artwork = await getArtwork(7);
  assert.equal(artwork.culture, "China, Qing dynasty");
  assert.equal(artwork.location, "107 Egyptian");
  assert.equal(artwork.creditLine, "John L. Severance Fund");
  assert.equal(artwork.caption, "A caption");
  assert.ok(Math.abs((artwork.aspectRatio as number) - 572 / 893) < 1e-9);
});

test("getArtwork keeps only the plain text of a description with HTML", async () => {
  fakeFetch(async () => answer({ data: { id: 8, title: "T", description: "<p>First &amp; best.</p><p>Second<br/>line</p>" } }));
  const artwork = await getArtwork(8);
  assert.equal(artwork.description, "First & best.\n\nSecond\nline");
});

test("getArtwork gives the notFound error for HTTP 404", async () => {
  fakeFetch(async () => answer({ detail: "Artwork not found" }, 404));
  await assert.rejects(getArtwork(99999999), (e: unknown) => (e as MuseumApiError).kind === "notFound");
});

test("getArtwork gives notFound for a bad id without sending a request", async () => {
  let called = false;
  fakeFetch(async () => {
    called = true;
    return answer({});
  });
  await assert.rejects(getArtwork(Number("abc")), (e: unknown) => (e as MuseumApiError).kind === "notFound");
  await assert.rejects(getArtwork(-3), (e: unknown) => (e as MuseumApiError).kind === "notFound");
  assert.equal(called, false);
});

test("getArtwork gives the unexpected error when the answer has no artwork", async () => {
  fakeFetch(async () => answer({ data: null }));
  await assert.rejects(getArtwork(1), (e: unknown) => (e as MuseumApiError).kind === "unexpected");
});

test("getArtwork gives the network, server and timeout errors", async () => {
  fakeFetch(async () => {
    throw new TypeError("Network request failed");
  });
  await assert.rejects(getArtwork(1), (e: unknown) => (e as MuseumApiError).kind === "network");
  fakeFetch(async () => answer({}, 500));
  await assert.rejects(getArtwork(1), (e: unknown) => (e as MuseumApiError).kind === "server");
  fakeFetch(hangingFetch);
  await assert.rejects(getArtwork(1, { timeoutMs: 30 }), (e: unknown) => (e as MuseumApiError).kind === "timeout");
});

test("a search treats HTTP 404 as a server problem, not notFound", async () => {
  fakeFetch(async () => answer({}, 404));
  await assert.rejects(searchArtworks("cat", 0), (e: unknown) => (e as MuseumApiError).kind === "server");
});
