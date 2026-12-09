// src/components/SettingToggle.tsx
// One setting as a whole-row button: the name, a short explanation, and the state in words
// ("On" or "Off"), not only by colour or position. A screen reader says the name and
// "on" or "off" and treats it as a switch.

import { useMemo } from "react";
import { Pressable, StyleSheet, Switch, Text, View } from "react-native";
import { spacing, touchTarget, typography, radius, type Palette } from "../theme/theme";
import { useColors } from "../theme/useColors";

type Props = {
  label: string;
  description: string;
  value: boolean;
  onChange: (value: boolean) => void;
};

export function SettingToggle({ label, description, value, onChange }: Props) {
  const colors = useColors();
  const styles = useMemo(() => createStyles(colors), [colors]);

  return (
    <Pressable
      onPress={() => onChange(!value)}
      accessibilityRole="switch"
      accessibilityLabel={label}
      accessibilityHint={description}
      accessibilityState={{ checked: value }}
      style={({ pressed }) => [styles.row, pressed && styles.pressed]}
    >
      <View style={styles.texts}>
        <Text style={styles.label}>{label}</Text>
        <Text style={styles.description}>{description}</Text>
        <Text style={styles.state}>{value ? "On" : "Off"}</Text>
      </View>
      {/* The row is the control. The switch only shows the state. */}
      <View pointerEvents="none" accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
        <Switch
          value={value}
          trackColor={{ false: colors.border, true: colors.accent }}
          thumbColor={colors.surface}
          ios_backgroundColor={colors.border}
        />
      </View>
    </Pressable>
  );
}

const createStyles = (colors: Palette) =>
  StyleSheet.create({
    row: {
      minHeight: touchTarget,
      flexDirection: "row",
      alignItems: "center",
      gap: spacing.lg,
      padding: spacing.lg,
      backgroundColor: colors.surface,
      borderColor: colors.border,
      borderWidth: 1.5,
      borderRadius: radius.lg,
    },
    pressed: { opacity: 0.75 },
    texts: { flex: 1, gap: spacing.xs },
    label: { fontSize: typography.heading, fontWeight: "bold", color: colors.text },
    description: { fontSize: typography.body, color: colors.textMuted },
    state: { fontSize: typography.body, fontWeight: "bold", color: colors.accent },
  });
