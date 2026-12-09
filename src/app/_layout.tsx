import { Stack } from "expo-router";
import { SettingsProvider } from "../context/SettingsProvider";
import { SavedArtworksProvider } from "../context/SavedArtworksProvider";

// The screens draw their own title, so the default header bar is hidden.
// The providers are here so every screen shares one saved list and the same settings.
export default function RootLayout() {
  return (
    <SettingsProvider>
      <SavedArtworksProvider>
        <Stack screenOptions={{ headerShown: false }} />
      </SavedArtworksProvider>
    </SettingsProvider>
  );
}
