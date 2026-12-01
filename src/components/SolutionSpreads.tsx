import { useDiagramScroll } from "@/hooks/useDiagramScroll";
import type { ReactNode } from "react";
import { Archive, CalendarDays, Database, FileSpreadsheet, HardDrive, Layers3 } from "lucide-react";
import archiveBays from "@/assets/product-editorial/archive-bays.webp";
import storagePartition from "@/assets/product-editorial/storage-partition.webp";
import transferRail from "@/assets/product-editorial/transfer-rail.webp";

const editorialPhotos = { archiveBays, storagePartition, transferRail };

export function EditorialPhoto({ subject }: { subject: keyof typeof editorialPhotos }) {
  return <figure className="solution-photo" aria-hidden="true">
    <img alt="" src={editorialPhotos[subject]} width="1440" height="960" loading="lazy" decoding="async" />
  </figure>;
}

export function FeatureSpread({ children, art, reverse, ink }: {
  children: ReactNode;
  art: ReactNode;
  reverse?: boolean;
  ink?: boolean;
}) {
  return <div className="solution-spread" data-reverse={reverse || undefined} data-ink={ink || undefined}>
    <div className="solution-spread-copy">{children}</div>
    <div className="solution-spread-art">{art}</div>
  </div>;
}

/** Original explanatory plates. Labels name the mechanisms described in the adjoining copy. */
export function SAPAccessPlate() {
  const ref = useDiagramScroll<HTMLElement>();
  return <figure ref={ref} data-diagram-scroll className="solution-exhibit sap-access" aria-label="SAP access methods connected to the archive platform">
    <div className="access-protocols">
      {["ArchiveLink", "DMS", "KPro", "CMIS", "HTTP"].map(label => <span key={label}>{label}</span>)}
    </div>
    <svg className="access-wires" viewBox="0 0 110 220" preserveAspectRatio="none" aria-hidden="true">
      {[22, 66, 110, 154, 198].map((y, i) => <path key={y} pathLength={1} data-draw="wire" data-step={i} className={i === 2 ? "exhibit-signal" : undefined} d={`M0 ${y} H20 C54 ${y} 39 110 71 110 H110`} />)}
    </svg>
    <div className="access-vault"><div data-draw="layer" data-step="3" className="vault-face"><Archive aria-hidden="true" /><i /><i /><i /></div><span>Archive Platform</span></div>
  </figure>;
}

export function JobSequencePlate() {
  const ref = useDiagramScroll<HTMLElement>();
  return <figure ref={ref} data-diagram-scroll className="solution-exhibit job-sequence" aria-label="Archive jobs run in sequence from write to store to delete">
    <div className="sequence-paper">
      <div className="workbook-title"><CalendarDays aria-hidden="true" />Archive Automation</div>
      <div className="sequence-schedule">
        {["Write", "Store", "Delete"].map((label, i) => <div key={label} className="sequence-row">
          <span>{label}</span><div className="sequence-track"><i data-draw="fill" data-step={i * 2} className={`sequence-event event-${i}`} /></div>
        </div>)}
      </div>
    </div>
  </figure>;
}

export function MonitoringPlate() {
  const ref = useDiagramScroll<HTMLElement>();
  return <figure ref={ref} data-diagram-scroll className="solution-exhibit monitor-spread" aria-label="SAP reports and DVM reports feed dashboards in SAP BTP">
    <div className="report-sources"><span><Database aria-hidden="true" />SAP reports</span><span><FileSpreadsheet aria-hidden="true" />DVM reports</span></div>
    <div className="report-feed" aria-hidden="true" />
    <div className="report-surface">
      <div className="report-title">SAP BTP</div>
      <div className="report-chart" aria-hidden="true">
        <svg viewBox="0 0 260 72" preserveAspectRatio="none"><path pathLength={1} data-draw="wire" data-step="1" d="M0 53h24l6-15h34l12 6h32l7-22h27l5 12h36l11-15h32l8-10h26" /><path pathLength={1} data-draw="wire" data-step="3" className="exhibit-signal" d="M0 62h32l4-8h51l6-9h38l6 5h47l5-13h38l6-5h27" /></svg>
      </div>
    </div>
  </figure>;
}

export function WorkbookPlate() {
  const ref = useDiagramScroll<HTMLElement>();
  return <figure ref={ref} data-diagram-scroll className="solution-exhibit workbook-exhibit" aria-label="A plan workbook organizes SAP tables by retention category">
    <div className="workbook-sheet">
      <div className="workbook-title"><FileSpreadsheet aria-hidden="true" />Snapshot Plan Workbook</div>
      <div className="workbook-table">{["System / Config", "Backup Only", "Reference Data", "Operational History", "Full Audit History"].map((label, i) =>
        <div key={label} data-step={i}><span>{label}</span><i data-draw="fill" /><i data-draw="fill" className={i === 3 ? "cell-accent" : undefined} /><i data-draw="fill" /></div>)}</div>
    </div>
  </figure>;
}

export function CapacityPlate({ before, after, fraction }: { before: string; after: string; fraction: number }) {
  const ref = useDiagramScroll<HTMLElement>();
  return <figure ref={ref} data-diagram-scroll className="solution-exhibit capacity-exhibit" aria-label={`Database footprint before and after archiving: ${before} to ${after}`}>
    {[{ label: before, ratio: 1, icon: Database }, { label: after, ratio: fraction, icon: HardDrive }].map(({ label, ratio, icon: Icon }) =>
      <div className="capacity-row" key={label}>
        <div><span><Icon aria-hidden="true" /></span><strong>{label}</strong></div>
        <div className="capacity-gauge" data-upper-bound={label.startsWith("under ") || undefined}><i data-draw="fill" style={{width: (ratio * 100) + "%"}} /></div>
      </div>)}
  </figure>;
}

export function ServiceFootprint() {
  const ref = useDiagramScroll<HTMLElement>();
  return <figure ref={ref} data-diagram-scroll className="solution-exhibit service-footprint" aria-label="70 percent reduction in the SAP database in two weeks">
    <div className="service-dots" aria-hidden="true">{Array.from({ length: 100 }, (_, i) => <i key={i} data-draw={i < 70 ? "release" : undefined} data-step={Math.floor(i / 16)} data-saved={i < 70 || undefined}/>)}</div>
    <div className="service-measure"><Layers3 aria-hidden="true" /><strong>70%</strong><span>DB Reduction</span></div>
  </figure>;
}
