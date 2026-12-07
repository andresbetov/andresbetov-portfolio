export type ExperienceContribution = {
  index: string;
  label: string;
  title: string;
  description: string;
};

export type ExperienceRole = {
  company: string;
  contract: string;
  role: string;
  summary: string;
  period: string;
  location: string;
  contributionsLabel: string;
  contributions: readonly ExperienceContribution[];
};

export const experienceSection = {
  index: "02",
  label: "EXPERIENCE",
  title: "INDUSTRY EXPERIENCE",
  meta: "1 ROLE\u00A0\u00A0·\u00A0\u00A07 MONTHS",
} as const;

export const experience: ExperienceRole = {
  company: "MURABY",
  contract: "INTERNSHIP",
  role: "Process Digitization Intern",
  summary:
    "Supported client process digitization through digital form design, configuration, and structured information capture.",
  period: "FEBRUARY 2023 — AUGUST 2023  ·  7 MONTHS",
  location: "BOGOTÁ, COLOMBIA  ·  HYBRID",
  contributionsLabel: "CORE CONTRIBUTIONS",
  contributions: [
    {
      index: "01",
      label: "REQUIREMENTS",
      title: "Translate process needs",
      description:
        "Used client requirements to define each form's structure and content.",
    },
    {
      index: "02",
      label: "FORM CONFIGURATION",
      title: "Configure and refine",
      description:
        "Designed new forms and modified existing ones within Muraby's platform.",
    },
    {
      index: "03",
      label: "INFORMATION HANDLING",
      title: "Structure collected data",
      description:
        "Organized captured information to support operational process management.",
    },
  ],
};
