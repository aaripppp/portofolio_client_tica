export type ExperienceCategory =
  | "Work Experience"
  | "Teaching Experience"
  | "Internship"
  | "Organization"
  | "Volunteering";

export type ExperienceEntry = {
  organization: string;
  position: string;
  category: ExperienceCategory;
  period: string;
  description: string;
  logo?: string;
  documentation?: string;
};

export const experienceEntries: ExperienceEntry[] = [
  {
    organization: "TK Islam Silmi Samarinda",
    position: "Community Service Student (KKN)",
    category: "Volunteering",
    period: "2026",
    description:
      "Conducted toilet training education for parents, participated in educational programs, and engaged in activities with young children.",
  },
  {
    organization: "TK Islam Silmi Samarinda",
    position: "Teaching Practicum and Teaching Assistant",
    category: "Teaching Experience",
    period: "2026",
    description:
      "Conducted school environment observations, assisted teachers during learning activities, prepared educational learning materials, supported children in the classroom, and assisted with classroom administration.",
  },
  {
    organization: "HIMA PG PAUD FKIP Universitas Mulawarman – Kabinet LAKSA",
    position: "Media and Information Division Member (MEDIFO)",
    category: "Organization",
    period: "Two Terms",
    description:
      "Supported content management, event documentation, social media management, and the distribution of organizational information.",
  },
];
