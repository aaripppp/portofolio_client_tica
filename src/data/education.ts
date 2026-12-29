export type EducationEntry = {
  institution: string;
  degree: string;
  degreeId?: string;
  field: string;
  fieldId?: string;
  period: string;
  description: string;
  descriptionId?: string;
  logo?: string;
};

export const educationEntries: EducationEntry[] = [
  {
    institution: "Universitas Mulawarman",
    degree: "Early Childhood Teacher Education",
    degreeId: "Pendidikan Guru Pendidikan Anak Usia Dini",
    field: "PG PAUD · Active Student",
    fieldId: "PG PAUD · Mahasiswa Aktif",
    period: "2023 – Present",
    description:
      "Current student in the Early Childhood Teacher Education program.",
    descriptionId:
      "Mahasiswa aktif pada program Pendidikan Guru Pendidikan Anak Usia Dini (PG PAUD).",
  },
  {
    institution: "SMA Negeri 11 Samarinda",
    degree: "Senior High School",
    degreeId: "SMA / Sekolah Menengah Atas",
    field: "",
    fieldId: "",
    period: "2020 – 2023",
    description: "Senior high school education.",
    descriptionId: "Pendidikan sekolah menengah atas.",
  },
  {
    institution: "SMP Negeri 17 Samarinda",
    degree: "Junior High School",
    degreeId: "SMP / Sekolah Menengah Pertama",
    field: "",
    fieldId: "",
    period: "2017 – 2020",
    description: "Junior high school education.",
    descriptionId: "Pendidikan sekolah menengah pertama.",
  },
];
