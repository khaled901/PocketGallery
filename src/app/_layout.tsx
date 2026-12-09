import { Stack } from "expo-router";

// The screens draw their own title, so the default header bar is hidden.
export default function RootLayout() {
  return <Stack screenOptions={{ headerShown: false }} />;
}
