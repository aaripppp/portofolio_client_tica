export type SkillGroup = {
  label: string;
  description: string;
  items: {
    name: string;
    icon: "professional" | "interpersonal" | "digital" | "language";
  }[];
};

export const skillGroups: SkillGroup[] = [
  {
    label: "Interpersonal skills",
    description: "Ways Tika collaborates and works with others.",
    items: [
      { name: "Communication", icon: "interpersonal" },
      { name: "Teamwork", icon: "interpersonal" },
      { name: "Time Management", icon: "interpersonal" },
      { name: "Adaptability", icon: "interpersonal" },
    ],
  },
  {
    label: "Personal strengths",
    description: "Personal qualities reflected in Tika's work and learning.",
    items: [
      { name: "Discipline", icon: "professional" },
      { name: "Responsibility", icon: "professional" },
      { name: "Creativity", icon: "professional" },
      { name: "Attention to Detail", icon: "professional" },
      { name: "Organization", icon: "professional" },
    ],
  },
  {
    label: "Creative & digital skills",
    description: "Creative and media capabilities Tika has developed.",
    items: [
      { name: "Visual Content Editing", icon: "digital" },
      { name: "Graphic Design with Canva", icon: "digital" },
      { name: "Photography and Video Documentation", icon: "digital" },
      { name: "Social Media Management", icon: "digital" },
    ],
  },
  {
    label: "Educational skills",
    description: "A learning-focused capability connected to Tika's field of study.",
    items: [
      { name: "Early Childhood Learning Media Development", icon: "professional" },
    ],
  },
];
