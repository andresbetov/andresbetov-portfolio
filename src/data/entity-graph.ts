import { institutions } from "./education";
import { hero } from "./hero";
import { site } from "./site";

// Verified profile facts, published only as structured text in the graph.
const thesis = {
  title:
    "Guide for Creating a Microservices Architecture with a Best Practices Approach",
  originalTitle:
    "Guía para la Creación de una Arquitectura de Microservicios con un Enfoque de Buenas Prácticas",
  url: "https://doi.org/10.5281/zenodo.23679956",
  published: "2026-10-27",
  degree: "Systems Engineering",
  institution: "Universidad ECCI",
} as const;

const certificate = {
  name: "EF SET English Certificate",
  result: "C1 Advanced, 66/100",
  issuer: "EF SET",
  url: "https://cert.efset.org/UKby9y",
  issued: "2025-09-01",
} as const;

const languages = ["Spanish", "English"] as const;
const location = { city: "Bogotá", countryCode: "CO" } as const;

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
        subjectOf: {
          "@type": "Thesis",
          "@id": `${url}#thesis`,
          name: thesis.title,
          alternateName: thesis.originalTitle,
          url: thesis.url,
          dateproductPublished: thesis.published,
          inLanguage: "es",
          author: { "@id": personId },
          inSupportOf: thesis.degree,
          sourceOrganization: {
            "@type": "CollegeOrUniversity",
            name: thesis.institution,
          },
        },
        hasCredential: {
          "@type": "EducationalOccupationalCredential",
          name: certificate.name,
          credentialCategory: certificate.result,
          recognizedBy: {
            "@type": "Organization",
            name: certificate.issuer,
          },
          url: certificate.url,
          dateCreated: certificate.issued,
        },
        knowsLanguage: languages.map((name) => ({
          "@type": "Language",
          name,
        })),
        address: {
          "@type": "PostalAddress",
          addressLocality: location.city,
          addressCountry: location.countryCode,
        },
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
