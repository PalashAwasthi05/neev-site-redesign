import opticalReader from "@/assets/product-editorial/optical-reader.webp";
import transferRail from "@/assets/product-editorial/transfer-rail.webp";
import "@/styles/technical-article-figures.css";

export function DocumentWorkflowFigure() {
  const steps = ["Creation", "Ingestion", "Understanding", "Routing", "Approval", "Archiving"];
  return <figure className="technical-article-figure document-track" aria-label="Document workflow automation">
    <img src={opticalReader} width={1440} height={960} loading="lazy" decoding="async" alt="" />
    <ol>{steps.map(step => <li key={step}>{step}</li>)}</ol>
  </figure>;
}

function StorageDrawers({ extract = false }: { extract?: boolean }) {
  return <svg viewBox="0 0 210 92" aria-hidden="true" fill="none" strokeLinecap="round" strokeLinejoin="round">
    {[{x:12, y:25}, {x:136, y:25}].map(({x,y},cabinet)=>
      <g key={x} transform={`translate(${x} ${y})`}>
        <path className="tray-surface" d="M0 9 16 0h43L43 9ZM0 9h43v45H0Z" />
        <path className="tray-side" d="m43 9 16-9v44l-16 10Z" />
        {[17,28,39].map((row,i)=><g key={row}>
          <rect x="5" y={row} width="32" height="6" rx="1" className={extract && i===1 && cabinet===1?"tray-picked":"tray-slot"} />
          <path d={`M9 ${row+3}h7`} />
        </g>)}
      </g>
    )}
    <path className="tray-trace" d="M75 54h54m-6-5 6 5-6 5" />
    {extract ? <path className="tray-picked" d="m86 36 14-7 17 6-14 7Z" /> :
      <g className="tray-surface"><rect x="94" y="24" width="16" height="13"/><rect x="90" y="28" width="16" height="13"/></g>}
  </svg>;
}

export function ArchiveBackupFigure() {
  return <figure className="technical-article-figure storage-comparison" aria-label="Archiving and backup">
    <div><b>Archiving</b><StorageDrawers extract/><span>Move original data to secondary storage</span><strong>Targeted retrieval of individual objects</strong></div>
    <div><b>Backup</b><StorageDrawers/><span>Duplicate data</span><strong>Fast, large-scale recovery</strong></div>
  </figure>;
}

export function DecommissioningFigure() {
  return <figure className="technical-article-figure retirement-plan" aria-label="The process of legacy system decommissioning">
    <img src={transferRail} width={1440} height={960} alt="" loading="lazy" decoding="async" />
    <ol>{["Assessment and Planning","Data Migration and Archiving","Testing and Validation","System Decommissioning","Post-Decommissioning Monitoring"].map((step,i)=><li key={step}><span aria-hidden="true">{i+1}</span>{step}</li>)}</ol>
  </figure>;
}

export function MonitoringFigure() {
  return <figure className="technical-article-figure monitoring-map" aria-label="DVM monitoring inputs and reporting">
    <div className="monitor-inputs"><span>Table growth</span><span>Archiving progress</span></div>
    <div className="monitor-reader">
      <svg viewBox="0 0 120 66" fill="none" aria-hidden="true">
        <rect x="13" y="5" width="94" height="49" rx="3"/><path d="M14 15h92m-51 39-2 7h14l-2-7M46 62h28"/>
        <path d="M22 22h32m7 0h30M22 32h24m15 0h24M22 42h28m11 0h32" opacity=".65"/><circle cx="19" cy="10" r="1.5"/>
      </svg>
      <strong>SAP BTP-hosted applications</strong>
    </div>
    <figcaption>Continuous monitoring for DVM execution efficiency</figcaption>
  </figure>;
}

export function DualCloudFigure() {
  return <figure className="technical-article-figure dual-cloud-map" aria-label="Public and private cloud editions">
    <figcaption>Neev Content Suite</figcaption>
    <div className="cloud-branches">
      <div><span>GROW with SAP</span><strong>Public Edition</strong><small>Standardized, SaaS-based</small></div>
      <div><span>RISE with SAP</span><strong>Private Edition</strong><small>Customization and legacy integration</small></div>
    </div>
  </figure>;
}
