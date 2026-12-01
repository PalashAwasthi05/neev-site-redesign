// Full list of blog posts with hero image assets. Imported by the
// blog listing, category/tag archive pages, and detail-page related-post
// widgets. Kept separate from `blogTaxonomy.ts` because this file pulls in
// Vite asset URLs — the taxonomy module stays free of asset imports so the
// sitemap generator can read it.

import greenfieldHero from "@/assets/blog/greenfield-archiving-hero.webp";
import mongoNyc2026Hero from "@/assets/blog/mongodb-local-nyc-2026-keynote.jpg.asset.json";
import integratingTiersHero from "@/assets/blog/integrating-sap-data-across-tiers-hero.webp";
import trends2026Hero from "@/assets/blog/2026-data-ai-trends-hero.jpg";
import middlewareFreeHero from "@/assets/blog/middleware-free-archives-hero.webp";
import techConnectHero from "@/assets/blog/tech-connect-teched-hero.webp";
import brownfieldHero from "@/assets/blog/brownfield-archiving-hero.webp";
import mongoNycHero from "@/assets/blog/mongodb-nyc-2025-hero.webp";
import archiveAutoHero from "@/assets/blog/archive-automation-hero.png.asset.json";
import adkFilesHero from "@/assets/blog/ADK_Files_and_Their_Role_in_Effective_Data_Archiving.png.asset.json";
import s4StallHero from "@/assets/blog/s4hana-stall-hero.webp";
import cloudVsOnPremHero from "@/assets/blog/cloud-vs-onprem-hero.webp";
import dataMgmtChallengesHero from "@/assets/blog/data-mgmt-challenges-hero.webp";
import optimizeStorageHero from "@/assets/blog/optimize-storage-hero.jpg";
import dataGovernanceHero from "@/assets/blog/data-governance-hero.jpg";
import industryLifecycleHero from "@/assets/blog/industry-lifecycle-hero.webp";
import dvmEfficiencyHero from "@/assets/blog/dvm-efficiency-hero.jpg";
import s4hanaMistakesHero from "@/assets/blog/s4hana-mistakes-hero.jpg";
import legacyDecommissioningHero from "@/assets/blog/legacy-decommissioning-hero.webp";
import asugTechConnect2024Hero from "@/assets/blog/asug-tech-connect-2024-hero.webp";
import documentWorkflowAutomationHero from "@/assets/blog/document-workflow-automation-hero.webp";
import globalDataProtectionHero from "@/assets/blog/global-data-protection-hero.webp";
import dataRetentionGoldilocksHero from "@/assets/blog/data-retention-goldilocks-hero.jpg";
import optimizingS4hanaArchivingHero from "@/assets/blog/optimizing-s4hana-archiving-hero.jpg";
import reportsKpiMonitorsHero from "@/assets/blog/reports-kpi-monitors-hero.jpg";
import archivingForComplianceHero from "@/assets/blog/archiving-for-compliance-hero.jpg";
import sapArchiveAutomationStrategiesHero from "@/assets/blog/sap-archive-automation-strategies-hero.jpg";
import roleOfArchivingS4hanaHero from "@/assets/blog/role-of-archiving-s4hana-hero.jpg";
import effectiveDataArchivingHero from "@/assets/blog/effective-data-archiving-hero.jpg";
import transitioningEccS4hanaHero from "@/assets/blog/transitioning-ecc-s4hana-hero.jpg";
import dataComplianceComponentsHero from "@/assets/blog/data-compliance-components-hero.jpg";
import mongoDbNycInsightsHero from "@/assets/blog/mongodb-nyc-insights-hero.jpg";
import sapS4hanaCloudCertifiedHero from "@/assets/blog/sap-s4hana-cloud-certified-content-management-neev.webp";

export interface BlogPost {
  title: string;
  slug: string;
  excerpt: string;
  date: string;
  /** ISO for sorting */
  isoDate: string;
  author: string;
  image: string;
  imageAlt: string;
}

export const blogPosts: BlogPost[] = [
  {
    title: "MongoDB.local NYC 2026: Beyond the AI Demo",
    slug: "mongodb-local-nyc-2026-beyond-the-ai-demo",
    excerpt:
      "What separates an impressive AI demo from something you would actually trust inside an enterprise?",
    date: "October 1, 2026",
    isoDate: "2026-10-01",
    author: "Vishal Awasthi",
    image: mongoNyc2026Hero.url,
    imageAlt:
      "Keynote speaker on the MongoDB.local NYC 2026 main stage, with MongoDB.local branding on the screen behind him and live demo displays flanking the audience",
  },
  {
    title:
      "SAP S/4HANA Cloud Certified Content Management Solution",
    slug: "sap-s4hana-cloud-certified-content-management-solution",
    excerpt:
      "Why an SAP S/4HANA Cloud certified content management solution matters — and how dual public/private edition certification supports Clean Core, compliance, and scale.",
    date: "May 27, 2026",
    isoDate: "2026-05-27",
    author: "Ila Awasthi",
    image: sapS4hanaCloudCertifiedHero,
    imageAlt:
      "Neev Content Suite — SAP S/4HANA Cloud certified content management solution",
  },
  {
    title:
      "Cost of Delaying Archiving in a Greenfield S/4HANA Implementation",
    slug: "cost-of-delaying-archiving-greenfield-s4hana-implementation",
    excerpt:
      "Greenfield S/4HANA has a clean story—but pretending history disappears creates a split world where ECC becomes the reluctant system of record for the past. Learn why archiving before go-live compounds value across the entire program.",
    date: "February 15, 2026",
    isoDate: "2026-02-15",
    author: "Jason Boyer",
    image: greenfieldHero,
    imageAlt:
      "The False Economy of Clean Slate Why Delaying Archiving in a Greenfield S4HANA Implementation Still Costs You Millions",
  },
  {
    title:
      "Integrating SAP Data Across All Tiers for Seamless Operations",
    slug: "integrating-sap-data-across-tiers-other-enterprise-systems",
    excerpt:
      "Most SAP integration designs focus on getting today's transactions flowing between systems. But the newest pressure on enterprise data isn't just operational speed, it's intelligence.",
    date: "January 15, 2026",
    isoDate: "2026-01-15",
    author: "Jason Boyer",
    image: integratingTiersHero,
    imageAlt: "Integrating SAP Data Across All Tiers for Seamless Operations",
  },
  {
    title:
      "2026 Enterprise Data & AI Trends for SAP Leaders",
    slug: "2026-data-ai-trends-you-can-act-on",
    excerpt:
      "As we wrap up 2025, one theme is unmistakable across the industry conferences and countless customer conversations: the experimentation phase is over.",
    date: "December 18, 2025",
    isoDate: "2025-12-18",
    author: "Ila Awasthi",
    image: trends2026Hero,
    imageAlt:
      "Planning for 2026 — 6 Enterprise Data & AI Trends You Can Actually Act On",
  },
  {
    title:
      "Manage SAP Archived Data and Documents Without Complex Middleware",
    slug: "how-to-manage-sap-archived-data-and-documents-without-complex-middleware",
    excerpt:
      "For many SAP teams, storing, retrieving, and governing archived content feels more like navigating a maze than a modern process. Legacy setups often rely on layers of middleware just to access records that should be one click away.",
    date: "December 8, 2025",
    isoDate: "2025-12-08",
    author: "Vishal Awasthi",
    image: middlewareFreeHero,
    imageAlt:
      "How to Manage SAP Archived Data and Documents Without Complex Middleware",
  },
  {
    title:
      "From Tech Connect to TechEd: What these SAP Shows Tell Us About the Next Era of Data and AI",
    slug: "tech-connect-teched-next-era-of-data-and-ai",
    excerpt:
      "Two SAP events – Tech Connect in Louisville and TechEd in Berlin – unfolded almost simultaneously this year. Taken together, the shows told a remarkably consistent story.",
    date: "November 19, 2025",
    isoDate: "2025-11-19",
    author: "Vishal Awasthi",
    image: techConnectHero,
    imageAlt:
      "From Tech Connect to TechEd — What these SAP Shows Tell Us About the Next Era of Data and AI",
  },
  {
    title:
      "Hidden Cost of Delaying SAP Archiving - Brownfield S/4HANA Migration",
    slug: "hidden-cost-delaying-sap-archiving-s-4hana-migration-brownfield",
    excerpt:
      "Every CIO and IT leader preparing for a brownfield SAP S/4HANA migration has heard the same reassurance: 'We'll handle archiving later.' Yet postponing data archiving is one of the most expensive mistakes enterprises make.",
    date: "November 14, 2025",
    isoDate: "2025-11-14",
    author: "Pete Luttmann",
    image: brownfieldHero,
    imageAlt:
      "Hidden costs of delaying Data archiving in S/4HANA migration — brownfield edition",
  },
  {
    title:
      "MongoDB.local NYC 2025: Practical notes for enterprise archiving, AI, and why our Content Suite in Cloud bets on MongoDB",
    slug: "mongodb-local-nyc-2025-practical-notes-for-enterprise-archiving-ai-content-suite-in-cloud",
    excerpt:
      "Notes from MongoDB.local NYC 2025: Search + Vector Search for self-managed deployments, Voyage AI embeddings, AMP, and how Content Suite in Cloud uses MongoDB.",
    date: "October 7, 2025",
    isoDate: "2025-10-07",
    author: "Vishal Awasthi",
    image: mongoNycHero,
    imageAlt: "MongoDB.local NYC 2025 Perspectives",
  },
  {
    title:
      "Archive Automation in SAP: Cut TCO & Enhance Compliance",
    slug: "archive-automation-sap-reduces-tco-enhances-compliance",
    excerpt:
      "If 60–80% of your SAP database is inactive, why pay premium prices to keep it? See how archive automation lowers TCO, accelerates S/4HANA, and protects compliance.",
    date: "September 22, 2025",
    isoDate: "2025-09-22",
    author: "Ila Awasthi",
    image: archiveAutoHero.url,
    imageAlt:
      "Archive Automation in SAP for cost reduction, secure data storage, and compliance",
  },
  {
    title:
      "Understanding SAP ADK Files and Their Role in Effective Data Archiving",
    slug: "sap-adk-files-role-data-archiving",
    excerpt:
      "SAP ADK files are the backbone of compliant, retrievable archiving. Learn how they work and how to make them part of an audit-ready, S/4HANA-ready strategy.",
    date: "September 18, 2025",
    isoDate: "2025-09-18",
    author: "Jason Boyer",
    image: adkFilesHero.url,
    imageAlt: "ADK Files and Their Role in Effective Data Archiving",
  },
  {
    title:
      "Why SAP S/4HANA Migrations Stall & How to Fix It",
    slug: "why-sap-s-4hana-migrations-stall-remove-roadblocks",
    excerpt:
      "S/4HANA programs stall on data — bloated databases, lingering legacy systems, weak governance. Here's how to remove the roadblocks and accelerate your roadmap.",
    date: "July 28, 2025",
    isoDate: "2025-07-28",
    author: "Jason Boyer",
    image: s4StallHero,
    imageAlt: "Why SAP S/4HANA Migrations Stall",
  },
  {
    title:
      "Choosing Between Cloud and On-Premise Archiving: Pros and Cons for SAP Users",
    slug: "choosing-between-cloud-and-on-premise-archiving-sap",
    excerpt:
      "Cloud or on-premise SAP archiving? Compare cost, scalability, performance, compliance, and integration to choose the right model—or a hybrid—for your landscape.",
    date: "June 17, 2025",
    isoDate: "2025-06-17",
    author: "Pete Luttmann",
    image: cloudVsOnPremHero,
    imageAlt:
      "Choosing Between Cloud and On-Premise Archiving: Pros and Cons for SAP Users",
  },
  {
    title:
      "Data Management Challenges in SAP and How to Overcome",
    slug: "data-management-challenges-sap-how-to-overcome",
    excerpt:
      "From runaway data growth to fragmented retention and manual workflows — the seven most common SAP data management challenges and how to solve them sustainably.",
    date: "June 10, 2025",
    isoDate: "2025-06-10",
    author: "Vishal Awasthi",
    image: dataMgmtChallengesHero,
    imageAlt: "Data Management Challenges in SAP",
  },
  {
    title:
      "Optimize SAP Data Storage for Cost Efficiency and Performance",
    slug: "optimize-sap-data-storage-for-performance-efficiency",
    excerpt:
      "Classify, tier, archive and automate. A practical playbook for SAP data storage that balances performance, compliance, and long-term cost efficiency.",
    date: "May 5, 2025",
    isoDate: "2025-05-05",
    author: "Vishal Awasthi",
    image: optimizeStorageHero,
    imageAlt: "Optimizing SAP Data Storage",
  },
  {
    title:
      "Best Practices for SAP Data Governance: Ensuring Security and Accuracy",
    slug: "best-practices-sap-data-governance",
    excerpt:
      "From ownership and master data quality to lifecycle, security, automation and culture — best practices that turn SAP data governance into a strategic asset.",
    date: "April 20, 2025",
    isoDate: "2025-04-20",
    author: "Pete Luttmann",
    image: dataGovernanceHero,
    imageAlt: "Best Practices for SAP Data Governance",
  },
  {
    title:
      "Industry-Specific Data Lifecycle Strategies: Tailoring Solutions for Manufacturing, Oil & Gas, and More",
    slug: "industry-specific-data-lifecycle-strategies",
    excerpt:
      "Manufacturing, oil & gas, financial services, and healthcare each demand different data lifecycle strategies. Here's how to tailor archiving, compliance and access by sector.",
    date: "March 13, 2025",
    isoDate: "2025-03-13",
    author: "Megan Liu",
    image: industryLifecycleHero,
    imageAlt: "Industry-Specific Data Lifecycle Strategies",
  },
  {
    title:
      "How Data Volume Management Drives Operational Efficiency in SAP",
    slug: "how-data-volume-management-drives-operational-efficiency-sap",
    excerpt:
      "A structured Data Volume Management strategy keeps SAP lean, lowers costs, and de-risks S/4HANA migration. The components, benefits, and best practices that work.",
    date: "February 12, 2025",
    isoDate: "2025-02-12",
    author: "Vishal Awasthi",
    image: dvmEfficiencyHero,
    imageAlt: "How Data Volume Management Drives Operational Efficiency in SAP",
  },
  {
    title:
      "Top 5 Mistakes Companies Make During S/4HANA Migrations and How to Avoid Them",
    slug: "5-mistakes-companies-make-s4hana-migrations",
    excerpt:
      "From weak planning and bloated data to over-customization and rushed testing — the five biggest S/4HANA migration mistakes and how to avoid each one.",
    date: "January 30, 2025",
    isoDate: "2025-01-30",
    author: "Jason Boyer",
    image: s4hanaMistakesHero,
    imageAlt:
      "Top 5 Mistakes Companies Make During S/4HANA Migrations and How to Avoid Them",
  },
  {
    title:
      "Legacy System Decommissioning: Retiring Systems Without Losing Critical Data",
    slug: "legacy-system-decommissioning-retiring-systems",
    excerpt:
      "A structured approach to retiring legacy systems — assessment, archiving, validation and shutdown — that protects historical data and meets compliance.",
    date: "January 14, 2025",
    isoDate: "2025-01-14",
    author: "Jason Boyer",
    image: legacyDecommissioningHero,
    imageAlt:
      "Legacy System Decommissioning: Retiring Systems Without Losing Critical Data",
  },
  {
    title:
      "Reflections From ASUG Tech Connect 2024",
    slug: "reflections-from-asug-tech-connect-2024",
    excerpt:
      "Neev's leadership team shares takeaways from ASUG Tech Connect 2024 — clean core, serverless architectures, and what's next for SAP modernization.",
    date: "December 16, 2024",
    isoDate: "2024-12-16",
    author: "Neev Events Team",
    image: asugTechConnect2024Hero,
    imageAlt: "Reflections From ASUG Tech Connect 2024",
  },
  {
    title:
      "Transforming Document Workflows with Automation: Benefits and Use Cases",
    slug: "transforming-document-workflow-automation",
    excerpt:
      "Document workflow automation cuts errors, accelerates approvals and strengthens compliance. The benefits, real-world use cases, and how to roll it out.",
    date: "December 10, 2024",
    isoDate: "2024-12-10",
    author: "Pete Luttmann",
    image: documentWorkflowAutomationHero,
    imageAlt:
      "Transforming Document Workflows with Automation: Benefits and Use Cases",
  },
  {
    title:
      "Ensuring Compliance with Global Data Protection Laws: A Guide for Enterprises",
    slug: "ensuring-compliance-global-data-protection-laws",
    excerpt:
      "Navigating GDPR, CCPA, APPI and more — how enterprises can retain, secure and audit data across SAP and non-SAP systems while staying compliant globally.",
    date: "November 20, 2024",
    isoDate: "2024-11-20",
    author: "Jason Boyer",
    image: globalDataProtectionHero,
    imageAlt:
      "Ensuring Compliance with Global Data Protection Laws: A Guide for Enterprises",
  },
  {
    title:
      "The Power of Reports and KPI Monitors to Maximize Data Archiving Efficiency",
    slug: "the-power-of-reports-and-kpi-monitors-to-maximize-data-archiving-efficiency",
    excerpt:
      "Find data growth hotspots, sustain footprint reduction, and benchmark archiving performance with the right DVM reports and KPI monitors.",
    date: "November 5, 2024",
    isoDate: "2024-11-05",
    author: "Jason Boyer",
    image: reportsKpiMonitorsHero,
    imageAlt:
      "The Power of Reports and KPI Monitors to Maximize Data Archiving Efficiency",
  },
  {
    title:
      "Data Retention: Striking the Goldilocks Zone Between Compliance and Accessibility",
    slug: "data-retention-striking-the-goldilocks-zone-between-compliance-and-accessibility",
    excerpt:
      "Balance regulatory data retention obligations with the accessibility your business needs — practical strategies for an effective retention policy.",
    date: "October 1, 2024",
    isoDate: "2024-10-01",
    author: "Jason Boyer",
    image: dataRetentionGoldilocksHero,
    imageAlt:
      "Data Retention: Striking the Goldilocks Zone Between Compliance and Accessibility",
  },
  {
    title:
      "Optimizing Your S/4HANA Journey: The Crucial Role of Data Archiving",
    slug: "optimizing-your-s-4hana-journey-the-crucial-role-of-data-archiving",
    excerpt:
      "Why archiving — backed by automation, cloud storage and a serverless content archive — is the linchpin of a faster, leaner S/4HANA migration.",
    date: "September 23, 2024",
    isoDate: "2024-09-23",
    author: "Jason Boyer",
    image: optimizingS4hanaArchivingHero,
    imageAlt:
      "Optimizing Your S/4HANA Journey: The Crucial Role of Data Archiving",
  },
  {
    title:
      "Archiving for Compliance: Meeting Regulatory Demands in the Digital Age",
    slug: "archiving-for-compliance-meeting-regulatory-demands",
    excerpt:
      "How modern digital archiving and best practices help enterprises meet HIPAA, SOX, GDPR and SEC requirements while strengthening governance.",
    date: "May 8, 2024",
    isoDate: "2024-05-08",
    author: "Thomas Langner",
    image: archivingForComplianceHero,
    imageAlt:
      "Archiving for Compliance: Meeting Regulatory Demands in the Digital Age",
  },
  {
    title:
      "Scaling Business Operations: Effective Strategies for Data Archiving and Automation in SAP",
    slug: "effective-strategies-data-archiving-automation-sap",
    excerpt:
      "How combining data archiving with SAP archive automation controls system footprint, sustains performance, and enables scalable, agile growth.",
    date: "March 14, 2024",
    isoDate: "2024-03-14",
    author: "Hiren Chitalia",
    image: sapArchiveAutomationStrategiesHero,
    imageAlt:
      "Effective Strategies for Data Archiving and Automation in SAP",
  },
  {
    title:
      "The Role of Data Archiving in Your S/4HANA Journey: A Neev Data Perspective",
    slug: "role-of-data-archiving-in-s4hana-journey",
    excerpt:
      "Beyond reducing database size, archiving accelerates the S/4HANA journey by improving performance, simplifying migration, lowering storage costs and securing compliance.",
    date: "September 3, 2024",
    isoDate: "2024-09-03",
    author: "Jason Boyer",
    image: roleOfArchivingS4hanaHero,
    imageAlt:
      "The Role of Data Archiving in Your S/4HANA Journey: A Neev Perspective",
  },
  {
    title:
      "Effective Strategies for Data Archiving",
    slug: "effective-strategies-for-data-archiving",
    excerpt:
      "From discoverable archives to retention policy and tool selection — practical strategies that turn data archiving into a foundation for compliance, BI and ML.",
    date: "August 8, 2023",
    isoDate: "2023-08-08",
    author: "Jason Boyer",
    image: effectiveDataArchivingHero,
    imageAlt: "Effective Strategies for Data Archiving",
  },
  {
    title:
      "Remove Roadblocks to Roadmap: Shrinking Complexity in Transitioning from SAP ECC to S/4HANA",
    slug: "transitioning-sap-ecc-to-s4hana",
    excerpt:
      "How aggressive archiving and seamless access to historical data shrink the size, cost and risk of an SAP ECC to S/4HANA migration.",
    date: "December 20, 2023",
    isoDate: "2023-12-20",
    author: "Megan Liu",
    image: transitioningEccS4hanaHero,
    imageAlt:
      "Remove Roadblocks to Roadmap: Shrinking Complexity in Transitioning from SAP ECC to S/4HANA",
  },
  {
    title:
      "What is Data Compliance",
    slug: "understanding-data-compliance-components",
    excerpt:
      "An enterprise primer on data compliance — the regulations that matter (GDPR, HIPAA, GLBA, FTC, CCPA), why retention and destruction policies matter, and how Neev helps.",
    date: "November 8, 2023",
    isoDate: "2023-11-08",
    author: "Thomas Langner",
    image: dataComplianceComponentsHero,
    imageAlt: "What is Data Compliance",
  },
  {
    title:
      "Enterprise Data and Document Management Insights from the MongoDB NYC Conference",
    slug: "enterprise-data-document-management-insights-from-mongodb-nyc-conference",
    excerpt:
      "Takeaways from MongoDB.local NYC: integrated vector DB for LLMs, the convergence of full-text and context-based search, and federated search to data lakes.",
    date: "July 3, 2023",
    isoDate: "2023-07-03",
    author: "Vishal Awasthi",
    image: mongoDbNycInsightsHero,
    imageAlt:
      "Enterprise Data and Document Management Insights from the MongoDB NYC Conference",
  },
];

/** Posts sorted newest-first by ISO date. */
export function getSortedPosts(): BlogPost[] {
  return [...blogPosts].sort((a, b) => b.isoDate.localeCompare(a.isoDate));
}

export function getPostsBySlugs(slugs: string[]): BlogPost[] {
  const set = new Set(slugs);
  return getSortedPosts().filter((p) => set.has(p.slug));
}
