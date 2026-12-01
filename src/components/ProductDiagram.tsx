import { useDiagramScroll } from "@/hooks/useDiagramScroll";
import { useState, type ReactNode } from "react";
import { Activity, Archive, Cable, Check, Database, FileSearch, FileText, GitBranch, Layers3, LockKeyhole, ScanLine, Workflow } from "lucide-react";
import { networks, jobs, decisions, type DiagramKind, type JobSpec, type NetworkSpec } from "./product-art/diagramData";
import "@/styles/product-diagrams.css";

function Plate({ title, icon, children, dark = false }: {title:string; icon:ReactNode; children:ReactNode; dark?:boolean}) {
  const ref = useDiagramScroll<HTMLElement>();
  return <figure ref={ref} data-diagram-scroll className={`technical-plate${dark ? " technical-plate-dark" : ""}`}>
    <figcaption>{icon}<span>{title}</span></figcaption>
    {children}
  </figure>;
}

function Switches({ labels, selected, onSelect, name }: {labels:string[]; selected:number; onSelect:(index:number)=>void; name:string}) {
  return <div className="plate-switches" role="group" aria-label={name}>
    {labels.map((label, i) => <button key={label} type="button" aria-pressed={i === selected} onClick={() => onSelect(i)}>{label}</button>)}
  </div>;
}

// Axonometric archive assembly. Its leads and terminals share the same projection as the plates.
function ArchiveAssembly() {
  return <svg viewBox="0 0 330 250" className="assembly" aria-hidden="true" fill="none" strokeLinejoin="round" strokeLinecap="round">
    <path className="line-faint" d="M20 210l128-72 141 77M58 228l125-71 107 57M17 182l91-53" strokeDasharray="2 6"/>
    <path data-draw="wire" pathLength={1} className="line-bright" d="M0 163h37l36-21h36"/>
    {[0,1,2].map(i=><g key={i} data-draw="layer" data-step={i} transform={`translate(0 ${-i*16})`}>
      <path className="part-side" d="M60 146l87 49 89-51v10l-89 52-87-50z"/>
      <path className="part-top" d="M60 146l89-51 87 49-89 51z"/>
      <path className="line-faint" d="M74 146l75-43 71 41-73 42z"/>
    </g>)}
    <g data-draw="layer" data-step="3" transform="matrix(.86 .49 -.86 .49 148 73)" className="assembly-traces">
      <rect x="8" y="8" width="88" height="88" rx="3" className="part-middle" />
      <rect x="27" y="27" width="51" height="51" rx="2" className="part-chip"/>
      {Array.from({length:8},(_,i)=><g key={i} className="line-faint"><path d={`M${31+i*6} 17v9m0 52v9M17 ${31+i*6}h9m52 0h9`}/></g>)}
      {[0,1,2,3].map(i=><path key={i} className={i===2?"line-bright":"line-faint"} d={`M38 ${38+i*8}h${[21,30,16,26][i]}`}/>)}
    </g>
    <path data-draw="wire" data-step="3" pathLength={1} className="line-bright" d="M225 133h14q8 0 12-5l2-2q2-1 7-1h70"/>
    <g className="line-faint"><path d="M16 34h11m-5-5v10m227 190h11m-5-5v10"/><path d="M145 204v24m-14-7h28" strokeDasharray="2 4"/></g>
  </svg>;
}

function Network({spec}:{spec:NetworkSpec}) {
  const [port,setPort]=useState(0);
  return <Plate title={spec.title} icon={<Cable/>} dark>
    <div className="network-map">
      <div className="network-machine"><ArchiveAssembly /></div>
      <div className="network-terminal">
        <svg className="network-wires" viewBox="0 0 60 100" preserveAspectRatio="none" fill="none" aria-hidden="true">
          {spec.ports.map((label, i) => {
            const y = (i + 0.5) * 100 / spec.ports.length;
            return <path key={label} data-draw="mark" data-step="4" className={i === port ? "wire-on" : "wire-off"} vectorEffect="non-scaling-stroke"
              d={`M0 50h5C25 50 24 ${y} 43 ${y}h17`} />;
          })}
        </svg>
        <div className="network-ports" role="group" aria-label={spec.outputLabel}>
          {spec.ports.map((label,i)=><button key={label} aria-pressed={i===port} onClick={()=>setPort(i)}><span className="port-jack"/>{label}</button>)}
        </div>
      </div>
      <div className="machine-key"><span>{spec.input}</span><strong>{spec.engine}</strong></div>
    </div>
    <div className="plate-readout" aria-live="polite"><span>{spec.outputLabel}</span><strong>{spec.detail[port]}</strong></div>
  </Plate>;
}

function JobSequence({spec}:{spec:JobSpec}) {
  const [selected,setSelected]=useState(0);
  const n=spec.stages.length;
  return <Plate title={spec.title} icon={<Workflow/>}>
    <div className="job-sheet" role="group" aria-label="Sequence stages">
      {spec.stages.map((stage,i)=><button key={stage} className="job-row" aria-pressed={i===selected} onClick={()=>setSelected(i)}>
        <span className="job-label">{stage}</span>
        <span aria-hidden="true" className="job-lane" style={{gridTemplateColumns:`repeat(${n},1fr)`}}>
          <span className="job-block" data-draw="fill" data-step={Math.min(i, 4)} style={{gridColumnStart:i+1}}><i/><i/><i/></span>
        </span>
      </button>)}
    </div>
    <div className="plate-readout" aria-live="polite"><span>Stage {selected+1} / {n}</span><strong>{spec.notes[selected]}</strong></div>
  </Plate>;
}

type Decision = typeof decisions[keyof typeof decisions];
function DecisionTree({spec}:{spec:Decision}) {
  const [selected,setSelected]=useState(0);
  return <Plate title={spec.title} icon={<GitBranch/>}>
    <div className="policy-sheet">
      <div className="policy-source"><Database/><span>{spec.input}</span><i/><Layers3/><strong>{spec.gate}</strong></div>
      <div className="policy-branches" role="group" aria-label={spec.gate}>
        {spec.choices.map((choice,i)=><button key={choice} aria-pressed={selected===i} onClick={()=>setSelected(i)}>
          <span className="branch-contact"/><span>{choice}</span><span className="branch-wire" data-draw="fill" data-step={i+1}/><strong>{spec.results[i]}</strong>
        </button>)}
      </div>
    </div>
    <div className="plate-readout" aria-live="polite"><strong>{spec.notes[selected]}</strong></div>
  </Plate>;
}

const recordFields = ["Customer name","Account number","Reference"];
const recordValues = ["Example customer", "0000 2418", "INV–024"];
function FieldRecord() {
  const [mode,setMode]=useState(0);
  return <Plate title="Field-level masking" icon={<LockKeyhole/>} dark>
    <div className="record-wrap"><div className="record-paper">
      <div className="record-heading"><FileText/><strong>Customer record</strong><span>Example</span></div>
      {recordFields.map((name,i)=><div className="record-field" key={name}><span>{name}</span><strong className={mode===0&&i<2?"protected-field":""}>{mode===0&&i<2?<><i aria-hidden="true" data-draw="mark" data-step={i+1}/><span className="sr-only">Masked</span></>:recordValues[i]}</strong></div>)}
    </div></div><Switches name="Example record access" labels={["Masked view","Authorized view"]} selected={mode} onSelect={setMode}/>
  </Plate>;
}

function DocumentCapture(){
  const [stage,setStage]=useState(1);
  const stages=["Capture","Extract","Route & Act"];
  return <Plate title="Document workflow" icon={<ScanLine/>} dark>
    <div className="capture-sheet" data-stage={stage}>
      <div data-draw="layer" className="scan-page" aria-hidden="true"><div className="scan-corner"/><div className="page-mark"/><div className="barcode"/><b/><b/><div className="scan-table">{Array.from({length:9},(_,i)=><i key={i}/>)}</div><span className="scan-beam"/></div>
      <span data-draw="fill" data-step="2" className="capture-lead" aria-hidden="true"/>
      <div className="capture-result" aria-live="polite">
        <span>{["Input","Extracted fields","Workflow"][stage]}</span>
        {(stage===0?["Folders","Email","Uploads"]:stage===1?["Fields","Classification","Business keys"]:["SAP transactions","Custom workflows","Mass output"]).map(label=><div key={label}><span>{label}</span>{stage===2?<Check/>:<i/>}</div>)}
      </div>
    </div><Switches name="Document stage" labels={stages} selected={stage} onSelect={setStage}/>
  </Plate>;
}

function ArchiveLookup(){
  const [source,setSource]=useState(0);
  const formats=[["ADK files","Transaction type","Date range"],["ArchiveLink / DMS","Full-text content","Attributes"]];
  return <Plate title="Archive search" icon={<FileSearch/>}>
    <div className="lookup-surface">
      <div className="lookup-key"><Archive/><strong>{formats[source][0]}</strong></div>
      <div className="lookup-fields"><span>{formats[source][1]}</span><span>{formats[source][2]}</span></div>
      <div className="lookup-results" aria-hidden="true">{[0,1,2].map(i=><div key={i}><FileText/><i data-draw="fill" data-step={i}/><b/><em data-draw="fill" data-step={i+2}/></div>)}</div>
    </div><Switches name="Archive content type" labels={["Structured data","Documents"]} selected={source} onSelect={setSource}/>
  </Plate>;
}

const signalValues = [[27,25,32,28,36,32,44,40,47,44,52,50,57,54,62,59],[16,24,17,33,19,41,23,37,29,44,26,39,30,47,33,45]];
function Monitor(){
  const [series,setSeries]=useState(0);
  const values=signalValues[series];
  const seriesName=["Table growth","Archiving activity"];
  const point=(v:number,i:number)=>`${22+i*27},${155-v*1.65}`;
  return <Plate title="DVM execution metrics" icon={<Activity/>} dark>
    <div className="monitor-surface">
      <div className="monitor-key"><strong>{seriesName[series]}</strong><span>Illustrative trend</span></div>
      <svg viewBox="0 0 450 175" role="img" aria-label={seriesName[series]+" over successive sample periods"}>
        {[30,70,110,150].map(y=><path key={y} className="line-faint" fill="none" strokeDasharray="2 6" d={`M14 ${y}h419`}/>)}
        {series===0?<><polygon className="signal-fill" points={`22,150 ${values.map(point).join(" ")} 427,150`}/><polyline data-draw="wire" data-step="2" pathLength={1} className="signal-trace" points={values.map(point).join(" ")}/></>:values.map((v,i)=><rect key={i} data-draw="mark" data-step={Math.floor(i/4)} className={i===values.length-1?"signal-last":"signal-bar"} x={18+i*27} y={150-v*2.1} width="12" height={v*2.1}/>)}
      </svg><div className="monitor-axis"><span>Earlier</span><span>Later</span></div>
    </div><Switches name="Illustrative metric" labels={seriesName} selected={series} onSelect={setSeries}/>
  </Plate>;
}

export default function ProductDiagram({kind}:{kind:DiagramKind}){
  if(kind in networks) return <Network spec={networks[kind as keyof typeof networks]}/>;
  if(kind in jobs) return <JobSequence spec={jobs[kind as keyof typeof jobs]}/>;
  if(kind in decisions) return <DecisionTree spec={decisions[kind as keyof typeof decisions]}/>;
  switch(kind){
    case "mask": return <FieldRecord/>;
    case "capture": return <DocumentCapture/>;
    case "retrieve": return <ArchiveLookup/>;
    case "monitor": return <Monitor/>;
  }
}
