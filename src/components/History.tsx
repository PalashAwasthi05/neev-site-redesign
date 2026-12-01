import "@/styles/editorial-details.css";
import dolphinLogo from "@/assets/logos/dolphin.jpg";
import serralaLogo from "@/assets/logos/serrala.webp";
import neevLogo from "@/assets/logos/neev-full.png";

const milestones = [
  { year: "2003", name: "Dolphin", logo: dolphinLogo },
  { year: "2017", name: "Serrala", logo: serralaLogo },
  { year: "2023", name: "Neev", logo: neevLogo },
];

export default function History() {
  return <section className="company-history">
    <h3>With over 20 years of experience as the first SAP-certified Cloud
      Storage solution, we know how to handle your data.</h3>
    <ol className="history-line chronology">
      {milestones.map(({ year, name, logo }) => <li className="history-milestone" key={year}>
        <img src={logo} alt={name} loading="lazy" decoding="async" />
        <span>{year}</span>
      </li>)}
    </ol>
  </section>;
}
