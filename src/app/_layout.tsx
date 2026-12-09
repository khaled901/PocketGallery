import { Stack } from "expo-router";
import { SavedArtworksProvider } from "../context/SavedArtworksProvider";

// The screens draw their own title, so the default header bar is hidden.
// The provider is here so Search, Saved and Detail all share one saved list.
export default function RootLayout() {
  return (
    <SavedArtworksProvider>
      <Stack screenOptions={{ headerShown: false }} />
    </SavedArtworksProvider>
  );
}
