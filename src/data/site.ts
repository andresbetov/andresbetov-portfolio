export type SocialLink = {
  id: "linkedin" | "github" | "x";
  label: string;
  href: string;
};

export const site = {
  lang: "en",
  // Metadata-only values: explicit so the head never guesses a region or
  // parses the visible X link for an account handle.
  ogLocale: "en_US",
  xHandle: "@andresbetov",
  name: "Andrés Bermúdez",
  title: "Andrés Bermúdez — Backend Software Engineer",
  description:
    "Engineering portfolio of Andrés Bermúdez, a Bogotá-based backend engineer building distributed systems and computational tools with Java, Spring, and Python.",
  // Keep aligned with --color-bg-base for the browser chrome.
  themeColor: "#0a1128",
  email: "andres@andresbetov.com",
  // Single CV source for the Hero, mobile menu, and Footer actions.
  cv: "https://files.andresbetov.com/cv-andres-bermudez-en.pdf",
  cvLabel: "View CV",
  socials: [
    {
      id: "linkedin",
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/andresbetov/",
    },
    {
      id: "github",
      label: "GitHub",
      href: "https://github.com/andresbetov",
    },
    {
      id: "x",
      label: "X",
      href: "https://x.com/andresbetov",
    },
  ] satisfies readonly SocialLink[],
} as const;
