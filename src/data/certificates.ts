export type CertificateEntry = {
  title: string;
  issuer: string;
  date: string;
  description?: string;
  preview?: string;
  previewType?: "image" | "pdf";
  verificationUrl?: string;
};

export const certificateEntries: CertificateEntry[] = [
  {
    title: "KKN–PLP and Teaching Assistance Program Certificate",
    issuer: "TK Islam Silmi Samarinda",
    date: "14 October 2026",
    preview: "/certificates/ser-3.png",
    previewType: "image",
    description:
      "Certificate of participation and completion for the KKN–PLP and teaching assistance activities held from 13 July to 9 October 2026 at FKIP Universitas Mulawarman.",
  },
  {
    title: "Research Dissemination Participant Certificate",
    issuer: "PG PAUD Universitas Mulawarman",
    date: "12 June 2026",
    preview: "/certificates/ser-4.jpg",
    previewType: "image",
    description:
      "Certificate of participation in a research dissemination activity on the theme “Parenting Patterns of the Banjar Community.”",
  },
  {
    title: "MEDIFO Member Certificate",
    issuer: "HIMA PG PAUD FKIP Universitas Mulawarman",
    date: "Period 2024/2025",
    preview: "/certificates/ser-5.jpg",
    previewType: "image",
    description:
      "Certificate recognizing Atiq Kartika as a member of the Media and Information Division (MEDIFO) during the HIMA PG PAUD management period 2024/2025.",
  },
  {
    title: "HIMA PG PAUD Board Membership Certificate",
    issuer: "HIMA PG PAUD FKIP Universitas Mulawarman",
    date: "14 December 2024",
    preview: "/certificates/ser-1.jpg",
    previewType: "image",
    description:
      "Certificate recognizing Atiq Kartika as a board member of HIMA PG PAUD for the 2023/2024 period.",
  },
  {
    title: "Pemira and Mubes Committee Certificate",
    issuer: "HIMA PG PAUD FKIP Universitas Mulawarman",
    date: "14 December 2024",
    preview: "/certificates/ser-2.jpg",
    previewType: "image",
    description:
      "Certificate recognizing Atiq Kartika as a committee member for the Pemira and Mubes event organized by HIMA PG PAUD.",
  },
];
