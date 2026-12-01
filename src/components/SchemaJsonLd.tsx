import { Helmet } from "react-helmet-async";

export interface Breadcrumb {
  name: string;
  path: string; // absolute path starting with "/"
}

type SchemaType =
  | "Service"
  | "SoftwareApplication"
  | "AboutPage"
  | "ContactPage"
  | "CollectionPage";

interface SchemaJsonLdProps {
  name: string;
  description: string;
  /** Absolute path for this page, starting with "/" */
  path: string;
  /** Breadcrumb trail ending with the current page */
  breadcrumbs: Breadcrumb[];
  sameAs?: string[];
  /** Schema.org @type — defaults to "Service" */
  type?: SchemaType;
  /** Service only — defaults to name */
  serviceType?: string;
  /** SoftwareApplication only */
  applicationSubCategory?: string;
  /** SoftwareApplication only — emitted only when provided */
  operatingSystem?: string;
}

const SITE = "https://neevdata.com";

/** Ensure a path always ends with a trailing slash, matching canonicals/sitemap. */
const withSlash = (p: string) => (p.endsWith("/") ? p : `${p}/`);

const SchemaJsonLd = ({
  name,
  description,
  path,
  breadcrumbs,
  sameAs,
  type = "Service",
  serviceType,
  applicationSubCategory,
  operatingSystem,
}: SchemaJsonLdProps) => {
  const url = `${SITE}${withSlash(path)}`;

  let primary: Record<string, unknown>;

  if (type === "SoftwareApplication") {
    primary = {
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      name,
      description,
      url,
      applicationCategory: "BusinessApplication",
    };
    if (applicationSubCategory) primary.applicationSubCategory = applicationSubCategory;
    if (operatingSystem) primary.operatingSystem = operatingSystem;
    primary.provider = { "@id": `${SITE}/#organization` };
  } else if (type === "AboutPage" || type === "ContactPage" || type === "CollectionPage") {
    primary = {
      "@context": "https://schema.org",
      "@type": type,
      name,
      description,
      url,
      isPartOf: { "@id": `${SITE}/#website` },
    };
    if (type === "AboutPage") {
      primary.mainEntity = { "@id": `${SITE}/#organization` };
    }
  } else {
    primary = {
      "@context": "https://schema.org",
      "@type": "Service",
      serviceType: serviceType ?? name,
      name,
      description,
      url,
      provider: { "@id": `${SITE}/#organization` },
      areaServed: "Worldwide",
    };
  }

  if (sameAs && sameAs.length) primary.sameAs = sameAs;

  const breadcrumbList = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: breadcrumbs.map((b, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: b.name,
      item: `${SITE}${withSlash(b.path)}`,
    })),
  };

  return (
    <Helmet>
      <script type="application/ld+json">{JSON.stringify(primary)}</script>
      <script type="application/ld+json">
        {JSON.stringify(breadcrumbList)}
      </script>
    </Helmet>
  );
};

export default SchemaJsonLd;
