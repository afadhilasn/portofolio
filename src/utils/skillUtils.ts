/**
 * Utility functions for skill-related calculations.
 *
 * These functions extract testable logic from the SkillCard Astro component,
 * specifically the progress bar width calculation driven by proficiency values.
 */

/**
 * Returns the CSS width string for a skill progress bar based on the proficiency value.
 *
 * The SkillCard component renders with `style="width: 0%"` initially and uses
 * an Intersection Observer to animate the bar to the target width. This function
 * computes the target width string that the observer sets.
 *
 * @param proficiency - A number between 0 and 100 representing skill proficiency
 * @returns A CSS width string, e.g. "85%"
 */
export function getProgressBarWidth(proficiency: number): string {
  return `${proficiency}%`;
}
