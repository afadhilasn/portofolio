import { describe, it, expect } from "vitest";
import fc from "fast-check";
import { getProgressBarWidth } from "../skillUtils";

/**
 * Property-based tests for skill proficiency indicator accuracy.
 *
 * **Validates: Requirements 4.3**
 */

describe("Feature: portfolio-website, Property 1: Proficiency indicator accuracy", () => {
  it("should return a width percentage equal to the proficiency value for any value 0-100", () => {
    /**
     * **Validates: Requirements 4.3**
     *
     * For any skill with a proficiency value between 0 and 100,
     * the rendered progress bar width percentage should equal the proficiency value.
     */
    fc.assert(
      fc.property(
        fc.integer({ min: 0, max: 100 }),
        (proficiency) => {
          const width = getProgressBarWidth(proficiency);

          // The width string should be "{proficiency}%"
          expect(width).toBe(`${proficiency}%`);

          // Parse the numeric portion back out and verify it matches
          const numericValue = parseInt(width, 10);
          expect(numericValue).toBe(proficiency);

          // The width should end with "%"
          expect(width.endsWith("%")).toBe(true);
        }
      ),
      { numRuns: 100 }
    );
  });
});
