export type SkillCategory =
  | "backend"
  | "frontend"
  | "database"
  | "devops"
  | "other";

export type CodingApproach = "ai" | "manual" | "both";

export interface Skill {
  name: string;
  icon: string;
  category: SkillCategory;
  isPrimary: boolean;
}

export interface CodingApproachItem {
  type: CodingApproach;
  label: string;
  description: string;
  icon: string;
}

export const skills: Skill[] = [
  {
    name: "Laravel",
    icon: "laravel",
    category: "backend",
    isPrimary: true,
  },
  {
    name: "Go",
    icon: "go",
    category: "backend",
    isPrimary: true,
  },
  {
    name: "PostgreSQL",
    icon: "postgresql",
    category: "database",
    isPrimary: true,
  },
  {
    name: "CodeIgniter",
    icon: "codeigniter",
    category: "backend",
    isPrimary: false,
  },
  {
    name: "Tailwind CSS",
    icon: "tailwindcss",
    category: "frontend",
    isPrimary: false,
  },
  {
    name: "Bootstrap",
    icon: "bootstrap",
    category: "frontend",
    isPrimary: false,
  },
  {
    name: "Node.js",
    icon: "nodejs",
    category: "backend",
    isPrimary: false,
  },
  {
    name: "MySQL",
    icon: "mysql",
    category: "database",
    isPrimary: false,
  },
  {
    name: "TypeScript",
    icon: "typescript",
    category: "backend",
    isPrimary: false,
  },
  {
    name: "Git",
    icon: "git",
    category: "other",
    isPrimary: false,
  },
  {
    name: "VS Code",
    icon: "vscode",
    category: "other",
    isPrimary: false,
  },
];

export const codingApproaches: CodingApproachItem[] = [
  {
    type: "ai",
    label: "AI-Assisted",
    description:
      "Memanfaatkan AI tools untuk mempercepat development, code review, dan debugging.",
    icon: "robot",
  },
  {
    type: "manual",
    label: "Manual Coding",
    description:
      "Menulis kode secara manual dengan pemahaman mendalam terhadap logika dan arsitektur.",
    icon: "code",
  },
  {
    type: "both",
    label: "Hybrid",
    description:
      "Menggabungkan kekuatan AI dan coding manual untuk hasil yang optimal dan efisien.",
    icon: "merge",
  },
];
