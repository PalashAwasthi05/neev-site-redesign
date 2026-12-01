import { FeatureSpread, CapacityPlate } from "@/components/SolutionSpreads";
import ProductDiagram from "@/components/ProductDiagram";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import CallToAction from "@/components/CallToAction";
import SolutionHero from "@/components/SolutionHero";
import s4hanaMigrationHero from "@/assets/solution-heroes/s4hana-migration.webp";
import { ArrowRightIcon, TrendingDownIcon, ClockIcon, DollarSignIcon, ShieldCheckIcon, DatabaseIcon, ArchiveIcon, CheckIcon } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { useWordAnimation, AnimatedWords } from "@/hooks/useWordAnimation";
import { useRef } from "react";
import { Helmet } from "react-helmet-async";
import SchemaJsonLd from "@/components/SchemaJsonLd";
import { Link } from "react-router-dom";

const S4HANAMigration = () => {
  const heroAnimation = useScrollAnimation();
  const outcomesAnim = useScrollAnimation();
  const { ref: heroTitleRef, isVisible: heroTitleVisible } = useWordAnimation();
  const contactFormRef = useRef(null);
  const scrollToContact = () => {
    contactFormRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const hiddenCosts = [
    {
      icon: DollarSignIcon,
      title: "Inflated HANA Licensing",
      description: "HANA is licensed by memory. Carrying years of inactive data into S/4HANA means paying premium prices for data you rarely access."
    },
    {
      icon: ClockIcon,
      title: "Longer Migration Windows",
      description: "More data means longer extraction, transformation, and loading cycles—extending cutover windows and increasing downtime risk."
    },
    {
      icon: DatabaseIcon,
      title: "Extended Parallel Operations",
      description: "Running legacy and new systems side-by-side while migrating bloated datasets drains IT budgets and staff bandwidth."
    }];


  const approaches = [
    {
      label: "Brownfield / System Conversion",
      challenge: "Converting your existing ECC system in-place means all historical data comes along—bloating HANA memory requirements and slowing conversion.",
      solution: "Archive inactive records before conversion to shrink the database footprint, reduce conversion time, and lower HANA licensing costs from day one.",
      cta: "Learn more about the Brownfield approach",
      ctaHref: "/blog/hidden-cost-delaying-sap-archiving-s-4hana-migration-brownfield/"
    },
    {
      label: "Greenfield / New Implementation",
      challenge: "Starting fresh is appealing, but what happens to decades of historical data? Business users and auditors still need access.",
      solution: "Migrate only active data to S/4HANA while decommissioning ECC. Archived data remains searchable and audit-ready without polluting the new system.",
      cta: "Learn more about the Greenfield approach",
      ctaHref: "/blog/cost-of-delaying-archiving-greenfield-s4hana-implementation/"
    }];


  const capabilities = [
    {
      icon: TrendingDownIcon,
      title: "Data Assessment & Profiling",
      description: "Analyze your SAP tables, documents, and attachments to identify what's active vs. inactive. Understand your true 'digital waistline' before migration planning begins."
    },
    {
      icon: ArchiveIcon,
      title: "Strategic Archiving",
      description: "Rule-based archiving removes completed transactions, closed documents, and historical records from the live database while preserving full business context."
    },
    {
      icon: ShieldCheckIcon,
      title: "Audit-Ready Access",
      description: "Archived data remains searchable from our SaaS Web UI, your SAP GUI or Fiori. Auditors and business users get the same outputs they expect—just not in the expensive HANA footprint."
    }];


  const outcomes = [
    {
      icon: TrendingDownIcon,
      value: "50-80%",
      label: "typical reduction in database size before migration begins"
    },
    {
      icon: DollarSignIcon,
      value: "40%+",
      label: "lower HANA costs through reduced memory licensing"
    },
    {
      icon: ClockIcon,
      value: "50%",
      label: "faster testing with dramatically shorter test cycles"
    }];


  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>SAP S/4HANA Migration Data Management</title>
        <meta name="description" content="Reduce migration scope, control target-system growth, and preserve access to historical SAP data before, during, and after your S/4HANA move. Talk to us." />
        <meta property="og:title" content="SAP S/4HANA Migration Data Management" />
        <meta property="og:description" content="Reduce migration scope, control target-system growth, and preserve access to historical SAP data before, during, and after your S/4HANA move. Talk to us." />
        <meta property="og:type" content="website" />
      </Helmet>
      <SchemaJsonLd
        type="Service"
        name={"SAP S/4HANA Migration Data Management"}
        description={"Reduce migration scope, control target-system growth, and preserve access to historical SAP data before, during, and after your S/4HANA move."}
        serviceType={"SAP S/4HANA Migration and Data Management"}
        path="/s4-hana-migration"
        breadcrumbs={[{ name: "Home", path: "/" }, { name: "SAP S/4HANA Migration Data Management", path: "/s4-hana-migration" }]}
      />
      <Navigation />

      <SolutionHero
        eyebrow="Solutions"
        title="Make Your S/4HANA Migration Leaner & Faster"
        subhead="We don't do S/4HANA migrations. We make them dramatically easier by shrinking your data footprint before you move and by eliminating legacy systems after the move."
        imageSrc={s4hanaMigrationHero}
        imageAlt="S4HANA Migration"
      />

      {/* The Problem Section */}
      <section
        className="relative w-full overflow-hidden py-16 lg:py-24 px-6 sm:px-8 lg:px-12"
        style={{
          background: "linear-gradient(227.93deg, rgba(82, 191, 200, 0.01) -154.62%, rgba(244, 254, 255, 0.2) 73.72%), rgba(255, 255, 255, 0.2)"
        }} data-section="intro">

        <div
          className="absolute w-[506px] h-[506px] pointer-events-none"
          style={{
            left: "-160px",
            top: "-63px",
            background: "rgba(82, 191, 200, 0.15)",
            filter: "blur(99.5px)"
          }} />


        <div className="relative max-w-[1440px] mx-auto">
          <div className="max-w-[1000px] mx-auto text-center mb-12" data-design="section-heading">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-6" data-reveal>
              The Real Challenge Isn't the Migration, It's the Data
            </h2>
            <p className="text-lg leading-relaxed text-muted-foreground">
              Most S/4HANA projects struggle not because of technical complexity, but because organizations try to move decades of accumulated data into an expensive in-memory database. The result? Blown budgets, extended timelines, and inflated licensing costs.
            </p>
          </div>

          <div className="bg-accent/30 rounded-2xl p-8 max-w-4xl mx-auto">
            <p className="text-xl font-semibold text-foreground text-center mb-4">
              "The best data to migrate is no data at all."
            </p>
            <p className="text-center text-muted-foreground">
              Every gigabyte you don't move saves time, money, and complexity. That's where Neev comes in.
            </p>
          </div>
        </div>
      </section>

      {/* Hidden Costs Section */}
      <section
        className="relative w-full overflow-hidden py-16 lg:py-24 px-6 sm:px-8 lg:px-12 bg-muted/30" data-section="detail">

        <div className="relative max-w-[1440px] mx-auto" data-design="section-heading">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground text-center mb-4" data-reveal>
            The Hidden Costs of Data Bloat
          </h2>
          <p className="text-lg text-muted-foreground text-center mb-12 max-w-[1000px] mx-auto">
            Delaying data management until after migration means paying for problems that compound over time.
          </p>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {hiddenCosts.map((cost, index) =>
              <div
                key={index}
                className="bg-card border border-border rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow" data-design="panel">

                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                  <cost.icon className="w-6 h-6 text-primary" strokeWidth={2} />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-3">
                  {cost.title}
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {cost.description}
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Brownfield vs Greenfield Section */}
      <section
        className="relative w-full overflow-hidden py-16 lg:py-24 px-6 sm:px-8 lg:px-12"
        style={{
          background: "linear-gradient(227.93deg, rgba(82, 191, 200, 0.02) -154.62%, rgba(244, 254, 255, 0.4) 73.72%), rgba(255, 255, 255, 0.2)"
        }} data-section="detail">

        <div className="diagram-spread">
          <div className="relative max-w-[1440px] mx-auto" data-design="section-heading">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground text-center mb-4" data-reveal>
              Your Approach. Our Solution.
            </h2>
            <p className="text-lg text-muted-foreground text-center mb-12 max-w-[1000px] mx-auto">
              Whether you're converting in-place or starting fresh, data archiving is the key to a smoother transition.
            </p>
          </div>
          <ProductDiagram kind="migration" />
        </div>
        <div className="diagram-details">
          <div className="grid lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
              {approaches.map((approach, index) =>
                <div
                  key={index}
                  className="bg-card border border-border rounded-xl p-8 shadow-sm" data-design="panel">

                  <div
                    className="inline-block px-4 py-1.5 rounded-full mb-6"
                    style={{
                      background: "linear-gradient(90deg, hsl(var(--primary)) 0%, hsl(var(--primary) / 0.7) 100%)"
                    }}>

                    <span className="text-sm font-semibold text-primary-foreground">
                      {approach.label}
                    </span>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <h4 className="text-sm font-semibold text-foreground mb-2">The Challenge:</h4>
                      <p className="text-sm text-muted-foreground">{approach.challenge}</p>
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-primary mb-2">Neev's Solution:</h4>
                      <p className="text-sm text-muted-foreground">{approach.solution}</p>
                    </div>
                    {approach.cta && approach.ctaHref && (
                      <div className="pt-2">
                        <Link
                          to={approach.ctaHref}
                          className="inline-flex items-center text-sm font-semibold text-primary hover:opacity-80 transition-opacity"
                        >
                          {approach.cta}
                          <ArrowRightIcon className="ml-1.5 w-4 h-4" />
                        </Link>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
        </div>
      </section>

      {/* How We Help Section */}
      <section
        className="relative w-full overflow-hidden py-16 lg:py-24 px-6 sm:px-8 lg:px-12 bg-muted/30" data-section="process">

        <div
          className="absolute w-[506px] h-[506px] pointer-events-none"
          style={{
            right: "-200px",
            top: "100px",
            background: "rgba(82, 191, 200, 0.1)",
            filter: "blur(99.5px)"
          }} />


        <div className="relative max-w-[1440px] mx-auto" data-design="section-heading">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground text-center mb-4" data-reveal>
            How Neev Accelerates Your Migration
          </h2>
          <p className="text-lg text-muted-foreground text-center mb-12 max-w-[1000px] mx-auto">
            We focus on what we do best: reducing your data footprint so your migration partner can move faster.
          </p>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {capabilities.map((cap, index) =>
              <div
                key={index}
                className="bg-card border border-border rounded-xl p-6 shadow-sm" data-design="panel">

                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                  <cap.icon className="w-6 h-6 text-primary" strokeWidth={2} />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-3">
                  {cap.title}
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {cap.description}
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Outcomes Section */}
      <section
        ref={outcomesAnim.ref as React.RefObject<HTMLElement>}
        className="relative w-full py-16 sm:py-20 overflow-hidden"
       data-section="outcomes">
        <div className="relative max-w-[1440px] mx-auto px-4 sm:px-8">
          <div
            className={`max-w-[1000px] mx-auto text-center mb-12 sm:mb-16 transition-all duration-1000 ${
              outcomesAnim.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
           data-design="section-heading">
            <h2 className="text-2xl sm:text-[32px] font-bold leading-tight lg:leading-[40px] text-foreground mb-4" data-reveal>
              Outcomes That Move the Needle
            </h2>
            <p className="text-base sm:text-lg leading-relaxed text-muted-foreground text-center">
              Measurable impact from enterprises that shrank their footprint before moving to S/4HANA.
            </p>
          </div>

          <div className="max-w-[1248px] mx-auto grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#E5E7EB] mb-16">
            {outcomes.map(({ icon: Icon, value, label }, i) => (
              <div key={i} className="px-6 py-6 md:py-2 text-center flex flex-col items-center">
                <div
                  className="w-12 h-12 rounded-[15px] flex items-center justify-center mb-4"
                  style={{ background: "rgba(82, 191, 200, 0.1)" }}
                >
                  <Icon className="w-6 h-6 text-primary stroke-[2]" />
                </div>
                <h3 className="text-3xl font-bold text-foreground mb-2">{value}</h3>
                <p className="text-sm leading-[22px] text-[#4B4B4B]/90">{label}</p>
              </div>
            ))}
          </div>

          <FeatureSpread art={<CapacityPlate before="32TB" after="under 10TB" fraction={10 / 32} />} ink>
            <div className="max-w-[1000px] mx-auto bg-accent/30 border border-border rounded-xl p-8 shadow-sm" data-design="panel">
              <h3 className="text-xl font-bold text-foreground mb-4 text-center">
                Real-World Example
              </h3>
              <p className="text-muted-foreground text-center mb-4">
                A Fortune 500 CPG company preparing for S/4HANA reduced their database from <strong className="text-foreground">32TB to under 10TB</strong> through strategic archiving—cutting their projected HANA licensing costs by over 60% and shortening their migration timeline by 4 months.
              </p>
              <p className="text-sm text-muted-foreground text-center italic">
                All archived data remains fully accessible for audits and business inquiries.
              </p>
            </div>
          </FeatureSpread>
        </div>
      </section>

      {/* Partnership Section */}
      <section
        className="relative w-full overflow-hidden py-16 lg:py-24 px-6 sm:px-8 lg:px-12 bg-muted/30" data-section="detail">

        <div className="relative max-w-[1440px] mx-auto">
          <div className="max-w-[1000px] mx-auto text-center" data-design="section-heading">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-6" data-reveal>
              We Work with Your Migration Partner
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Neev complements your existing SI or migration partner. We handle data archiving and legacy system decommissioning so they can focus on delivering S/4HANA faster. Many of our clients engage us 6-12 months before their planned go-live to maximize savings. Looking for <Link to="/consulting/" className="text-primary hover:opacity-80 transition-opacity">expert-led consulting</Link> for your migration? We can help.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              {["Accenture", "Deloitte", "IBM", "SAP", "Cap Gemini"].map((partner) => (
                <div key={partner} className="px-4 py-2 bg-card border border-border rounded-full text-sm text-muted-foreground flex items-center gap-2">
                  <CheckIcon className="w-4 h-4 text-primary" />
                  Works with {partner}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <CallToAction ref={contactFormRef} />

      {/* Footer */}
      <Footer />
    </div>);

};

export default S4HANAMigration;