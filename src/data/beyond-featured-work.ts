export type BeyondFeaturedWorkContent = {
  eyebrow: string;
  title: string;
  description: string;
  action: {
    label: string;
    href: string;
  };
};

export const beyondFeaturedWork: BeyondFeaturedWorkContent = {
  eyebrow: "BEYOND THE FEATURED WORK",
  title: "More engineering work to explore.",
  description:
    "Discover additional software projects, research experiments and technical explorations not featured here.",
  action: {
    label: "Explore the full collection",
    href: "https://github.com/andresbetov?tab=repositories",
  },
};
