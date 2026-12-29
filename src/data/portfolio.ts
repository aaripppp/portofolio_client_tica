export type PortfolioEntry = {
  title: string;
  titleId?: string;
  category: string;
  categoryId?: string;
  year: string;
  yearId?: string;
  description: string;
  descriptionId?: string;
  thumbnail?: string;
  documentation?: string[];
  externalUrl?: string;
};

export const portfolioEntries: PortfolioEntry[] = [
  {
    title: "School Activity with Young Children",
    titleId: "Kegiatan Sekolah Bersama Anak Usia Dini",
    category: "Educational Activity",
    categoryId: "Kegiatan Edukasi",
    year: "",
    description:
      "A group activity with young children and teachers in an outdoor school setting.",
    descriptionId:
      "Kegiatan bersama anak usia dini dan guru di lingkungan sekolah.",
    thumbnail: "/portfolio/work-1.jpg",
  },
  {
    title: "Outdoor School Activity",
    titleId: "Kegiatan Sekolah di Luar Ruangan",
    category: "Educational Activity",
    categoryId: "Kegiatan Edukasi",
    year: "",
    description:
      "Young children participating in an outdoor activity with an accompanying adult.",
    descriptionId:
      "Anak-anak mengikuti kegiatan di luar ruangan bersama pendamping.",
    thumbnail: "/portfolio/work-2.jpg",
  },
  {
    title: "Classroom Learning Activity",
    titleId: "Kegiatan Pembelajaran di Kelas",
    category: "Teaching Activity",
    categoryId: "Kegiatan Mengajar",
    year: "",
    description:
      "A classroom learning session with young children. The second image documents the same classroom activity from another angle.",
    descriptionId:
      "Kegiatan pembelajaran bersama anak usia dini. Foto kedua mendokumentasikan kegiatan kelas yang sama dari sudut pandang berbeda.",
    thumbnail: "/portfolio/work-3.jpg",
    documentation: ["/portfolio/work-4.jpg"],
  },
  {
    title: "Classroom Group Activity",
    titleId: "Kegiatan Kelompok di Kelas",
    category: "Educational Activity",
    categoryId: "Kegiatan Edukasi",
    year: "",
    description:
      "A group activity with young children and teachers in a classroom environment.",
    descriptionId:
      "Kegiatan kelompok bersama anak usia dini dan guru di lingkungan kelas.",
    thumbnail: "/portfolio/work-5.jpg",
  },
  {
    title: "Hands-on Learning Activity",
    titleId: "Kegiatan Pembelajaran Praktik",
    category: "Learning Activity",
    categoryId: "Kegiatan Pembelajaran",
    year: "",
    description:
      "Young children taking part in a hands-on classroom activity using building blocks.",
    descriptionId:
      "Anak-anak mengikuti kegiatan pembelajaran praktik menggunakan balok di dalam kelas.",
    thumbnail: "/portfolio/work-6.png",
  },
];
