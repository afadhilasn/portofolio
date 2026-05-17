import { describe, it, expect } from "vitest";
import fc from "fast-check";
import { validateProjectCompleteness, filterProjects } from "../projectUtils";
import type { Project, ProjectRole, ProjectTech } from "../../data/projects";

/**
 * Arbitrary for generating a valid ProjectRole.
 */
const validRoleArb: fc.Arbitrary<ProjectRole> = fc.constantFrom(
  "Backend" as ProjectRole,
  "Full-Stack" as ProjectRole
);

/**
 * Arbitrary for generating a non-empty trimmed string (for required fields).
 */
const nonEmptyStringArb: fc.Arbitrary<string> = fc
  .string({ minLength: 1 })
  .filter((s) => s.trim().length > 0);

/**
 * Arbitrary for generating a non-empty array of technology strings.
 */
const technologiesArb: fc.Arbitrary<ProjectTech[]> = fc.array(
  fc.constantFrom("Laravel", "Go", "Full-Stack", "PostgreSQL", "Docker", "Redis", "Tailwind CSS", "Node.js"),
  { minLength: 1, maxLength: 5 }
);

/**
 * Arbitrary for generating a valid Project object.
 */
const validProjectArb: fc.Arbitrary<Project> = fc.record({
  id: nonEmptyStringArb,
  title: nonEmptyStringArb,
  description: nonEmptyStringArb,
  thumbnailUrl: nonEmptyStringArb,
  thumbnailAlt: nonEmptyStringArb,
  liveUrl: nonEmptyStringArb,
  technologies: technologiesArb,
  role: validRoleArb,
});

/**
 * Property-based tests for project card completeness.
 *
 * **Validates: Requirements 5.1, 5.5**
 */
describe("Feature: portfolio-website, Property 2: Project card completeness", () => {
  it("should validate that a valid project contains all required card fields", () => {
    /**
     * **Validates: Requirements 5.1, 5.5**
     *
     * For any valid project object, the project card should contain:
     * title (non-empty), description (non-empty), thumbnailUrl (non-empty),
     * thumbnailAlt (non-empty), at least one technology, and a valid role.
     */
    fc.assert(
      fc.property(validProjectArb, (project) => {
        // A valid project must pass completeness validation
        expect(validateProjectCompleteness(project)).toBe(true);

        // Verify individual field constraints
        expect(project.title.trim().length).toBeGreaterThan(0);
        expect(project.description.trim().length).toBeGreaterThan(0);
        expect(project.thumbnailUrl.trim().length).toBeGreaterThan(0);
        expect(project.thumbnailAlt.trim().length).toBeGreaterThan(0);
        expect(project.technologies.length).toBeGreaterThanOrEqual(1);
        expect(["Backend", "Full-Stack"]).toContain(project.role);
      }),
      { numRuns: 100 }
    );
  });
});

/**
 * Property-based tests for project filter correctness.
 *
 * **Validates: Requirements 5.4**
 */
describe("Feature: portfolio-website, Property 3: Project filter correctness", () => {
  const availableTechs = ["Laravel", "Go", "Full-Stack", "PostgreSQL", "Docker", "Redis", "Tailwind CSS", "Node.js"];

  it("should return only projects containing the selected technology, and exclude none that match", () => {
    /**
     * **Validates: Requirements 5.4**
     *
     * For any list of projects and any selected technology filter,
     * all returned projects should contain the selected technology,
     * and no project containing that technology should be excluded.
     */
    fc.assert(
      fc.property(
        fc.array(validProjectArb, { minLength: 0, maxLength: 20 }),
        fc.constantFrom(...availableTechs),
        (projects, selectedTech) => {
          const filtered = filterProjects(projects, selectedTech);

          // All returned projects must contain the selected technology
          for (const project of filtered) {
            expect(project.technologies).toContain(selectedTech);
          }

          // No project containing the selected technology should be excluded
          const expectedCount = projects.filter((p) =>
            p.technologies.includes(selectedTech)
          ).length;
          expect(filtered.length).toBe(expectedCount);
        }
      ),
      { numRuns: 100 }
    );
  });

  it('should return all projects when filter is "Semua"', () => {
    /**
     * **Validates: Requirements 5.4**
     *
     * When the filter is "Semua", all projects should be returned unchanged.
     */
    fc.assert(
      fc.property(
        fc.array(validProjectArb, { minLength: 0, maxLength: 20 }),
        (projects) => {
          const filtered = filterProjects(projects, "Semua");

          // All projects should be returned
          expect(filtered.length).toBe(projects.length);

          // The returned array should contain exactly the same projects
          expect(filtered).toEqual(projects);
        }
      ),
      { numRuns: 100 }
    );
  });
});
