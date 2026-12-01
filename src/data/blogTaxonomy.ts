// Blog taxonomy: single source of truth for categories & tags.
// Keyed by post slug so both the listing/detail pages and the sitemap
// generator can read the same data without importing image assets.

export const CATEGORIES = [
  "Archiving",
  "S/4HANA Migration",
  "Data Management",
  "Content Management",
  "Automation",
  "Compliance & Governance",
  "Events",
  "Strategy",
] as const;

export type BlogCategory = (typeof CATEGORIES)[number];

export interface PostTaxonomy {
  category: BlogCategory;
  tags: string[];
}

// slug -> { category, tags }
export const postTaxonomy: Record<string, PostTaxonomy> = {
  "mongodb-local-nyc-2026-beyond-the-ai-demo": {
    category: "Events",
    tags: ["MongoDB", "AI", "Legacy Decommissioning"],
  },
  "sap-s4hana-cloud-certified-content-management-solution": {
    category: "Content Management",
    tags: ["Content Suite in SAP", "S/4HANA Cloud", "Clean Core", "Certification"],
  },
  "cost-of-delaying-archiving-greenfield-s4hana-implementation": {
    category: "S/4HANA Migration",
    tags: ["Greenfield", "Data Archiving", "S/4HANA"],
  },
  "integrating-sap-data-across-tiers-other-enterprise-systems": {
    category: "Data Management",
    tags: ["Data Integration", "SAP", "AI"],
  },
  "2026-data-ai-trends-you-can-act-on": {
    category: "Strategy",
    tags: ["AI", "Data Strategy", "Trends"],
  },
  "how-to-manage-sap-archived-data-and-documents-without-complex-middleware": {
    category: "Archiving",
    tags: ["Content Suite in SAP", "Middleware", "Document Management"],
  },
  "tech-connect-teched-next-era-of-data-and-ai": {
    category: "Events",
    tags: ["SAP TechEd", "ASUG", "AI"],
  },
  "hidden-cost-delaying-sap-archiving-s-4hana-migration-brownfield": {
    category: "S/4HANA Migration",
    tags: ["Brownfield", "Data Archiving", "TCO"],
  },
  "mongodb-local-nyc-2025-practical-notes-for-enterprise-archiving-ai-content-suite-in-cloud": {
    category: "Events",
    tags: ["MongoDB", "Content Suite in Cloud", "AI"],
  },
  "archive-automation-sap-reduces-tco-enhances-compliance": {
    category: "Automation",
    tags: ["Archive Automation", "TCO", "Compliance"],
  },
  "sap-adk-files-role-data-archiving": {
    category: "Archiving",
    tags: ["ADK", "SAP", "Compliance"],
  },
  "why-sap-s-4hana-migrations-stall-remove-roadblocks": {
    category: "S/4HANA Migration",
    tags: ["Data Governance", "Data Volume Management", "Roadmap"],
  },
  "choosing-between-cloud-and-on-premise-archiving-sap": {
    category: "Archiving",
    tags: ["Cloud", "On-Premise", "SAP"],
  },
  "data-management-challenges-sap-how-to-overcome": {
    category: "Data Management",
    tags: ["SAP", "Governance", "Retention"],
  },
  "optimize-sap-data-storage-for-performance-efficiency": {
    category: "Data Management",
    tags: ["Storage", "Performance", "Cost Optimization"],
  },
  "best-practices-sap-data-governance": {
    category: "Compliance & Governance",
    tags: ["Data Governance", "Security", "SAP"],
  },
  "industry-specific-data-lifecycle-strategies": {
    category: "Strategy",
    tags: ["Data Lifecycle", "Manufacturing", "Compliance"],
  },
  "how-data-volume-management-drives-operational-efficiency-sap": {
    category: "Data Management",
    tags: ["Data Volume Management", "SAP", "Efficiency"],
  },
  "5-mistakes-companies-make-s4hana-migrations": {
    category: "S/4HANA Migration",
    tags: ["Best Practices", "Planning", "Data Archiving"],
  },
  "legacy-system-decommissioning-retiring-systems": {
    category: "Archiving",
    tags: ["Legacy Decommissioning", "Compliance", "Data Retention"],
  },
  "reflections-from-asug-tech-connect-2024": {
    category: "Events",
    tags: ["ASUG", "SAP", "Clean Core"],
  },
  "transforming-document-workflow-automation": {
    category: "Automation",
    tags: ["Document Automation", "Workflow", "Compliance"],
  },
  "ensuring-compliance-global-data-protection-laws": {
    category: "Compliance & Governance",
    tags: ["GDPR", "CCPA", "Data Privacy"],
  },
  "data-retention-striking-the-goldilocks-zone-between-compliance-and-accessibility": {
    category: "Compliance & Governance",
    tags: ["Data Retention", "Compliance", "Accessibility"],
  },
  "optimizing-your-s-4hana-journey-the-crucial-role-of-data-archiving": {
    category: "S/4HANA Migration",
    tags: ["Data Archiving", "S/4HANA", "Automation"],
  },
  "the-power-of-reports-and-kpi-monitors-to-maximize-data-archiving-efficiency": {
    category: "Data Management",
    tags: ["Data Volume Management", "KPI", "Reporting"],
  },
  "archiving-for-compliance-meeting-regulatory-demands": {
    category: "Compliance & Governance",
    tags: ["HIPAA", "SOX", "GDPR", "Archiving"],
  },
  "effective-strategies-data-archiving-automation-sap": {
    category: "Automation",
    tags: ["Archive Automation", "Data Archiving", "SAP"],
  },
  "role-of-data-archiving-in-s4hana-journey": {
    category: "S/4HANA Migration",
    tags: ["Data Archiving", "S/4HANA", "Migration"],
  },
  "effective-strategies-for-data-archiving": {
    category: "Archiving",
    tags: ["Data Archiving", "Retention", "BI"],
  },
  "transitioning-sap-ecc-to-s4hana": {
    category: "S/4HANA Migration",
    tags: ["ECC", "S/4HANA", "Data Archiving"],
  },
  "understanding-data-compliance-components": {
    category: "Compliance & Governance",
    tags: ["Data Compliance", "GDPR", "HIPAA", "CCPA"],
  },
  "enterprise-data-document-management-insights-from-mongodb-nyc-conference": {
    category: "Events",
    tags: ["MongoDB", "Vector Search", "LLM"],
  },
};

export function slugify(value: string): string {
  return value
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/\//g, "-")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function categorySlug(category: string): string {
  return slugify(category);
}

export function tagSlug(tag: string): string {
  return slugify(tag);
}

export function getTaxonomy(slug: string): PostTaxonomy | undefined {
  return postTaxonomy[slug];
}

/** All categories that have at least one post, sorted alphabetically. */
export function getAllCategories(): BlogCategory[] {
  const set = new Set<BlogCategory>();
  Object.values(postTaxonomy).forEach((t) => set.add(t.category));
  return [...set].sort();
}

/** All tags in use, sorted alphabetically. */
export function getAllTags(): string[] {
  const set = new Set<string>();
  Object.values(postTaxonomy).forEach((t) => t.tags.forEach((tag) => set.add(tag)));
  return [...set].sort();
}

export function findCategoryBySlug(slug: string): BlogCategory | undefined {
  return getAllCategories().find((c) => categorySlug(c) === slug);
}

export function findTagBySlug(slug: string): string | undefined {
  return getAllTags().find((t) => tagSlug(t) === slug);
}

/** All post slugs that match a given category. */
export function slugsInCategory(category: BlogCategory): string[] {
  return Object.entries(postTaxonomy)
    .filter(([, t]) => t.category === category)
    .map(([slug]) => slug);
}

/** All post slugs that match a given tag. */
export function slugsWithTag(tag: string): string[] {
  return Object.entries(postTaxonomy)
    .filter(([, t]) => t.tags.includes(tag))
    .map(([slug]) => slug);
}
