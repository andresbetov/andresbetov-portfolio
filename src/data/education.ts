export type EducationCredential = {
  label: string;
  href: string;
};

export type Degree = {
  title: string;
  period: string;
  detailLabel: string;
  detailTitle: string;
  description: string;
  credential: EducationCredential;
};

export type Institution = {
  id: string;
  name: string;
  years: string;
  degrees: readonly Degree[];
};

export const educationSection = {
  index: "03",
  label: "CREDENTIALS",
  title: "ACADEMIC FOUNDATION",
  meta: "2 INSTITUTIONS · 3 PROGRAMS",
} as const;

export const institutions: readonly Institution[] = [
  {
    id: "ecci",
    name: "Universidad ECCI",
    years: "2021 — 2026",
    degrees: [
      {
        title: "Systems Engineering",
        period: "JANUARY 2024 — MAY 2026",
        detailLabel: "AWARD",
        detailTitle: "National Saber Pro 2025 recognition",
        description:
          "Ranked among Colombia's top-performing test takers: 94th percentile overall, 98th in Quantitative Reasoning and 96th in Software Design.",
        credential: {
          label: "View credential",
          href: "https://wallet.xertify.co/certificates/8E2CFD29A008",
        },
      },
      {
        title: "Technologist in Software Development",
        period: "AUGUST 2021 — NOVEMBER 2023",
        detailLabel: "AWARD",
        detailTitle: "Academic Excellence Scholarship",
        description:
          "Recognized for strong results in technical coursework and demonstrated academic merit.",
        credential: {
          label: "View credential",
          href: "https://wallet.xertify.co/certificates/8E2CFD29A001",
        },
      },
    ],
  },
  {
    id: "el-bosque",
    name: "Universidad El Bosque",
    years: "2021",
    degrees: [
      {
        title: "Misión TIC 2022",
        period: "APRIL 2021 — DECEMBER 2021",
        detailLabel: "DIGITAL TALENT INITIATIVE",
        detailTitle: "Programming & Web Application Development",
        description:
          "Developed skills in Python, Java, SQL and REST APIs to build, test and deploy web applications in agile teams.",
        credential: {
          label: "View credential",
          href: "https://drive.google.com/file/d/1OYCJL38A55OEpjeo5soQ7lWWB_1TFBFm/view?usp=sharing",
        },
      },
    ],
  },
];
