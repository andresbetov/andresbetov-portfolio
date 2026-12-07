import { institutions } from "./education";
import { hero } from "./hero";
import { site } from "./site";

// The owner explicitly consented to publishing the legal-name variants.
const legalNames = [
  "Julián Andrés Bermúdez Tovar",
  "Julian Andres Bermudez Tovar",
] as const;

export function createEntityGraph(canonicalUrl: URL) {
  const url = canonicalUrl.href;
  const websiteId = `${url}#website`;
  const profileId = `${url}#profile`;
  const personId = `${url}#person`;

  const awards = institutions.flatMap((institution) =>
    institution.degrees
      .filter((degree) => degree.detailLabel === "AWARD")
      .map((degree) => degree.detailTitle),
  );

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": websiteId,
        url,
        name: site.name,
        inLanguage: site.lang,
        publisher: { "@id": personId },
      },
      {
        "@type": "ProfilePage",
        "@id": profileId,
        url,
        name: site.title,
        description: site.description,
        isPartOf: { "@id": websiteId },
        mainEntity: { "@id": personId },
        inLanguage: site.lang,
      },
      {
        "@type": "Person",
        "@id": personId,
        name: site.name,
        alternateName: [
          "Andres Bermudez",
          site.xHandle.replace(/^@/, ""),
          ...legalNames,
        ],
        url,
        mainEntityOfPage: { "@id": profileId },
        jobTitle: hero.role,
        sameAs: site.socials.map((social) => social.href),
        alumniOf: institutions.map((institution) => ({
          "@type": "CollegeOrUniversity",
          name: institution.name,
        })),
        award: awards,
        knowsAbout: [
          "Distributed systems",
          "Microservices",
          "Java",
          "Spring",
          "Python",
          "PostgreSQL",
          "Docker",
          "Machine learning",
        ],
      },
    ],
  };
}
