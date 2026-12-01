import "@/styles/editorial-details.css";
import "@/styles/story-illustrations.css";

function Cabinet() {
  return <g>
    <path className="plate-face" d="M7 23 25 14 87 14 70 23Z" />
    <path className="plate-side" d="M70 23 87 14V76L70 87Z" />
    <rect x="7" y="23" width="63" height="64" className="plate-face" />
    {[31, 48, 65].map(y => <g key={y}>
      <rect x="12" y={y} width="53" height="13" rx="2" className="plate-tray" />
      {[19, 23, 27, 31, 35, 39].map(x => <path key={x} d={`M${x} ${y+4}v5`} />)}
      <circle cx="58" cy={y+6.5} r="1.5" className="ink-pin" />
    </g>)}
  </g>;
}

function Cards() {
  return <g>
    {[0, 8, 16].map((d,i) => <g key={d} transform={`translate(${16-d} ${d-9})`}>
      <path className="plate-face" d="M12 20h52l12 12v46H12Z" />
      <path d="M64 20v12h12" />
      <path className={i === 2 ? "plate-accent" : ""} d="M20 34h20" />
      <path d="M20 42h40M20 48h32M20 54h35M20 63h12m3 0h5" />
    </g>)}
  </g>;
}

function Storage() {
  return <g>
    {[22,40,58].map(y => <g key={y}>
      <path className="plate-side" d={`M10 ${y+9}Q44 ${y-10} 80 ${y+9}v14q-34 22-70 0Z`} />
      <ellipse cx="45" cy={y+9} rx="35" ry="10" className="plate-face" />
      <path d={`M16 ${y+21}q9 5 18 6`} />
      <circle cx="66" cy={y+22} r="1.5" className="ink-pin" />
    </g>).reverse()}
  </g>;
}

function DocumentSearch() {
  return <g>
    <rect className="plate-face" x="5" y="22" width="80" height="61" rx="4" />
    <path d="M5 35h80M12 28h3m3 0h3m3 0h3" />
    <rect x="12" y="42" width="47" height="9" rx="2" className="plate-tray" />
    <path d="M13 59h25m-25 6h35m-35 6h22" />
    <circle cx="65" cy="60" r="11" className="plate-face" />
    <path className="plate-accent" d="m72 68 10 10" />
  </g>;
}

const forms = { cabinet: Cabinet, records: Cards, storage: Storage, search: DocumentSearch };
type Form = keyof typeof forms;

function Instrument({ kind, x, y, scale = 1 }: {kind: Form; x:number; y:number; scale?:number}) {
  const Drawing = forms[kind];
  return <g transform={`translate(${x} ${y}) scale(${scale})`}><Drawing /></g>;
}

function Trace({ d }: { d: string }) {
  return <g><path className="plate-wire" d={d}/><path className="plate-signal" pathLength="100" d={d}/></g>;
}

type Story = "repository" | "hybrid" | "targeted" | "migration";

function RecordCabinet({ archive = false }: { archive?: boolean }) {
  return <svg className="case-instrument" viewBox="0 0 150 110" aria-hidden="true" fill="none">
    <path className="instrument-edge" d="M23 30 53 13h76L99 30Z" />
    <path className="instrument-depth" d="m99 30 30-17v69L99 99Z" />
    <path className="instrument-face" d="M23 30h76v69H23Z" />
    {[39, 57, 75].map((y, index) => <g key={y}>
      <rect className="instrument-inset" x="29" y={y} width="64" height="14" rx="1.5" />
      {archive ? <path d={`M48 ${y+5}h24v4H48z`} /> : <>
        {[36,40,44,48,52,56,60].map(x=><path d={`M${x} ${y+4}v6`} key={x} />)}
        <circle className={index === 1 ? "instrument-pin" : ""} cx="85" cy={y+7} r="1.7" />
      </>}
    </g>)}
    <path d="m105 38 17-10m-17 16 17-10m-17 16 17-10m-17 16 17-10" opacity=".55" />
  </svg>;
}

function Folios() {
  return <svg className="case-instrument" viewBox="0 0 150 110" aria-hidden="true" fill="none">
    {[0,1,2,3].map(i=><g key={i} transform={`translate(${-3*i} ${8*i})`}>
      <path className="instrument-edge" d="m31 38 57-26 42 21-56 29Z" />
      <path className="instrument-depth" d="m74 62 56-29v4L74 65Z" />
      {i === 0 && <path d="m56 38 27-12m-20 16 19-9" />}
    </g>).reverse()}
    <path className="instrument-pin" d="m68 56 11-5 6 3-11 6z" />
  </svg>;
}

function RetrievalWindow() {
  return <svg className="case-instrument" viewBox="0 0 150 110" aria-hidden="true" fill="none">
    <rect className="instrument-depth" x="26" y="24" width="104" height="70" rx="3" />
    <rect className="instrument-face" x="21" y="19" width="104" height="70" rx="3" />
    <path d="M21 33h104M29 26h2m4 0h2m4 0h2" />
    <rect className="instrument-inset" x="31" y="41" width="82" height="12" rx="3"/>
    <circle cx="39" cy="46" r="2.2" /><path d="m41 48 2 2m6-3h30"/>
    {[60,69,78].map((y,i)=><g key={y}><path className={i===0?"instrument-highlight":""} d={`M31 ${y}h5m6 0h${32-i*4}m14 0h19`}/></g>)}
  </svg>;
}

function RecordLayers() {
  return <svg className="case-instrument" viewBox="0 0 150 110" aria-hidden="true" fill="none">
    {[55,42,29].map((y,i)=><g key={y}>
      <path className="instrument-depth" d={`m18 ${y+18} 62-21 51 21v7l-62 25-51-23Z`} />
      <path className="instrument-edge" d={`m18 ${y+18} 62-23 51 23-62 25Z`} />
      <path d={`m76 ${y-1} 33 15m-40-12 32 15m-40-12 32 15m-40-12 32 15`} opacity=".48" />
      <path className={i===2?"instrument-highlight":""} d={`m29 ${y+26} 18 8`} />
    </g>)}
  </svg>;
}

function MigrationComparison() {
  const panels = [
    { label:"Without Archiving", columns:[{name:"SAP ECC",parts:[[20,"+20 TB"]]},{name:"SAP HANA",parts:[[10,"10 TB"],[2,"2 TB"]]}] },
    { label:"With Archiving", columns:[{name:"SAP ECC",parts:[[20,"20 TB"]]},{name:"SAP HANA",parts:[[4,"4 TB"],[8,"8 TB"]]},{name:"Archive",parts:[[5,"< 5 TB"]]}] },
  ] as const;
  return <figure className="case-plate migration-comparison" aria-label="Data archiving impact graphic — beverage bottling case study">
    <div className="comparison-pair">{panels.map(panel=><div className="comparison-panel" key={panel.label}>
      <div className="comparison-heading">{panel.label}</div>
      <div className="comparison-chart">{panel.columns.map(column=><div key={column.name} className="comparison-column">
        <div className="comparison-bar" data-archive={column.name==="Archive"||undefined}>{column.parts.map(([amount, value], index)=>
          <span key={value} className={index===0?"bar-base":"bar-cap"} style={{height:`calc(var(--chart-height) * ${amount/20})`}}>{value}</span>
        )}</div>
        <span className="comparison-name">{column.name}</span>
      </div>)}</div>
    </div>)}</div>
  </figure>;
}

export function StoryDiagram({ kind }: { kind: Story }) {
  if (kind === "migration") return <MigrationComparison />;
  if (kind === "repository") return <figure className="case-plate repository-flow">
    <figcaption className="case-figure-heading">SAP documents</figcaption>
    <div className="repository-route">
      <div><RecordCabinet /><span>Legacy system</span></div>
      <div><Folios /><span>Serverless content repository</span></div>
      <div><RetrievalWindow /><span>Advanced search</span></div>
    </div>
  </figure>;
  if (kind === "hybrid") return <figure className="case-plate hybrid-flow">
    <div className="hybrid-origin">
      <div className="case-fact"><b>25 billion</b><span>transactions every year</span></div>
      <div className="hybrid-source"><span className="hybrid-source-mark" aria-hidden="true"/><span>Production systems</span></div>
    </div>
    <div className="hybrid-destinations">
      <div><RecordCabinet archive /><div><small>Inactive data</small><strong>Traditional archiving</strong></div></div>
      <div><RecordLayers /><div><small>Frequently accessed sales information</small><strong>Nearline storage</strong></div></div>
    </div>
  </figure>;
  return <figure className="case-plate targeted-flow">
    <div className="targeted-routing">
      <div className="process-sources">{[["T&E","Time & Expense"],["CO","Controlling"],["OTC","Order-to-Cash"],["RTP","Requisition-to-Pay"]].map(([code,term])=><div key={code}><b aria-hidden="true">{code}</b><span>{term}</span></div>)}</div>
      <div className="archive-destination"><RecordLayers /><strong>Cloud storage platform</strong></div>
    </div>
    <figcaption className="case-result"><b>250 hours</b><span>Reduction in batch cycle processing time</span></figcaption>
  </figure>;
}

export function CareerDiagram({ kind }: { kind: "craft" | "loop" | "cloud" }) {
  return <svg className="career-plate" data-motion-loop viewBox="0 0 260 120" aria-hidden="true" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
    {kind === "craft" && <>
      <Instrument kind="cabinet" x={35} y={10}/><Instrument kind="cabinet" x={118} y={18} scale={.87}/>
      <path className="plate-wire" d="M83 100v6h75v-6" />
    </>}
    {kind === "loop" && <>
      <Instrument kind="records" x={27} y={23} scale={.8}/>
      <Instrument kind="cabinet" x={160} y={18} scale={.85}/>
      <Trace d="M92 54h57q6 0 6-6v-8m-2 42h-45q-6 0-6-6v-6"/>
      <path className="plate-accent" d="m151 44 4-4 4 4m-61 30 4-4 4 4"/>
    </>}
    {kind === "cloud" && <>
      <Instrument kind="storage" x={33} y={9}/><Trace d="M113 61h36"/><Instrument kind="search" x={153} y={9}/>
    </>}
  </svg>;
}
