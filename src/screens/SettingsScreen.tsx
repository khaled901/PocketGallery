// src/screens/SettingsScreen.tsx
// Two settings, each kept on the phone: High Contrast (for Raili) and Data Saver (for Mikko).
// They take effect at once and are still set after the app is closed. It only shows things;
// the storing is done by SettingsProvider.

import { useEffect, useMemo, useRef } from "react";
import { AccessibilityInfo, ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { SettingToggle } from "../components/SettingToggle";
import { useSettings } from "../context/SettingsProvider";
import { spacing, typography, type Palette } from "../theme/theme";
import { useColors } from "../theme/useColors";

export default function SettingsScreen() {
  const colors = useColors();
  const styles = useMemo(() => createStyles(colors), [colors]);
  const { settings, loadFailed, error, setHighContrast, setDataSaver } = useSettings();

  // VoiceOver does not announce a change by itself, so say what changed (not on first show).
  const previous = useRef(settings);
  useEffect(() => {
    if (previous.current.highContrast !== settings.highContrast) {
      AccessibilityInfo.announceForAccessibility(`High Contrast ${settings.highContrast ? "on" : "off"}`);
    }
    if (previous.current.dataSaver !== settings.dataSaver) {
      AccessibilityInfo.announceForAccessibility(`Data Saver ${settings.dataSaver ? "on" : "off"}`);
    }
    previous.current = settings;
  }, [settings]);

  useEffect(() => {
    if (error) AccessibilityInfo.announceForAccessibility(error);
  }, [error]);

  return (
    <SafeAreaView style={styles.screen} edges={["top", "left", "right"]}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title} accessibilityRole="header">
          Settings
        </Text>

        {loadFailed ? (
          <Text style={styles.error} accessibilityRole="alert">
            Your settings could not be read, so the normal settings are used. Changes may not be kept.
          </Text>
        ) : null}
        {error ? (
          <Text style={styles.error} accessibilityRole="alert" accessibilityLiveRegion="assertive">
            {error}
          </Text>
        ) : null}

        <SettingToggle
          label="High Contrast"
          description="Black text on white, with strong borders. Easier to read in bright light."
          value={settings.highContrast}
          onChange={setHighContrast}
        />
        <SettingToggle
          label="Data Saver"
          description="Search results show no pictures until you tap Load picture. Saved artworks always show their pictures."
          value={settings.dataSaver}
          onChange={setDataSaver}
        />

        <View style={styles.about}>
          <Text style={styles.aboutTitle} accessibilityRole="header">
            About
          </Text>
          <Text style={styles.aboutText}>Data and pictures: Cleveland Museum of Art Open Access (CC0)</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const createStyles = (colors: Palette) =>
  StyleSheet.create({
    screen: { flex: 1, backgroundColor: colors.background },
    content: { padding: spacing.lg, gap: spacing.lg },
    title: { fontSize: typography.title, fontWeight: "bold", color: colors.text },
    error: { fontSize: typography.body, color: colors.error },
    about: { gap: spacing.sm, paddingTop: spacing.sm },
    aboutTitle: { fontSize: typography.heading, fontWeight: "bold", color: colors.text },
    aboutText: { fontSize: typography.body, color: colors.textMuted },
  });
