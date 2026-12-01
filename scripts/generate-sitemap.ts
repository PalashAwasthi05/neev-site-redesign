// Runs before `vite dev` and `vite build` (predev/prebuild hooks).
// Writes a sitemap index plus per-section sitemaps to public/.

import { writeFileSync } from "fs";
import { resolve } from "path";

const BASE_URL = "https://neevdata.com";
const STYLESHEET = `<?xml-stylesheet type="text/xsl" href="/sitemap.xsl"?>`;

interface SitemapEntry {
  path: string;
  lastmod?: string;
  changefreq?: "always" | "hourly" | "daily" | "weekly" | "monthly" | "yearly" | "never";
  priority?: string;
}

const pages: SitemapEntry[] = [
  { path: "/", changefreq: "weekly", priority: "1.0" },
  { path: "/content-suite-in-cloud", changefreq: "monthly", priority: "0.8" },
  { path: "/content-suite-in-sap", changefreq: "monthly", priority: "0.8" },
  { path: "/data-volume-management-sap", changefreq: "monthly", priority: "0.8" },
  { path: "/archive-automation", changefreq: "monthly", priority: "0.8" },
  { path: "/data-volume-management/monitoring", changefreq: "monthly", priority: "0.7" },
  { path: "/data-volume-management/data-volume-analysis", changefreq: "monthly", priority: "0.7" },
  { path: "/sap-retrieve-archive-data", changefreq: "monthly", priority: "0.7" },
  { path: "/archive-platform", changefreq: "monthly", priority: "0.8" },
  { path: "/data-archiving-solutions", changefreq: "monthly", priority: "0.8" },
  { path: "/s4-hana-migration", changefreq: "monthly", priority: "0.8" },
  { path: "/daaas", changefreq: "monthly", priority: "0.8" },
  { path: "/consulting", changefreq: "monthly", priority: "0.7" },
  { path: "/data-governance-compliance", changefreq: "monthly", priority: "0.7" },
  { path: "/data-masking-sap-ecc-sap-hana", changefreq: "monthly", priority: "0.7" },
  { path: "/data-purging-disposition", changefreq: "monthly", priority: "0.7" },
  { path: "/data-carve-out", changefreq: "monthly", priority: "0.7" },
  { path: "/document-automation-solution", changefreq: "monthly", priority: "0.7" },
  { path: "/decommissioning-legacy-systems", changefreq: "monthly", priority: "0.7" },
  { path: "/neev-content-suite", changefreq: "monthly", priority: "0.7" },
  { path: "/about-us", changefreq: "monthly", priority: "0.6" },
  { path: "/contact", changefreq: "monthly", priority: "0.6" },
  { path: "/careers", changefreq: "monthly", priority: "0.6" },
  { path: "/blog", changefreq: "weekly", priority: "0.8" },
  { path: "/news", changefreq: "weekly", priority: "0.7" },
  { path: "/case-studies", changefreq: "monthly", priority: "0.8" },
  { path: "/privacy-policy", changefreq: "yearly", priority: "0.3" },
];

const blogPosts: string[] = [
  "mongodb-local-nyc-2026-beyond-the-ai-demo",
  "cost-of-delaying-archiving-greenfield-s4hana-implementation",
  "integrating-sap-data-across-tiers-other-enterprise-systems",
  "2026-data-ai-trends-you-can-act-on",
  "how-to-manage-sap-archived-data-and-documents-without-complex-middleware",
  "tech-connect-teched-next-era-of-data-and-ai",
  "hidden-cost-delaying-sap-archiving-s-4hana-migration-brownfield",
  "mongodb-local-nyc-2025-practical-notes-for-enterprise-archiving-ai-content-suite-in-cloud",
  "archive-automation-sap-reduces-tco-enhances-compliance",
  "sap-adk-files-role-data-archiving",
  "why-sap-s-4hana-migrations-stall-remove-roadblocks",
  "choosing-between-cloud-and-on-premise-archiving-sap",
  "data-management-challenges-sap-how-to-overcome",
  "optimize-sap-data-storage-for-performance-efficiency",
  "best-practices-sap-data-governance",
  "industry-specific-data-lifecycle-strategies",
  "how-data-volume-management-drives-operational-efficiency-sap",
  "5-mistakes-companies-make-s4hana-migrations",
  "legacy-system-decommissioning-retiring-systems",
  "reflections-from-asug-tech-connect-2024",
  "transforming-document-workflow-automation",
  "ensuring-compliance-global-data-protection-laws",
  "data-retention-striking-the-goldilocks-zone-between-compliance-and-accessibility",
  "optimizing-your-s-4hana-journey-the-crucial-role-of-data-archiving",
  "the-power-of-reports-and-kpi-monitors-to-maximize-data-archiving-efficiency",
  "archiving-for-compliance-meeting-regulatory-demands",
  "effective-strategies-data-archiving-automation-sap",
  "role-of-data-archiving-in-s4hana-journey",
  "effective-strategies-for-data-archiving",
  "transitioning-sap-ecc-to-s4hana",
  "understanding-data-compliance-components",
  "enterprise-data-document-management-insights-from-mongodb-nyc-conference",
  "sap-s4hana-cloud-certified-content-management-solution",
];

const newsPosts: string[] = [
  "neev-data-achieves-dual-sap-s-4hana-cloud-certification-for-content-suite",
  "neev-content-suite-in-cloud-now-available-on-sap-store",
  "neevdata-archive360-partnership-breakthrough-in-governing-operational-and-legacy-erp",
  "neev-content-suite-in-cloud-earns-sap-certification-for-clean-core-with-sap-s-4hana-cloud",
  "a-commitment-to-innovation",
  "neev-secures-soc-2-type-2-certification",
  "neev-and-eba-achieve-iso-certification",
  "recap-sap-partner-connect-sap-sapphire-2024",
  "serrala-consolidates-its-corestone-product-portfolio-new-company-neev",
];

const caseStudies: string[] = [
  "streamlining-s4hana-migration-large-beverage-bottling-company",
  "how-terrapure-transformed-its-content-management",
  "enhancing-sap-data-archiving-with-neevs-cloud-based-solutions",
  "from-data-overload-to-retail-triumph-effective-data-volume-management-case-study",
];


const blogEntries: SitemapEntry[] = blogPosts.map((slug) => ({
  path: `/blog/${slug}`, changefreq: "monthly", priority: "0.6",
}));
const newsEntries: SitemapEntry[] = newsPosts.map((slug) => ({
  path: `/news/${slug}`, changefreq: "monthly", priority: "0.6",
}));
const caseStudyEntries: SitemapEntry[] = caseStudies.map((slug) => ({
  path: `/case-studies/${slug}`, changefreq: "monthly", priority: "0.6",
}));
// Blog category and tag pages are intentionally excluded from the sitemap:
// they are filtered listing views marked noindex.


function withTrailingSlash(path: string) {
  return path.endsWith("/") ? path : `${path}/`;
}

function buildUrlset(entries: SitemapEntry[]) {
  const urls = entries.map((e) =>
    [
      `  <url>`,
      `    <loc>${BASE_URL}${withTrailingSlash(e.path)}</loc>`,
      e.lastmod ? `    <lastmod>${e.lastmod}</lastmod>` : null,
      e.changefreq ? `    <changefreq>${e.changefreq}</changefreq>` : null,
      e.priority ? `    <priority>${e.priority}</priority>` : null,
      `  </url>`,
    ].filter(Boolean).join("\n"),
  );
  return [
    `<?xml version="1.0" encoding="UTF-8"?>`,
    STYLESHEET,
    `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`,
    ...urls,
    `</urlset>`,
  ].join("\n");
}

function buildIndex(files: { file: string }[]) {
  const items = files.map(
    (f) => `  <sitemap>\n    <loc>${BASE_URL}/${f.file}</loc>\n  </sitemap>`,
  );
  return [
    `<?xml version="1.0" encoding="UTF-8"?>`,
    STYLESHEET,
    `<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`,
    ...items,
    `</sitemapindex>`,
  ].join("\n");
}

const outputs: { file: string; entries: SitemapEntry[] }[] = [
  { file: "sitemap-pages.xml", entries: pages },
  { file: "sitemap-blog.xml", entries: blogEntries },
  { file: "sitemap-news.xml", entries: newsEntries },
  { file: "sitemap-case-studies.xml", entries: caseStudyEntries },
  
];


for (const o of outputs) {
  writeFileSync(resolve(`public/${o.file}`), buildUrlset(o.entries));
}

writeFileSync(
  resolve("public/sitemap.xml"),
  buildIndex(outputs.map((o) => ({ file: o.file }))),
);

const total = outputs.reduce((n, o) => n + o.entries.length, 0);
console.log(`sitemap index + ${outputs.length} sub-sitemaps written (${total} URLs total)`);
