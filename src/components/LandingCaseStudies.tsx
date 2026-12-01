import { Link } from "react-router-dom";
import { caseStudies, type CaseStudySummary } from "@/data/caseStudies";

const featuredSlug = "streamlining-s4hana-migration-large-beverage-bottling-company";

function Story({ study, featured = false }: { study: CaseStudySummary; featured?: boolean }) {
  return (
    <article className={featured ? "study-feature" : "study-card"} data-reveal>
      <Link to={`/case-studies/${study.slug}/`} aria-labelledby={`study-${study.slug}`}>
        <div className="study-cover">
          <img src={study.image} alt="" width="1080" height="720" loading="lazy" decoding="async" />
        </div>
        <div className="study-copy">
          <p className="study-industry">{study.industry}</p>
          <h3 id={`study-${study.slug}`}>{study.title}</h3>
          {featured && <p className="study-summary">{study.summary}</p>}
          <span className="study-action" aria-hidden="true">Read story</span>
        </div>
      </Link>
    </article>
  );
}

export default function LandingCaseStudies() {
  const featured = caseStudies.find(study => study.slug === featuredSlug);
  return (
    <section className="landing-studies landing-section" id="case-studies" aria-labelledby="studies-heading">
      <div className="landing-container">
        <header className="studies-heading" data-reveal>
          <h2 id="studies-heading">Case Studies</h2>
          <Link className="study-action" to="/case-studies/">View all case studies</Link>
        </header>
        {featured && <Story study={featured} featured />}
        <div className="studies-index">
          {caseStudies.filter(study => study.slug !== featuredSlug).map(study => <Story key={study.slug} study={study} />)}
        </div>
      </div>
    </section>
  );
}
