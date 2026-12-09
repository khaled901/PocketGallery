// src/hooks/searchReducer.ts
// The state of the search, and the only places where it can change.
// It has no React code, so it is easy to test. Every request gets a requestId.
// An answer with an old requestId is ignored, so a slow old answer can never
// replace the results of a newer search (C8, stale responses).

import type { Artwork, SearchErrorKind } from "../types/artwork";

export type SearchState = {
  status: "idle" | "loading" | "success" | "empty" | "error";
  query: string; // the last submitted search
  items: Artwork[];
  total: number;
  skip: number; // how many records the museum has sent so far (start of the next page)
  requestId: number; // the newest request. Answers from other requests are ignored
  error: SearchErrorKind | null; // why the first page failed
  loadingMore: boolean;
  loadMoreError: SearchErrorKind | null; // why the next page failed
};

export const initialSearchState: SearchState = {
  status: "idle",
  query: "",
  items: [],
  total: 0,
  skip: 0,
  requestId: 0,
  error: null,
  loadingMore: false,
  loadMoreError: null,
};

type Page = { items: Artwork[]; total: number; count: number };

export type SearchAction =
  | { type: "searchStarted"; requestId: number; query: string }
  | { type: "searchSucceeded"; requestId: number; page: Page }
  | { type: "searchFailed"; requestId: number; error: SearchErrorKind }
  | { type: "moreStarted"; requestId: number }
  | { type: "moreSucceeded"; requestId: number; page: Page }
  | { type: "moreFailed"; requestId: number; error: SearchErrorKind };

export function searchReducer(state: SearchState, action: SearchAction): SearchState {
  switch (action.type) {
    case "searchStarted":
      // A new search throws away the old results, so old and new are never mixed.
      return {
        ...initialSearchState,
        status: "loading",
        query: action.query,
        requestId: action.requestId,
      };

    case "searchSucceeded":
      if (action.requestId !== state.requestId) return state; // stale answer
      return {
        ...state,
        status: action.page.items.length === 0 ? "empty" : "success",
        items: action.page.items,
        total: action.page.total,
        skip: action.page.count,
        error: null,
      };

    case "searchFailed":
      if (action.requestId !== state.requestId) return state;
      return { ...state, status: "error", error: action.error };

    case "moreStarted":
      if (state.status !== "success") return state;
      return { ...state, requestId: action.requestId, loadingMore: true, loadMoreError: null };

    case "moreSucceeded": {
      if (action.requestId !== state.requestId) return state;
      // The same artwork must not appear twice (for example if the collection changed).
      const known = new Set(state.items.map((item) => item.id));
      const fresh = action.page.items.filter((item) => !known.has(item.id));
      return {
        ...state,
        items: [...state.items, ...fresh],
        // An empty page means there is nothing more, so we stop offering "Load more".
        total: action.page.count === 0 ? state.skip : action.page.total,
        skip: state.skip + action.page.count,
        loadingMore: false,
      };
    }

    case "moreFailed":
      if (action.requestId !== state.requestId) return state;
      return { ...state, loadingMore: false, loadMoreError: action.error };

    default:
      return state;
  }
}

// True when the museum has more results than we have loaded.
export function hasMore(state: SearchState): boolean {
  return state.status === "success" && state.skip < state.total;
}
