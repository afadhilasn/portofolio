/**
 * Utility functions for experience-related logic.
 *
 * These functions extract testable logic from the ExperienceSection
 * Astro component, specifically experience sorting by date.
 */

import type { Experience } from "../data/experience";

/**
 * Sorts a list of experiences by startDate in descending order (most recent first).
 *
 * The startDate format is "YYYY-MM". Sorting is done lexicographically,
 * which works correctly for this format since year and month are zero-padded.
 *
 * @param experiences - The list of experience items to sort
 * @returns A new array of experiences sorted by startDate descending
 */
export function sortExperiencesByDate(experiences: Experience[]): Experience[] {
  return [...experiences].sort((a, b) => b.startDate.localeCompare(a.startDate));
}
