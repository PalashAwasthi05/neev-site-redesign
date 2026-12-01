import s4hanaBottling from "@/assets/case-studies/editorial/bottling.webp";
import terrapure from "@/assets/case-studies/editorial/environment.webp";
import sapCloudArchiving from "@/assets/case-studies/editorial/cloud-archive.webp";
import effectiveDvm from "@/assets/case-studies/editorial/retail.webp";

export interface CaseStudySummary {
  title: string;
  slug: string;
  clientName?: string;
  industry?: string;
  date: string;
  isoDate: string;
  summary: string;
  image: string;
  imageAlt: string;
  tags: string[];
}

export const caseStudies: CaseStudySummary[] = [
  {
    title:
      "Streamlining S/4HANA Migration for a Large Beverage and Bottling Company in Plano, Texas",
    slug: "streamlining-s4hana-migration-large-beverage-bottling-company",
    clientName: "Large Beverage & Bottling Company",
    industry: "Beverage & Bottling",
    date: "April 8, 2025",
    isoDate: "2025-04-08",
    summary:
      "A Plano-based beverage and bottling leader cut a 24 TB SAP ECC footprint with pre-migration archiving to land safely on S/4HANA within a tight cutover window — then adopted DAaaS for ongoing data control.",
    image: s4hanaBottling,
    imageAlt: "A glass bottle casting a long shadow.",
    tags: ["S/4HANA Migration", "Data Archiving", "DAaaS"],
  },
  {
    title: "How Terrapure Transformed Its Content Management",
    slug: "how-terrapure-transformed-its-content-management",
    clientName: "Terrapure Environmental",
    industry: "Environmental Services",
    date: "September 23, 2024",
    isoDate: "2024-09-23",
    summary:
      "Terrapure replaced an aging, costly content management system with Neev's serverless content repository — accelerating SAP divestiture, cutting maintenance costs, and keeping critical documents compliant and accessible.",
    image: terrapure,
    imageAlt: "A reclaimed aluminum ingot.",
    tags: ["Content Management", "SAP Divestiture", "Cloud Migration"],
  },
  {
    title:
      "Enhancing SAP® Data Archiving with Neev's Cloud-Based Solutions",
    slug: "enhancing-sap-data-archiving-with-neevs-cloud-based-solutions",
    clientName: "Large Global Enterprise",
    industry: "Global Enterprise",
    date: "September 17, 2024",
    isoDate: "2024-09-17",
    summary:
      "A global enterprise moved SAP S/4HANA archiving to a cloud-based architecture with Neev — improving performance (-250 batch hours), reducing cost, and meeting strict retention and compliance requirements.",
    image: sapCloudArchiving,
    imageAlt: "An open archive folder holding a single sheet.",
    tags: ["SAP S/4HANA", "Cloud Archiving", "Compliance"],
  },
  {
    title:
      "From Data Overload to Retail Triumph: A Case Study in Effective Data Volume Management",
    slug: "from-data-overload-to-retail-triumph-effective-data-volume-management-case-study",
    clientName: "Global Consumer Electronics Retailer",
    industry: "Retail / Consumer Electronics",
    date: "July 24, 2024",
    isoDate: "2024-07-24",
    summary:
      "A global consumer-electronics retailer processing 25 billion transactions a year tamed runaway data growth with Neev's hybrid archiving and nearline storage model — gaining performance, scale, and audit-ready compliance.",
    image: effectiveDvm,
    imageAlt: "A curling paper receipt.",
    tags: ["Data Volume Management", "Retail", "Hybrid Archiving"],
  },
];
