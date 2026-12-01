import "@/styles/editorial-details.css";
import "@/styles/story-illustrations.css";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { useEffect } from "react";
import { Link } from "react-router-dom";
import { Calendar, Building2 } from "lucide-react";
import { Helmet } from "react-helmet-async";
import SchemaJsonLd from "@/components/SchemaJsonLd";
import { caseStudies } from "@/data/caseStudies";

const CaseStudies = () => {
  useEffect(() => {
    if (!window.location.hash) window.scrollTo(0, 0);
  }, []);

  const sorted = [...caseStudies].sort((a, b) =>
    b.isoDate.localeCompare(a.isoDate),
  );

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>Customer Stories and Case Studies</title>
        <meta
          name="description"
          content="See how organizations reduce cost, simplify compliance, modernize archives, and preserve access to critical business data across complex IT landscapes."
        />
        <meta property="og:title" content="Customer Stories and Case Studies" />
        <meta
          property="og:description"
          content="See how organizations reduce cost, simplify compliance, modernize archives, and preserve access to critical business data across complex IT landscapes."
        />
        <meta property="og:type" content="website" />
      </Helmet>
      <SchemaJsonLd
        type="CollectionPage"
        name="Customer Stories"
        description="See how organizations reduce cost, simplify compliance, modernize archives, and preserve access to critical business data across complex IT landscapes."
        path="/case-studies"
        breadcrumbs={[{ name: "Home", path: "/" }, { name: "Customer Stories", path: "/case-studies" }]}
      />
      <Navigation />

      <section className="pt-32 pb-16" data-section="hero">
        <div className="max-w-4xl mx-auto px-8">
          <h1 className="text-3xl sm:text-4xl font-bold text-foreground mb-4" data-reveal>
            Customer Stories
          </h1>
          <p className="text-lg leading-[28px] text-muted-foreground">
            How enterprises across industries reduce SAP data footprint,
            accelerate S/4HANA migrations, and modernize content management
            with Neev.
          </p>
          <nav className="story-jump" aria-label="Customer stories by industry">{sorted.map(item =>
            <a href={`#story-${item.slug}`} key={item.slug}>{item.industry}</a>
          )}</nav>
        </div>
      </section>

      <section className="pb-20" data-section="detail">
        <div className="max-w-4xl mx-auto px-8">
          <div className="customer-print-index">
            {sorted.map((item, index) => (
              <Link
                key={item.slug}
                id={`story-${item.slug}`}
                to={`/case-studies/${item.slug}/`}
                className="customer-print-entry" data-lead={index === 0 || undefined}
              >
                <article className="customer-print-card">
                  <div className="customer-print-art">
                    <img
                      src={item.image}
                      alt={item.imageAlt}
                      loading={index === 0 ? "eager" : "lazy"}
                      width={index === 0 ? 1280 : 880}
                      height={index === 0 ? 854 : 587}
                      decoding="async"
                      className="customer-print-image"
                    />
                  </div>
                  <div className="customer-print-copy">
                    <div className="customer-print-meta">
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5" />
                        {item.date}
                      </span>
                      {item.industry && (
                        <span className="inline-flex items-center gap-1">
                          <Building2 className="w-3.5 h-3.5" />
                          {item.industry}
                        </span>
                      )}
                      {item.tags.slice(0, 1).map((t) => (
                        <span
                          key={t}
                          className="px-2 py-0.5 rounded-full bg-primary/10 text-primary text-xs font-medium"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                    <h2 className="customer-print-heading" data-reveal>
                      {item.title}
                    </h2>
                    <p className="text-muted-foreground leading-relaxed mb-4">
                      {item.summary}
                    </p>
                    <span className="print-read-link">
                      Read story
                    </span>
                  </div>
                </article>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default CaseStudies;
