import { useEffect, useRef, useState, type ReactNode } from "react";
import { Pause, Play } from "lucide-react";
import "@/styles/suite-assembly.css";

type LayerProps = {
  index: number;
  active: boolean;
  children: ReactNode;
};

const Layer = ({ index, active, children }: LayerProps) => (
  <g data-suite-layer={index} transform={`translate(${296 + index * 22} ${148 + index * 170})`}>
    <g className={`suite-layer${active ? " is-active" : ""}`}>
      <path className="suite-plane-edge" d="m-220 0 220 110L220 0v10L0 120-220 10Z" />
      <path className="suite-plane" d="m-216-3 210-105q6-3 12 0L216-3q6 3 0 6L6 108q-6 3-12 0L-216 3q-6-3 0-6Z" />
      <path className="suite-plane-seam" d="M0 111v8" />
      <path className="suite-plane-accent" d="m-46 98 30 15" />
      <g transform="matrix(1 .5 -1 .5 0 -110)">{children}</g>
    </g>
  </g>
);

function Connections({ to }: { to: 1 | 2 }) {
  const left = 76 + (to - 1) * 22;
  const top = 148 + (to - 1) * 170;
  const leftPath = `M${left} ${top}v159l22 11`;
  const rightPath = `M${left + 440} ${top}v159l22 11`;

  return (
    <g data-suite-layer={to}>
      <path className="suite-guide" d={`${leftPath} ${rightPath}`} />
      <path className="suite-transfer" pathLength="100" d={leftPath} />
      <path className="suite-transfer suite-transfer-secondary" pathLength="100" d={rightPath} />
    </g>
  );
}

const Tile = ({ x, y, children }: { x: number; y: number; children: ReactNode }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect className="suite-tile-edge" x="0" y="4" width="52" height="52" rx="5" />
    <rect className="suite-tile" width="52" height="52" rx="5" />
    {children}
  </g>
);

const ContentSuiteVisual = ({ activeStep, isSap }: { activeStep: number; isSap: boolean }) => {
  const stageRef = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);
  const [inView, setInView] = useState(false);
  const [pageVisible, setPageVisible] = useState(true);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.15 });
    if (stageRef.current) observer.observe(stageRef.current);
    const updateVisibility = () => setPageVisible(document.visibilityState === "visible");
    updateVisibility();
    document.addEventListener("visibilitychange", updateVisibility);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", updateVisibility);
    };
  }, []);

  return (
    <div ref={stageRef} className="suite-visual" data-step={activeStep} data-running={inView && pageVisible && !paused}>
      <svg className="suite-drawing" viewBox="0 0 650 660" fill="none" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <g className="suite-assembly">
          <path className="suite-ground" data-suite-layer={2} d="m340 405 237 119-237 119-237-119Z" />
          <Connections to={1} />
          <Connections to={2} />

          <Layer index={2} active={activeStep === 2}>
            <path className="suite-circuit" d="M110 57v24M52 127v-22q0-8 8-8h100q8 0 8 8v22M110 97v30" />
            <path className="suite-trace" pathLength="100" d="M110 57v40h50q8 0 8 8v22" />
            <circle className="suite-port" cx="110" cy="52" r="6" />
            <Tile x={24} y={128}>
              <circle className="suite-glyph" cx="26" cy="19" r="6" />
              <path className="suite-glyph" d="M14 39c0-14 24-14 24 0" />
            </Tile>
            <Tile x={84} y={128}>
              {isSap ? <><circle className="suite-glyph" cx="23" cy="23" r="9" /><path className="suite-glyph" d="m30 30 9 9" /></> : <path className="suite-glyph" d="m19 18-8 8 8 8m14-16 8 8-8 8m-10 3 6-22" />}
            </Tile>
            <Tile x={144} y={128}>
              <path className="suite-glyph" d="m15 26 8 8 15-17" />
            </Tile>
            <circle className="suite-status" cx="110" cy="97" r="3" />
          </Layer>

          <Layer index={1} active={activeStep === 1}>
            <path className="suite-circuit" d="M110 26v28M110 170v25M26 110h28M170 110h25" />
            <path className="suite-trace" pathLength="100" d="M26 110h28M110 170v25" />
            <rect className="suite-vault-edge" x="56" y="67" width="108" height="108" rx="8" />
            <rect className="suite-vault-middle" x="56" y="58" width="108" height="108" rx="8" />
            <rect className="suite-vault-top" x="56" y="49" width="108" height="108" rx="8" />
            {[0, 1, 2].map(row => <g key={row}>
              <path className="suite-slot" d={`M74 ${72 + row * 23}h72`} />
              <path className="suite-slot-detail" d={`M80 ${72 + row * 23}h34`} />
              <circle className="suite-status" cx="138" cy={72 + row * 23} r="2.5" />
            </g>)}
            <g transform="translate(143 139)">
              <rect className="suite-tile" x="-13" y="-8" width="30" height="26" rx="4" />
              <path className="suite-glyph" d="M-5-8v-5a7 7 0 0 1 14 0v5M2 3v6" />
            </g>
          </Layer>

          <Layer index={0} active={activeStep === 0}>
            <path className="suite-circuit" d="M50 78v27q0 7 7 7h106q7 0 7-7V78M110 78v64" />
            <path className="suite-trace" pathLength="100" d="M50 78v27q0 7 7 7h53v30" />
            <Tile x={24} y={24}>
              <path className="suite-glyph" d="M17 12h13l7 7v21H17ZM30 12v8h7M22 27h10m-10 6h7" />
            </Tile>
            <Tile x={84} y={24}>
              <rect className="suite-glyph" x="13" y="14" width="27" height="25" rx="1" />
              <path className="suite-glyph" d="M13 23h27M13 31h27M22 23v16M31 23v16" />
            </Tile>
            <Tile x={144} y={24}>
              <path className="suite-glyph" d="M14 18h24M14 26h24M14 34h15" />
            </Tile>
            <rect className="suite-tile-edge" x="83" y="147" width="54" height="41" rx="5" />
            <rect className="suite-tile" x="83" y="143" width="54" height="41" rx="5" />
            {isSap ? <path className="suite-glyph" d="M99 164h22m-11-11v22" /> : <path className="suite-glyph" d="m96 155 8 8-8 8m14 0h13" />}
            <circle className="suite-status" cx="110" cy="112" r="3.5" />
          </Layer>

          {[0, 1, 2].map(index => (
            <g key={index} data-suite-layer={index} className={`suite-index${activeStep === index ? " is-active" : ""}`} transform={`translate(${38 + index * 22} ${148 + index * 170})`}>
              <text x="-5" y="4" textAnchor="end">{`0${index + 1}`}</text>
              <path d="M5 0h22" />
            </g>
          ))}
        </g>
      </svg>
      <button className="suite-motion-toggle" type="button" aria-label={paused ? "Play diagram animation" : "Pause diagram animation"} title={paused ? "Play animation" : "Pause animation"} onClick={() => setPaused(value => !value)}>
        {paused ? <Play aria-hidden="true" /> : <Pause aria-hidden="true" />}
      </button>
    </div>
  );
};

export default ContentSuiteVisual;
