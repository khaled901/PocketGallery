// src/components/ArtworkCard.tsx
// One search result: picture, title, artist. Every result looks the same (repetition).
// When the museum names no artist the card says "Artist unknown" (as in the approved sketch).
// The detail screen instead leaves missing facts out.
// The whole card is one big button that opens the artwork. For a screen reader it is
// a single stop that reads "Title, by Artist".

import { useMemo } from "react";
import { Pressable, StyleSheet, Text } from "react-native";
import type { Artwork } from "../types/artwork";
import { radius, spacing, typography, type Palette } from "../theme/theme";
import { useColors } from "../theme/useColors";
import { describeArtwork } from "../utils/text";
import { ArtworkImage } from "./ArtworkImage";

type Props = {
  artwork: Artwork;
  onPress: (artwork: Artwork) => void;
  imageHeld?: boolean; // Data Saver: show a grey box instead of loading the picture
};

export function ArtworkCard({ artwork, onPress, imageHeld = false }: Props) {
  const colors = useColors();
  const styles = useMemo(() => createStyles(colors), [colors]);
  const description = describeArtwork(artwork);

  return (
    <Pressable
      onPress={() => onPress(artwork)}
      accessibilityRole="button"
      accessibilityLabel={description}
      accessibilityHint="Opens the artwork details"
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}
    >
      {/* retryable is off: a button inside a button cannot be reached by a screen reader.
          The detail screen offers "Try loading picture again". */}
      <ArtworkImage uri={artwork.imageUrl} label={description} retryable={false} held={imageHeld} />
      <Text style={styles.title}>{artwork.title}</Text>
      <Text style={styles.creator}>{artwork.creator ?? "Artist unknown"}</Text>
    </Pressable>
  );
}

const createStyles = (colors: Palette) =>
  StyleSheet.create({
    card: {
      backgroundColor: colors.surface,
      borderColor: colors.border,
      borderWidth: 1.5,
      borderRadius: radius.lg,
      padding: spacing.md,
      gap: spacing.xs,
    },
    pressed: { opacity: 0.75 }, // feedback: the card reacts to a tap
    title: { fontSize: typography.heading, fontWeight: "bold", color: colors.text, marginTop: spacing.sm },
    creator: { fontSize: typography.body, color: colors.textMuted },
  });
