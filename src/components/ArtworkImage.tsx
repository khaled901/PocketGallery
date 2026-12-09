// src/components/ArtworkImage.tsx
// Shows one artwork picture in a box of fixed height. The whole picture is visible
// (resizeMode "contain"), so it is never cropped or stretched.
// Handles the cases: loading, missing picture, and a picture that fails to load.

import { useState } from "react";
import { ActivityIndicator, Image, StyleSheet, Text, View } from "react-native";
import { colors, radius, spacing, typography } from "../theme/theme";
import { AccessibleButton } from "./AccessibleButton";

type Props = {
  uri: string | null;
  label: string; // what the screen reader says, built from the artwork's title and artist
  height?: number;
};

export function ArtworkImage({ uri, label, height = 240 }: Props) {
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0); // changing it makes the picture load again

  if (!uri) {
    return (
      <View style={[styles.box, { minHeight: height }]} accessibilityLabel={`${label}. No picture available.`}>
        <Text style={styles.message}>No picture available</Text>
      </View>
    );
  }

  if (failed) {
    return (
      <View style={[styles.box, { minHeight: height }]}>
        <Text style={styles.message}>The picture could not be loaded.</Text>
        <AccessibleButton
          label="Try loading picture again"
          variant="secondary"
          onPress={() => {
            setFailed(false);
            setLoading(true);
            setAttempt(attempt + 1);
          }}
        />
      </View>
    );
  }

  return (
    <View style={[styles.box, { height }]}>
      <Image
        key={attempt}
        source={{ uri }}
        style={styles.image}
        resizeMode="contain"
        accessibilityLabel={label}
        onLoadEnd={() => setLoading(false)}
        onError={() => setFailed(true)}
      />
      {loading ? <ActivityIndicator style={StyleSheet.absoluteFill} color={colors.accent} /> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    width: "100%",
    backgroundColor: colors.imagePlaceholder,
    borderRadius: radius.sm,
    alignItems: "center",
    justifyContent: "center",
    padding: spacing.sm,
    gap: spacing.sm,
    overflow: "hidden",
  },
  image: { width: "100%", height: "100%" },
  message: { fontSize: typography.small, color: colors.textMuted, textAlign: "center" },
});
