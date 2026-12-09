// src/theme/useColors.ts
// The colours to use right now: normal or High Contrast, from the saved setting.
// Components call this and build their styles from the result.

import { useSettings } from "../context/SettingsProvider";
import { paletteFor, type Palette } from "./theme";

export function useColors(): Palette {
  return paletteFor(useSettings().settings.highContrast);
}
