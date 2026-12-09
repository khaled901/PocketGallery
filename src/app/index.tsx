// TEMPORARY: initial API demonstration (assignment Step 1).
// Shows the first few artworks from the Cleveland Museum of Art on the phone.
// It will be replaced by the real Search screen in the search phase.
import { useEffect, useState } from "react";
import { ActivityIndicator, FlatList, Image, Pressable, StyleSheet, Text, View } from "react-native";
import { Artwork, searchArtworks } from "../api/museum";

export default function Index() {
  const [artworks, setArtworks] = useState<Artwork[]>([]);
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0); // grows when the user taps "Try again"

  useEffect(() => {
    let ignore = false; // true when the screen closed or a newer attempt started
    searchArtworks("cat", 0, 6)
      .then((result) => {
        if (!ignore) setArtworks(result.items);
      })
      .catch(() => {
        if (!ignore) setFailed(true); // plain message only, never the technical error
      })
      .finally(() => {
        if (!ignore) setLoading(false);
      });
    return () => {
      ignore = true;
    };
  }, [attempt]);

  function retry() {
    setLoading(true);
    setFailed(false);
    setAttempt(attempt + 1);
  }

  if (loading) {
    return <ActivityIndicator size="large" style={styles.center} />;
  }

  if (failed) {
    return (
      <View style={styles.center}>
        <Text style={styles.message}>The artworks could not be loaded. Check your connection.</Text>
        <Pressable style={styles.button} onPress={retry} accessibilityRole="button">
          <Text style={styles.buttonText}>Try again</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <FlatList
      data={artworks}
      keyExtractor={(item) => String(item.id)}
      contentContainerStyle={styles.list}
      ListHeaderComponent={<Text style={styles.header}>Cleveland Museum of Art: cat (demo)</Text>}
      renderItem={({ item }) => (
        <View style={styles.card}>
          {item.imageUrl && item.aspectRatio ? (
            <Image
              source={{ uri: item.imageUrl }}
              style={{ width: "100%", aspectRatio: item.aspectRatio }}
              resizeMode="contain"
              accessibilityLabel={item.creator ? `${item.title}, ${item.creator}` : item.title}
            />
          ) : null}
          <Text style={styles.title}>{item.title}</Text>
          {item.creator ? <Text style={styles.creator}>{item.creator}</Text> : null}
        </View>
      )}
    />
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, alignItems: "center", justifyContent: "center", padding: 16 },
  list: { padding: 16, gap: 12 },
  header: { fontSize: 18, fontWeight: "bold", marginBottom: 4 },
  card: { backgroundColor: "#fff", borderRadius: 12, padding: 12, gap: 6 },
  title: { fontSize: 19, fontWeight: "bold" },
  creator: { fontSize: 15, color: "#5A5F5B" },
  message: { fontSize: 17, textAlign: "center", marginBottom: 12 },
  button: { minHeight: 48, minWidth: 48, paddingHorizontal: 20, justifyContent: "center", borderRadius: 10, backgroundColor: "#1F5C45" },
  buttonText: { color: "#fff", fontSize: 18, fontWeight: "bold" },
});
