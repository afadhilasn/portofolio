import { describe, it, expect } from "vitest";
import fc from "fast-check";
import { sortExperiencesByDate } from "../experienceUtils";
import type { Experience } from "../../data/experience";

/**
 * Arbitrary for generating a valid YYYY-MM date string.
 * Years range from 2000 to 2030, months from 01 to 12.
 */
const dateArb: fc.Arbitrary<string> = fc
  .record({
    year: fc.integer({ min: 2000, max: 2030 }),
    month: fc.integer({ min: 1, max: 12 }),
  })
  .map(({ year, month }) => `${year}-${String(month).padStart(2, "0")}`);

/**
 * Arbitrary for generating a non-empty trimmed string.
 */
const nonEmptyStringArb: fc.Arbitrary<string> = fc
  .string({ minLength: 1 })
  .filter((s) => s.trim().length > 0);

/**
 * Arbitrary for generating a valid Experience object with a random startDate.
 */
const experienceArb: fc.Arbitrary<Experience> = fc.record({
  id: nonEmptyStringArb,
  company: nonEmptyStringArb,
  position: nonEmptyStringArb,
  startDate: dateArb,
  endDate: fc.oneof(dateArb, fc.constant(null)),
  description: nonEmptyStringArb,
  technologies: fc.array(nonEmptyStringArb, { minLength: 1, maxLength: 5 }),
});

/**
 * Property-based tests for experience timeline ordering.
 *
 * **Validates: Requirements 6.1**
 */
describe("Feature: portfolio-website, Property 4: Experience timeline ordering", () => {
  it("should sort experiences in descending order by startDate (most recent first)", () => {
    /**
     * **Validates: Requirements 6.1**
     *
     * For any list of experience items, after sorting by startDate,
     * each item's startDate should be greater than or equal to the next item's startDate.
     */
    fc.assert(
      fc.property(
        fc.array(experienceArb, { minLength: 0, maxLength: 20 }),
        (experiences) => {
          const sorted = sortExperiencesByDate(experiences);

          // Length must be preserved
          expect(sorted.length).toBe(experiences.length);

          // Verify descending order: each startDate >= the next one
          for (let i = 0; i < sorted.length - 1; i++) {
            expect(sorted[i].startDate >= sorted[i + 1].startDate).toBe(true);
          }
        }
      ),
      { numRuns: 100 }
    );
  });
});
