import { createContext, useEffect, useMemo, useState } from "react";

export const SettingsContext = createContext(null);

const STORAGE_KEY = "app-settings";

const DEFAULT_SETTINGS = {
  theme: "light",
  language: "en",
};

export function SettingsProvider({ children }) {
  const [theme, setThemeState] = useState(DEFAULT_SETTINGS.theme);
  const [language, setLanguageState] = useState(DEFAULT_SETTINGS.language);

  // Load from localStorage on start
  useEffect(() => {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return;

    try {
      const saved = JSON.parse(raw);
      if (saved.theme) setThemeState(saved.theme);
      if (saved.language) setLanguageState(saved.language);
    } catch (e) {}
  }, []);

  // Save to localStorage on change
  useEffect(() => {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ theme, language })
    );
  }, [theme, language]);

  // Optional: apply theme to body
  useEffect(() => {
    document.body.dataset.theme = theme;
  }, [theme]);

  const setTheme = (t) => setThemeState(t);
  const setLanguage = (l) => setLanguageState(l);

  const resetSettings = () => {
    setThemeState("light");
    setLanguageState("en");
  };

  const value = useMemo(
    () => ({ theme, language, setTheme, setLanguage, resetSettings }),
    [theme, language]
  );

  return (
    <SettingsContext.Provider value={value}>
      {children}
    </SettingsContext.Provider>
  );
}
