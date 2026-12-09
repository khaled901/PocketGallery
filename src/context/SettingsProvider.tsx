// src/context/SettingsProvider.tsx
// Owns the settings (High Contrast, Data Saver) for the whole app, and remembers the last
// search. Settings are read once, before the first screen is drawn, so the saved theme is
// there from the very first frame. If the database cannot be read, the defaults are used
// and a message says that changes may not be kept.

import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";
import { getSettingsService } from "../services/appServices";
import { defaultSettings, type Settings } from "../services/settingsService";

type SettingsContextValue = {
  settings: Settings;
  initialQuery: string | null; // the search from the last time the app was used (read once)
  loadFailed: boolean;
  error: string | null; // set when a change could not be stored
  setHighContrast: (value: boolean) => void;
  setDataSaver: (value: boolean) => void;
  rememberQuery: (query: string) => void;
  clearError: () => void;
};

const SettingsContext = createContext<SettingsContextValue | null>(null);

function loadStart() {
  try {
    return { ...getSettingsService().load(), loadFailed: false };
  } catch {
    return { settings: defaultSettings, lastQuery: null, loadFailed: true };
  }
}

export function SettingsProvider({ children }: { children: ReactNode }) {
  const [start] = useState(loadStart);
  const [settings, setSettings] = useState<Settings>(start.settings);
  const [error, setError] = useState<string | null>(null);

  // Stores a change first. The screen changes only if it was stored, so what the user sees
  // is always what will still be there after a restart.
  const change = useCallback((next: Partial<Settings>, store: () => void) => {
    try {
      store();
      setSettings((current) => ({ ...current, ...next }));
      setError(null);
    } catch {
      setError("The setting could not be saved on this phone, so it was not changed. Please try again.");
    }
  }, []);

  const setHighContrast = useCallback(
    (value: boolean) => change({ highContrast: value }, () => getSettingsService().setHighContrast(value)),
    [change]
  );
  const setDataSaver = useCallback(
    (value: boolean) => change({ dataSaver: value }, () => getSettingsService().setDataSaver(value)),
    [change]
  );

  const rememberQuery = useCallback((query: string) => {
    try {
      getSettingsService().saveLastQuery(query);
    } catch {
      // Remembering the search is a convenience. If it fails the search itself still works.
    }
  }, []);

  const value = useMemo<SettingsContextValue>(
    () => ({
      settings,
      initialQuery: start.lastQuery,
      loadFailed: start.loadFailed,
      error,
      setHighContrast,
      setDataSaver,
      rememberQuery,
      clearError: () => setError(null),
    }),
    [settings, start, error, setHighContrast, setDataSaver, rememberQuery]
  );

  return <SettingsContext.Provider value={value}>{children}</SettingsContext.Provider>;
}

export function useSettings(): SettingsContextValue {
  const value = useContext(SettingsContext);
  if (!value) throw new Error("useSettings must be used inside SettingsProvider");
  return value;
}
