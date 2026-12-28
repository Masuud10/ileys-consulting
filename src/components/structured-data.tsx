import { origin, pages, siteName, type SitePath } from "@/lib/seo";

const organizationId = origin + "/#organization";
const siteId = origin + "/#website";
const areaServed = ["Somalia", "Kenya", "Ethiopia", "South Sudan", "Djibouti"];

const organization = {
  "@type": "Organization",
  "@id": organizationId,
  name: siteName,
  legalName: "ILEYS Research, Training and Consulting Company",
  url: origin + "/",
  logo: origin + "/ileys-icon.png",
  foundingDate: "2015",
  email: "ileys.rtcc@gmail.com",
  telephone: ["+252615575496", "+254716211499"],
  areaServed,
  address: [
    {
      "@type": "PostalAddress",
      streetAddress: "Airport Road, Wadajir District",
      addressLocality: "Mogadishu",
      addressCountry: "SO",
    },
    {
      "@type": "PostalAddress",
      streetAddress: "Kolaba Enterprises Ltd, Off Enterprise Road",
      addressLocality: "Nairobi",
      addressCountry: "KE",
    },
  ],
};

const website = {
  "@type": "WebSite",
  "@id": siteId,
  name: siteName,
  alternateName: organization.legalName,
  url: origin + "/",
  publisher: { "@id": organizationId },
  inLanguage: "en",
};

const pageTypes: Partial<Record<SitePath, string>> = {
  "/about": "AboutPage",
  "/contact": "ContactPage",
};

export function StructuredData({ path }: { path: SitePath }) {
  const { title, description } = pages[path];
  const url = origin + path;
  const graph: object[] = [
    {
      "@type": pageTypes[path] ?? "WebPage",
      "@id": url + "#webpage",
      name: title,
      url,
      description,
      inLanguage: "en",
      isPartOf: { "@id": siteId },
      publisher: { "@id": organizationId },
      ...(path === "/" ? {} : { breadcrumb: { "@id": url + "#breadcrumb" } }),
    },
  ];

  if (path === "/" || path === "/contact" || path === "/about") {
    graph.push(organization, website);
  }
  if (path !== "/") {
    graph.push({
      "@type": "BreadcrumbList",
      "@id": url + "#breadcrumb",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: origin + "/" },
        {
          "@type": "ListItem",
          position: 2,
          name: title.split(" | ")[0],
          item: url,
        },
      ],
    });
  }
  if (path === "/services" || path === "/training") {
    const services =
      path === "/training"
        ? [["Training and capacity building", ""]]
        : [
            ["Research, measurement, learning and evaluation", "#research"],
            ["Third-party monitoring and verification", "#monitoring"],
            ["Strategic consulting and customized training", "#consulting"],
          ];
    for (const [name, anchor] of services) {
      graph.push({
        "@type": "Service",
        name,
        url: url + anchor,
        provider: {
          "@type": "Organization",
          "@id": organizationId,
          name: siteName,
        },
        areaServed,
        mainEntityOfPage: { "@id": url + "#webpage" },
      });
    }
  }
  const json = JSON.stringify({
    "@context": "https://schema.org",
    "@graph": graph,
  });
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: json.replace(/</g, "\\u003c") }}
    />
  );
}
