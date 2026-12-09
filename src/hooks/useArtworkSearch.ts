// src/hooks/useArtworkSearch.ts
// The "view model" of the Search screen: it keeps the search state and the rules.
// The screen only shows the state and calls search(), loadMore() and retry().

import { useCallback, useEffect, useReducer, useRef } from "react";
import { MuseumApiError, PAGE_SIZE, searchArtworks } from "../api/museum";
import type { SearchErrorKind } from "../types/artwork";
import { normalizeQuery } from "../utils/text";
import { hasMore, initialSearchState, searchReducer } from "./searchReducer";

// Turns any failure into one of the reasons the search screen can explain.
function toSearchError(error: unknown): SearchErrorKind {
  if (error instanceof MuseumApiError && error.kind !== "cancelled" && error.kind !== "notFound") {
    return error.kind;
  }
  return "unexpected";
}

export function useArtworkSearch() {
  const [state, dispatch] = useReducer(searchReducer, initialSearchState);

  const controllerRef = useRef<AbortController | null>(null); // the request in flight
  const requestCounter = useRef(0);
  const moreInFlight = useRef(false); // stops two "Load more" taps from sending two requests
  const searchInFlight = useRef<string | null>(null); // the query being searched now

  // When the screen closes, stop whatever is still loading.
  useEffect(() => {
    return () => controllerRef.current?.abort();
  }, []);

  const runSearch = useCallback(async (query: string) => {
    controllerRef.current?.abort(); // cancel the outdated request
    const controller = new AbortController();
    controllerRef.current = controller;
    const requestId = ++requestCounter.current;
    moreInFlight.current = false;
    searchInFlight.current = query;

    dispatch({ type: "searchStarted", requestId, query });
    try {
      const page = await searchArtworks(query, 0, PAGE_SIZE, { signal: controller.signal });
      dispatch({ type: "searchSucceeded", requestId, page });
    } catch (error) {
      if (error instanceof MuseumApiError && error.kind === "cancelled") return; // on purpose, say nothing
      const kind = toSearchError(error);
      dispatch({ type: "searchFailed", requestId, error: kind });
    } finally {
      if (requestId === requestCounter.current) searchInFlight.current = null;
    }
  }, []);

  // Called by the Search button. Returns false when there is nothing to search for.
  const search = useCallback(
    (text: string): boolean => {
      const query = normalizeQuery(text);
      if (query === "") return false;
      // The same search is already running: do not send it again.
      if (searchInFlight.current === query) return true;
      runSearch(query);
      return true;
    },
    [runSearch]
  );

  // Called by "Try again" after the first page failed.
  const retry = useCallback(() => {
    if (state.query !== "" && searchInFlight.current === null) runSearch(state.query);
  }, [runSearch, state.query]);

  // Called by "Load more artworks", and by "Try again" when the next page failed.
  const loadMore = useCallback(async () => {
    if (!hasMore(state) || moreInFlight.current) return;
    moreInFlight.current = true;

    const controller = new AbortController();
    controllerRef.current = controller;
    const requestId = ++requestCounter.current;

    dispatch({ type: "moreStarted", requestId });
    try {
      const page = await searchArtworks(state.query, state.skip, PAGE_SIZE, { signal: controller.signal });
      dispatch({ type: "moreSucceeded", requestId, page });
    } catch (error) {
      if (error instanceof MuseumApiError && error.kind === "cancelled") return;
      const kind = toSearchError(error);
      dispatch({ type: "moreFailed", requestId, error: kind });
    } finally {
      if (requestId === requestCounter.current) moreInFlight.current = false;
    }
  }, [state]);

  return {
    state,
    canLoadMore: hasMore(state),
    search,
    retry,
    loadMore,
  };
}
