// src/components/EmptyState.tsx
// Shown when there is nothing to list: before the first search, or when nothing was found.
// It always says what to do next.

import { StyleSheet, Text, View } from "react-native";
import { colors, spacing, typography } from "../theme/theme";
import { AccessibleButton } from "./AccessibleButton";

type Props = {
  title: string;
  hint: string;
  actionLabel?: string; // optional button, for example "Clear and search again"
  onAction?: () => void;
};

export function EmptyState({ title, hint, actionLabel, onAction }: Props) {
  return (
    <View style={styles.container}>
      <View accessible accessibilityLiveRegion="polite" style={styles.texts}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.hint}>{hint}</Text>
      </View>
      {actionLabel && onAction ? <AccessibleButton label={actionLabel} variant="secondary" onPress={onAction} /> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { gap: spacing.lg, padding: spacing.lg },
  texts: { gap: spacing.sm },
  title: { fontSize: typography.heading, fontWeight: "bold", color: colors.text },
  hint: { fontSize: typography.body, color: colors.textMuted },
});
