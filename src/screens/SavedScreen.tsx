// src/screens/SavedScreen.tsx
// The Saved screen: works kept on this phone. They open without internet, because the
// facts are in the database and the pictures are files on the phone.
// It only shows things and reacts to taps. The rules live in SavedArtworksProvider.

import { useMemo } from "react";
import { FlatList, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { AccessibleButton } from "../components/AccessibleButton";
import { ArtworkCard } from "../components/ArtworkCard";
import { EmptyState } from "../components/EmptyState";
import { ErrorState } from "../components/ErrorState";
import { FeedbackBar } from "../components/FeedbackBar";
import { LoadingState } from "../components/LoadingState";
import { useSavedArtworks } from "../context/SavedArtworksProvider";
import { spacing, typography, type Palette } from "../theme/theme";
import { useColors } from "../theme/useColors";
import type { Artwork } from "../types/artwork";
import { countLabel } from "../utils/text";

type Props = {
  onOpenArtwork: (artwork: Artwork) => void;
};

export default function SavedScreen({ onOpenArtwork }: Props) {
  const colors = useColors();
  const styles = useMemo(() => createStyles(colors), [colors]);
  const { state, imageUri, requestRemove, reload } = useSavedArtworks();

  const header = (
    <View style={styles.header}>
      <Text style={styles.title} accessibilityRole="header">
        Saved
      </Text>
      {state.status === "loading" ? <LoadingState message="Opening your saved artworks..." /> : null}
      {state.status === "error" ? (
        <ErrorState
          title="Your saved artworks could not be opened"
          hint="This is not your fault. Nothing was deleted. Try again."
          onRetry={reload}
        />
      ) : null}
      {state.status === "ready" && state.items.length === 0 ? (
        <EmptyState
          title="No saved artworks yet"
          hint="Open an artwork from Search and choose “Save to my gallery”. Saved artworks open without internet."
        />
      ) : null}
      {state.status === "ready" && state.items.length > 0 ? (
        <Text style={styles.count} accessibilityRole="header">
          {countLabel(state.items.length)} saved
        </Text>
      ) : null}
    </View>
  );

  return (
    <SafeAreaView style={styles.screen} edges={["top", "left", "right"]}>
      <FlatList
        data={state.status === "ready" ? state.items : []}
        keyExtractor={(item) => String(item.id)}
        ListHeaderComponent={header}
        contentContainerStyle={styles.content}
        renderItem={({ item }) => (
          <View style={styles.item}>
            {/* The picture comes from a file on the phone, never from the internet. */}
            <ArtworkCard artwork={{ ...item, imageUrl: imageUri(item) }} onPress={onOpenArtwork} />
            <AccessibleButton
              label="Remove"
              variant="secondary"
              onPress={() => requestRemove(item)}
              accessibilityLabel={`Remove ${item.title} from saved`}
            />
          </View>
        )}
      />
      {/* Below the list and always visible; it takes space, so the list never hides behind it. */}
      <View style={styles.feedback}>
        <FeedbackBar />
      </View>
    </SafeAreaView>
  );
}

const createStyles = (colors: Palette) =>
  StyleSheet.create({
    screen: { flex: 1, backgroundColor: colors.background },
    content: { padding: spacing.lg, gap: spacing.lg },
    header: { gap: spacing.md },
    title: { fontSize: typography.title, fontWeight: "bold", color: colors.text },
    count: { fontSize: typography.body, fontWeight: "bold", color: colors.text },
    item: { gap: spacing.sm },
    feedback: { paddingHorizontal: spacing.lg, paddingBottom: spacing.sm },
  });
