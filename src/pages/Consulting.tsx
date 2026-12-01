import { FeatureSpread, EditorialPhoto } from "@/components/SolutionSpreads";
import retailPrint from "@/assets/case-studies/editorial/retail.webp";
import bottlingPrint from "@/assets/case-studies/editorial/bottling.webp";
import ProductDiagram from "@/components/ProductDiagram";
import ProductVisual from "@/components/ProductVisual";
import { Link } from "react-router-dom";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import {
  UsersIcon,
  SettingsIcon,
  BoxIcon,
  ZapIcon,
  TrendingDownIcon,
  ShieldCheckIcon,
  SearchIcon,
  ArrowUpRightIcon,
  ArchiveIcon,
  LayersIcon,
  PowerIcon,
  ArrowRight,
} from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { useRef } from "react";
import CallToAction from "@/components/CallToAction";
import { Button } from "@/components/ui/button";
import { Helmet } from "react-helmet-async";
import SchemaJsonLd from "@/components/SchemaJsonLd";

const Consulting = () => {
  const { ref: heroRef, isVisible: heroVisible } = useScrollAnimation();
  const { ref: whatWeDoRef, isVisible: whatWeDoVisible } = useScrollAnimation();
  const { ref: outcomesRef, isVisible: outcomesVisible } = useScrollAnimation();
  const { ref: storiesRef, isVisible: storiesVisible } = useScrollAnimation();
  const contactFormRef = useRef<HTMLDivElement>(null);
  const scrollToContact = () => {
    contactFormRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const heroCards = [
    {
      icon: UsersIcon,
      title: "People",
      description:
        "Full-time, in-house, senior information lifecycle consultants, with full responsibility for delivery and outcomes.",
    },
    {
      icon: SettingsIcon,
      title: "Process",
      description:
        "A repeatable AI assisted methodology with clear milestones, risk controls, and rules to keep projects on track.",
    },
    {
      icon: BoxIcon,
      title: "Product",
      description:
        "Consulting drives product features, using templates and automation reduce time to value and reworks.",
    },
  ];

  const whatWeDoSteps = [
    {
      icon: SearchIcon,
      title: "Assessment & Scoping",
      description: "Rapid inventory, KPI profiling and risk analysis.",
    },
    {
      icon: ArrowUpRightIcon,
      title: "S/4HANA Migration Prep",
      description: "Declutter, validate and shrink migration scope.",
    },
    {
      icon: SettingsIcon,
      title: "Automation & Runbooks",
      description: "Scheduled jobs, validation checks, rollback plans.",
    },
    {
      icon: ShieldCheckIcon,
      title: "Compliance & Audit Support",
      description: "Retention mapping, legal-hold and audit exports.",
    },
    {
      icon: ArchiveIcon,
      title: "Archive Implementation",
      description: "SAP-native ArchiveLink/KPro or cloud-based archiving.",
    },
    {
      icon: LayersIcon,
      title: "Data Volume Management",
      description: "Policies, purge design, archive planning, and execution.",
    },
    {
      icon: UsersIcon,
      title: "DAaaS Onboarding",
      description: "Setup, SLA definition and handover to managed service.",
    },
    {
      icon: PowerIcon,
      title: "System Decommissioning and Data Carveout",
      description:
        "Admin training, runbooks and knowledge transfer, for when you want to stay in-house.",
    },
  ];

  const outcomes = [
    {
      icon: ZapIcon,
      title: "Faster Projects",
      description: "Smaller project scope, fewer cycles, and faster execution, powered by experience.",
    },
    {
      icon: TrendingDownIcon,
      title: "Lower Costs",
      description: "Reduced storage and operational overhead.",
    },
    {
      icon: ShieldCheckIcon,
      title: "Audit-Ready",
      description: "Neev's professionals are SOC 2 certified, and will keep your systems compliant.",
    },
  ];

  const stories = [
    {
      industry: "Retail & Consumer Goods",
      headline: "Data Governance Delivered in 8 Weeks",
      quote:
        "\"Neev's consultants delivered a comprehensive data governance framework in just 8 weeks. Their experience and methodology made what seemed impossible, achievable.\"",
      attribution: "— VP of IT, Fortune 500 Retailer",
      outcomes: [
        "60% faster project delivery",
        "$2M in cost savings",
        "Audit-ready compliance achieved",
      ],
    },
    {
      industry: "Manufacturing",
      headline: "On-Time, On-Budget S/4HANA Migration",
      quote:
        "\"The Neev team's deep SAP expertise and hands-on approach helped us navigate a complex S/4 migration. They were true partners throughout the journey.\"",
      attribution: "— Director of Enterprise Systems, Global Manufacturer",
      outcomes: [
        "On-time, on-budget migration",
        "Zero business disruption",
        "Knowledge transfer completed",
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>Data Archiving & Information Management Consulting</title>
        <meta
          name="description"
          content="Plan and deliver enterprise archiving, system decommissioning, governance, content management, and data lifecycle initiatives with experienced consultants. Talk to us."
        />
        <meta property="og:title" content="Data Archiving & Information Management Consulting" />
        <meta
          property="og:description"
          content="Plan and deliver enterprise archiving, system decommissioning, governance, content management, and data lifecycle initiatives with experienced consultants. Talk to us."
        />
        <meta property="og:type" content="website" />
      </Helmet>
      <SchemaJsonLd
        type="Service"
        name={"Data Archiving and Information Management Consulting"}
        description={"Plan and deliver enterprise archiving, system decommissioning, governance, content management, and data lifecycle initiatives with experienced consultants."}
        serviceType={"Data Archiving and Information Management Consulting"}
        path="/consulting"
        breadcrumbs={[{ name: "Home", path: "/" }, { name: "Data Archiving and Information Management Consulting", path: "/consulting" }]}
      />
      <Navigation />

      {/* Hero Section — matches Content Suite in Cloud background */}
      <section
        ref={heroRef as React.RefObject<HTMLElement>}
        className={`relative w-full overflow-hidden pt-[60px] transition-all duration-1000 ${
          heroVisible ? "opacity-100" : "opacity-0"
        }`}
       data-section="hero">
        {/* Base Dark Background */}
        <div className="absolute inset-0 bg-[#0E0E0E]" />

        {/* Light Gradient Overlay */}
        <div
          className="absolute inset-0"
          style={{
            background: "linear-gradient(132.9deg, #F9FAFB 0.83%, #FFFFFF 78.46%)",
            boxShadow: "0px 4px 4px rgba(0, 0, 0, 0.25)",
          }}
        />

        {/* Teal Glow Effects */}
        <div
          className="absolute w-[256px] h-[256px] left-[360px] top-[256px] rounded-full blur-[99.5px] pointer-events-none"
          style={{ background: "rgba(82, 191, 200, 0.2)" }}
        />
        <div
          className="absolute w-[384px] h-[384px] left-[720px] top-[512px] rounded-full blur-[99.5px] pointer-events-none"
          style={{ background: "rgba(82, 191, 200, 0.2)" }}
        />

        <div className="relative max-w-[1440px] mx-auto w-full px-4 sm:px-8 pt-20 sm:pt-28 lg:pt-36 pb-16 sm:pb-24 lg:pb-28">
          <div className="text-center mb-12">
            <h1
              className={`text-4xl sm:text-5xl lg:text-[56px] font-bold leading-tight lg:leading-[68px] mb-6 transition-all duration-1000 text-foreground ${
                heroVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              }`}
             data-reveal>
              Consulting
            </h1>

            <p
              className={`text-base sm:text-lg lg:text-xl font-semibold leading-relaxed lg:leading-7 mb-8 max-w-[1000px] mx-auto text-center transition-all duration-1000 delay-100 text-muted-foreground ${
                heroVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              }`}
            >
              <Link to="/about-us/" className="text-primary hover:opacity-80 transition-opacity">Neev</Link>'s senior, full-time consultants operate with a proven methodology, delivering customer success for 20+ years.
            </p>

            <div
              className={`inline-block transition-all duration-1000 delay-200 ${
                heroVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              }`}
            >
              <Button variant="cta" size="pill" onClick={scrollToContact}>
                Schedule a Consultation
                <ArrowRight className="w-[15px] h-[15px]" />
              </Button>
            </div>
          </div>

          <div className="consulting-visual"><ProductVisual /></div>
          {/* Three Cards */}
          <div className="flex flex-col md:flex-row gap-5 justify-center items-stretch mx-auto mt-16 max-w-[1068px]">
            {heroCards.map((card, index) => (
              <div
                key={index}
                className={`bg-white rounded-xl p-6 w-full border border-[#F3F4F6] transition-all duration-1000 hover:-translate-y-1 ${
                  heroVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
                }`}
                style={{
                  boxShadow: "0px 4px 12px rgba(0, 0, 0, 0.1)",
                  transitionDelay: `${300 + index * 100}ms`,
                }}
               data-design="panel">
                <div
                  className="w-12 h-12 rounded-[15px] flex items-center justify-center mb-4"
                  style={{ background: "rgba(82, 191, 200, 0.1)" }}
                >
                  <card.icon className="w-6 h-6 text-primary stroke-[2]" />
                </div>
                <h3 className="text-lg font-semibold leading-[22px] mb-3 text-[#4B5563]">
                  {card.title}
                </h3>
                <p className="text-sm leading-[22px] text-[#4B4B4B]/90">
                  {card.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What We Do Section — matches DVM Approach layout */}
      <section
        ref={whatWeDoRef as React.RefObject<HTMLElement>}
        className={`relative w-full min-h-[600px] overflow-hidden py-20 transition-all duration-1000 ${
          whatWeDoVisible ? "opacity-100" : "opacity-0"
        }`}
        style={{
          background:
            "linear-gradient(227.93deg, rgba(82, 191, 200, 0.01) -154.62%, rgba(244, 254, 255, 0.2) 73.72%), rgba(255, 255, 255, 0.2)",
        }}
       data-section="process">
        {/* Decorative Blur Elements */}
        <div
          className="absolute w-[560px] h-[560px] left-[-160px] top-[20px] pointer-events-none"
          style={{
            background:
              "radial-gradient(50% 50% at 50% 50%, rgba(82, 191, 200, 0.5) 0%, rgba(82, 191, 200, 0) 100%)",
            filter: "blur(99.5px)",
          }}
        />
        <div
          className="absolute w-[600px] h-[600px] right-[-200px] top-[-200px] pointer-events-none"
          style={{
            background: "rgba(45, 212, 191, 0.05)",
            filter: "blur(50px)",
          }}
        />

        <div className="relative max-w-[1248px] mx-auto px-4 sm:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">
            {/* Left: heading + paragraph */}
            <div className="diagram-spread diagram-column">
              <div data-design="section-heading">
                <p className="text-xs font-semibold text-muted-foreground tracking-[0.2em] uppercase mb-6">
                  What We Do
                </p>
                <h2 className="text-2xl sm:text-[32px] font-bold leading-tight lg:leading-[40px] text-foreground mb-6" data-reveal>
                  How Neev Delivers Information Lifecycle Consulting
                </h2>
                <p className="text-base sm:text-lg leading-relaxed lg:leading-[28px] text-muted-foreground text-justify">
                  From assessment through implementation and long-term operations, Neev's senior consultants pair a repeatable, AI-assisted methodology with deep SAP and non-SAP experience. We plan, deliver, and hand over each engagement with clear milestones, defensible controls, and outcomes your teams and auditors can rely on.
                </p>
              </div>
              <ProductDiagram kind="consulting" />
            </div>

            {/* Right: icon + title + description rows */}
            <div className="space-y-8">
              {whatWeDoSteps.map((step, index) => {
                const Icon = step.icon;
                return (
                  <div
                    key={index}
                    className={`flex gap-4 items-start transition-all duration-1000 ${
                      whatWeDoVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10"
                    }`}
                    style={{ transitionDelay: `${100 + index * 80}ms` }}
                  >
                    <Icon className="w-7 h-7 text-primary stroke-[1.5] flex-shrink-0 mt-1" />
                    <div className="flex-1">
                      <h3 className="text-base sm:text-lg font-semibold text-foreground mb-1 leading-snug">
                        {step.title}
                      </h3>
                      <p className="text-sm sm:text-base leading-relaxed text-muted-foreground">
                        {step.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Outcomes Section */}
      <section
        ref={outcomesRef as React.RefObject<HTMLElement>}
        className={`relative w-full overflow-hidden py-16 sm:py-20 transition-all duration-1000 ${
          outcomesVisible ? "opacity-100" : "opacity-0"
        }`}
        style={{
          background:
            "linear-gradient(227.93deg, rgba(82, 191, 200, 0.01) -154.62%, rgba(244, 254, 255, 0.2) 73.72%), rgba(255, 255, 255, 0.2)",
        }}
       data-section="outcomes">
        <div className="relative max-w-[1248px] mx-auto px-4 sm:px-8">
          <FeatureSpread art={<EditorialPhoto subject="transferRail" />} reverse ink>
            <div
              className={`max-w-[1000px] mx-auto text-center mb-12 sm:mb-16 transition-all duration-1000 ${
                outcomesVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
              }`}
             data-design="section-heading">
              <h2 className="text-2xl sm:text-[32px] font-bold leading-tight lg:leading-[40px] text-foreground mb-4" data-reveal>
                Outcomes That Move the Needle
              </h2>
              <p className="text-base sm:text-lg leading-relaxed text-muted-foreground">
                When you partner with Neev's consulting team, you gain measurable improvements across delivery speed, cost, and compliance.
              </p>
            </div>
          </FeatureSpread>
          <div className="max-w-[1248px] mx-auto grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#E5E7EB]">
            {outcomes.map((outcome, index) => {
              const Icon = outcome.icon;
              return (
                <div key={index} className="px-6 py-6 md:py-2 text-center flex flex-col items-center">
                  <div
                    className="w-12 h-12 rounded-[15px] flex items-center justify-center mb-4"
                    style={{ background: "rgba(82, 191, 200, 0.1)" }}
                  >
                    <Icon className="w-6 h-6 text-primary stroke-[2]" />
                  </div>
                  <h3 className="text-base font-semibold text-[#4B5563] mb-2">{outcome.title}</h3>
                  <p className="text-sm leading-[22px] text-[#4B4B4B]/90">{outcome.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Customer Stories Section — DVM styling, 2-column centered */}
      <section
        ref={storiesRef as React.RefObject<HTMLElement>}
        className={`relative w-full min-h-[600px] overflow-hidden py-20 px-4 sm:px-8 transition-all duration-1000 ${
          storiesVisible ? "opacity-100" : "opacity-0"
        }`}
        style={{
          background:
            "linear-gradient(227.93deg, rgba(82, 191, 200, 0.01) -154.62%, rgba(244, 254, 255, 0.2) 73.72%), rgba(255, 255, 255, 0.2)",
        }}
       data-section="stories">
        {/* Decorative Blur */}
        <div
          className="absolute w-[560px] h-[560px] left-[-160px] top-[20px] pointer-events-none"
          style={{
            background:
              "radial-gradient(50% 50% at 50% 50%, rgba(82, 191, 200, 0.5) 0%, rgba(82, 191, 200, 0) 100%)",
            filter: "blur(99.5px)",
          }}
        />

        <div className="relative max-w-[1440px] mx-auto">
          <div className="max-w-[1000px] mx-auto text-center mb-12" data-design="section-heading">
            <h2
              className={`text-2xl sm:text-[32px] font-bold leading-tight lg:leading-[40px] mb-4 text-foreground transition-all duration-1000 ${
                storiesVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              }`}
             data-reveal>
              Proven Success Across Industries
            </h2>

            <p
              className={`text-lg leading-[28px] text-[#4B5563] transition-all duration-1000 delay-100 ${
                storiesVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"
              }`}
            >
              Real results from organizations that partnered with our consulting team.
            </p>
          </div>

          {/* 2-column grid, centered with generous side whitespace */}
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {stories.map((story, index) => (
              <div
                key={index}
                className={`bg-white rounded-xl p-6 border border-[#F3F4F6] transition-all duration-1000 ${
                  storiesVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
                }`}
                style={{
                  boxShadow: "0px 4px 12px rgba(0, 0, 0, 0.15)",
                  transitionDelay: `${200 + index * 200}ms`,
                }}
               data-design="panel">
                <div className="consulting-industry-print" aria-hidden="true">
                  <img src={index === 0 ? retailPrint : bottlingPrint} width="1440" height="960" alt="" loading="lazy" decoding="async" />
                </div>
                <div
                  className="inline-block px-3 py-1 rounded-lg mb-4"
                  style={{ background: "rgba(82, 191, 200, 0.1)" }}
                >
                  <span className="text-xs font-semibold text-primary">
                    {story.industry}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-[#4B5563] mb-3">
                  {story.headline}
                </h3>

                <p className="text-sm leading-relaxed text-[#4B4B4B]/90 mb-4">
                  {story.quote}
                </p>

                <p className="text-xs font-semibold text-[#4B5563] mb-4">
                  {story.attribution}
                </p>

                <div className="pt-3 border-t border-[#F3F4F6]">
                  <p className="text-xs font-semibold text-primary mb-2">Key Outcomes:</p>
                  <ul className="list-disc list-inside space-y-1 text-xs text-[#4B5563]">
                    {story.outcomes.map((o, i) => (
                      <li key={i}>{o}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <CallToAction ref={contactFormRef} />

      <Footer />
    </div>
  );
};

export default Consulting;
