import { At, Block, Bolt, DocumentFace, Face, IndexTray, Packet, Server, Shadow, Vents } from "./Parts";

export function Retrieval() {
  return <>
    <IndexTray w={145} d={100} selected={3} lift={42} />
    <At x={125} y={94}><Face><path d="M0 0h32q7 0 7 7v22" className="art-guide" /></Face></At>
    <At x={151} y={113}><Packet w={66} d={87} /></At>
  </>;
}

export function Archive() {
  return <>
    <Server w={132} d={96} bays={4} />
    <At x={4} y={96} z={49}><Block w={124} d={10} h={14} tone="graphite" /></At>
    <At x={9} y={102} z={44}><IndexTray w={114} d={67} selected={5} lift={2} /></At>
  </>;
}

export function Mask() {
  return <>
    <Shadow w={146} d={176} /><Packet w={146} d={176} pages={5} />
    <At y={7} z={60}><Face>
      <rect width="146" height="158" rx="4" fill="#f6f6f4" fillOpacity=".88" />
      <rect x="6" y="6" width="134" height="146" rx="3" className="art-engrave" />
      {[33,62,91,120].map((y,i)=><g key={y}>
        <path d={`M19 ${y}h${[81,104,56,94][i]}`} className="art-redaction" />
        <path d={`M19 ${y+9}h${[102,86,110,76][i]}`} className="art-detail" />
      </g>)}
      <path d="M132 15v14" className="art-accent" />
    </Face></At>
    <At x={146} y={7} z={58}><path d="M0 0v43" className="art-guide" /></At>
    <At y={165} z={58}><path d="M0 0v43" className="art-guide" /></At>
  </>;
}

export function Governance() {
  return <>
    <Shadow w={174} d={147} /><Block w={174} d={147} h={12} tone="metal" />
    <At x={12} y={13} z={13}><Packet w={100} d={117} pages={6} /></At>
    <At x={64} y={50} z={33}><Packet w={91} d={82} pages={2} /></At>
    <At x={134} y={115} z={67}>
      <Face side="front">
        <path d="M-20 2v-23c0-33 43-33 43 0V2" stroke="#343633" strokeWidth="9" fill="none" />
        <path d="M-20 0v-22c0-30 41-30 41 0" stroke="#c2c3c0" strokeWidth="2.8" fill="none" />
      </Face>
    </At>
    <At x={109} y={106} z={25}><Block w={58} d={19} h={42} tone="graphite" front={<>
      <circle cx="30" cy="16" r="4.5" fill="#f5f5f3" stroke="none" /><path d="M30 18v9" className="art-light-line" />
      <path d="M8 34h12" className="art-accent" />
    </>} /></At>
  </>;
}

export function Disposition() {
  return <>
    <Shadow w={125} d={84} /><Block w={125} d={84} h={83} tone="metal"
      end={<Vents count={10} length={39} />}
      front={<><rect x="9" y="22" width="108" height="14" rx="2" className="art-bay" /><Bolt x={8} y={72} /><Bolt x={116} y={72} /></>}
      lid={<><rect x="11" y="24" width="101" height="8" rx="2" className="art-bay" /><circle cx="108" cy="65" r="3" className="art-led" /></>} />
    <At x={22} y={29} z={155}><Face side="front"><DocumentFace w={81} d={72} /></Face></At>
    {[28,51,36,62,42,57,34,46,26].map((length,i)=><At key={i} x={14+i*11} y={84} z={55}>
      <path d={`M0 0l8 3.7v${length*.44}l-12 ${length*.56} -8-3.7 12-${length*.56}Z`} fill={i%3===0?"#dedfdd":"#fff"} />
    </At>)}
    <At x={148} y={70}><Packet w={52} d={65} /></At>
  </>;
}

export function Scanner({ loader = false }: { loader?: boolean }) {
  // A bridge straddles the document bed. Its sampling line sits on the paper.
  return <>
    <Shadow w={246} d={100} /><Block w={246} d={100} h={12} tone="metal" />
    <At x={4} y={8} z={12}><Block w={238} d={84} h={3} tone="graphite" lid={
      Array.from({length:26},(_,i)=><path key={i} d={`M${5+i*9} 3v78`} className="art-light-line" />)
    } /></At>
    <At x={80} y={4} z={13}><Block w={15} d={11} h={52} tone="metal" /></At>
    <At x={12} y={18} z={17}><Packet w={63} d={65} pages={loader?8:3} /></At>
    <At x={78} y={20} z={17}><Face><DocumentFace w={72} d={61} /><path d="M28 1v59" className="art-scan" /></Face></At>
    <At x={80} y={88} z={13}><Block w={15} d={10} h={52} tone="metal" end={<Vents count={1} length={32} />} /></At>
    <At x={76} y={2} z={62}><Block w={25} d={97} h={11} tone="graphite" lid={<path d="M12 9v76" className="art-light-line" />} /></At>
    <At x={170} y={17} z={16}>{loader ? <IndexTray w={64} d={67} lift={1} /> : <Face>
      <rect width="67" height="66" className="art-sheet" />
      {[0,1,2].map(i=><g key={i}><path d={`M8 ${12+i*17}h49 M24 ${8+i*17}v12`} className="art-detail" />
        <path d={`M31 ${17+i*17}h${11+i*4}`} className="art-type" /></g>)}
    </Face>}</At>
  </>;
}
