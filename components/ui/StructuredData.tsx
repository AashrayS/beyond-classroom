import { camp, faq, founders, hero } from "@/lib/content";

/** Facts for search engines (schema.org). Uses only what the page itself says. */
export function StructuredData() {
  const org = `${camp.url}/#polygnan`;
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": org,
        name: camp.org,
        url: "https://www.polygnan.org",
        logo: `${camp.url}/images/polygnan-logo.png`,
        founder: founders.people.map((p) => ({ "@type": "Person", name: p.name, jobTitle: p.role })),
        ...(camp.email && { email: camp.email }),
      },
      { "@type": "WebSite", "@id": `${camp.url}/#site`, name: camp.name, url: camp.url, inLanguage: "en", publisher: { "@id": org } },
      { "@type": "Course", name: camp.name, description: hero.sub, url: camp.url, provider: { "@id": org } },
      {
        "@type": "FAQPage",
        mainEntity: faq.groups.flatMap((g) =>
          g.items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a.join(" ") } })),
        ),
      },
    ],
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}
