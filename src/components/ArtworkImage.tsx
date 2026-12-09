// src/components/ArtworkImage.tsx
// Shows one artwork picture in a box. The whole picture is visible (resizeMode "contain"),
// so it is never cropped or stretched. Handles the cases: loading, missing picture,
// and a picture that fails to load.

import { useState, useMemo } from "react";
import { ActivityIndicator, DimensionValue, Image, StyleSheet, Text, View } from "react-native";
import { radius, spacing, typography, type Palette } from "../theme/theme";
import { useColors } from "../theme/useColors";
import { AccessibleButton } from "./AccessibleButton";

type Props = {
  uri: string | null;
  label: string; // what the screen reader says, built from the artwork's title and artist
  height?: DimensionValue; // a number in dp, or "100%" to fill the space
  retryable?: boolean; // show a "try again" button when the picture fails (default yes)
  dark?: boolean; // for the dark Comfort View background
  held?: boolean; // Data Saver: do not load the picture now (the parent offers a Load button)
};

export function ArtworkImage({ uri, label, height = 240, retryable = true, dark = false, held = false }: Props) {
  const colors = useColors();
  const styles = useMemo(() => createStyles(colors), [colors]);
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0); // changing it makes the picture load again

  const boxColor = dark ? "transparent" : colors.imagePlaceholder;
  const textColor = dark ? colors.onAccent : colors.textMuted;
  // A message box grows with the text, so it uses a minimum height when the height is a number.
  const messageSize = typeof height === "number" ? { minHeight: height } : { height };

  if (held) {
    return (
      <View style={[styles.box, styles.message, messageSize, { backgroundColor: boxColor }]}>
        <Text style={[styles.messageText, { color: textColor }]} accessibilityLabel={`${label}. Picture not loaded, Data Saver is on.`}>
          Picture not loaded. Data Saver is on.
        </Text>
      </View>
    );
  }

  if (!uri) {
    return (
      <View style={[styles.box, styles.message, messageSize, { backgroundColor: boxColor }]}>
        <Text style={[styles.messageText, { color: textColor }]} accessibilityLabel={`${label}. No picture available.`}>
          No picture available
        </Text>
      </View>
    );
  }

  if (failed) {
    return (
      <View style={[styles.box, styles.message, messageSize, { backgroundColor: boxColor }]}>
        <Text style={[styles.messageText, { color: textColor }]}>
          {retryable
            ? "The picture could not be loaded."
            : "The picture could not be loaded. Open the artwork to try again."}
        </Text>
        {retryable ? (
          <AccessibleButton
            label="Try loading picture again"
            variant="secondary"
            onPress={() => {
              setFailed(false);
              setLoading(true);
              setAttempt(attempt + 1);
            }}
          />
        ) : null}
      </View>
    );
  }

  return (
    <View style={[styles.box, { height, backgroundColor: boxColor }]}>
      <Image
        key={attempt}
        source={{ uri }}
        style={styles.image}
        resizeMode="contain"
        accessibilityLabel={label}
        onLoadEnd={() => setLoading(false)}
        onError={() => setFailed(true)}
      />
      {loading ? <ActivityIndicator style={StyleSheet.absoluteFill} color={dark ? colors.onAccent : colors.accent} /> : null}
    </View>
  );
}

const createStyles = (colors: Palette) =>
  StyleSheet.create({
    box: {
      width: "100%",
      borderRadius: radius.sm,
      overflow: "hidden",
    },
    image: { width: "100%", height: "100%" },
    message: {
      alignItems: "center",
      justifyContent: "center",
      padding: spacing.sm,
      gap: spacing.sm,
    },
    messageText: { fontSize: typography.small, textAlign: "center" },
  });
