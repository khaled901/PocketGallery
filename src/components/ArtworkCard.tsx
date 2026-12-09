// src/components/ArtworkCard.tsx
// One search result: picture, title, artist. Every result looks the same (repetition).
// When the museum names no artist the card says "Artist unknown" (as in the approved sketch).
// The detail screen instead leaves missing facts out.

import { StyleSheet, Text, View } from "react-native";
import type { Artwork } from "../types/artwork";
import { colors, radius, spacing, typography } from "../theme/theme";
import { describeArtwork } from "../utils/text";
import { ArtworkImage } from "./ArtworkImage";

type Props = { artwork: Artwork };

export function ArtworkCard({ artwork }: Props) {
  const description = describeArtwork(artwork);

  return (
    // The card is not one grouped element, so buttons inside it (for example
    // "Try loading picture again") stay reachable for the screen reader.
    <View style={styles.card}>
      <ArtworkImage uri={artwork.imageUrl} label={`Picture of the artwork: ${description}`} />
      <Text style={styles.title}>{artwork.title}</Text>
      {/* Search cards always show an artist line, like the approved sketch. */}
      <Text style={styles.creator}>{artwork.creator ?? "Artist unknown"}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderWidth: 1.5,
    borderRadius: radius.lg,
    padding: spacing.md,
    gap: spacing.xs,
  },
  title: { fontSize: typography.heading, fontWeight: "bold", color: colors.text, marginTop: spacing.sm },
  creator: { fontSize: typography.body, color: colors.textMuted },
});
