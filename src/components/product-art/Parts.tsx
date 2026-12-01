import type { ReactNode } from "react";

/** One orthographic projection for every part. Coordinates on a face are in its own plane. */
export function point(x: number, y: number, z: number) {
  return { x: x - y, y: (x + y) * 0.46 - z };
}

export function At({ x = 0, y = 0, z = 0, children }: {
  x?: number; y?: number; z?: number; children: ReactNode;
}) {
  const p = point(x, y, z);
  return <g transform={`translate(${p.x} ${p.y})`}>{children}</g>;
}

export function Face({ side = "top", children }: {
  side?: "top" | "front" | "end"; children: ReactNode;
}) {
  const matrix = { top: "1 .46 -1 .46", front: "1 .46 0 1", end: "-1 .46 0 1" };
  return <g transform={`matrix(${matrix[side]} 0 0)`}>{children}</g>;
}

type BlockProps = {
  w: number; d: number; h: number; tone?: "paper" | "graphite" | "metal";
  lid?: ReactNode; front?: ReactNode; end?: ReactNode;
};
export function Block({ w, d, h, tone = "paper", lid, front, end }: BlockProps) {
  return <g className={`art-block art-${tone}`}>
    <At x={w} z={h}><Face side="end"><rect className="art-end" width={d} height={h} />{end}</Face></At>
    <At y={d} z={h}><Face side="front"><rect className="art-front" width={w} height={h} />{front}</Face></At>
    <At z={h}><Face><rect className="art-lid" width={w} height={d} />{lid}</Face></At>
  </g>;
}

export function Shadow({ w, d }: { w: number; d: number }) {
  return <At x={8} y={5}><Face><rect width={w} height={d} rx="4" fill="#e9e9e7" stroke="none" /></Face></At>;
}

export function Vents({ count, length = 23 }: { count: number; length?: number }) {
  return <g className="art-detail">{Array.from({ length: count }, (_, i) =>
    <path key={i} d={`M${8 + i * 5} 6v${length}`} />)}</g>;
}

export function Bolt({ x, y }: { x: number; y: number }) {
  return <g transform={`translate(${x} ${y})`}><circle r="2.8" className="art-screw" /><path d="m-1 1 2-2" className="art-detail" /></g>;
}

export function DocumentFace({ w = 90, d = 105, masked = false }: { w?: number; d?: number; masked?: boolean }) {
  return <g>
    <rect width={w} height={d} rx="2" className="art-sheet" />
    <path d={`M9 13h${w*.33} M9 20h${w*.53}`} className="art-type" />
    <path d={`M9 28h${w-18}`} className="art-detail" />
    {[.77,.64,.8,.58,.71].map((len, i) => <path key={i} d={`M9 ${36+i*(d-48)/5}h${(w-18)*len}`}
      className={masked && i%2===0 ? "art-redaction" : "art-detail"} />)}
    <path d={`M${w-19} ${d-11}h10`} className="art-detail" />
  </g>;
}

export function Packet({ w = 90, d = 105, pages = 3, masked = false }: { w?: number; d?: number; pages?: number; masked?: boolean }) {
  return <>{Array.from({ length: pages }, (_, i) => <At key={i} x={-i*.9} z={i*2.5}>
    <Face>{i===pages-1 ? <DocumentFace w={w} d={d} masked={masked} /> : <rect width={w} height={d} className="art-sheet" />}</Face>
  </At>)}</>;
}

export function Trace({ d }: { d: string }) {
  return <><path d={d} className="art-wire" /><path d={d} pathLength="100" className="art-pulse" /></>;
}

/** Indexed cards stand upright inside an open tray. The front wall hides their lower edges. */
export function IndexTray({ w = 120, d = 105, selected = 3, lift = 10 }: {
  w?: number; d?: number; selected?: number; lift?: number;
}) {
  const count = 8;
  return <>
    <Shadow w={w} d={d} />
    <Block w={w} d={d} h={10} tone="metal" />
    {Array.from({length: count}, (_, i) => {
      const tab = 9 + (i%3)*(w-43)/3;
      const active = i===selected;
      return <At key={i} x={4} y={8+i*(d-16)/(count-1)} z={active ? 69+lift : 63}>
        <g className={active ? "art-peek" : undefined}><Face side="front">
          <path d={`M0 8h${tab}l3-7h24l4 7h${w-tab-39}v47H0Z`} fill={active ? "#fff" : i%2 ? "#ededeb" : "#f6f6f4"} />
          <path d={`M${tab+7} 5h15`} className={active ? "art-accent" : "art-detail"} />
          <path d={`M8 19h${w*.41} M8 26h${w*.64} M8 33h${w*.53}`} className="art-detail" />
        </Face></g>
      </At>;
    })}
    <At x={w-3}><Block w={4} d={d} h={28} tone="metal" /></At>
    <At y={d-3}><Block w={w} d={4} h={32} tone="metal" front={<>
      <rect x={w/2-18} y="8" width="36" height="12" rx="2" className="art-sheet" />
      <path d={`M${w/2-10} 14h20`} className="art-detail" />
    </>} /></At>
  </>;
}

export function Server({ w = 103, d = 79, bays = 3, dark = false }: { w?: number; d?: number; bays?: number; dark?: boolean }) {
  const h = bays * 21 + 12;
  return <><Shadow w={w} d={d} /><Block w={w} d={d} h={h} tone={dark ? "graphite" : "metal"}
    lid={<><rect x="7" y="7" width={w-14} height={d-14} className="art-engrave" /><Bolt x={12} y={12} /><Bolt x={w-12} y={d-12} /></>}
    end={<Vents count={Math.min(10,Math.floor(d/7))} length={h-15} />}
    front={Array.from({length:bays},(_,i)=><g key={i} transform={`translate(5 ${6+i*21})`}>
      <rect width={w-10} height="17" rx="2" className="art-bay" />
      <path d={`M7 6h${w*.37} M7 10h${w*.24}`} className="art-light-line" />
      <circle cx={w-23} cy="8" r="2.4" fill={i===0 ? "#52bfc8" : "#999"} stroke="none" />
    </g>)} /></>;
}
