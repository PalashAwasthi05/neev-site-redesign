import { FeatureSpread, EditorialPhoto, WorkbookPlate } from "@/components/SolutionSpreads";
import ProductDiagram from "@/components/ProductDiagram";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import CallToAction from "@/components/CallToAction";
import SolutionHero from "@/components/SolutionHero";
import dvaHero from "@/assets/solution-heroes/data-volume-analysis.webp";
import {
  SparklesIcon,
  DatabaseIcon,
  ArchiveIcon,
  FileJsonIcon,
  ListOrderedIcon,
  SettingsIcon,
  HardDriveIcon,
  BookOpenIcon,
  HistoryIcon,
  ShieldCheckIcon,
  FileSpreadsheetIcon,
  PresentationIcon,
  TrendingDownIcon,
  PowerOffIcon,
} from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { Helmet } from "react-helmet-async";
import SchemaJsonLd from "@/components/SchemaJsonLd";

const DataVolumeAnalysis = () => {
  const introAnimation = useScrollAnimation();
  const variantsAnimation = useScrollAnimation();
  const plannerAnimation = useScrollAnimation();
  const categoriesAnimation = useScrollAnimation();
  const deliverableAnimation = useScrollAnimation();

  const variants = [
    {
      icon: TrendingDownIcon,
      eyebrow: "DVM Variant",
      title: "Identify System Footprint Reduction Opportunities",
      description:
        "Targets running SAP landscapes where data growth is hurting performance, storage cost, and S/4HANA readiness. Standard SAP reports and Neev's proprietary DVM reports identify data growth hotspots, and the Planner Agent translates them into a sustainable footprint reduction strategy and roadmap, prioritized by business impact and effort.",
      outcomes: [
        "Sustainable footprint reduction roadmap",
        "Prioritized archiving objects by size and value",
        "Lower storage cost and improved SAP performance",
      ],
    },
    {
      icon: PowerOffIcon,
      eyebrow: "Decommissioning Variant",
      title: "Plan a Defensible Legacy System Decommissioning",
      description:
        "Targets ECC and legacy SAP systems that are being retired or migrated to S/4HANA. The Planner Agent reads the full table landscape and produces a defensible plan covering what to keep, where to keep it, and how to keep it compliant — wave-by-wave, with named owners and governance gates.",
      outcomes: [
        "Defensible keep / archive / discard decisions",
        "Wave-sequenced decommissioning plan",
        "Audit-ready evidence for legal and compliance",
      ],
    },
  ];

  const plannerOutputs = [
    { icon: DatabaseIcon, text: "Which tables are retention-relevant" },
    { icon: ArchiveIcon, text: "Which SAP archiving object covers them" },
    { icon: FileJsonIcon, text: "Which tables need JSON export or a custom archiving object" },
    { icon: ListOrderedIcon, text: "Which archiving objects to run first, prioritized by category and size" },
  ];

  const categories = [
    {
      icon: SettingsIcon,
      title: "System / Config",
      purpose: "Technical or customizing tables with no business retention value.",
      action: "Ignore or exclude from migration.",
    },
    {
      icon: HardDriveIcon,
      title: "Backup Only",
      purpose: "Static or log tables with no time dimension or user reference.",
      action: "Retain compressed backup copy; no search index.",
    },
    {
      icon: BookOpenIcon,
      title: "Reference Data",
      purpose: "Master or catalog data rarely queried after cut-over.",
      action: "Store as JSON catalog; load on demand.",
    },
    {
      icon: HistoryIcon,
      title: "Operational History",
      purpose: "Transactional data occasionally needed for look-ups or audits.",
      action: "Keep recent period indexed; archive older records.",
    },
    {
      icon: ShieldCheckIcon,
      title: "Full Audit History",
      purpose: "Financial, legal, or compliance-critical information.",
      action: "Archive full history with search and legal hold enabled.",
    },
  ];

  const deliverableStats = [
    { value: "3,500+ GB", label: "SAP footprint analyzed" },
    { value: "2000+", label: "Tables classified" },
    { value: "3", label: "Sequenced execution waves" },
    { value: "Hours", label: "Not months of manual review" },
  ];

  const deliverableArtifacts = [
    {
      icon: FileSpreadsheetIcon,
      title: "Snapshot Plan Workbook",
      description:
        "Wave summary, source-system summary, table-level plan, and a SARA/Neev Archive Automation runbook with archiving object, residence period, retention, owner, pre-checks, and post-checks for every table.",
    },
    {
      icon: PresentationIcon,
      title: "Executive Assessment Deck",
      description:
        "An IT leadership-ready narrative covering footprint analyzed, largest table findings, preservation outcomes, what is ready to validate vs. what needs business confirmation, and a wave-by-wave sequence with governance gates.",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>Data Volume Analysis for Enterprise Systems</title>
        <meta
          name="description"
          content="Identify what is driving data growth, storage cost, and system complexity. Get clear insights to plan archiving, cleanup, migration, and decommissioning. Talk to us."
        />
        <meta property="og:title" content="Data Volume Analysis for Enterprise Systems" />
        <meta
          property="og:description"
          content="Identify what is driving data growth, storage cost, and system complexity. Get clear insights to plan archiving, cleanup, migration, and decommissioning. Talk to us."
        />
        <meta property="og:type" content="website" />
      </Helmet>
      <SchemaJsonLd
        type="Service"
        name={"Data Volume Analysis for Enterprise Systems"}
        description={"Identify what is driving data growth, storage cost, and system complexity. Get clear insights to plan archiving, cleanup, migration, and decommissioning."}
        serviceType={"Enterprise Data Volume Analysis"}
        path="/data-volume-management/data-volume-analysis"
        breadcrumbs={[{ name: "Home", path: "/" }, { name: "Data Volume Management", path: "/data-volume-management-sap" }, { name: "Data Volume Analysis for Enterprise Systems", path: "/data-volume-management/data-volume-analysis" }]}
      />
      <Navigation />

      <SolutionHero
        eyebrow="Data Volume Management"
        title="Data Volume Analysis"
        subhead="Pinpoint footprint reduction opportunities or plan a defensible system decommissioning — driven by AI-assisted analysis of your SAP landscape."
        imageSrc={dvaHero}
        imageAlt="Data Volume Analysis"
      />

      {/* Introduction */}
      <section
        ref={introAnimation.ref as React.RefObject<HTMLElement>}
        className="relative w-full py-16 sm:py-20 overflow-hidden"
        style={{
          background:
            "linear-gradient(227.93deg, rgba(82, 191, 200, 0.01) -154.62%, rgba(244, 254, 255, 0.2) 73.72%), rgba(255, 255, 255, 0.2)",
        }}
       data-section="intro">
        <div className="relative max-w-[1440px] mx-auto px-4 sm:px-8">
          <FeatureSpread art={<EditorialPhoto subject="storagePartition" />} reverse>
            <div
              className={`max-w-[1000px] mx-auto text-center transition-all duration-1000 ${
                introAnimation.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
              }`}
            >
              <p className="text-base sm:text-lg leading-relaxed lg:leading-[28px] text-muted-foreground">
                Whether you need to shrink the footprint of a running SAP landscape or retire a legacy system entirely, the first step is the same: understand exactly where data lives, what it is worth to the business, and how it must be preserved. Neev's Data Volume Analysis combines standard SAP reports, our proprietary DVM reports, and an AI-assisted Migration &amp; Archiving Planner to deliver that answer in a fraction of the usual time.
              </p>
            </div>
          </FeatureSpread>
        </div>
      </section>

      {/* Two Variants */}
      <section
        ref={variantsAnimation.ref as React.RefObject<HTMLElement>}
        className="relative w-full py-16 sm:py-20 overflow-hidden"
       data-section="catalog">
        <div className="relative max-w-[1248px] mx-auto px-4 sm:px-8">
          <div
            className={`max-w-[900px] mx-auto text-center mb-12 transition-all duration-1000 ${
              variantsAnimation.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
           data-design="section-heading">
            <h2 className="text-2xl sm:text-[32px] font-bold leading-tight lg:leading-[40px] text-foreground mb-4" data-reveal>
              Two variants, one Planner Agent
            </h2>
            <p className="text-base sm:text-lg leading-relaxed text-muted-foreground">
              The Planner Agent supports two objectives. The underlying analysis and classification engine is the same — the outputs are tuned to the business outcome you care about.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {variants.map((v, i) => {
              const Icon = v.icon;
              return (
                <div
                  key={i}
                  className={`bg-white rounded-xl p-6 sm:p-8 border border-[#F3F4F6] transition-all duration-1000 ${
                    variantsAnimation.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                  }`}
                  style={{
                    boxShadow: "0px 4px 12px rgba(0, 0, 0, 0.1)",
                    transitionDelay: `${i * 150}ms`,
                  }}
                 data-design="panel">
                  <div className="flex items-center gap-3 mb-4">
                    <div
                      className="w-12 h-12 rounded-[14px] flex items-center justify-center flex-shrink-0"
                      style={{ background: "rgba(82, 191, 200, 0.1)" }}
                    >
                      <Icon className="w-6 h-6 text-primary stroke-[2]" />
                    </div>
                    <p className="text-xs font-semibold text-muted-foreground tracking-[0.2em] uppercase">
                      {v.eyebrow}
                    </p>
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-3 leading-snug">{v.title}</h3>
                  <p className="text-base leading-relaxed text-muted-foreground mb-5">
                    {v.description}
                  </p>
                  <ul className="space-y-2">
                    {v.outcomes.map((o, j) => (
                      <li key={j} className="flex items-start gap-2 text-sm text-foreground">
                        <span
                          className="mt-2 w-1.5 h-1.5 rounded-full flex-shrink-0"
                          style={{ background: "hsl(var(--primary))" }}
                        />
                        <span>{o}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Planner Agent */}
      <section
        ref={plannerAnimation.ref as React.RefObject<HTMLElement>}
        className="relative w-full py-16 sm:py-20 overflow-hidden"
        style={{
          background:
            "linear-gradient(180deg, rgba(255, 255, 255, 0.01) 0%, rgba(117, 174, 178, 0.03) 100%)",
        }}
       data-section="detail">
        <div className="relative max-w-[1248px] mx-auto px-4 sm:px-8">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-start">
            <div
              className={`transition-all duration-1000 ${
                plannerAnimation.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
              }`}
             data-design="section-heading">
              <p className="text-xs font-semibold text-muted-foreground tracking-[0.2em] uppercase mb-4 flex items-center gap-2">
                <SparklesIcon className="w-4 h-4 text-primary" />
                Migration / Archiving Planner Agent
              </p>
              <h2 className="text-2xl sm:text-[32px] font-bold leading-tight lg:leading-[40px] text-foreground mb-6" data-reveal>
                From raw SAP metadata to a prioritized, explainable plan
              </h2>
              <p className="text-base sm:text-lg leading-relaxed text-muted-foreground mb-4">
                Our AI-assisted Planner Agent reads raw SAP DB02 and metadata extracts and converts them into an actionable plan that tells you exactly where to start and why.
              </p>
              <p className="text-base sm:text-lg leading-relaxed text-muted-foreground">
                Knowing what data to keep, where to keep it, and how to keep it compliant is the hardest part — whether you're reducing the footprint of a live system or retiring it for good. The Planner Agent turns months of manual analysis into hours by automatically reading your SAP table landscape and producing a clear, defensible plan.
              </p>
            </div>

            <div
              className={`grid sm:grid-cols-2 gap-4 transition-all duration-1000 delay-200 ${
                plannerAnimation.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
              }`}
            >
              {plannerOutputs.map((item, i) => {
                const Icon = item.icon;
                return (
                  <div
                    key={i}
                    className="bg-white rounded-xl p-5 border border-[#F3F4F6]"
                    style={{ boxShadow: "0px 4px 12px rgba(0, 0, 0, 0.08)" }}
                  >
                    <div
                      className="w-10 h-10 rounded-[12px] flex items-center justify-center mb-3"
                      style={{ background: "rgba(82, 191, 200, 0.1)" }}
                    >
                      <Icon className="w-5 h-5 text-primary stroke-[2]" />
                    </div>
                    <p className="text-sm leading-relaxed text-foreground">{item.text}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Classification Categories */}
      <section
        ref={categoriesAnimation.ref as React.RefObject<HTMLElement>}
        className="relative w-full py-16 sm:py-20 overflow-hidden"
       data-section="process">
        <div
          className="absolute w-[500px] h-[500px] right-[33px] top-[100px] pointer-events-none"
          style={{ background: "rgba(82, 191, 200, 0.08)", filter: "blur(60px)" }}
        />
        <div className="relative max-w-[1248px] mx-auto px-4 sm:px-8">
          <div className="diagram-spread">
            <div
              className={`max-w-[900px] mx-auto text-center mb-12 transition-all duration-1000 ${
                categoriesAnimation.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
              }`}
             data-design="section-heading">
              <h2 className="text-2xl sm:text-[32px] font-bold leading-tight lg:leading-[40px] text-foreground mb-4" data-reveal>
                How the Planner Agent classifies your SAP tables
              </h2>
              <p className="text-base sm:text-lg leading-relaxed text-muted-foreground">
                Every table is placed into one of five categories with a clear purpose and a recommended action — so retention, storage tier, and access strategy are explainable to legal, audit, and business owners.
              </p>
            </div>
            <ProductDiagram kind="analysis" />
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {categories.map((cat, i) => {
              const Icon = cat.icon;
              return (
                <div
                  key={i}
                  className={`bg-white rounded-xl p-6 border border-[#F3F4F6] transition-all duration-1000 ${
                    categoriesAnimation.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                  }`}
                  style={{
                    boxShadow: "0px 4px 12px rgba(0, 0, 0, 0.08)",
                    transitionDelay: `${i * 100}ms`,
                  }}
                 data-design="panel">
                  <div className="flex items-center gap-3 mb-4">
                    <div
                      className="w-11 h-11 rounded-[14px] flex items-center justify-center flex-shrink-0"
                      style={{ background: "rgba(82, 191, 200, 0.1)" }}
                    >
                      <Icon className="w-5 h-5 text-primary stroke-[2]" />
                    </div>
                    <h3 className="text-lg font-semibold text-foreground">{cat.title}</h3>
                  </div>
                  <p className="text-sm leading-relaxed text-muted-foreground mb-3">
                    <span className="font-semibold text-foreground">Purpose. </span>
                    {cat.purpose}
                  </p>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    <span className="font-semibold text-foreground">Typical action. </span>
                    {cat.action}
                  </p>
                </div>
              );
            })}
          </div>

          <p className="max-w-[1000px] mx-auto text-base sm:text-lg leading-relaxed text-muted-foreground text-center mt-12">
            The result: enterprises gain <span className="font-semibold text-foreground">clarity, compliance, and cost control</span> — turning chaotic SAP data inventories into an actionable, AI-backed plan that accelerates system decommissioning and S/4HANA migration while proving due diligence.
          </p>
        </div>
      </section>

      {/* What the Analysis Delivers */}
      <section
        ref={deliverableAnimation.ref as React.RefObject<HTMLElement>}
        className="relative w-full py-16 sm:py-20 overflow-hidden"
       data-section="detail">
        <div className="relative max-w-[1248px] mx-auto px-4 sm:px-8">
          <FeatureSpread art={<WorkbookPlate />}>
            <div
              className={`max-w-[900px] mx-auto text-center mb-12 transition-all duration-1000 ${
                deliverableAnimation.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
              }`}
             data-design="section-heading">
              <h2 className="text-2xl sm:text-[32px] font-bold leading-tight lg:leading-[40px] text-foreground mb-4" data-reveal>
                What the analysis delivers
              </h2>
              <p className="text-base sm:text-lg leading-relaxed text-muted-foreground">
                In a recent engagement, the Planner Agent processed a multi-terabyte ECC landscape and produced a fully sequenced plan in a fraction of the usual time.
              </p>
            </div>
          </FeatureSpread>

          <div className="max-w-[1248px] mx-auto grid grid-cols-2 md:grid-cols-4 gap-px bg-[#E5E7EB] rounded-xl overflow-hidden mb-12 border border-[#E5E7EB]">
            {deliverableStats.map((stat, i) => (
              <div key={i} className="bg-white px-6 py-8 text-center">
                <div className="text-2xl sm:text-3xl font-bold text-primary mb-2">{stat.value}</div>
                <div className="text-sm leading-relaxed text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {deliverableArtifacts.map((art, i) => {
              const Icon = art.icon;
              return (
                <div
                  key={i}
                  className="bg-white rounded-xl p-6 sm:p-8 border border-[#F3F4F6]"
                  style={{ boxShadow: "0px 4px 12px rgba(0, 0, 0, 0.08)" }}
                 data-design="panel">
                  <div className="flex items-start gap-4">
                    <div
                      className="w-12 h-12 rounded-[14px] flex items-center justify-center flex-shrink-0"
                      style={{ background: "rgba(82, 191, 200, 0.1)" }}
                    >
                      <Icon className="w-6 h-6 text-primary stroke-[2]" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-foreground mb-2">{art.title}</h3>
                      <p className="text-sm leading-relaxed text-muted-foreground">{art.description}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <CallToAction />
      <Footer />
    </div>
  );
};

export default DataVolumeAnalysis;
