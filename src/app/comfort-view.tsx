// Route file for Comfort View. The picture address and title arrive as route parameters.
import { router, useLocalSearchParams } from "expo-router";
import ComfortViewScreen from "../screens/ComfortViewScreen";

export default function ComfortViewRoute() {
  const { imageUrl, title, creator } = useLocalSearchParams<{ imageUrl?: string; title?: string; creator?: string }>();

  return (
    <ComfortViewScreen
      imageUrl={imageUrl ? imageUrl : null}
      title={title || "Artwork"}
      creator={creator ? creator : null}
      onClose={() => (router.canGoBack() ? router.back() : router.replace("/(tabs)/index"))}
    />
  );
}
