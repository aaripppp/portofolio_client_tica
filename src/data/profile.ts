export const profileIdentity = {
  fullName: "Atiq Kartika",
  nickname: "Tika",
  location: "Samarinda, East Kalimantan, Indonesia",
  institution: "Universitas Mulawarman",
  studyProgram: "PG PAUD",
  professionalHeadline: "Early Childhood Education Student",
} as const;

export const heroContent = {
  greeting: "Hello, I'm",
  name: `${profileIdentity.nickname}.`,
  introduction: profileIdentity.professionalHeadline,
  description: "Passionate about early childhood education, creativity, and digital media.",
} as const;

export const aboutContent = {
  eyebrow: "A little context",
  heading: "A Little About Me",
  biography: [
    "Atiq Kartika, commonly known as Tika, is an Early Childhood Teacher Education student at Universitas Mulawarman. She is interested in early childhood education, creativity, design, media, and information.",
    "Tika has been active in HIMA PG PAUD for two terms as a member of the MEDIFO Division. She has also taken part in KKN, PLP, and teaching assistance in kindergarten settings.",
    "Disciplined, responsible, organized, communicative, and adaptable, she enjoys learning new things, developing her creativity, and growing her skills in education and creative media.",
  ],
  education: {
    label: "Education",
    value: "PG PAUD at Universitas Mulawarman",
  },
  interests: {
    label: "Interests",
    value: "Early childhood education, creativity, design, media, and information",
  },
  goals: {
    label: "Career direction",
    value: "To be defined as her educational and creative journey develops",
  },
} as const;
