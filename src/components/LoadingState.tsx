// src/components/LoadingState.tsx
// Shown while something loads: a spinner and a sentence, so the user knows the app is working.

import { ActivityIndicator, StyleSheet, Text, View } from "react-native";
import { colors, spacing, typography } from "../theme/theme";

type Props = { message: string };

export function LoadingState({ message }: Props) {
  return (
    <View
      style={styles.container}
      accessible
      accessibilityRole="progressbar"
      accessibilityLabel={message}
      accessibilityLiveRegion="polite"
    >
      <ActivityIndicator size="large" color={colors.accent} />
      <Text style={styles.text}>{message}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { alignItems: "center", gap: spacing.md, padding: spacing.xl },
  text: { fontSize: typography.body, color: colors.text, textAlign: "center" },
});
