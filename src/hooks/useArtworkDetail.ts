// src/hooks/useArtworkDetail.ts
// The "view model" of the detail screen: loads one artwork by its id and keeps the state
// (loading, success or error). An outdated request is cancelled when the screen closes
// or when the user taps "Try again".

import { useEffect, useState } from "react";
import { getArtwork, MuseumApiError } from "../api/museum";
import type { ArtworkDetail, DetailErrorKind } from "../types/artwork";

type DetailState =
  | { status: "loading" }
  | { status: "success"; artwork: ArtworkDetail }
  | { status: "error"; error: DetailErrorKind };

export function useArtworkDetail(id: number) {
  const [state, setState] = useState<DetailState>({ status: "loading" });
  const [attempt, setAttempt] = useState(0); // grows when the user taps "Try again"

  useEffect(() => {
    const controller = new AbortController();
    getArtwork(id, { signal: controller.signal })
      .then((artwork) => setState({ status: "success", artwork }))
      .catch((error: unknown) => {
        if (controller.signal.aborted) return; // the screen closed or a newer attempt started
        const kind = error instanceof MuseumApiError && error.kind !== "cancelled" ? error.kind : "unexpected";
        setState({ status: "error", error: kind });
      });
    return () => controller.abort();
  }, [id, attempt]);

  function retry() {
    setState({ status: "loading" });
    setAttempt(attempt + 1);
  }

  return { state, retry };
}
