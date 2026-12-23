import { links, person, siteUrl, updated } from "./content";

// ProfilePage + Person JSON-LD. sameAs and alternateName exist to separate him from the many other Jonathan Simmonses.
export function StructuredData() {
  const data = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "@id": `${siteUrl}/#page`,
    url: siteUrl,
    dateModified: updated,
    mainEntity: {
      "@type": "Person",
      "@id": `${siteUrl}/#person`,
      name: person.name,
      alternateName: person.alternateNames,
      url: siteUrl,
      image: `${siteUrl}${person.portrait}`,
      description: person.statement,
      jobTitle: person.jobTitles,
      worksFor: [
        { "@type": "Organization", name: "Product Matter", url: "https://productmatter.co" },
        { "@type": "Organization", name: "SALT", url: "https://saltinsure.com" },
      ],
      founder: [
        { "@type": "Organization", name: "Product Matter", url: "https://productmatter.co" },
        { "@type": "Organization", name: "SALT", url: "https://saltinsure.com" },
      ],
      knowsAbout: [
        "AI in software engineering",
        "Agentic infrastructure",
        "Product strategy",
        "Fractional product leadership",
        "Insurtech",
      ],
      sameAs: links.map((l) => l.href),
    },
  };

  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}
