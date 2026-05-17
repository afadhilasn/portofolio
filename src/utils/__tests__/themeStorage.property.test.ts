import { describe, it, expect, beforeEach } from "vitest";
import fc from "fast-check";
import {
  getThemePreference,
  setThemePreference,
  type Theme,
} from "../themeStorage";

/**
 * Property-based tests for theme preference persistence.
 *
 * **Validates: Requirements 11.3**
 *
 * Uses a simple in-memory localStorage mock so the round-trip
 * logic can be verified without a browser environment.
 */

// In-memory localStorage mock
function createLocalStorageMock(): Storage {
  const store = new Map<string, string>();
  return {
    getItem: (key: string) => store.get(key) ?? null,
    setItem: (key: string, value: string) => { store.set(key, value); },
    removeItem: (key: string) => { store.delete(key); },
    clear: () => { store.clear(); },
    get length() { return store.size; },
    key: (index: number) => [...store.keys()][index] ?? null,
  };
}

// Arbitrary: theme value — either "dark" or "light"
const themeArb: fc.Arbitrary<Theme> = fc.oneof(
  fc.constant<Theme>("dark"),
  fc.constant<Theme>("light")
);

describe("Feature: portfolio-website, Property 7: Theme preference round-trip", () => {
  beforeEach(() => {
    // Install a fresh localStorage mock before each test
    Object.defineProperty(globalThis, "localStorage", {
      value: createLocalStorageMock(),
      writable: true,
      configurable: true,
    });
  });

  it("storing a theme and reading it back returns the same value", () => {
    /**
     * **Validates: Requirements 11.3**
     *
     * For any theme preference value ("dark" or "light"),
     * storing it via setThemePreference and then reading it back
     * via getThemePreference should return the same value.
     */
    fc.assert(
      fc.property(themeArb, (theme) => {
        setThemePreference(theme);
        const retrieved = getThemePreference();
        expect(retrieved).toBe(theme);
      }),
      { numRuns: 100 }
    );
  });

  it("returns null when no preference has been stored", () => {
    expect(getThemePreference()).toBeNull();
  });

  it("last write wins when multiple themes are stored in sequence", () => {
    /**
     * **Validates: Requirements 11.3**
     *
     * For any sequence of theme writes, the final read should
     * return the last written value.
     */
    fc.assert(
      fc.property(
        fc.array(themeArb, { minLength: 1, maxLength: 20 }),
        (themes) => {
          for (const t of themes) {
            setThemePreference(t);
          }
          const last = themes[themes.length - 1];
          expect(getThemePreference()).toBe(last);
        }
      ),
      { numRuns: 100 }
    );
  });
});
