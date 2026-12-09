// src/screens/ComfortViewScreen.tsx
// Comfort View (E1): the picture as large as the screen allows, with nothing else around it.
// The picture keeps its own shape (never cropped or stretched). The Close button is at the
// bottom, where a thumb can reach it, and always has the word "Close".

import { StatusBar } from "expo-status-bar";
import { StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { AccessibleButton } from "../components/AccessibleButton";
import { ArtworkImage } from "../components/ArtworkImage";
import { spacing } from "../theme/theme";
import { describeArtwork } from "../utils/text";

type Props = {
  imageUrl: string | null;
  title: string;
  creator: string | null;
  onClose: () => void;
};

export default function ComfortViewScreen({ imageUrl, title, creator, onClose }: Props) {
  return (
    <SafeAreaView style={styles.screen} edges={["top", "bottom", "left", "right"]}>
      <StatusBar style="light" />
      <View style={styles.imageArea}>
        <ArtworkImage
          uri={imageUrl}
          label={`Picture of the artwork: ${describeArtwork({ title, creator })}`}
          height="100%"
          dark
        />
      </View>
      <View style={styles.closeRow}>
        <AccessibleButton label="Close" onDark onPress={onClose} accessibilityHint="Closes the full screen view" />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#111412" }, // dark, so the picture stands out
  imageArea: { flex: 1 },
  closeRow: { padding: spacing.lg },
});
