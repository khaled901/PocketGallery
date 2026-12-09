// src/screens/ArtworkDetailScreen.tsx
// The detail screen: a big picture, the facts the museum has, and the source.
// Facts the museum does not have are left out (decision D5). It only shows things
// and reacts to taps. The loading is done by useArtworkDetail.
// The page scrolls as one piece, so nothing is hidden behind a fixed bar at large font sizes.

import { useState, useMemo } from "react";
import { FeedbackBar } from "../components/FeedbackBar";
import { SaveBar } from "../components/SaveBar";
import { useSettings } from "../context/SettingsProvider";
import { useSavedArtworks } from "../context/SavedArtworksProvider";
import { shouldScrollWithContent } from "../utils/bottomBar";
import { AccessibilityInfo, Linking, ScrollView, StyleSheet, Text, useWindowDimensions, View } from "react-native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import { AccessibleButton } from "../components/AccessibleButton";
import { ArtworkImage } from "../components/ArtworkImage";
import { ErrorState } from "../components/ErrorState";
import { LoadingState } from "../components/LoadingState";
import { useArtworkDetail } from "../hooks/useArtworkDetail";
import { spacing, typography, type Palette } from "../theme/theme";
import { useColors } from "../theme/useColors";
import type { ArtworkDetail } from "../types/artwork";
import { buildFacts, describeArtwork, errorMessage } from "../utils/text";

type Props = {
  id: number;
  onBack: () => void;
  onViewFullScreen: (artwork: ArtworkDetail) => void;
};

export default function ArtworkDetailScreen({ id, onBack, onViewFullScreen }: Props) {
  const colors = useColors();
  const styles = useMemo(() => createStyles(colors), [colors]);
  const saved = useSavedArtworks();
  // A saved artwork opens from its local copy (no request). Taken once, when the screen opens.
  const [savedCopy] = useState(() => saved.getSaved(id));
  const { state, retry } = useArtworkDetail(id, savedCopy);
  const [barHeight, setBarHeight] = useState(0);
  // Data Saver: the picture of a work that is not saved waits until the user asks for it.
  // A saved picture is a file on the phone, so it costs no data and always shows.
  const { settings } = useSettings();
  const [pictureRequested, setPictureRequested] = useState(false);
  const pictureIsLocal = !!savedCopy?.imageFile;
  const pictureHeld = settings.dataSaver && !pictureIsLocal && !pictureRequested;
  const { width, height: windowHeight } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const [linkFailed, setLinkFailed] = useState(false);

  async function openMuseumPage(url: string) {
    try {
      setLinkFailed(false);
      await Linking.openURL(url);
    } catch {
      setLinkFailed(true); // a plain message is shown, never the technical error
    }
  }

  // The picture is as wide as the page and keeps its own shape. Very tall pictures stop at
  // 60 percent of the screen height (the whole picture is still shown, never cropped).
  function imageHeight(artwork: ArtworkDetail): number {
    if (!artwork.aspectRatio) return 240;
    const naturalHeight = (width - 2 * spacing.lg) / artwork.aspectRatio;
    return Math.min(naturalHeight, windowHeight * 0.6);
  }

  // A saved copy shows its own file on the phone. Otherwise the museum's picture is used.
  function pictureUri(artwork: ArtworkDetail): string | null {
    return savedCopy ? saved.imageUri(savedCopy) : artwork.imageUrl;
  }

  function content() {
    if (state.status === "loading") {
      return <LoadingState message="Loading the artwork..." />;
    }

    if (state.status === "error") {
      const message = errorMessage(state.error);
      // If the artwork does not exist, trying again cannot help, so the button goes back.
      return state.error === "notFound" ? (
        <ErrorState {...message} onRetry={onBack} retryLabel="Go back" />
      ) : (
        <ErrorState {...message} onRetry={retry} />
      );
    }

    const artwork = state.artwork;
    const facts = buildFacts(artwork);
    return (
      <>
        <ArtworkImage
          uri={pictureUri(artwork)}
          label={`Picture of the artwork: ${describeArtwork(artwork)}`}
          height={imageHeight(artwork)}
          held={pictureHeld && artwork.imageUrl !== null}
        />
        {pictureHeld && artwork.imageUrl !== null ? (
          <AccessibleButton
            label="Load picture"
            onPress={() => {
              AccessibilityInfo.announceForAccessibility("Loading the picture");
              setPictureRequested(true);
            }}
            accessibilityHint="Loads the picture. Data Saver is on, so it is not loaded by itself"
          />
        ) : null}
        {pictureUri(artwork) && !pictureHeld ? (
          <AccessibleButton
            label="View full screen"
            variant="secondary"
            onPress={() => onViewFullScreen({ ...artwork, imageUrl: pictureUri(artwork) })}
            accessibilityHint="Shows the picture as large as the screen allows"
          />
        ) : null}

        <View style={styles.titleBlock}>
          <Text style={styles.title} accessibilityRole="header">
            {artwork.title}
          </Text>
          {artwork.creator ? <Text style={styles.creator}>{artwork.creator}</Text> : null}
        </View>

        {facts.length > 0 ? (
          <View style={styles.facts}>
            {facts.map((fact) => (
              <Text key={fact.label} style={styles.fact}>
                <Text style={styles.factLabel}>{fact.label}: </Text>
                {fact.value}
              </Text>
            ))}
          </View>
        ) : null}

        {artwork.description ? (
          <View style={styles.section}>
            <Text style={styles.sectionTitle} accessibilityRole="header">
              About this artwork
            </Text>
            <Text style={styles.body}>{artwork.description}</Text>
          </View>
        ) : null}

        {artwork.caption ? (
          <View style={styles.section}>
            <Text style={styles.sectionTitle} accessibilityRole="header">
              Museum caption
            </Text>
            <Text style={styles.body}>{artwork.caption}</Text>
          </View>
        ) : null}

        {artwork.museumUrl ? (
          <AccessibleButton
            label="Open on the museum website"
            variant="secondary"
            onPress={() => openMuseumPage(artwork.museumUrl as string)}
            accessibilityHint="Opens clevelandart.org in your browser"
          />
        ) : null}
        {linkFailed ? (
          <Text style={styles.linkFailed} accessibilityLiveRegion="polite">
            The museum page could not be opened. Try again later.
          </Text>
        ) : null}

        <Text style={styles.source}>Data and pictures: Cleveland Museum of Art Open Access (CC0)</Text>
      </>
    );
  }

  // The bottom area: Undo / error message, and the Save bar. It stays fixed at the bottom,
  // unless it would fill more than a third of the screen (largest fonts): then it scrolls.
  const artworkForSave = state.status === "success" ? state.artwork : null;
  const bottomArea = artworkForSave ? (
    <View
      style={styles.bottomArea}
      onLayout={(event) => setBarHeight(event.nativeEvent.layout.height)}
    >
      <FeedbackBar />
      <SaveBar
        saved={saved.isSaved(id)}
        saving={saved.saving}
        onSave={() => saved.save(artworkForSave)}
        onRemove={() => {
          const item = saved.getSaved(id);
          if (item) saved.requestRemove(item);
        }}
      />
    </View>
  ) : null;
  const scrolls = shouldScrollWithContent(barHeight, windowHeight);

  return (
    <SafeAreaView style={styles.screen} edges={["top", "left", "right"]}>
      <ScrollView
        contentContainerStyle={[styles.content, { paddingBottom: spacing.xl + (scrolls ? insets.bottom : 0) }]}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.backRow}>
          <AccessibleButton label="Back" variant="secondary" onPress={onBack} accessibilityHint="Returns to the previous screen" />
        </View>
        {content()}
        {scrolls ? bottomArea : null}
      </ScrollView>
      {scrolls ? null : (
        <View style={[styles.fixedBar, { paddingBottom: spacing.md + insets.bottom }]}>{bottomArea}</View>
      )}
    </SafeAreaView>
  );
}

const createStyles = (colors: Palette) =>
  StyleSheet.create({
    screen: { flex: 1, backgroundColor: colors.background },
    content: { padding: spacing.lg, gap: spacing.md },
    fixedBar: {
      backgroundColor: colors.surface,
      borderTopColor: colors.border,
      borderTopWidth: 1,
      paddingHorizontal: spacing.lg,
      paddingTop: spacing.md,
    },
    bottomArea: { gap: spacing.md },
    backRow: { alignItems: "flex-start" },
    titleBlock: { gap: spacing.xs },
    title: { fontSize: typography.title - 4, fontWeight: "bold", color: colors.text },
    creator: { fontSize: typography.heading - 2, color: colors.textMuted },
    facts: { gap: spacing.sm },
    fact: { fontSize: typography.body, color: colors.text },
    factLabel: { fontWeight: "bold" },
    section: { gap: spacing.sm },
    sectionTitle: { fontSize: typography.heading, fontWeight: "bold", color: colors.text },
    body: { fontSize: typography.body, color: colors.text, lineHeight: typography.body * 1.4 },
    linkFailed: { fontSize: typography.body, color: colors.error },
    source: { fontSize: typography.small, color: colors.textMuted, paddingTop: spacing.sm },
  });
