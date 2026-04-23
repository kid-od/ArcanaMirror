'use client';

import {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import {
  AppTheme,
  normalizeTheme,
  THEME_COOKIE_NAME,
  THEME_STORAGE_KEY,
} from './shared';

type ThemeContextValue = {
  theme: AppTheme;
  setTheme: (nextTheme: AppTheme) => void;
};

const ThemeContext = createContext<ThemeContextValue | null>(null);

type ThemeProviderProps = {
  initialTheme: AppTheme;
  children: ReactNode;
};

function persistTheme(nextTheme: AppTheme) {
  document.documentElement.dataset.theme = nextTheme;
  document.documentElement.style.colorScheme = nextTheme;
  document.cookie = `${THEME_COOKIE_NAME}=${nextTheme}; path=/; max-age=31536000; samesite=lax`;
  window.localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
}

export function ThemeProvider({
  initialTheme,
  children,
}: ThemeProviderProps) {
  const [theme, setThemeState] = useState<AppTheme>(() => {
    if (typeof window === 'undefined') {
      return initialTheme;
    }

    return normalizeTheme(
      window.localStorage.getItem(THEME_STORAGE_KEY) ?? initialTheme,
    );
  });

  useEffect(() => {
    persistTheme(theme);
  }, [theme]);

  const value = useMemo<ThemeContextValue>(() => {
    return {
      theme,
      setTheme: (nextTheme) => {
        if (nextTheme === theme) {
          return;
        }

        setThemeState(nextTheme);
        persistTheme(nextTheme);
      },
    };
  }, [theme]);

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);

  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }

  return context;
}
