export type AppTheme = 'light' | 'dark';

export const THEME_COOKIE_NAME = 'arcana-theme';
export const THEME_STORAGE_KEY = 'arcana-theme';
export const DEFAULT_THEME: AppTheme = 'light';

export function normalizeTheme(value?: string | null): AppTheme {
  return value === 'dark' ? 'dark' : DEFAULT_THEME;
}
