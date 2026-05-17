import { describe, it, expect } from "vitest";
import { profile } from "../profile";
import { skills, codingApproaches } from "../skills";
import { projects } from "../projects";
import { experiences } from "../experience";

describe("Profile data", () => {
  it("should have correct identity fields", () => {
    expect(profile.fullName).toBe("Arif Fadhila Sastra Negara");
    expect(profile.professionalTitle).toBe(
      "Full-Stack Developer | Backend Specialist",
    );
  });

  it("should have a summary of max 2 sentences", () => {
    const sentenceCount = profile.summary
      .split(/[.!?]+/)
      .filter((s) => s.trim().length > 0).length;
    expect(sentenceCount).toBeLessThanOrEqual(2);
  });

  it("should have a non-empty aboutDescription", () => {
    expect(profile.aboutDescription.length).toBeGreaterThan(0);
  });

  it("should have correct photo fields", () => {
    expect(profile.photoUrl).toBe("/images/profile.webp");
    expect(profile.photoAlt).toBe("Foto profesional Arif Fadhila Sastra Negara");
  });

  it("should have at least one achievement", () => {
    expect(profile.achievements.length).toBeGreaterThan(0);
  });

  it("should have correct social links", () => {
    expect(profile.socialLinks.github).toBe(
      "https://github.com/afadhilasn",
    );
    expect(profile.socialLinks.linkedin).toBe(
      "https://www.linkedin.com/in/afadhilasn/",
    );
  });

  it("should have correct contact info", () => {
    expect(profile.contactInfo.email).toBe("work.afadhilasn@gmail.com");
    expect(profile.contactInfo.phone).toBe("085156897213");
  });
});

describe("Skills data", () => {
  it("should have primary skills: Laravel, Go, PostgreSQL, Tailwind CSS, Node.js", () => {
    const primaryNames = skills
      .filter((s) => s.isPrimary)
      .map((s) => s.name)
      .sort();
    expect(primaryNames).toEqual(
      ["Go", "Laravel", "Node.js", "PostgreSQL", "Tailwind CSS"].sort(),
    );
  });

  it("should have proficiency values between 0 and 100", () => {
    for (const skill of skills) {
      expect(skill.proficiency).toBeGreaterThanOrEqual(0);
      expect(skill.proficiency).toBeLessThanOrEqual(100);
    }
  });

  it("should have valid categories for all skills", () => {
    const validCategories = [
      "backend",
      "frontend",
      "database",
      "devops",
      "other",
    ];
    for (const skill of skills) {
      expect(validCategories).toContain(skill.category);
    }
  });

  it("should have three coding approaches: AI, Manual, Hybrid", () => {
    const types = codingApproaches.map((a) => a.type).sort();
    expect(types).toEqual(["ai", "both", "manual"]);
  });
});

describe("Projects data", () => {
  it("should have at least 3 projects", () => {
    expect(projects.length).toBeGreaterThanOrEqual(3);
  });

  it("should have valid role for each project", () => {
    for (const project of projects) {
      expect(["Backend", "Full-Stack"]).toContain(project.role);
    }
  });

  it("should have at least one technology per project", () => {
    for (const project of projects) {
      expect(project.technologies.length).toBeGreaterThan(0);
    }
  });

  it("should include a mix of Laravel and Go projects", () => {
    const hasLaravel = projects.some((p) =>
      p.technologies.includes("Laravel"),
    );
    const hasGo = projects.some((p) => p.technologies.includes("Go"));
    expect(hasLaravel).toBe(true);
    expect(hasGo).toBe(true);
  });

  it("should have unique ids", () => {
    const ids = projects.map((p) => p.id);
    expect(new Set(ids).size).toBe(ids.length);
  });
});

describe("Experience data", () => {
  it("should have at least one experience entry", () => {
    expect(experiences.length).toBeGreaterThan(0);
  });

  it("should be sorted by startDate descending (most recent first)", () => {
    for (let i = 1; i < experiences.length; i++) {
      expect(experiences[i - 1].startDate >= experiences[i].startDate).toBe(
        true,
      );
    }
  });

  it("should have valid date formats (YYYY-MM)", () => {
    const datePattern = /^\d{4}-\d{2}$/;
    for (const exp of experiences) {
      expect(exp.startDate).toMatch(datePattern);
      if (exp.endDate !== null) {
        expect(exp.endDate).toMatch(datePattern);
      }
    }
  });

  it("should cover approximately 5 years of experience", () => {
    const earliest = experiences[experiences.length - 1].startDate;
    const latest =
      experiences[0].endDate ?? new Date().toISOString().slice(0, 7);
    const startYear = parseInt(earliest.split("-")[0]);
    const endYear = parseInt(latest.split("-")[0]);
    expect(endYear - startYear).toBeGreaterThanOrEqual(4);
  });

  it("should have unique ids", () => {
    const ids = experiences.map((e) => e.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("should have at least one technology per experience", () => {
    for (const exp of experiences) {
      expect(exp.technologies.length).toBeGreaterThan(0);
    }
  });
});
