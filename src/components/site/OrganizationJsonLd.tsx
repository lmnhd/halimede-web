import React from "react";
import type { CompanyInfo } from "../../../app/halimede-types";

/** Structured data for the company. City and state only, never a street address. */
export default function OrganizationJsonLd({ company }: { company: CompanyInfo }) {
  const organization = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: company.name,
    url: company.url,
    logo: `${company.url}/icon.png`,
    description: company.description,
    email: company.email,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Jacksonville",
      addressRegion: "FL",
      addressCountry: "US",
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(organization).replace(/</g, "\\u003c"),
      }}
    />
  );
}
