import type { CSSProperties } from "react";

const Results = () => {
  const stats = [
    {
      value: "90%",
      label: "reduction in ERP data volume for a leading manufacturer",
    },
    {
      value: "50%",
      label: "less time for S/4 migration for a major beverage brand",
    },
    {
      value: "33%",
      label: "of fortune 500s that run SAP use our solutions",
    },
    {
      value: ">200,000",
      label: "documents processed daily for a global life sciences company",
    },
  ];
  return (
    <section className="landing-results landing-section" aria-labelledby="results-heading">
      <div className="landing-container">
        <header className="results-heading" data-reveal>
          <h2 id="results-heading">Results</h2>
          <p>Discover how Neev solutions transform businesses.</p>
        </header>
        <div className="results-composition">
          <div className="result-lead" data-reveal>
            <h3 aria-label={stats[0].value}><span data-count aria-hidden="true">{stats[0].value}</span></h3>
            <p>{stats[0].label}</p>
            <div className="result-matrix" aria-hidden="true">
              {Array.from({ length: 100 }, (_, i) => <i key={i} className={i < 90 ? "" : "retained"} style={{ "--pixel-delay": `${(i % 25) * 18 + Math.floor(i / 25) * 75 + 200}ms` } as CSSProperties} />)}
            </div>
          </div>
          <div className="result-details">
            {stats.slice(1).map((stat, index) => (
              <div className="result-line" key={stat.value} data-reveal data-reveal-delay={80 + index * 80}>
                <h3 aria-label={stat.value}><span data-count aria-hidden="true">{stat.value}</span></h3>
                <p>{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
export default Results;
