// The main places of the app, always one tap away: Search, Saved and Settings (decision D1).
// Tab names are words, not only icons.
import { Tabs } from "expo-router";
import { typography } from "../../theme/theme";
import { useColors } from "../../theme/useColors";

export default function TabsLayout() {
  const colors = useColors();
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.accent,
        tabBarInactiveTintColor: colors.textMuted,
        tabBarLabelStyle: { fontSize: typography.body, fontWeight: "bold" },
        tabBarIconStyle: { display: "none" },
        tabBarStyle: { backgroundColor: colors.surface, borderTopColor: colors.border },
        tabBarLabelPosition: "beside-icon",
      }}
    >
      <Tabs.Screen name="index" options={{ title: "Search", tabBarAccessibilityLabel: "Search tab" }} />
      <Tabs.Screen name="saved" options={{ title: "Saved", tabBarAccessibilityLabel: "Saved tab" }} />
      <Tabs.Screen name="settings" options={{ title: "Settings", tabBarAccessibilityLabel: "Settings tab" }} />
    </Tabs>
  );
}
