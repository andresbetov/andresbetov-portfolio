export type NavItem = {
  index: string;
  label: string;
  href: string;
};

export const navigation: readonly NavItem[] = [
  { index: "01", label: "Projects", href: "#01-projects" },
  { index: "02", label: "Experience", href: "#02-experience" },
  { index: "03", label: "Education", href: "#03-education" },
  { index: "04", label: "Contact", href: "#04-contact" },
];
