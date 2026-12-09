// src/hooks/useFinishRemovalOnLeave.ts
// When the user leaves a screen, a removal that is waiting for Undo is finished
// (design/DESIGN_NOTES.md, Undo bar rule 2).

import { useFocusEffect } from "expo-router";
import { useCallback } from "react";
import { useSavedArtworks } from "../context/SavedArtworksProvider";

export function useFinishRemovalOnLeave() {
  const { finishPending } = useSavedArtworks();
  useFocusEffect(
    useCallback(() => {
      return () => finishPending();
    }, [finishPending])
  );
}
