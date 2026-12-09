// src/screens/SearchScreen.tsx
// The Search screen. It only shows things and reacts to taps.
// The search rules live in useArtworkSearch, and the museum calls live in api/museum.ts.
// The whole screen is one list, so at the largest font size nothing is hidden behind a fixed bar.

import { ComponentRef, useEffect, useRef, useState, useMemo } from "react";
import { AccessibilityInfo, FlatList, Keyboard, StyleSheet, Text, TextInput, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { AccessibleButton } from "../components/AccessibleButton";
import { ArtworkCard } from "../components/ArtworkCard";
import { EmptyState } from "../components/EmptyState";
import { ErrorState } from "../components/ErrorState";
import { LoadingState } from "../components/LoadingState";
import { useSettings } from "../context/SettingsProvider";
import { useArtworkSearch } from "../hooks/useArtworkSearch";
import { radius, spacing, touchTarget, typography, type Palette } from "../theme/theme";
import { useColors } from "../theme/useColors";
import type { Artwork } from "../types/artwork";
import { countLabel, errorMessage, normalizeQuery } from "../utils/text";

// TEMPORARY, only on the branch experiment/infinite-scroll (never merged into main).
// Test aid for the D4 comparison. EXPO_PUBLIC_D4_MODE=infinite loads the next page by itself
// when the user scrolls near the end. Without it, the normal "Load more" button is used.
const INFINITE = process.env.EXPO_PUBLIC_D4_MODE === "infinite";

type Props = {
  onOpenArtwork: (artwork: Artwork) => void; // the route file decides where this goes
};

export default function SearchScreen({ onOpenArtwork }: Props) {
  const colors = useColors();
  const styles = useMemo(() => createStyles(colors), [colors]);
  const { state, canLoadMore, search, retry, loadMore } = useArtworkSearch();
  const { settings, initialQuery, rememberQuery } = useSettings();
  // The box starts with the search from last time (decision E3).
  const [text, setText] = useState(initialQuery ?? "");
  // Data Saver: pictures the user asked for with "Load picture". Kept while the app is open.
  const [loadedIds, setLoadedIds] = useState<ReadonlySet<number>>(new Set());
  const [needsText, setNeedsText] = useState(false); // the user pressed Search with an empty box
  const listRef = useRef<FlatList<Artwork>>(null);
  const inputRef = useRef<ComponentRef<typeof TextInput>>(null);

  // Right after the app starts, search again for the last submitted search. Only once.
  const restored = useRef(false);
  useEffect(() => {
    if (restored.current) return;
    restored.current = true;
    if (initialQuery) search(initialQuery);
  }, [initialQuery, search]);

  // Tell screen reader users what happened (VoiceOver does not read changes by itself).
  useEffect(() => {
    if (state.status === "success") {
      AccessibilityInfo.announceForAccessibility(`${countLabel(state.total)} found for ${state.query}`);
    } else if (state.status === "empty") {
      AccessibilityInfo.announceForAccessibility(`No artworks found for ${state.query}`);
    } else if (state.status === "error" && state.error) {
      AccessibilityInfo.announceForAccessibility(errorMessage(state.error).title);
    }
  }, [state.status, state.total, state.query, state.error]);

  function handleSearch() {
    Keyboard.dismiss();
    if (search(text)) {
      rememberQuery(normalizeQuery(text));
      setNeedsText(false);
      listRef.current?.scrollToOffset({ offset: 0, animated: false });
    } else {
      setNeedsText(true);
    }
  }

  function handleClearAndSearchAgain() {
    setText("");
    inputRef.current?.focus();
  }

  const header = (
    <View style={styles.header}>
      <Text style={styles.title} accessibilityRole="header">
        Pocket Gallery
      </Text>
      <Text style={styles.shown}>{INFINITE ? "D4 test version: infinite scrolling" : "D4 test version: Load more button"}</Text>

      <TextInput
        ref={inputRef}
        value={text}
        onChangeText={(value) => {
          setText(value);
          setNeedsText(false); // the user is typing, so the reminder is no longer needed
        }}
        onSubmitEditing={handleSearch}
        placeholder="Search artworks (for example: cat)"
        placeholderTextColor={colors.textMuted}
        accessibilityLabel="Search artworks"
        returnKeyType="search"
        autoCapitalize="none"
        autoCorrect={false}
        clearButtonMode="while-editing"
        style={styles.input}
      />
      {needsText ? (
        <Text style={styles.needsText} accessibilityLiveRegion="polite">
          Type a word to search for, for example cat.
        </Text>
      ) : null}

      <AccessibleButton
        label="Search"
        onPress={handleSearch}
        busy={state.status === "loading"}
        accessibilityHint="Searches the Cleveland Museum of Art collection"
      />

      {/* While the "type a word" reminder is shown, old messages are hidden so only one message is clear. */}
      {state.status === "idle" && !needsText ? (
        <EmptyState
          title="Find an artwork"
          hint="Type a word above and press Search. You can look for things like cat, flower or horse."
        />
      ) : null}
      {state.status === "loading" ? <LoadingState message="Searching the collection..." /> : null}
      {state.status === "empty" && !needsText ? (
        <EmptyState
          title={`No artworks found for “${state.query}”`}
          hint="Try a different word, or check the spelling."
          actionLabel="Clear and search again"
          onAction={handleClearAndSearchAgain}
        />
      ) : null}
      {state.status === "error" && state.error ? (
        <ErrorState {...errorMessage(state.error)} onRetry={retry} />
      ) : null}
      {state.status === "success" ? (
        <Text style={styles.count} accessibilityRole="header">
          {`${countLabel(state.total)} for “${state.query}”`}
        </Text>
      ) : null}
    </View>
  );

  const footer = (
    <View style={styles.footer}>
      {state.status === "success" ? (
        <>
          <Text style={styles.shown} accessibilityLiveRegion="polite">
            Showing {state.items.length} of {state.total}
          </Text>
          {state.loadMoreError ? (
            <ErrorState
              {...errorMessage(state.loadMoreError)}
              onRetry={loadMore}
              retryLabel="Try loading more again"
            />
          ) : canLoadMore ? (
            INFINITE ? (
              <Text style={styles.shown} accessibilityLiveRegion="polite">
                {state.loadingMore ? "Loading more artworks..." : "Scroll down for more artworks."}
              </Text>
            ) : (
              <AccessibleButton
                label={state.loadingMore ? "Loading more artworks..." : "Load more artworks"}
                onPress={() => {
                  console.log("[D4] load more button pressed t=" + Date.now());
                  loadMore();
                }}
                busy={state.loadingMore}
              />
            )
          ) : (
            <Text style={styles.shown}>That is every artwork for this search.</Text>
          )}
        </>
      ) : null}
      <Text style={styles.source}>Data: Cleveland Museum of Art Open Access (CC0)</Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.screen} edges={["top", "left", "right"]}>
      <FlatList
        ref={listRef}
        data={state.status === "success" ? state.items : []}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => {
          const held = settings.dataSaver && !loadedIds.has(item.id) && item.imageUrl !== null;
          return (
            <View style={styles.item}>
              <ArtworkCard artwork={item} onPress={onOpenArtwork} imageHeld={held} />
              {/* A separate button, because a button inside the card button cannot be reached by a screen reader. */}
              {held ? (
                <AccessibleButton
                  label="Load picture"
                  variant="secondary"
                  accessibilityLabel={`Load the picture of ${item.title}`}
                  onPress={() => {
                    AccessibilityInfo.announceForAccessibility(`Loading the picture of ${item.title}`);
                    setLoadedIds((ids) => new Set(ids).add(item.id));
                  }}
                />
              ) : null}
            </View>
          );
        }}
        ListHeaderComponent={header}
        ListFooterComponent={footer}
        onEndReached={
          INFINITE
            ? () => {
                console.log("[D4] onEndReached t=" + Date.now());
                if (canLoadMore) loadMore();
              }
            : undefined
        }
        onEndReachedThreshold={0.5}
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="on-drag"
      />
    </SafeAreaView>
  );
}

const createStyles = (colors: Palette) =>
  StyleSheet.create({
    screen: { flex: 1, backgroundColor: colors.background },
    content: { padding: spacing.lg, gap: spacing.md },
    header: { gap: spacing.md },
    item: { gap: spacing.sm },
    title: { fontSize: typography.title, fontWeight: "bold", color: colors.text },
    input: {
      minHeight: touchTarget + 4,
      paddingHorizontal: spacing.md,
      paddingVertical: spacing.md,
      fontSize: typography.body,
      color: colors.text,
      backgroundColor: colors.surface,
      borderColor: colors.border,
      borderWidth: 2,
      borderRadius: radius.md,
    },
    needsText: { fontSize: typography.body, color: colors.error },
    count: { fontSize: typography.body, fontWeight: "bold", color: colors.text },
    footer: { gap: spacing.md, paddingTop: spacing.sm, paddingBottom: spacing.xl },
    shown: { fontSize: typography.body, color: colors.textMuted },
    source: { fontSize: typography.small, color: colors.textMuted },
  });
