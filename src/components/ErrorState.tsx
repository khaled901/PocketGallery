// src/components/ErrorState.tsx
// Shown when something failed. It says what went wrong in plain words,
// says it is not the user's fault, and always offers a way to try again (D9).
// It never shows technical error text.

import { StyleSheet, Text, View } from "react-native";
import { colors, radius, spacing, typography } from "../theme/theme";
import { AccessibleButton } from "./AccessibleButton";

type Props = {
  title: string;
  hint: string;
  onRetry: () => void;
  retryLabel?: string;
};

export function ErrorState({ title, hint, onRetry, retryLabel = "Try again" }: Props) {
  return (
    <View style={styles.container}>
      <View accessible accessibilityRole="alert" accessibilityLiveRegion="assertive" style={styles.texts}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.hint}>{hint}</Text>
      </View>
      <AccessibleButton label={retryLabel} onPress={onRetry} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: spacing.lg,
    padding: spacing.lg,
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 2,
    borderColor: colors.error,
  },
  texts: { gap: spacing.sm },
  title: { fontSize: typography.heading, fontWeight: "bold", color: colors.text },
  hint: { fontSize: typography.body, color: colors.textMuted },
});
