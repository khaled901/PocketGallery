// src/context/SavedArtworksProvider.tsx
// One place that owns the saved list for the whole app (decision D6/D12). Search, Saved and
// Detail all read the same list, so they can never disagree. Screens call the functions
// here and show the state; they never touch the database or the files.

import { createContext, useCallback, useContext, useEffect, useMemo, useReducer, useRef, useState, type ReactNode } from "react";
import { AccessibilityInfo, AppState } from "react-native";
import { getSavedArtworksService } from "../services/appServices";
import type { SaveResult } from "../services/savedArtworksService";
import type { ArtworkDetail, SavedArtwork } from "../types/artwork";
import { initialSavedState, savedReducer, type SavedState } from "../hooks/savedReducer";

export const UNDO_SECONDS = 10;

// Only errors need a message. Success is shown by the Save bar itself.
export type Notice = { kind: "error"; text: string };

type SavedArtworksContextValue = {
  state: SavedState;
  screenReaderOn: boolean;
  notice: Notice | null;
  saving: boolean;
  isSaved: (id: number) => boolean;
  getSaved: (id: number) => SavedArtwork | null; // also finds the one waiting for Undo
  imageUri: (item: SavedArtwork) => string | null;
  save: (detail: ArtworkDetail) => Promise<SaveResult | null>;
  requestRemove: (item: SavedArtwork) => void;
  undo: () => void;
  finishPending: () => void; // finishes the removal now (Dismiss, leaving the screen, background)
  clearNotice: () => void;
  reload: () => void;
};

const SavedArtworksContext = createContext<SavedArtworksContextValue | null>(null);

export function SavedArtworksProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(savedReducer, initialSavedState);
  const [notice, setNotice] = useState<Notice | null>(null);
  const [saving, setSaving] = useState(false);
  const [screenReaderOn, setScreenReaderOn] = useState(false);
  const [attempt, setAttempt] = useState(0);

  const pendingRef = useRef<SavedArtwork | null>(null);
  useEffect(() => {
    pendingRef.current = state.pending; // the latest value, for use inside callbacks
  }, [state.pending]);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const savingRef = useRef(false);

  // Open the database, load the list, and only then clean up unused picture files.
  useEffect(() => {
    let cancelled = false;
    try {
      const service = getSavedArtworksService();
      dispatch({ type: "loaded", items: service.list() });
      service.cleanUp(); // runs after init, and waits for any save in progress (same mutex)
    } catch {
      if (!cancelled) dispatch({ type: "loadFailed" });
    }
    return () => {
      cancelled = true;
    };
  }, [attempt]);

  useEffect(() => {
    AccessibilityInfo.isScreenReaderEnabled().then(setScreenReaderOn);
    const subscription = AccessibilityInfo.addEventListener("screenReaderChanged", setScreenReaderOn);
    return () => subscription.remove();
  }, []);

  const clearTimer = () => {
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = null;
  };

  // Really delete the pending work. If that fails, it comes back in the list with a message.
  const finish = useCallback(async (item: SavedArtwork) => {
    const result = await getSavedArtworksService().remove(item.id);
    if (result.ok) {
      dispatch({ type: "removeFinished", id: item.id });
    } else {
      dispatch({ type: "removeFailed", item });
      setNotice({ kind: "error", text: `“${item.title}” could not be removed and is still saved. Please try again.` });
    }
  }, []);

  const finishPending = useCallback(() => {
    clearTimer();
    const item = pendingRef.current;
    if (!item) return;
    pendingRef.current = null; // a second call (timer and background together) finds nothing to do
    dispatch({ type: "removeCommitting" }); // from here on there is no Undo, and a reload cannot bring it back
    finish(item);
  }, [finish]);

  // The 10 second timer runs only when no screen reader is active.
  useEffect(() => {
    clearTimer();
    if (state.pending && !screenReaderOn) {
      timerRef.current = setTimeout(finishPending, UNDO_SECONDS * 1000);
    }
    return clearTimer;
  }, [state.pending, screenReaderOn, finishPending]);

  // Going to the background finishes the removal.
  useEffect(() => {
    const subscription = AppState.addEventListener("change", (next) => {
      if (next !== "active") finishPending();
    });
    return () => subscription.remove();
  }, [finishPending]);

  const undo = useCallback(() => {
    clearTimer();
    dispatch({ type: "undone" });
  }, []);

  const requestRemove = useCallback(
    (item: SavedArtwork) => {
      const previous = pendingRef.current;
      if (previous && previous.id !== item.id) {
        dispatch({ type: "removeCommitting" });
        finish(previous); // only the latest can be undone
      }
      setNotice(null);
      dispatch({ type: "removeRequested", item });
    },
    [finish]
  );

  const save = useCallback(
    async (detail: ArtworkDetail): Promise<SaveResult | null> => {
      if (savingRef.current) return null; // a second tap while saving does nothing
      const waiting = pendingRef.current;
      if (waiting && waiting.id === detail.id) {
        undo(); // it is still stored, so saving it again just brings it back
        return { status: "saved", item: waiting };
      }
      savingRef.current = true;
      setSaving(true);
      setNotice(null);
      try {
        const result = await getSavedArtworksService().save(detail);
        if (result.status === "saved") {
          dispatch({ type: "saved", item: result.item });
        } else if (result.status === "alreadySaved") {
          dispatch({ type: "loaded", items: getSavedArtworksService().list() });
        } else if (result.reason === "download") {
          setNotice({ kind: "error", text: "The picture could not be downloaded, so nothing was saved. Check your connection and try again." });
        } else {
          setNotice({ kind: "error", text: "Could not save on this phone. Nothing was saved. Please try again." });
        }
        return result;
      } catch {
        setNotice({ kind: "error", text: "Could not save on this phone. Nothing was saved. Please try again." });
        return null;
      } finally {
        savingRef.current = false;
        setSaving(false);
      }
    },
    [undo]
  );

  const value = useMemo<SavedArtworksContextValue>(
    () => ({
      state,
      screenReaderOn,
      notice,
      saving,
      isSaved: (id) => state.items.some((item) => item.id === id),
      getSaved: (id) =>
        state.items.find((item) => item.id === id) ?? (state.pending?.id === id ? state.pending : null),
      imageUri: (item) => getSavedArtworksService().imageUri(item),
      save,
      requestRemove,
      undo,
      finishPending,
      clearNotice: () => setNotice(null),
      reload: () => setAttempt((n) => n + 1),
    }),
    [state, screenReaderOn, notice, saving, save, requestRemove, undo, finishPending]
  );

  return <SavedArtworksContext.Provider value={value}>{children}</SavedArtworksContext.Provider>;
}

export function useSavedArtworks(): SavedArtworksContextValue {
  const value = useContext(SavedArtworksContext);
  if (!value) throw new Error("useSavedArtworks must be used inside SavedArtworksProvider");
  return value;
}
