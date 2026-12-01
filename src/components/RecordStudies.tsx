import { useDiagramScroll } from "@/hooks/useDiagramScroll";
import { useId, type ReactNode } from "react";
import "@/styles/record-studies.css";

type Study = "governance" | "mask" | "retention" | "carve" | "lookup" | "manual" | "automated";

function Ledger({ x = 0, y = 0, marked = -1 }: { x?: number; y?: number; marked?: number }) {
  return <g data-draw="layer" transform={`translate(${x} ${y})`}>
    <path className="rs-paper" d="M0 0h66l16 16v92H0z" />
    <path className="rs-fine" d="M66 1v15h15M10 32h43M10 38h28M10 81h59M10 86h59M10 96h15" />
    {[0, 1, 2].map(i => <g key={i} transform={`translate(0 ${47 + i * 10})`}>
      <rect className={i === marked ? "rs-pick" : "rs-field"} x="9" width="63" height="7" rx="1" />
      <path className="rs-fine" d="M25 1v5m24-5v5" />
    </g>)}
    <path className="rs-solid" d="M10 12h8v9h-8zM21 12h2v9h-2zM25 12h4v9h-4zM32 12h2v9h-2z"/>
  </g>;
}

function Tray({ x, y, selected = false, step = 0 }: { x: number; y: number; selected?: boolean; step?: number }) {
  return <g data-draw="layer" data-step={step} transform={`translate(${x} ${y})`}>
    <path className="rs-side" d="M-71 0 0 28l71-28v10L0 39l-71-29Z"/>
    <path className="rs-paper" d="M-71 0 0-28 71 0 0 28Z"/>
    <path className={selected ? "rs-ink-accent" : "rs-fine"} d="m-50 0 49-19L49 0 0 19z"/>
    <path className="rs-fine" d="m-38 2 44-17m-32 22 45-17m-30 23 42-16"/>
    <path className="rs-fine" d="m-68 7 53 22m32 0 46-19"/>
  </g>;
}

function Seal({ x, y, small = false }: { x: number; y: number; small?: boolean }) {
  return <g transform={`translate(${x} ${y}) scale(${small ? .6 : 1})`}>
    <circle className="rs-paper" r="24" />
    <circle className="rs-field" r="19.5"/>
    <path data-draw="wire" data-step="4" pathLength={1} className="rs-ink-accent" d="m-9 0 6 6 13-14"/>
    <path className="rs-fine" d="M0-24v4m24 20h-4M0 24v-4m-24-20h4"/>
  </g>;
}

function Governance() {
  return <>
    <path className="rs-guide" d="M40 81h350M40 162h350M103 46v139m118-147v162m113-145v122"/>
    <g transform="translate(69 56) rotate(-7 41 54)"><Ledger /></g>
    <Ledger x={81} y={55} marked={0}/>
    <path data-draw="wire" data-step="2" pathLength={1} className="rs-wire" d="M164 110h58m0 0h22q12 0 12-12V82q0-8 10-8h29m-73 36h74m-74 0h22q12 0 12 12v18q0 8 10 8h29"/>
    <path className="rs-pick" d="m198 110 12-12 12 12-12 12z"/>
    {[74,110,148].map((y, i) => <g key={y} data-draw="mark" data-step="4">
      <rect className="rs-paper" x="293" y={y-12} width="95" height="24" rx="3"/>
      <circle className={i === 1 ? "rs-pick" : "rs-field"} cx="305" cy={y} r="3"/>
    </g>)}
    <Seal x={139} y={155} small/>
  </>;
}

function Masking() {
  return <>
    <path className="rs-guide" d="M45 67h338M45 155h338M109 30v164m210-164v164"/>
    <g transform="translate(58 56) rotate(-5 41 54)"><Ledger/></g>
    <Ledger x={69} y={50} marked={1}/>
    <path data-draw="wire" data-step="2" pathLength={1} className="rs-wire" d="M152 107h21m49 0h40"/>
    <g transform="translate(196 107)">
      <circle className="rs-side" r="28"/><circle className="rs-paper" r="23"/>
      <path className="rs-fine" d="m-14-5 7-14h15l8 10-2 15-12 9-13-5z"/>
      <path className="rs-ink-accent" d="m-14-5 10 3 12-17m8 10-10 7 1 13m-18-2 7-11"/>
      <circle className="rs-pick" r="4"/>
    </g>
    <Ledger x={261} y={50}/>
    {[0,1,2].map(i=><g data-draw="mark" data-step="4" transform={`translate(272 ${100+10*i})`} key={i}>
      <rect className="rs-solid" width={i === 2 ? 30 : 46} height="4" rx="2"/>
    </g>)}
    <path className="rs-ink-accent" d="M257 94v-5h7m73 73h8v-7"/>
  </>;
}

function Retention() {
  return <>
    <path className="rs-guide" d="M50 70h331M50 146h331M69 38v133m123-135v140m123-140v140"/>
    <g transform="translate(47 62) scale(.69)"><Ledger marked={0}/></g>
    <path data-draw="wire" data-step="2" pathLength={1} className="rs-wire" d="M106 99h52q12 0 12-13v-6q0-13 14-13h56m-82 32q12 0 12 13v10q0 17 16 17h55"/>
    <circle className="rs-pick" cx="158" cy="99" r="4"/>
    <g data-draw="layer" data-step="3" transform="translate(234 47)">
      <rect className="rs-paper" width="87" height="40" rx="3"/>
      <path className="rs-ink-accent" d="M10 16v-4a6 6 0 0112 0v4m-12 0h12v11H10z"/>
      <path className="rs-fine" d="M33 15h40m-40 5h33m-33 5h38"/>
    </g>
    <path data-draw="wire" data-step="2" pathLength={1} className="rs-wire" d="M322 67h36v21"/>
    <path className="rs-ink-accent" d="M352 89h12"/>
    <g data-draw="layer" data-step="4" transform="translate(233 119)">
      <rect className="rs-paper" width="48" height="40" rx="2"/>
      <path className="rs-fine" d="M8 11h30m-30 6h23m-23 6h25m-25 6h16"/>
    </g>
    {[0,1,2,3,4,5].map(i=><g key={i} opacity={1-i*.13}>
      <path className="rs-field" d={`M${286+i*13} ${119+i%2*4}h7v${11-i}h-7zM${286+i*13} ${138+i%3*3}h7v7h-7z`}/>
    </g>)}
  </>;
}

function CarveOut() {
  return <>
    <path className="rs-guide" d="m30 145 96 40 81-34m24 10 70 28 88-35M119 19v182m183-180v181"/>
    {[146,131,116,101,86].map((y,i)=><Tray key={y} step={i} x={112} y={y} selected={y===101}/>)}
    <path data-draw="wire" data-step="2" pathLength={1} className="rs-wire" d="M184 105h23q13 0 23-8l11-9m-34 17q13 0 23 7l14 11"/>
    <path data-draw="wire" data-step="2" pathLength={1} className="rs-ink-accent" d="M184 105h23q13 0 23-8l18-14"/>
    <Tray step={4} x={308} y={76} selected/>
    <Tray step={4} x={308} y={146}/>
    <circle className="rs-pick" cx="212" cy="104" r="3.5"/>
  </>;
}

function Lookup() {
  return <>
    <path className="rs-guide" d="M41 73h343M40 154h344M82 32v151m134-156v162m123-162v155"/>
    {[0,1,2].map((v)=><g key={v} transform={`translate(${47+v*11} ${56+v*4}) scale(.72)`}><Ledger marked={v===2?1:-1}/></g>)}
    <path data-draw="wire" data-step="2" pathLength={1} className="rs-wire" d="M129 107h39m58 0h65"/>
    <g data-draw="layer" data-step="2" transform="translate(194 94)">
      <path className="rs-side" d="m18 18 26 26-8 8-26-26z"/>
      <circle className="rs-paper" r="31"/><circle className="rs-field" r="25"/>
      <path className="rs-fine" d="M-17-11H9m-26 6h35m-34 13h24m-24 5h18"/>
      <rect className="rs-pick" x="-17" y="-1" width="31" height="5" rx="1"/>
    </g>
    <Ledger x={286} y={54} marked={1}/>
    <path className="rs-ink-accent" d="M282 89v-7h7m72 47h9v-7"/>
  </>;
}

function DocumentFlow({ manual }: { manual: boolean }) {
  if (manual) return <>
    <path className="rs-guide" d="M38 78h343M40 157h344M61 39v137m309-143v141"/>
    <g transform="translate(66 55) rotate(-12 41 54)"><Ledger /></g>
    <g data-step="2" transform="translate(179 52) rotate(12 41 54)"><Ledger /></g>
    <g data-step="4" transform="translate(261 74) rotate(-8 41 54) scale(.86)"><Ledger /></g>
    <path data-draw="mark" data-step="2" className="rs-wire" strokeDasharray="3 5" d="M152 113c10-18 20 23 36 0m64-5c13-17 17 15 28 6"/>
  </>;
  return <>
    <path className="rs-guide" d="M39 69h347M39 151h347M80 37v144m136-151v156m119-152v151"/>
    <g transform="translate(45 66) scale(.72)"><Ledger marked={0}/></g>
    <path data-draw="wire" data-step="2" pathLength={1} className="rs-wire" d="M105 105h51m80 0h23q12 0 12-12v-8q0-10 10-10h16m-38 30q12 0 12 12v8q0 10 10 10h16"/>
    <rect className="rs-paper" x="153" y="69" width="88" height="73" rx="3"/>
    <path className="rs-fine" d="M162 79h36m-36 50h61"/>
    {[0,1,2].map(i=><rect key={i} className={i===1?"rs-pick":"rs-field"} x="163" y={89+i*12} width="68" height="7" rx="1"/>)}
    {[75,135].map(y=><g key={y} data-draw="mark" data-step="4"><rect className="rs-paper" x="294" y={y-11} width="64" height="22" rx="3"/><path className="rs-fine" d={`M303 ${y-2}h26m-26 5h19`}/><path className="rs-ink-accent" d={`m340 ${y} 3 3 6-7`}/></g>)}
  </>;
}

const studies: Record<Study, { art: ReactNode; labels: string[]; description: string }> = {
  governance: { art: <Governance/>, labels: ["Business", "Legal", "IT"], description: "One record passes through shared governance controls for Business, Legal, and IT." },
  mask: { art: <Masking/>, labels: ["Sensitive fields", "Dynamic masking", "Masked view"], description: "A masking control conceals individual fields while the record structure stays usable." },
  retention: { art: <Retention/>, labels: ["Archived documents", "Legal hold", "Disposition"], description: "A retention rule separates documents on legal hold from records eligible for disposition." },
  carve: { art: <CarveOut/>, labels: ["Source ERP system", "Business unit", "Target environment"], description: "A selected business unit separates from the source archive and moves to the target environment." },
  lookup: { art: <Lookup/>, labels: ["Archived data", "Full-text content", "SAP"], description: "An index locates a matching field and opens the associated archived SAP record." },
  manual: { art: <DocumentFlow manual/>, labels: [], description: "Separate source documents require manual coordination." },
  automated: { art: <DocumentFlow manual={false}/>, labels: [], description: "Captured document fields feed structured records and linked downstream workflows." },
};

export function RecordStudy({ kind }: { kind: Study }) {
  const ref = useDiagramScroll<HTMLElement>();
  const study = studies[kind];
  const id = useId().replace(/:/g, "");
  return <figure ref={ref} data-diagram-scroll className={`record-study record-study-${kind}`}>
    <svg viewBox="0 0 420 210" role="img" aria-labelledby={id} focusable="false">
      <title id={id}>{study.description}</title>
      <g strokeLinecap="round" strokeLinejoin="round">{study.art}</g>
    </svg>
    {study.labels.length > 0 && <figcaption>{study.labels.map(label=><span key={label}>{label}</span>)}</figcaption>}
  </figure>;
}
