import { useId, useState } from "react";
import { Pause, Play } from "lucide-react";
import { Link } from "react-router-dom";
import { At, Block, Face, Shadow } from "./product-art/Parts";
import "@/styles/landing-trust.css";

const announcements = [
  {
    title: "SOC 2 Type 2",
    scope: "Neev Content Suite SaaS platform",
    path: "/news/neev-secures-soc-2-type-2-certification/",
  },
  {
    title: "ISO 27001",
    scope: "Neev and EBA",
    path: "/news/neev-and-eba-achieve-iso-certification/",
  },
];

function AccessKey() {
  const outline = "M4 7Q4 2 10 2H33Q37 2 40 7L46 15H100L109 21 103 26H95V30H89V25H80V31H74V25H46L39 34Q36 38 31 38H11Q4 38 4 32ZM12 12V28H24V12Z";
  return (
    <g strokeLinejoin="round">
      <Face><path d={outline} fillRule="evenodd" fill="#d6d7d4" stroke="#727672" /></Face>
      <At z={3}>
        <Face>
          <path d={outline} fillRule="evenodd" fill="#f6f6f4" className="trust-accent-stroke" />
          <path d="M48 19h51l4 2M47 22h24M30 9v22" fill="none" stroke="#a6a9a3" />
        </Face>
      </At>
    </g>
  );
}

function EncryptedRecord() {
  const paper = "M0 0h75l20 18v52H0Z";
  return (
    <g strokeLinejoin="round">
      {[0, 3, 6].map((height) => (
        <At key={height} z={height}>
          <Face><path d={paper} fill="white" stroke="#91958f" /></Face>
        </At>
      ))}
      <At z={6}>
        <Face>
          <path d="M75 0v18h20M9 25h75" className="trust-accent-stroke" fill="none" />
          <path d="M9 11h27m-27 6h42" className="art-type" />
          {["11010110", "01011001", "10010111", "11100101"].map((row, r) => (
            <g key={row} transform={`translate(11 ${31 + r * 7})`}>
              {[...row].map((bit, i) => <rect key={i} x={i * 8.5} width="5.5" height="2.4" stroke="none" fill={bit === "1" ? "#636763" : "#bcc0bb"} />)}
            </g>
          ))}
        </Face>
      </At>
    </g>
  );
}

function MonitoringLedger() {
  return (
    <Block w={116} d={82} h={7} lid={
      <g fill="none">
        <rect x="5" y="5" width="106" height="72" rx="2" stroke="#c1c4be" />
        <path d="M12 16h20m-20 5h33M12 29h92" className="art-detail" />
        <path d="M16 37v26" className="art-detail" />
        {[37, 50, 63].map((y, i) => (
          <g key={y}>
            <circle cx="16" cy={y} r="2.4" stroke="#898e88" fill={i === 2 ? "currentColor" : "#fff"} />
            <path d={`M24 ${y}h${[43, 55, 36][i]}m8 0h9`} className="art-type" />
          </g>
        ))}
      </g>
    } />
  );
}

function SecurityDiagram() {
  const titleId = useId();
  const [paused, setPaused] = useState(false);
  return (
    <figure className="trust-plate" data-reveal data-motion-loop data-paused={paused}>
      <svg viewBox="36 36 386 264" role="img" aria-labelledby={titleId} focusable="false">
        <title id={titleId}>A key above encrypted records and a monitoring log illustrates three layers of data protection.</title>
        <g className="art-object" transform="translate(148 187)" strokeLinecap="round" strokeLinejoin="round">
          <Shadow w={116} d={82} />
          <g className="trust-object trust-monitor"><MonitoringLedger /></g>
          <g fill="none" stroke="#c6c9c4" strokeDasharray="2 4">
            <path d="M-64 40v-61M101 49v-57M9 -64v-46" />
          </g>
          <At x={11} y={8} z={65}><g className="trust-object trust-encrypt"><EncryptedRecord /></g></At>
          <At x={12} y={20} z={140}><g className="trust-object trust-access"><AccessKey /></g></At>
        </g>
        <g fill="none" stroke="#969b95" strokeWidth=".9">
          <path className="trust-leader trust-access" d="M228 119l24 -29h30" />
          <path className="trust-leader trust-encrypt" d="M231 173l22 -17h29" />
          <path className="trust-leader trust-monitor" d="M250 243l9 -12h23" />
        </g>
        <g className="trust-labels" fill="#373b37">
          <text x="291" y="95">Access control</text>
          <text x="291" y="161">Encryption</text>
          <text x="291" y="228">Continuous<tspan x="291" dy="18">monitoring</tspan></text>
        </g>
      </svg>
      <button type="button" className="suite-motion-toggle trust-motion-toggle"
        aria-label={paused ? "Play trust diagram animation" : "Pause trust diagram animation"}
        onClick={() => setPaused(value => !value)}>
        {paused ? <Play aria-hidden="true" /> : <Pause aria-hidden="true" />}
      </button>
    </figure>
  );
}

export default function LandingTrust() {
  return (
    <section className="landing-trust landing-section" id="security-and-trust" aria-labelledby="trust-heading">
      <div className="landing-container trust-layout">
        <header className="trust-intro" data-reveal>
          <h2 id="trust-heading">Security and Trust</h2>
          <p>Our platform uses advanced encryption techniques and access controls to protect data at every interaction.</p>
        </header>
        <SecurityDiagram />
        <ul className="trust-announcements" aria-label="Certification announcements" data-reveal>
          {announcements.map(item => (
            <li key={item.path}>
              <Link to={item.path}>
                <span className="trust-announcement-title">{item.title}</span>
                <span className="trust-scope">{item.scope}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
