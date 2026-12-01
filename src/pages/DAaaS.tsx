import { FeatureSpread, EditorialPhoto, ServiceFootprint } from "@/components/SolutionSpreads";
import ProductDiagram from "@/components/ProductDiagram";
import { Link } from "react-router-dom";
import { useRef } from "react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import CallToAction from "@/components/CallToAction";
import SolutionHero from "@/components/SolutionHero";
import dataArchivingAsAServiceHero from "@/assets/solution-heroes/data-archiving-as-a-service.webp";
import {
  DatabaseIcon,
  PackageIcon,
  CloudIcon,
  ShieldIcon,
  SearchIcon,
  SettingsIcon,
  PlayCircleIcon,
  ZapIcon,
  DollarSignIcon,
  CheckSquareIcon,
  LeafIcon,
} from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { Helmet } from "react-helmet-async";
import SchemaJsonLd from "@/components/SchemaJsonLd";

const DAaaS = () => {
  useScrollAnimation();
  const contactFormRef = useRef(null);

  const approachSteps = [
    {
      icon: SearchIcon,
      title: "Assess your SAP landscape",
      description: "Inventory tables, growth patterns, retention needs, and archiving opportunities.",
      link: "/data-volume-management/data-volume-analysis/",
      linkText: "Learn more →",
    },
    {
      icon: SettingsIcon,
      title: "Configure archive & retention rules",
      description: "Neev configures rules and target object stores to automate your archiving.",
      link: "/archive-automation/",
      linkText: "Learn more →",
    },
    {
      icon: PlayCircleIcon,
      title: "Operate on a fixed schedule",
      description: "Monthly (or scheduled) archive cycles run under Neev oversight with validated results.",
      link: "/daaas/",
      linkText: "Learn more →",
    },
    {
      icon: CheckSquareIcon,
      title: "Validate and report",
      description: "Checkpointed jobs, integrity checks, and clear reports delivered every cycle.",
      link: "/data-volume-management/monitoring/",
      linkText: "Learn more →",
    },
    {
      icon: SearchIcon,
      title: "Keep records searchable",
      description: "Archived data stays instantly accessible from SAP GUI or Fiori for audits and lookups.",
      link: "/sap-retrieve-archive-data/",
      linkText: "Learn more →",
    },
  ];

  const keyComponents = [
    {
      icon: DatabaseIcon,
      title: "Complete SAP coverage",
      description: "Covers SAP ECC and S/4HANA with tailored archiving, aging, and purging for documents, ADK data, and print lists.",
    },
    {
      icon: PackageIcon,
      title: "Fully managed service",
      description: "Expert-led operations backed by clear SLAs for teams that lack in-house archiving resources.",
    },
    {
      icon: CloudIcon,
      title: "Cost and efficiency",
      description: "SAP-native handling with parallel processing for faster outcomes, all under a fixed fee for predictable budgeting.",
    },
    {
      icon: ShieldIcon,
      title: "Proactive maintenance",
      description: "Regular system reviews and IT alignment ensure your archiving strategy evolves with your landscape.",
    },
    {
      icon: SettingsIcon,
      title: "Automation engine",
      description: "Checkpointed, validated archive jobs using ArchiveLink/KPro and ADK through Neev's Archive Automation toolset.",
    },
    {
      icon: CheckSquareIcon,
      title: "Predictable pricing",
      description: "Fixed-fee subscription per account with transparent, need-based base pricing—no surprise overages.",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>Managed Data Archiving as a Service</title>
        <meta name="description" content="Keep enterprise archiving on schedule with expert-led operations, automation, monitoring, clear SLAs, and predictable subscription pricing. Talk to us." />
        <meta property="og:title" content="Managed Data Archiving as a Service" />
        <meta property="og:description" content="Keep enterprise archiving on schedule with expert-led operations, automation, monitoring, clear SLAs, and predictable subscription pricing. Talk to us." />
        <meta property="og:type" content="website" />
      </Helmet>
      <SchemaJsonLd
        type="Service"
        name={"Managed Data Archiving as a Service"}
        description={"Keep enterprise archiving on schedule with expert-led operations, automation, monitoring, clear SLAs, and predictable subscription pricing."}
        serviceType={"Managed Data Archiving Services"}
        path="/daaas"
        breadcrumbs={[{ name: "Home", path: "/" }, { name: "Managed Data Archiving as a Service", path: "/daaas" }]}
      />
      <Navigation />

      <SolutionHero
        eyebrow="Solutions"
        title="Data Archiving as a Service"
        subhead="Managed, real-time archiving that keeps systems fast, compliant, and cheap, from our archive professionals."
        imageSrc={dataArchivingAsAServiceHero}
        imageAlt="Data Archiving as a Service"
      />

      {/* Introduction Section */}
      <section
        className="relative w-full py-20 overflow-hidden"
        style={{
          background: "linear-gradient(227.93deg, rgba(82, 191, 200, 0.01) -154.62%, rgba(244, 254, 255, 0.2) 73.72%), rgba(255, 255, 255, 0.2)",
        }}
       data-section="intro">
        <div className="relative max-w-[1440px] mx-auto px-8">
          {/* Intro Paragraphs */}
          <FeatureSpread art={<EditorialPhoto subject="archiveBays" />} reverse>
            <div className="max-w-[1000px] mx-auto text-justify mb-16">
              <p className="text-lg leading-[28px] mb-6 text-muted-foreground">
                Unchecked data growth slows SAP, inflates storage bills, and makes audits and migrations harder. Neev's Data Archiving as a Service (DAaaS) removes that burden through fully managed automation that executes safe, AI-assisted, rule-based archiving to encrypted, serverless object stores while keeping records instantly searchable and auditable.
              </p>
              <p className="text-lg leading-[28px] text-muted-foreground">
                DAaaS frees internal teams from routine archiving and information lifecycle work, shrinks migration scope, speeds testing and cutover, and makes costs and compliance predictable. Let us handle your archiving; we've been doing this for a while.
              </p>
            </div>
          </FeatureSpread>

          {/* Why DAaaS? */}
          <div className="max-w-[1248px] mx-auto" data-design="section-heading">
            <h2 className="text-[32px] font-bold leading-[40px] text-foreground text-center mb-12" data-reveal>
              Why DAaaS?
            </h2>

            <p className="text-lg leading-[28px] text-[#4B4B4B]/90 text-center mb-12 max-w-[1000px] mx-auto">
              Enterprises adopt DAaaS to offload the operational overhead of archiving while gaining predictable outcomes and stronger compliance. Here's what makes a managed service the right fit.
            </p>

            {/* Benefits Cards */}
            <div className="grid md:grid-cols-3 gap-8">
              <div
                className="bg-white rounded-xl p-6 border border-[#F3F4F6]"
                style={{ boxShadow: "0px 4px 12px rgba(0, 0, 0, 0.1)" }}
               data-design="panel">
                <div
                  className="w-12 h-12 rounded-[15px] flex items-center justify-center mb-4"
                  style={{ background: "rgba(82, 191, 200, 0.1)" }}
                >
                  <ZapIcon className="w-6 h-6 text-primary stroke-[2]" />
                </div>
                <h3 className="text-lg font-semibold text-[#4B5563] mb-3">
                  Faster SAP Performance
                </h3>
                <p className="text-sm leading-[22px] text-[#4B4B4B]/90">
                  Offload stale data to keep transactions, reports, and end-user experience running at full speed.
                </p>
              </div>

              <div
                className="bg-white rounded-xl p-6 border border-[#F3F4F6]"
                style={{ boxShadow: "0px 4px 12px rgba(0, 0, 0, 0.1)" }}
               data-design="panel">
                <div
                  className="w-12 h-12 rounded-[15px] flex items-center justify-center mb-4"
                  style={{ background: "rgba(82, 191, 200, 0.1)" }}
                >
                  <DollarSignIcon className="w-6 h-6 text-primary stroke-[2]" />
                </div>
                <h3 className="text-lg font-semibold text-[#4B5563] mb-3">
                  Predictable Cost
                </h3>
                <p className="text-sm leading-[22px] text-[#4B4B4B]/90">
                  A fixed-fee subscription replaces unpredictable project spend and reduces expensive primary storage.
                </p>
              </div>

              <div
                className="bg-white rounded-xl p-6 border border-[#F3F4F6]"
                style={{ boxShadow: "0px 4px 12px rgba(0, 0, 0, 0.1)" }}
               data-design="panel">
                <div
                  className="w-12 h-12 rounded-[15px] flex items-center justify-center mb-4"
                  style={{ background: "rgba(82, 191, 200, 0.1)" }}
                >
                  <CheckSquareIcon className="w-6 h-6 text-primary stroke-[2]" />
                </div>
                <h3 className="text-lg font-semibold text-[#4B5563] mb-3">
                  Compliance Made Simple
                </h3>
                <p className="text-sm leading-[22px] text-[#4B4B4B]/90">
                  Rule-based retention, checkpointed jobs, and audit-ready reports keep GDPR, SOX, and internal policy in check.
                </p>
              </div>
            </div>

            <p className="text-lg leading-[28px] text-[#4B4B4B]/90 text-center mt-12 font-medium max-w-[1000px] mx-auto">
              DAaaS turns archiving from a periodic project into a sustained, expert-run discipline.
            </p>
          </div>
        </div>
      </section>

      {/* Our Approach Section */}
      <section
        className="relative w-full min-h-[600px] py-20 overflow-hidden"
        style={{
          background: "linear-gradient(227.93deg, rgba(82, 191, 200, 0.01) -154.62%, rgba(244, 254, 255, 0.2) 73.72%), rgba(255, 255, 255, 0.2)",
        }}
       data-section="process">
        <div
          className="absolute w-[560px] h-[560px] left-[-160px] top-[20px] pointer-events-none"
          style={{
            background: "radial-gradient(50% 50% at 50% 50%, rgba(82, 191, 200, 0.5) 0%, rgba(82, 191, 200, 0) 100%)",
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
            <div className="diagram-spread diagram-column">
              <div data-design="section-heading">
                <p className="text-xs font-semibold text-muted-foreground tracking-[0.2em] uppercase mb-6">
                  Approach
                </p>
                <h2 className="text-2xl sm:text-[32px] font-bold leading-tight lg:leading-[40px] text-foreground mb-6" data-reveal>
                  How Neev Runs Your Archiving End-to-End
                </h2>
                <p className="text-base sm:text-lg leading-relaxed lg:leading-[28px] text-muted-foreground text-justify">
                  Whether you need immediate help catching up on archiving backlog or a long-term partner to run your information lifecycle, DAaaS aligns Neev's <Link to="/consulting/" className="text-primary hover:opacity-80 transition-opacity">senior information lifecycle consultants</Link> with your specific business needs. We combine SAP-native interfaces, automation, and expert oversight to deliver checkpointed, validated archive cycles that keep your SAP systems lean, compliant, and cost-predictable.
                </p>
              </div>
              <ProductDiagram kind="service" />
            </div>

            <div className="space-y-8">
              {approachSteps.map((step, index) => {
                const Icon = step.icon;
                return (
                  <div key={index} className="flex gap-4 items-start">
                    <Icon className="w-7 h-7 text-primary stroke-[1.5] flex-shrink-0 mt-1" />
                    <div className="flex-1">
                      <h3 className="text-base sm:text-lg font-semibold text-foreground mb-1 leading-snug">
                        {step.title}
                      </h3>
                      <p className="text-sm sm:text-base leading-relaxed text-muted-foreground">
                        {step.description}
                      </p>
                      {step.link && (
                        <Link
                          to={step.link}
                          className="inline-block text-sm font-medium text-primary hover:opacity-70 transition-opacity duration-300 mt-2"
                        >
                          {step.linkText}
                        </Link>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <p className="mt-12 lg:mt-16 text-base leading-relaxed lg:leading-[28px] text-muted-foreground text-center sm:text-lg max-w-[1000px] mx-auto">
            The Neev Content Suite enabled service works with SAP-native interfaces (ArchiveLink/KPro, ADK), integrates with existing access controls, and delivers every cycle under a clear SLA.
          </p>
        </div>
      </section>

      {/* Key Components Section */}
      <section
        className="relative w-full min-h-[730px] py-20 overflow-hidden"
        style={{
          background: "linear-gradient(180deg, rgba(255, 255, 255, 0.01) 0%, rgba(117, 174, 178, 0.01) 99.99%, rgba(117, 174, 178, 0.01) 100%)",
        }}
       data-section="catalog">
        <div
          className="absolute w-[500px] h-[500px] right-[33px] bottom-[100px] pointer-events-none"
          style={{ background: "rgba(82, 191, 200, 0.1)", filter: "blur(50px)" }}
        />
        <div
          className="absolute w-[600px] h-[600px] left-[90px] bottom-[-100px] pointer-events-none"
          style={{ background: "rgba(82, 191, 200, 0.1)", filter: "blur(50px)" }}
        />

        <div className="relative max-w-[1440px] mx-auto px-8" data-design="section-heading">
          <h2 className="text-[32px] font-bold leading-[40px] text-foreground text-center mb-16 max-w-[1000px] mx-auto" data-reveal>
            What's Included in Neev's DAaaS
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-[1248px] mx-auto">
            {keyComponents.map((component, index) => {
              const Icon = component.icon;
              return (
                <div
                  key={index}
                  className="bg-white rounded-xl p-6 border border-[#F3F4F6] min-h-[160px] h-full"
                  style={{ boxShadow: "0px 4px 12px rgba(0, 0, 0, 0.2)" }}
                 data-design="panel">
                  <div className="flex items-start gap-4 h-full">
                    <div
                      className="w-12 h-12 rounded-[20px] flex items-center justify-center flex-shrink-0"
                      style={{ background: "rgba(82, 191, 200, 0.1)" }}
                    >
                      <Icon className="w-6 h-6 text-primary stroke-[2]" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-[#4B5563] mb-3">
                        {component.title}
                      </h3>
                      <p className="text-sm leading-[20px] text-[#4B4B4B]/90">
                        {component.description}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Key Benefits Section */}
      <section className="relative w-full py-20 overflow-hidden" data-section="outcomes">
        <div className="relative max-w-[1440px] mx-auto px-8">
          <div className="max-w-[1000px] mx-auto text-center mb-16" data-design="section-heading">
            <h2 className="text-[32px] font-bold leading-[40px] text-foreground mb-6" data-reveal>
              Outcomes That Move the Needle
            </h2>
            <p className="text-lg leading-[28px] text-[#4B4B4B]/90 text-center">
              When you partner with Neev for managed archiving, you gain measurable improvements across performance, cost, and compliance.
            </p>
          </div>

          <div className="max-w-[1248px] mx-auto grid grid-cols-1 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-[#E5E7EB]">
            {[
              { icon: ZapIcon, title: "DB Footprint Reduction", description: "Shrink your primary database (40-80% in some cases) to accelerate transactions, reports, and end-user response." },
              { icon: CloudIcon, title: "Faster Access & Restore", description: "Instant lookups on archived records from SAP GUI or Fiori for audits and inquiries." },
              { icon: DollarSignIcon, title: "Predictable Fixed Fee", description: "Subscription pricing replaces unpredictable project spend and reduces primary storage cost." },
              { icon: LeafIcon, title: "Compliance & Sustainability", description: "Rule-based retention and a smaller footprint that supports audits and greener IT." },
            ].map(({ icon: Icon, title, description }, i) => (
              <div key={i} className="px-6 py-6 md:py-2 text-center flex flex-col items-center">
                <div
                  className="w-12 h-12 rounded-[15px] flex items-center justify-center mb-4"
                  style={{ background: "rgba(82, 191, 200, 0.1)" }}
                >
                  <Icon className="w-6 h-6 text-primary stroke-[2]" />
                </div>
                <h3 className="text-base font-semibold text-[#4B5563] mb-2">
                  {title}
                </h3>
                <p className="text-sm leading-[22px] text-[#4B4B4B]/90">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Customer Stories Section */}
      <section
        className="relative w-full min-h-[600px] py-20 overflow-hidden"
        style={{
          background: "linear-gradient(227.93deg, rgba(82, 191, 200, 0.01) -154.62%, rgba(244, 254, 255, 0.2) 73.72%), rgba(255, 255, 255, 0.2)",
        }}
       data-section="stories">
        <div
          className="absolute w-[560px] h-[560px] left-[-160px] top-[20px] pointer-events-none"
          style={{
            background: "radial-gradient(50% 50% at 50% 50%, rgba(82, 191, 200, 0.5) 0%, rgba(82, 191, 200, 0) 100%)",
            filter: "blur(99.5px)",
          }}
        />

        <div className="relative max-w-[1440px] mx-auto px-8">
          <div className="max-w-[1000px] mx-auto text-center mb-12" data-design="section-heading">
            <h2 className="text-[32px] font-bold leading-[40px] text-foreground mb-4" data-reveal>
              Proven Success Across Industries
            </h2>
            <p className="text-lg leading-[28px] text-[#4B5563]">
              See how DAaaS delivers measurable impact for enterprises across sectors.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <FeatureSpread art={<ServiceFootprint />}>
              <div
                className="bg-white rounded-xl p-6 border border-[#F3F4F6]"
                style={{ boxShadow: "0px 4px 12px rgba(0, 0, 0, 0.15)" }}
               data-design="panel">
                <div
                  className="inline-block px-3 py-1 rounded-lg mb-4"
                  style={{ background: "rgba(82, 191, 200, 0.1)" }}
                >
                  <span className="text-xs font-semibold text-primary">Manufacturing</span>
                </div>
                <h3 className="text-lg font-bold text-[#4B5563] mb-3">
                  70% DB Reduction in Two Weeks
                </h3>
                <p className="text-sm leading-relaxed text-[#4B4B4B]/90 mb-4">
                  Neev ran the first archive cycle in two weeks and cut the customer's SAP database by 70% with 100% uptime during business hours.
                </p>
                <div className="pt-3 border-t border-[#F3F4F6]">
                  <p className="text-xs font-semibold text-primary mb-2">Key Benefits:</p>
                  <ul className="list-disc list-inside space-y-1 text-xs text-[#4B5563]">
                    <li>60% cost reduction</li>
                    <li>95% time saved</li>
                    <li>Zero business disruption</li>
                  </ul>
                </div>
              </div>
            </FeatureSpread>

            <div
              className="bg-white rounded-xl p-6 border border-[#F3F4F6]"
              style={{ boxShadow: "0px 4px 12px rgba(0, 0, 0, 0.15)" }}
             data-design="panel">
              <div
                className="inline-block px-3 py-1 rounded-lg mb-4"
                style={{ background: "rgba(82, 191, 200, 0.1)" }}
              >
                <span className="text-xs font-semibold text-primary">Financial Services</span>
              </div>
              <h3 className="text-lg font-bold text-[#4B5563] mb-3">
                Automated Compliance Reporting
              </h3>
              <p className="text-sm leading-relaxed text-[#4B4B4B]/90 mb-4">
                A Fortune 500 bank replaced manual archiving with DAaaS, cutting audit prep time and delivering fully automated compliance reports.
              </p>
              <div className="pt-3 border-t border-[#F3F4F6]">
                <p className="text-xs font-semibold text-primary mb-2">Key Benefits:</p>
                <ul className="list-disc list-inside space-y-1 text-xs text-[#4B5563]">
                  <li>80% faster audits</li>
                  <li>100% compliance rate</li>
                  <li>Predictable cost model</li>
                </ul>
              </div>
            </div>

            <div
              className="bg-white rounded-xl p-6 border border-[#F3F4F6]"
              style={{ boxShadow: "0px 4px 12px rgba(0, 0, 0, 0.15)" }}
             data-design="panel">
              <div
                className="inline-block px-3 py-1 rounded-lg mb-4"
                style={{ background: "rgba(82, 191, 200, 0.1)" }}
              >
                <span className="text-xs font-semibold text-primary">Healthcare</span>
              </div>
              <h3 className="text-lg font-bold text-[#4B5563] mb-3">
                Invisible to Users, Half the Footprint
              </h3>
              <p className="text-sm leading-relaxed text-[#4B4B4B]/90 mb-4">
                A healthcare provider halved their storage footprint with zero downtime, while keeping every archived record instantly retrievable.
              </p>
              <div className="pt-3 border-t border-[#F3F4F6]">
                <p className="text-xs font-semibold text-primary mb-2">Key Benefits:</p>
                <ul className="list-disc list-inside space-y-1 text-xs text-[#4B5563]">
                  <li>50% storage reduction</li>
                  <li>Zero downtime</li>
                  <li>Seamless end-user experience</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Tailored Solutions Section */}
      <section
        className="relative w-full py-20 overflow-hidden"
        style={{
          background: "linear-gradient(227.93deg, rgba(82, 191, 200, 0.01) -154.62%, rgba(244, 254, 255, 0.2) 73.72%), rgba(255, 255, 255, 0.2)",
        }}
       data-section="closing">
        <div className="relative max-w-[1440px] mx-auto px-8">
          <div className="max-w-[1000px] mx-auto text-center" data-design="section-heading">
            <h2 className="text-[32px] font-bold leading-[40px] text-foreground mb-8" data-reveal>
              Tailored DAaaS for Your Enterprise
            </h2>
            <p className="text-lg leading-[28px] text-[#4B4B4B]/90 mb-6 text-justify">
              Every SAP landscape is different. Whether you run on-premise, host with Neev, or archive to your own cloud object store, we tailor the DAaaS plan to your systems, retention policies, and business goals.
            </p>
            <p className="text-lg leading-[28px] text-[#4B4B4B]/90 text-justify">
              Hand off routine archiving to a team that has been doing this for a while. Contact Neev to explore how DAaaS can keep your SAP landscape lean, compliant, and ready to scale.
            </p>
          </div>
        </div>
      </section>

      <CallToAction ref={contactFormRef} />
      <Footer />
    </div>
  );
};

export default DAaaS;
