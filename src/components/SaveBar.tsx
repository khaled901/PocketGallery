// src/components/SaveBar.tsx
// The bar on the detail screen with the one main action: save, or remove from saved.
// It shows clear feedback: "Saving..." while working, and "Saved on this phone" afterwards.

import { useEffect, useMemo, useRef } from "react";
import { AccessibilityInfo, StyleSheet, Text, View } from "react-native";
import { spacing, typography, type Palette } from "../theme/theme";
import { useColors } from "../theme/useColors";
import { AccessibleButton } from "./AccessibleButton";

type Props = {
  saved: boolean;
  saving: boolean;
  onSave: () => void;
  onRemove: () => void;
};

export function SaveBar({ saved, saving, onSave, onRemove }: Props) {
  const colors = useColors();
  const styles = useMemo(() => createStyles(colors), [colors]);

  // VoiceOver does not read a change by itself, so say when saving worked.
  const wasSaved = useRef(saved);
  useEffect(() => {
    if (saved && !wasSaved.current) AccessibilityInfo.announceForAccessibility("Saved on this phone");
    wasSaved.current = saved;
  }, [saved]);

  return (
    <View style={styles.bar}>
      {saved ? (
        <>
          <Text style={styles.status} accessibilityLiveRegion="polite">
            Saved on this phone. It opens without internet.
          </Text>
          <AccessibleButton label="Remove from saved" variant="secondary" onPress={onRemove} />
        </>
      ) : (
        <AccessibleButton
          label={saving ? "Saving..." : "Save to my gallery"}
          onPress={onSave}
          busy={saving}
          accessibilityHint="Keeps the artwork and its picture on this phone"
        />
      )}
    </View>
  );
}

const createStyles = (colors: Palette) =>
  StyleSheet.create({
    bar: { gap: spacing.sm },
    status: { fontSize: typography.body, fontWeight: "bold", color: colors.accent },
  });
