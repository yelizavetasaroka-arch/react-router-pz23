import { createContext, useContext, useEffect, useMemo, useState } from "react";

const PreferencesContext = createContext(null);

const THEME_KEY = "serverpulse_pz24_theme";
const LANG_KEY = "serverpulse_pz24_lang";

const DICTIONARY = {
  ru: {
    brand: "ServerPulse Monitor",
    home: "Главная",
    catalog: "Каталог",
    about: "О проекте",
    dashboard: "Панель управления",
    login: "Войти",
    logout: "Выйти",
    watchlist: "Избранное",
    themeLight: "Светлая",
    themeDark: "Тёмная",
    addToWatchlist: "В избранное",
    removeFromWatchlist: "Убрать",
    emptyWatchlist: "Список отслеживаемых узлов пуст.",
  },
  en: {
    brand: "ServerPulse Monitor",
    home: "Home",
    catalog: "Catalog",
    about: "About",
    dashboard: "Dashboard",
    login: "Sign in",
    logout: "Sign out",
    watchlist: "Watchlist",
    themeLight: "Light",
    themeDark: "Dark",
    addToWatchlist: "Watch",
    removeFromWatchlist: "Remove",
    emptyWatchlist: "No watched nodes yet.",
  },
};

function readStorage(key, fallback) {
  try {
    return localStorage.getItem(key) || fallback;
  } catch {
    return fallback;
  }
}

export function PreferencesProvider({ children }) {
  const [theme, setTheme] = useState(() => readStorage(THEME_KEY, "light"));
  const [lang, setLang] = useState(() => {
    const saved = readStorage(LANG_KEY, "ru");
    return saved === "en" ? "en" : "ru";
  });

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch {
      // Игнорируем ограничения приватного режима/хранилища
    }
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      localStorage.setItem(LANG_KEY, lang);
    } catch {
      // Игнорируем ограничения приватного режима/хранилища
    }
  }, [lang]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  const value = useMemo(
    () => ({
      theme,
      toggleTheme,
      lang,
      setLang,
      t: DICTIONARY[lang] || DICTIONARY.ru,
    }),
    [theme, lang]
  );

  return (
    <PreferencesContext.Provider value={value}>
      {children}
    </PreferencesContext.Provider>
  );
}

export function usePreferences() {
  const ctx = useContext(PreferencesContext);
  if (!ctx) {
    throw new Error("usePreferences must be used inside PreferencesProvider");
  }
  return ctx;
}