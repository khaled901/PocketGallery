// The two main places of the app, always one tap away: Search and Saved (decision D1).
// Tab names are words, not only icons.
import { Tabs } from "expo-router";
import { colors, typography } from "../../theme/theme";

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.accent,
        tabBarInactiveTintColor: colors.textMuted,
        tabBarLabelStyle: { fontSize: typography.body, fontWeight: "bold" },
        tabBarIconStyle: { display: "none" },
        tabBarStyle: { backgroundColor: colors.surface },
        tabBarLabelPosition: "beside-icon",
      }}
    >
      <Tabs.Screen name="index" options={{ title: "Search", tabBarAccessibilityLabel: "Search tab" }} />
      <Tabs.Screen name="saved" options={{ title: "Saved", tabBarAccessibilityLabel: "Saved tab" }} />
    </Tabs>
  );
}
