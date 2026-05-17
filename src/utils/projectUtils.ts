/**
 * Utility functions for project-related logic.
 *
 * These functions extract testable logic from the ProjectCard and ProjectFilter
 * Astro components, specifically project validation and filtering.
 */

import type { Project, ProjectRole } from "../data/projects";

const VALID_ROLES: ProjectRole[] = ["Backend", "Full-Stack"];

/**
 * Validates that a project object has all required fields for a complete project card.
 *
 * A valid project must have:
 * - A non-empty title
 * - A non-empty description
 * - A non-empty thumbnailUrl
 * - A non-empty thumbnailAlt
 * - At least one technology
 * - A valid role ("Backend" or "Full-Stack")
 *
 * @param project - The project object to validate
 * @returns true if the project has all required fields for a complete card
 */
export function validateProjectCompleteness(project: Project): boolean {
  if (!project.title || project.title.trim().length === 0) return false;
  if (!project.description || project.description.trim().length === 0) return false;
  if (!project.thumbnailUrl || project.thumbnailUrl.trim().length === 0) return false;
  if (!project.thumbnailAlt || project.thumbnailAlt.trim().length === 0) return false;
  if (!project.technologies || project.technologies.length === 0) return false;
  if (!VALID_ROLES.includes(project.role)) return false;

  return true;
}

/**
 * Filters a list of projects by a selected technology.
 *
 * When the filter is "Semua", all projects are returned.
 * Otherwise, only projects whose technologies array includes the filter value are returned.
 *
 * This mirrors the client-side filtering logic in ProjectFilter.astro.
 *
 * @param projects - The list of projects to filter
 * @param filter - The technology filter to apply, or "Semua" for all projects
 * @returns The filtered list of projects
 */
export function filterProjects(projects: Project[], filter: string): Project[] {
  if (filter === "Semua") {
    return projects;
  }

  return projects.filter((project) =>
    project.technologies.includes(filter)
  );
}
