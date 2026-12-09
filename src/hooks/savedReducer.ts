// src/hooks/savedReducer.ts
// The state of the saved list, as plain functions (no React, no database), so it can be
// tested. "pending" is the one work that was removed but can still be brought back with Undo.
// While it is pending it is only hidden: its database row and picture are still there.

import type { SavedArtwork } from "../types/artwork";

export type SavedState = {
  status: "loading" | "ready" | "error";
  items: SavedArtwork[]; // newest first, without the pending one
  pending: SavedArtwork | null;
};

export type SavedAction =
  | { type: "loaded"; items: SavedArtwork[] }
  | { type: "loadFailed" }
  | { type: "saved"; item: SavedArtwork }
  | { type: "removeRequested"; item: SavedArtwork }
  | { type: "undone" }
  | { type: "removeFinished"; id: number } // the row and picture are really gone
  | { type: "removeFailed"; item: SavedArtwork }; // deleting failed: show the work again

export const initialSavedState: SavedState = { status: "loading", items: [], pending: null };

function insertNewestFirst(items: SavedArtwork[], item: SavedArtwork): SavedArtwork[] {
  if (items.some((existing) => existing.id === item.id)) return items; // never show a work twice
  return [...items, item].sort((a, b) => b.savedAt - a.savedAt);
}

export function savedReducer(state: SavedState, action: SavedAction): SavedState {
  switch (action.type) {
    case "loaded": {
      // A work that is waiting for its removal stays hidden.
      const items = action.items.filter((item) => item.id !== state.pending?.id);
      return { ...state, status: "ready", items };
    }
    case "loadFailed":
      return { ...state, status: "error" };
    case "saved":
      return { ...state, items: insertNewestFirst(state.items, action.item) };
    case "removeRequested":
      return {
        ...state,
        items: state.items.filter((item) => item.id !== action.item.id),
        pending: action.item, // a previous pending work was already finished by the caller
      };
    case "undone":
      if (!state.pending) return state;
      return { ...state, items: insertNewestFirst(state.items, state.pending), pending: null };
    case "removeFinished":
      return state.pending?.id === action.id ? { ...state, pending: null } : state;
    case "removeFailed":
      return {
        ...state,
        items: insertNewestFirst(state.items, action.item),
        pending: state.pending?.id === action.item.id ? null : state.pending,
      };
  }
}
