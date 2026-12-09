// src/components/SaveBar.tsx
// The bar on the detail screen with the one main action: save, or remove from saved.
// It shows clear feedback: "Saving..." while working, and "Saved on this phone" afterwards.

import { StyleSheet, Text, View } from "react-native";
import { colors, spacing, typography } from "../theme/theme";
import { AccessibleButton } from "./AccessibleButton";

type Props = {
  saved: boolean;
  saving: boolean;
  onSave: () => void;
  onRemove: () => void;
};

export function SaveBar({ saved, saving, onSave, onRemove }: Props) {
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

const styles = StyleSheet.create({
  bar: { gap: spacing.sm },
  status: { fontSize: typography.body, fontWeight: "bold", color: colors.accent },
});
