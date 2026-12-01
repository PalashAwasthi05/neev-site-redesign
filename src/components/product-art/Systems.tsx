import { At, Block, Bolt, Face, IndexTray, Packet, Server, Shadow, Trace, Vents } from "./Parts";

/** Separable archive volumes. The displaced group keeps its original arrangement. */
export function Partition() {
  return <>
    <Face><rect x="6" y="8" width="150" height="122" className="art-footprint" /></Face>
    {[0,1,2].flatMap(row=>[0,1,2,3].map(col=>{
      const moved=col>1 && row>0;
      return <At key={row*4+col} x={col*39+(moved?36:0)} y={row*42+(moved?14:0)} z={moved?10:0}>
        <Block w={37} d={40} h={43} tone={moved?"metal":"paper"} lid={<>
          <rect x="5" y="6" width="27" height="27" className="art-engrave" />
          <path d="M10 13h14m-14 5h9" className="art-detail" />
        </>} front={<path d="M7 9h23" className={moved?"art-accent-thin":"art-detail"} />} />
      </At>;
    }))}
  </>;
}

export function Migration({ retired = false }: { retired?: boolean }) {
  return <>
    <Face><Trace d="M58 50h104q6 0 6 6v19q0 6 6 6h54" /><path d="M54 57h99q8 0 8 8v16q0 8 8 8h55" className="art-engrave" /></Face>
    <Server w={83} d={76} bays={retired?4:3} dark={!retired} />
    {retired ? <>
      <At x={9} y={95}><Block w={65} d={40} h={6} tone="metal" lid={<Vents count={9} length={22} />} /></At>
      <At x={188} y={52}><IndexTray w={79} d={79} selected={4} /></At>
    </> : <>
      <At x={107} y={23} z={10}><Packet w={42} d={55} pages={2} /></At>
      <At x={191} y={46}><Server w={78} d={72} bays={2} /></At>
    </>}
  </>;
}

function SurfaceMap() {
  const heights=[[3,4,4,2,2],[2,3,4,3,2],[2,3,2,2,1],[1,2,2,1,1]];
  return <>{heights.map((row,j)=>row.map((h,i)=><At key={i} x={i*25} y={j*25}>
    <Block w={23.5} d={23.5} h={h*9} tone={h===4?"graphite":"paper"} />
  </At>))}</>;
}

export function Analysis() {
  return <>
    <Shadow w={153} d={130} /><Block w={153} d={130} h={10} tone="metal" />
    <At x={15} y={15} z={10}><SurfaceMap /></At>
    <At x={15} y={15} z={96}><Face>
      <rect width="123" height="98" fill="#fff" fillOpacity=".74" />
      {[1,2,3,4].map(i=><path key={i} d={`M${i*25} 0v98`} className="art-detail" />)}
      {[1,2,3].map(i=><path key={i} d={`M0 ${i*25}h123`} className="art-detail" />)}
      <rect x="51" y="1" width="22" height="22" className="art-accent-outline" />
    </Face></At>
    <At x={15} y={113} z={94}><path d="M0 0v71" className="art-guide" /></At>
    <At x={138} y={15} z={94}><path d="M0 0v73" className="art-guide" /></At>
  </>;
}

export function Monitoring() {
  return <>
    <Shadow w={155} d={79} /><Block w={155} d={79} h={15} tone="metal" />
    <At x={7} y={7} z={14}><Block w={139} d={17} h={92} tone="graphite"
      front={<><rect x="7" y="7" width="125" height="73" rx="2" fill="#2d302f" />
        {[21,36,51,66].map(y=><path key={y} d={`M10 ${y}h119`} className="art-graticule" />)}
        {[22,42,62,82,102,122].map(x=><path key={x} d={`M${x} 9v67`} className="art-graticule" />)}
        <path d="M10 59h13l9-10 10 2 14-14 9 5 15-17 13 7 12-13h22" className="art-wave" />
        <path d="M97 84h19" className="art-light-line" /></>} /></At>
    <At x={11} y={32} z={15}><Block w={109} d={35} h={4} tone="metal" lid={<>
      {[0,1,2].map(row=><g key={row}>{Array.from({length:10},(_,i)=><rect key={i} x={5+10*i} y={4+9*row} width="7" height="5" rx="1" className="art-key" />)}</g>)}</>} /></At>
    <At x={168} y={30}><Server w={48} d={47} bays={2} /></At>
  </>;
}

export function Storage({ managed = false }: { managed?: boolean }) {
  return <>
    <At x={14} y={5}><Server w={122} d={100} bays={managed?4:3} dark={!managed} /></At>
    {managed ? <At x={117} y={101}><Block w={70} d={68} h={12} tone="metal" lid={<>
      <circle cx="35" cy="34" r="21" className="art-engrave" />
      <path d="m24 33 8 8 16-18" className="art-accent" /></>} /></At>
    : <At x={36} y={121}><Server w={78} d={63} bays={1} /></At>}
  </>;
}

export function Scheduler() {
  return <>
    <Shadow w={157} d={128} /><Block w={157} d={128} h={35} tone="metal" end={<Vents count={16} length={20} />}
      front={<><rect x="8" y="8" width="65" height="17" rx="2" className="art-bay" /><path d="M14 17h28" className="art-light-line" /><Bolt x={146} y={16} /></>}
      lid={<>
        <circle cx="65" cy="64" r="47" fill="#fcfcfb" /><circle cx="65" cy="64" r="38" className="art-engrave" />
        {Array.from({length:32},(_,i)=><path key={i} transform={`rotate(${i*11.25} 65 64)`} d={i%4===0?"M65 20v8":"M65 21v4"} className="art-type" />)}
        <g className="art-dial"><path d="m63 66 4-1 13-24Z" fill="#333" /><circle cx="65" cy="64" r="4" className="art-led" /></g>
        {[30,54,78,102].map((y,i)=><g key={y}><rect x="122" y={y-4} width="20" height="8" rx="2" className="art-bay" /><circle cx="128" cy={y} r="2" fill={i===1?"#52bfc8":"#bdbebb"} stroke="none" /></g>)}
      </>} />
    <At x={169} y={93}><Packet w={44} d={55} /></At>
  </>;
}

function Socket({ n = 5 }: { n?: number }) {
  return <>{Array.from({length:n},(_,row)=>Array.from({length:n},(_,col)=><circle key={row*n+col} cx={13+col*13} cy={13+row*13} r="2.4" className="art-screw" />))}</>;
}

/** Distinct views of the suite: distributed services, embedded SAP, and the complete stack. */
export function Suite({ kind }: { kind: "cloud" | "sap" | "suite" }) {
  const w=158, d=126;
  const socket=kind==="sap";
  return <>
    <Shadow w={w} d={d} />
    <Block w={w} d={d} h={12} tone="metal" lid={<>
      <Trace d="M12 96h26q4 0 4-4V69h53v-25h43" /><path d="M12 103h34q4 0 4-4V77h51v-26h38" className="art-detail" />
      {[16,141].map(x=><Bolt key={x} x={x} y={14} />)}
    </>} />
    <At x={20} y={21} z={36}><Block w={114} d={82} h={9} tone={socket?"graphite":"metal"}
      lid={socket ? <Socket /> : <><path d="M8 66h27V25h44v31h23" className="art-engrave" />
        {[12,44,76].map(x=><rect key={x} x={x} y="30" width="24" height="20" rx="2" className="art-bay" />)}</>} /></At>
    <At x={31} y={24} z={socket?113:101}>
      <g className="art-settle"><Block w={92} d={73} h={socket?14:9} tone={socket?"metal":"paper"}
        lid={<>
          <rect x="6" y="6" width="80" height="61" rx="3" className="art-engrave" />
          {kind==="cloud" ? <path d="M26 46h38c12 0 12-17 1-18-3-17-26-19-30-3-14-3-23 21-9 21Z" className="art-emblem" />
          : socket ? <><rect x="23" y="19" width="46" height="35" className="art-socket" /><path d="M31 28h29M31 36h23M31 44h18" className="art-light-line" /></>
          : <path d="m23 30 21-12 23 12-23 12z m0 8 21 12 23-12 m-44 8 21 12 23-12" className="art-emblem" />}
        </>} front={<path d="M11 5h16" className="art-accent-thin" />} /></g>
    </At>
    <At x={20} y={102} z={34}><path d="M0 0v22" className="art-guide" /></At>
    <At x={133} y={21} z={34}><path d="M0 0v22" className="art-guide" /></At>
    {kind==="cloud" && <At x={183} y={72}><Server w={47} d={47} bays={2} /></At>}
    {kind==="suite" && <At x={140} y={115}><IndexTray w={63} d={47} selected={2} lift={4} /></At>}
  </>;
}
