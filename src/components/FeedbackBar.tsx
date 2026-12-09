// src/components/FeedbackBar.tsx
// The Undo bar (decision D6) and error messages for save and remove.
// It looks and behaves the same on the Saved screen and the detail screen.
//  - After a removal it shows "removed" with an Undo button. It stays 10 seconds.
//    If a screen reader is on, it does not go away by itself: the user taps Undo or Dismiss.
//  - The text is announced when it appears. Buttons are words, at least 48 dp high.

import { useEffect, useMemo } from "react";
import { AccessibilityInfo, StyleSheet, Text, View } from "react-native";
import { UNDO_SECONDS, useSavedArtworks } from "../context/SavedArtworksProvider";
import { radius, spacing, typography, type Palette } from "../theme/theme";
import { useColors } from "../theme/useColors";
import { AccessibleButton } from "./AccessibleButton";

export function FeedbackBar() {
  const colors = useColors();
  const styles = useMemo(() => createStyles(colors), [colors]);
  const { state, notice, screenReaderOn, undo, finishPending, clearNotice } = useSavedArtworks();
  const pending = state.pending;

  const message = pending ? `“${pending.title}” removed from saved.` : (notice?.text ?? null);

  useEffect(() => {
    if (message) AccessibilityInfo.announceForAccessibility(message);
  }, [message]);

  if (!message) return null;

  return (
    <View style={[styles.bar, !pending && styles.errorBar]} accessibilityLiveRegion="polite">
      <Text style={styles.text}>{message}</Text>
      {pending ? (
        <View style={styles.buttons}>
          <AccessibleButton label="Undo" onPress={undo} accessibilityHint="Puts the artwork back in your saved list" />
          {screenReaderOn ? (
            <AccessibleButton label="Dismiss" variant="secondary" onPress={finishPending} />
          ) : (
            <Text style={styles.small}>This message goes away in {UNDO_SECONDS} seconds.</Text>
          )}
        </View>
      ) : (
        <AccessibleButton label="OK" variant="secondary" onPress={clearNotice} />
      )}
    </View>
  );
}

const createStyles = (colors: Palette) =>
  StyleSheet.create({
    bar: {
      backgroundColor: "#2B2F2C", // 13.59:1 with white text (design/DESIGN_NOTES.md)
      borderRadius: radius.lg,
      padding: spacing.md,
      gap: spacing.md,
    },
    errorBar: { borderColor: colors.error, borderWidth: 2 },
    text: { fontSize: typography.body, color: "#FFFFFF" },
    buttons: { gap: spacing.sm },
    small: { fontSize: typography.small, color: "#FFFFFF" },
  });
