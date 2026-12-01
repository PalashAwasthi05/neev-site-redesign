import { ArrowUpRight } from "lucide-react";

const Solutions = () => {
  const solutions = [
    {
      title: "S/4HANA Migration",
      description:
        "Shrink your migration scope by up to 90% with intelligent archiving, making your S/4HANA transition seamless.",
      href: "/s4-hana-migration/"
    },
    {
      title: "Data Archiving as a Service",
      description:
        "Let us handle your archiving infrastructure and ops so that you can focus on your core business, not data lifecycle management.",
      href: "/daaas/"
    },
    {
      title: "Consulting",
      description:
        "Expert Neev guidance on solution implementation, rigorously tailored to your enterprise data strategy.",
      href: "/consulting/"
    },
    {
      title: "Archive Platform",
      description:
        "Secure, lean, and smart storage for enterprise data. The only true serverless Archiving solution for SAP.",
      href: "/archive-platform/"
    },
    {
      title: "Data Volume Management",
      description:
        "Effortlessly optimize your data footprint, cutting costs and boosting performance across SAP and cloud.",
      href: "/data-volume-management-sap/"
    },
    {
      title: "Data Governance",
      description:
        "Meet global regulations easily with end-to-end data governance and regulatory compliance solutions.",
      href: "/data-governance-compliance/"
    },
    {
      title: "Document Automation",
      description:
        "Streamline workflows with AI-driven document creation, classification, and extraction, tailored for enterprise systems.",
      href: "/document-automation-solution/"
    },
    {
      title: "Legacy System Retirement",
      description:
        "Retire outdated systems with confidence, securely archiving crucial data while preserving easy access and compliance.",
      href: "/decommissioning-legacy-systems/"
    },
  ];

  return (
    <section id="solutions" className="landing-solutions landing-section" aria-labelledby="solutions-heading">
      <div className="landing-container">
        <header className="solutions-heading" data-reveal>
          <div>
            <h2 id="solutions-heading">Align the Cost and Value of Data</h2>
          </div>
          <p>Learn how we help you eliminate unnecessary costs, tighten security, and elevate the impact of your data.</p>
        </header>
        <div className="solution-index">
          {solutions.map((solution, index) => (
            <a key={solution.title} className="solution-row" href={solution.href} data-reveal data-reveal-delay={(index % 3) * 60}>
              <span className="solution-number" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
              <h3>{solution.title}</h3>
              <p>{solution.description}</p>
              <ArrowUpRight className="solution-arrow" aria-hidden="true" />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};
export default Solutions;
