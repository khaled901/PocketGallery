// src/components/AccessibleButton.tsx
// A big button that always shows a word (never only an icon).
// At least 48 dp high and wide, grows with the system font size, and tells
// the screen reader its role and state.

import { useMemo } from "react";
import { ActivityIndicator, Pressable, StyleSheet, Text } from "react-native";
import { radius, spacing, touchTarget, typography, type Palette } from "../theme/theme";
import { useColors } from "../theme/useColors";

type Props = {
  label: string;
  onPress: () => void;
  variant?: "primary" | "secondary"; // primary: filled green. secondary: outlined
  disabled?: boolean;
  busy?: boolean; // shows a spinner and ignores taps, for example while loading
  accessibilityHint?: string;
  onDark?: boolean; // on the dark Comfort View: a white edge, so the button stays visible
  accessibilityLabel?: string; // when a screen reader needs more than the visible word
};

export function AccessibleButton({
  label,
  onPress,
  variant = "primary",
  disabled = false,
  busy = false,
  accessibilityHint,
  accessibilityLabel,
  onDark = false,
}: Props) {
  const colors = useColors();
  const styles = useMemo(() => createStyles(colors), [colors]);
  const primary = variant === "primary";
  const inactive = disabled || busy;
  const textColor = primary ? colors.onAccent : colors.accent;

  return (
    <Pressable
      onPress={inactive ? undefined : onPress}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel ?? label}
      accessibilityHint={accessibilityHint}
      accessibilityState={{ disabled: inactive, busy }}
      style={({ pressed }) => [
        styles.base,
        primary ? styles.primary : styles.secondary,
        pressed && !inactive && styles.pressed,
        disabled && styles.disabled,
        onDark && styles.onDark,
      ]}
    >
      {busy ? <ActivityIndicator color={textColor} style={styles.spinner} /> : null}
      <Text style={[styles.text, { color: textColor }]}>{label}</Text>
    </Pressable>
  );
}

const createStyles = (colors: Palette) =>
  StyleSheet.create({
    base: {
      minHeight: touchTarget, // grows when the text is larger
      minWidth: touchTarget,
      paddingVertical: spacing.md,
      paddingHorizontal: spacing.lg,
      borderRadius: radius.md,
      borderWidth: 2,
      borderColor: colors.accent,
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "center",
    },
    primary: { backgroundColor: colors.accent },
    secondary: { backgroundColor: colors.background },
    onDark: { borderColor: "#FFFFFF" },
    pressed: { opacity: 0.75 }, // feedback: the button reacts to a tap
    disabled: { opacity: 0.5 },
    spinner: { marginRight: spacing.sm },
    text: { fontSize: typography.body + 2, fontWeight: "bold", textAlign: "center", flexShrink: 1 },
  });
