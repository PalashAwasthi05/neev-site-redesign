import archiveBays from "@/assets/product-editorial/archive-bays.webp";
import partitionStudy from "@/assets/product-editorial/storage-partition.webp";
import transferStudy from "@/assets/product-editorial/transfer-rail.webp";
import { useLocation } from "react-router-dom";
import archiveArt from "@/assets/archive-atrium.webp";
import consultingArt from "@/assets/consulting-model.webp";
import { Archive, Disposition, Governance, Mask, Retrieval, Scanner } from "./product-art/Records";
import { Analysis, Migration, Monitoring, Partition, Scheduler, Storage, Suite } from "./product-art/Systems";

const drawings = {
  archive: { box: "-195 -118 357 266", art: <Archive /> },
  search: { box: "-141 -133 330 350", art: <Retrieval /> },
  analysis: { box: "-161 -118 347 298", art: <Analysis /> },
  monitoring: { box: "-115 -129 345 283", art: <Monitoring /> },
  governance: { box: "-175 -55 389 259", art: <Governance /> },
  mask: { box: "-225 -97 409 283", art: <Mask /> },
  purge: { box: "-120 -160 325 355", art: <Disposition /> },
  split: { box: "-169 -71 358 273", art: <Partition /> },
  migration: { box: "-110 -100 375 326", art: <Migration /> },
  retired: { box: "-167 -124 407 340", art: <Migration retired /> },
  workflow: { box: "-125 -65 399 270", art: <Scanner /> },
  loader: { box: "-125 -65 399 270", art: <Scanner loader /> },
  schedule: { box: "-158 -66 349 260", art: <Scheduler /> },
  volume: { box: "-177 -96 355 311", art: <Storage /> },
  managed: { box: "-136 -120 325 323", art: <Storage managed /> },
  cloud: { box: "-162 -117 357 300", art: <Suite kind="cloud" /> },
  sap: { box: "-161 -139 347 310", art: <Suite kind="sap" /> },
  suite: { box: "-157 -120 338 341", art: <Suite kind="suite" /> },
};

type Drawing = keyof typeof drawings;
const prints = { atrium: archiveArt, studio: consultingArt, bays: archiveBays, partition: partitionStudy, transfer: transferStudy };
type Print = keyof typeof prints;
type Illustration = Drawing | Print;
function isPrint(illustration: Illustration): illustration is Print {
  return Object.prototype.hasOwnProperty.call(prints, illustration);
}
const productArt: Record<string, Illustration> = {
  "/archive-platform": "atrium",
  "/consulting": "studio",
  "/data-archiving-solutions": "bays",
  "/sap-retrieve-archive-data": "search",
  "/data-volume-management/data-volume-analysis": "analysis",
  "/data-volume-management/monitoring": "monitoring",
  "/data-governance-compliance": "partition",
  "/data-masking-sap-ecc-sap-hana": "mask",
  "/data-purging-disposition": "purge",
  "/data-carve-out": "split",
  "/s4-hana-migration": "transfer",
  "/decommissioning-legacy-systems": "retired",
  "/document-automation-solution": "workflow",
  "/archive-automation": "schedule",
  "/data-volume-management-sap": "volume",
  "/daaas": "managed",
  "/content-suite-in-cloud": "cloud",
  "/content-suite-in-sap": "sap",
  "/neev-content-suite": "suite",
};

export default function ProductVisual({ kind }: { kind?: Drawing }) {
  const { pathname } = useLocation();
  const illustration = kind ?? productArt[pathname.replace(/\/$/, "")] ?? "archive";
  if (isPrint(illustration)) {
    return <div className="product-print" aria-hidden="true">
      <img src={prints[illustration]} width={illustration === "atrium" || illustration === "studio" ? 1448 : 1440} height={illustration === "atrium" || illustration === "studio" ? 1086 : 960} alt="" decoding="async" />
    </div>;
  }

  const drawing = drawings[illustration];
  return <div className="product-visual" data-illustration={illustration} data-motion-loop aria-hidden="true">
    <svg viewBox={drawing.box} fill="none" focusable="false" strokeLinecap="round" strokeLinejoin="round">
      <g className="art-object">{drawing.art}</g>
    </svg>
  </div>;
}
