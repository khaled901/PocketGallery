// src/hooks/useArtworkDetail.ts
// The "view model" of the detail screen: loads one artwork by its id and keeps the state
// (loading, success or error). An outdated request is cancelled when the screen closes
// or when the user taps "Try again".
// If the artwork is saved on the phone, its local copy is used and NO request is sent,
// so saved artworks open without a network (C3). The copy is taken once, when the screen
// opens, so removing it later does not make the screen jump to a loading state.

import { useEffect, useState } from "react";
import { getArtwork, MuseumApiError } from "../api/museum";
import type { ArtworkDetail, DetailErrorKind, SavedArtwork } from "../types/artwork";

type DetailState =
  | { status: "loading" }
  | { status: "success"; artwork: ArtworkDetail }
  | { status: "error"; error: DetailErrorKind };

export function useArtworkDetail(id: number, savedCopy: SavedArtwork | null) {
  const [state, setState] = useState<DetailState>(
    savedCopy ? { status: "success", artwork: savedCopy } : { status: "loading" }
  );
  const [attempt, setAttempt] = useState(0); // grows when the user taps "Try again"

  useEffect(() => {
    if (savedCopy) return; // local data: nothing to fetch
    const controller = new AbortController();
    getArtwork(id, { signal: controller.signal })
      .then((artwork) => setState({ status: "success", artwork }))
      .catch((error: unknown) => {
        if (controller.signal.aborted) return; // the screen closed or a newer attempt started
        const kind = error instanceof MuseumApiError && error.kind !== "cancelled" ? error.kind : "unexpected";
        setState({ status: "error", error: kind });
      });
    return () => controller.abort();
    // savedCopy is read once at mount (see the top of this file), so it is not a dependency.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id, attempt]);

  function retry() {
    setState({ status: "loading" });
    setAttempt(attempt + 1);
  }

  return { state, retry };
}
