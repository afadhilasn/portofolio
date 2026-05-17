/**
 * Theme storage utility.
 *
 * Extracts the localStorage read/write logic for theme preferences
 * so it can be tested independently of the ThemeToggle component.
 */

export type Theme = "dark" | "light";

const STORAGE_KEY = "theme";

/**
 * Read the stored theme preference from localStorage.
 * Returns null if no preference has been saved.
 */
export function getThemePreference(): Theme | null {
  const value = localStorage.getItem(STORAGE_KEY);
  if (value === "dark" || value === "light") {
    return value;
  }
  return null;
}

/**
 * Save a theme preference to localStorage.
 */
export function setThemePreference(theme: Theme): void {
  localStorage.setItem(STORAGE_KEY, theme);
}
