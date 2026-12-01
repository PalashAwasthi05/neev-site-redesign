import { useDiagramScroll } from "@/hooks/useDiagramScroll";
import type { ReactNode } from "react";
import "@/styles/suite-editorial.css";

/* Architectural line drawings use a common sheet size so adjacent views share scale. */
function Drawing({ children, dark = false }: { children: ReactNode; dark?: boolean }) {
  const ref = useDiagramScroll<HTMLDivElement>();
  return (
    <div ref={ref} data-diagram-scroll className={`suite-editorial-drawing${dark ? " suite-editorial-drawing-dark" : ""}`} aria-hidden="true">
      <svg viewBox="0 0 440 250" fill="none" focusable="false" strokeLinecap="round" strokeLinejoin="round">
        {children}
      </svg>
    </div>
  );
}

function Folio({ x, y, width = 80, height = 106, extracted = false }: {
  x: number; y: number; width?: number; height?: number; extracted?: boolean;
}) {
  return (
    <g data-draw="layer" transform={`translate(${x} ${y})`}>
      <path d={`M0 0H${width - 13}L${width} 13V${height}H0Z`} className="suite-paper" />
      <path d={`M${width - 13} 1v12h12`} className="suite-line" />
      <rect x="10" y="13" width={width * .3} height="5" className="suite-ink-fill" />
      <path d={`M10 25h${width * .52} M10 29h${width * .35}`} className="suite-fine" />
      {[.67, .48, .69, .55, .64, .4].map((length, i) => (
        <path key={i} d={`M10 ${40 + i * (height - 56) / 6}h${width * length}`} className="suite-line" />
      ))}
      {extracted && <rect x="6" y="35" width={width * .8} height="13" rx="1.5" className="suite-target" />}
    </g>
  );
}

function Dock({ x, y, lines }: { x: number; y: number; lines: string[] }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect width="125" height={32 + lines.length * 25} rx="5" className="suite-paper" />
      <path d="M0 21h125" className="suite-fine" />
      <circle cx="11" cy="11" r="2" className="suite-ink-fill" />
      <path d="M21 11h28" className="suite-fine" />
      {lines.map((line, i) => <g key={line} transform={`translate(12 ${42 + i * 25})`}>
        <circle data-draw="mark" data-step="4" cx="4" cy="-4" r="3" className={i === 0 ? "suite-teal-fill" : "suite-line"} />
        <text x="17" className="suite-type">{line}</text>
      </g>)}
    </g>
  );
}

export function WorkstationDrawing() {
  return (
    <Drawing dark>
      <path d="M18 211h404 M40 190h362" className="suite-fine suite-dashed" />
      <path d="M47 170h154v8H47z M109 178h29v24h-29z M91 202h65v4H91z" className="suite-shadow" />
      <rect x="39" y="59" width="170" height="113" rx="5" className="suite-paper" />
      <rect x="46" y="66" width="156" height="95" className="suite-ink-fill" />
      <rect x="58" y="76" width="132" height="74" rx="2" className="suite-paper" />
      <path d="M58 87h132 M91 87v63" className="suite-fine" />
      <path d="M65 95h18m-18 7h12m-12 7h14" className="suite-line" />
      {[0, 1, 2, 3].map(i => <g key={i} transform={`translate(101 ${95 + i * 13})`}>
        <rect width="6" height="7" className={i === 1 ? "suite-teal-fill" : "suite-shadow"} />
        <path d={`M13 3h${[42, 30, 47, 38][i]} M68 3h8`} className="suite-line" />
      </g>)}
      <path d="M209 128h23q8 0 8 8v27q0 8 8 8h27" pathLength={1} data-draw="wire" data-step="2" className="suite-editorial-wire" />
      <circle cx="240" cy="147" r="4" data-draw="mark" data-step="3" className="suite-teal-fill" />
      <g transform="translate(270 83)">
        <path d="M0 11 23 0h98l-23 11z M98 11l23-11v112l-23 15z" className="suite-shadow" />
        <rect y="11" width="98" height="116" rx="2" className="suite-paper" />
        {[0, 1, 2, 3].map(i => <g data-draw="layer" data-step={i+1} key={i} transform={`translate(7 ${20 + i * 26})`}>
          <rect width="84" height="19" rx="2" className="suite-shadow" />
          <path d="M7 7h35 M7 12h23" className="suite-line" />
          <circle cx="74" cy="9" r="2" className={i === 0 ? "suite-teal-fill" : "suite-ink-fill"} />
        </g>)}
      </g>
    </Drawing>
  );
}

export function SapInterfaceDrawing() {
  return (
    <Drawing>
      <g transform="translate(48 80)">
        {[0, 1, 2].map(i => <g data-draw="layer" data-step={i} key={i} transform={`translate(0 ${i * 41})`}>
          <rect width="121" height="31" rx="3" className="suite-paper" />
          <circle cx="13" cy="15" r="2.5" className={i === 1 ? "suite-teal-fill" : "suite-line"} />
          <text x="25" y="20" className="suite-type">{["ArchiveLink", "CMIS", "UI5"][i]}</text>
        </g>)}
      </g>
      <path data-draw="wire" data-step="2" pathLength={1} d="M169 96h5q10 0 10 10v20q0 10 10 10h35 M169 178h5q10 0 10-10v-22q0-10 10-10 M169 136h60" className="suite-line" />
      <circle cx="184" cy="136" r="4" data-draw="mark" data-step="3" className="suite-teal-fill" />
      <g data-draw="layer" data-step="4" transform="translate(225 73)">
        <path d="M0 27 39 6l118 26-38 23z M0 27l119 28v11L0 38z M119 55l38-23v11l-38 23z" className="suite-shadow" />
        <path d="m9 47 110 25 30-18 M9 59l110 25 30-18 M9 71l110 25 30-18" className="suite-line" />
        <path d="M0 76l119 27 38-23v20l-38 24L0 97z" className="suite-paper" />
        <path d="m0 86 119 28 38-23 M119 103v21" className="suite-line" />
        <path d="m38 24 17-9 50 11-17 10z" className="suite-target" />
        <g className="suite-fine"><path d="m64 21 18 4 M61 24l9 2 M30 31l81 18 M114 35l19 4" /></g>
      </g>
    </Drawing>
  );
}

export type CloudDrawingKind = "search" | "loader" | "archive" | "workflow";
export function CloudDocumentDrawing({ kind }: { kind: CloudDrawingKind }) {
  if (kind === "search") return (
    <Drawing>
      <g transform="translate(43 60) rotate(-6 65 64)"><Folio x={0} y={0} width={95} height={124} /></g>
      <Folio x={73} y={64} width={98} height={124} extracted />
      <path d="M162 107h29q7 0 7 7v31q0 7 7 7h43" pathLength={1} data-draw="wire" data-step="2" className="suite-editorial-wire" />
      <circle cx="198" cy="130" r="4" data-draw="mark" data-step="3" className="suite-teal-fill" />
      <Dock x={249} y={75} lines={["Search", "Extraction"]} />
    </Drawing>
  );
  if (kind === "loader") return (
    <Drawing dark>
      {[0, 1, 2].map(i => <Folio key={i} x={36 + i * 14} y={72 - i * 7} width={78} height={111} />)}
      <path data-draw="wire" data-step="1" pathLength={1} d="M142 110h35q8 0 8 8v21q0 8 8 8h39 M142 160h26q9 0 9-9v-20" className="suite-line" />
      <path d="M179 147h58" pathLength={1} data-draw="wire" data-step="2" className="suite-editorial-wire" />
      <g transform="translate(235 66)">
        <rect width="145" height="120" rx="4" className="suite-paper" />
        <text x="13" y="22" className="suite-type">Content Loader</text>
        <path d="M0 34h145" className="suite-fine" />
        {[0, 1, 2, 3].map(i => <g data-draw="mark" data-step={i+1} key={i} transform={`translate(14 ${47 + i * 18})`}>
          <rect width="5" height="5" className={i === 1 ? "suite-teal-fill" : "suite-ink-fill"} />
          <path d={`M14 2h${[48, 57, 36, 43][i]} M92 2h16`} className="suite-line" />
        </g>)}
      </g>
    </Drawing>
  );
  if (kind === "archive") return (
    <Drawing>
      <g transform="translate(65 51)">
        {[2, 1, 0].map(i => <g data-draw="layer" data-step={2-i} key={i} transform={`translate(0 ${i * 40})`}>
          <path d="m0 29 58-25 109 24-56 28z" className="suite-paper" />
          <path d="m0 29 111 27v24L0 55z M111 56l56-28v24l-56 28z" className="suite-shadow" />
          <path d="m14 43 42 10 m-42-4 29 7" className="suite-line" />
          <circle cx="99" cy="61" r="2.5" className={i === 0 ? "suite-teal-fill" : "suite-ink-fill"} />
        </g>)}
      </g>
      <path d="M229 136h32q9 0 9-9v-15q0-9 9-9h14" pathLength={1} data-draw="wire" data-step="2" className="suite-editorial-wire" />
      <g data-draw="layer" data-step="4" transform="translate(292 75)">
        <rect width="66" height="57" rx="4" className="suite-paper" />
        <path d="m21 22-8 7 8 7m23-14 8 7-8 7m-9-18-7 22" className="suite-line" />
      </g>
    </Drawing>
  );
  return (
    <Drawing dark>
      <Folio x={57} y={51} width={112} height={148} extracted />
      <path d="M49 79v-36h36m55 0h37v36m0 95v33h-37m-55 0H49v-33" className="suite-fine" />
      <path d="M48 90h130m-15 3h23q8 0 8 8v22q0 8 8 8h40" pathLength={1} data-draw="wire" data-step="2" className="suite-editorial-wire" />
      <Dock x={245} y={69} lines={["OCR", "barcodes", "metadata"]} />
    </Drawing>
  );
}

export function ArchiveSequence() {
  const ref = useDiagramScroll<HTMLOListElement>();
  return (
    <ol ref={ref} data-diagram-scroll className="suite-archive-sequence" aria-label="Automated Archiving steps">
      {["write", "store", "delete", "indexing", "post-processing"].map((step, i) => (
        <li key={step} data-step={i}>
          <svg data-draw="layer" aria-hidden="true" viewBox="0 0 44 42" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
            {i === 0 && <path d="M11 4h17l6 6v25H11z M27 4v7h7 M16 18h13 M16 23h10 M16 28h7" />}
            {i === 1 && <><ellipse cx="22" cy="11" rx="14" ry="6" /><path d="M8 11v19c0 8 28 8 28 0V11 M8 20c0 8 28 8 28 0" /></>}
            {i === 2 && <path d="M11 10h23 M16 10V6h13v4 M13 14l2 21h14l3-21 M18 18v11m8-11v11" />}
            {i === 3 && <path d="M8 8h5v5H8zm11 2h17 M8 19h5v5H8zm11 2h13 M8 30h5v5H8zm11 2h16" />}
            {i === 4 && <path d="M9 9h26v26H9z M15 21l5 5 11-12" />}
          </svg>
          <span>{step}</span>
        </li>
      ))}
    </ol>
  );
}
