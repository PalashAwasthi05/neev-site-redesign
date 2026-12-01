export type NetworkSpec = {
  title: string;
  input: string;
  engine: string;
  ports: string[];
  detail: string[];
  outputLabel: string;
};

export const networks = {
  platform: {
    title: "Cloud object storage", input: "SAP / non-SAP", engine: "Archive Platform",
    outputLabel: "Storage destination",
    ports: ["Amazon S3", "Azure Blob", "Google Cloud", "Oracle Cloud"],
    detail: ["Amazon S3", "Microsoft Azure Blob Storage", "Google Cloud Storage", "Oracle Cloud Object Storage"],
  },
  archive: {
    title: "Data storage and archiving", input: "Enterprise data", engine: "Archive Automation",
    outputLabel: "Archive content",
    ports: ["SAP data", "Documents"], detail: ["Structured business records", "Unstructured business documents"],
  },
  suite: {
    title: "Deployment models", input: "Business content", engine: "Neev Content Suite",
    outputLabel: "Deployment",
    ports: ["SAP", "Cloud"], detail: ["SAP On-Premise or RISE", "Non-SAP or Cloud Applications"],
  },
  cloud: {
    title: "API integration", input: "Applications", engine: "Content Suite in Cloud",
    outputLabel: "Service",
    ports: ["Content Search", "Content Loader", "Document Automation"], detail: ["Search and retrieval", "Mass document handling", "Document services"],
  },
  sap: {
    title: "SAP content interfaces", input: "SAP applications", engine: "Serverless SAP Archive",
    outputLabel: "Interface",
    ports: ["ArchiveLink", "DMS / KPro", "HTTP"], detail: ["ArchiveLink", "Document Management System / Knowledge Provider", "HTTP Content Server"],
  },
  retired: {
    title: "Access after decommissioning", input: "Legacy systems", engine: "Unified archive",
    outputLabel: "Retrieval",
    ports: ["SAP GUI", "Fiori", "Web portal"], detail: ["Archived business records in SAP GUI", "Archived business records in Fiori", "Archived business records in the web portal"],
  },
} satisfies Record<string, NetworkSpec>;

export type JobSpec = {title: string; stages: string[]; notes: string[]};
export const jobs = {
  schedule: {
    title: "Archive job sequence", stages: ["Write", "Store", "Delete"],
    notes: ["Write archive files", "Store the archive files", "Delete archived data from the source"],
  },
  service: {
    title: "Managed archiving", stages: ["Assess", "Configure", "Operate", "Validate", "Retrieve"],
    notes: ["Assess your SAP landscape", "Configure archive & retention rules", "Operate on a fixed schedule", "Validate and report", "Keep records searchable"],
  },
  volume: {
    title: "Data volume management", stages: ["Assess", "Define", "Transfer", "Monitor", "Access"],
    notes: ["Assess data growth and compliance needs", "Define retention and purge rules", "Transfer data to tiered storage", "Monitor volume trends and system health", "Access records for audits or reporting"],
  },
  consulting: {
    title: "Consulting delivery", stages: ["Assessment", "Implementation", "Handover"],
    notes: ["Inventory, KPI profiling and risk analysis", "Archive implementation and automation", "Admin training, runbooks and knowledge transfer"],
  },
} satisfies Record<string, JobSpec>;

export const decisions = {
  purge: {
    title: "Disposition decision",
    input: "Archived record",
    gate: "Retention policy",
    choices: ["Legal hold", "Retention active", "Retention expired"],
    results: ["Suspend disposition", "Retain record", "Eligible for purge"],
    notes: ["A legal hold suspends disposition until release.", "Retention rules define how long the record must be kept.", "A record can be considered for purge when its retention period expires and no hold applies."],
  },
  governance: {
    title: "Retention management",
    input: "Business record",
    gate: "Governance policy",
    choices: ["Legal hold", "Retention period", "Disposition"],
    results: ["Preserve for review", "Govern and retain", "Apply disposition rules"],
    notes: ["Keep records tied to litigation or audit.", "Apply retention rules across online and archived data.", "Use the applicable policy to determine the next action."],
  },
  carve: {
    title: "Selective data carve out",
    input: "Source landscape",
    gate: "Data selection",
    choices: ["Extract", "Mask", "Purge"],
    results: ["Selected business data", "Protected fields", "Selective removal"],
    notes: ["Move the selected business unit’s records to the target landscape.", "Apply masking to sensitive fields during separation.", "Apply selective purge to the defined SAP data set."],
  },
  migration: {
    title: "Migration scope",
    input: "SAP ECC",
    gate: "Data assessment",
    choices: ["Active data", "Historical data"],
    results: ["S/4HANA", "Searchable archive"],
    notes: ["Move the data needed for ongoing business operations.", "Keep historical records accessible without expanding the live HANA footprint."],
  },
  analysis: {
    title: "SAP table classification",
    input: "SAP metadata",
    gate: "Planner Agent",
    choices: ["System / Config", "Backup Only", "Reference Data", "Operational History", "Full Audit History"],
    results: ["Exclude from migration", "Compressed backup", "JSON catalog", "Indexed recent period", "Search and legal hold"],
    notes: ["Technical or customizing tables with no business retention value.", "Retain a compressed backup copy without a search index.", "Load master or catalog data on demand.", "Keep the recent period indexed and archive older records.", "Archive the full history with search and legal hold enabled."],
  },
};

export type DiagramKind = keyof typeof networks | keyof typeof jobs | keyof typeof decisions | "mask" | "capture" | "retrieve" | "monitor";
