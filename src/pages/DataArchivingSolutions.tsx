import { FeatureSpread, SAPAccessPlate } from "@/components/SolutionSpreads";
import ProductVisual from "@/components/ProductVisual";
import ProductDiagram from "@/components/ProductDiagram";
import { Link } from "react-router-dom";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import CallToAction from "@/components/CallToAction";
import SolutionHero from "@/components/SolutionHero";
import dataArchivingSolutionsHero from "@/assets/solution-heroes/data-archiving-solutions.webp";
import { Button } from "@/components/ui/button";
import {
  ArrowRightIcon,
  DatabaseIcon,
  DollarSignIcon,
  HardDriveIcon,
  LayersIcon,
  ShieldCheckIcon,
  CloudIcon,
  ArchiveIcon,
  CheckSquareIcon,
  ServerIcon,
  SettingsIcon,
  SearchIcon,
  LockIcon,
  FileArchiveIcon,
  RefreshCwIcon,
  Trash2Icon,
  PlugIcon,
  ZapIcon,
  ClockIcon,
  Building2Icon,
  FileTextIcon,
} from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { Helmet } from "react-helmet-async";
import SchemaJsonLd from "@/components/SchemaJsonLd";

const DataArchivingSolutions = () => {
  const introAnim = useScrollAnimation();
  const whyAnim = useScrollAnimation();
  const approachAnim = useScrollAnimation();
  const capabilitiesAnim = useScrollAnimation();
  const sapAnim = useScrollAnimation();
  const keyCapsAnim = useScrollAnimation();
  const outcomesAnim = useScrollAnimation();
  const storiesAnim = useScrollAnimation();
  const { ref: daasRef, isVisible: daasVisible } = useScrollAnimation();
  const closingAnim = useScrollAnimation();

  const whyMatters = [
    { icon: DatabaseIcon, title: "Reduce production database growth" },
    { icon: DollarSignIcon, title: "Lower infrastructure and storage costs" },
    { icon: RefreshCwIcon, title: "Improve backup, restore, and system copy times" },
    { icon: LayersIcon, title: "Support SAP data volume management initiatives" },
    { icon: ShieldCheckIcon, title: "Retain historical records for audit and compliance" },
    { icon: CloudIcon, title: "Prepare cleaner systems for cloud or S/4HANA transformation" },
    { icon: ArchiveIcon, title: "Create a foundation for future legacy system decommissioning" },
  ];


  const capabilities = [
    {
      icon: HardDriveIcon,
      title: "Archive Platform",
      description:
        "The Archive Platform provides the secure, scalable foundation for storing and retrieving archived data and documents. It supports cloud object storage, metadata-driven search, access controls, retention management, and long-term archive access.",
      cta: "Explore Neev Archive Platform",
      link: "/archive-platform/",
    },
    {
      icon: SettingsIcon,
      title: "Archive Automation",
      description:
        "Archive Automation helps organizations operationalize data archiving instead of relying on manual, project-by-project effort. It supports archive planning, automation of recurring archiving tasks, monitoring, exception handling, and repeatable DVM execution.",
      cta: "Explore Archive Automation",
      link: "/archive-automation/",
    },
  ];

  const keyCapabilities = [
    { icon: ServerIcon, title: "SAP and non-SAP data archiving" },
    { icon: LayersIcon, title: "Structured and unstructured archive storage" },
    { icon: CloudIcon, title: "Cloud object storage integration" },
    { icon: PlugIcon, title: "ArchiveLink, CMIS, KPro, DMS, and HTTP content server scenarios" },
    { icon: ClockIcon, title: "Retention and lifecycle management" },
    { icon: SearchIcon, title: "Search and retrieval of archived records" },
    { icon: LockIcon, title: "Audit-ready access controls" },
    { icon: FileArchiveIcon, title: "Compression and secure storage" },
    { icon: SettingsIcon, title: "Archive automation and monitoring" },
    { icon: Trash2Icon, title: "Support for legacy system decommissioning" },
  ];

  const outcomes = [
    { icon: DatabaseIcon, value: "90%", label: "reduction in ERP data volume for a leading manufacturer" },
    { icon: ClockIcon, value: "50%", label: "less time for S/4HANA migration for a major beverage brand" },
    { icon: Building2Icon, value: "33%", label: "of Fortune 500s that run SAP use our solutions" },
    { icon: FileTextIcon, value: ">200,000", label: "documents processed daily for a global life sciences company" },
  ];

  const stories = [
    {
      tag: "Beverage & Bottling",
      title: "24TB SAP ECC Landscape Prepared for S/4HANA",
      body: "A leading beverage and bottling company used targeted pre-migration archiving to reduce SAP ECC data volume, control HANA infrastructure costs, and complete its S/4HANA migration within a tight cutover window.",
      benefits: ["Reduced migration complexity", "Lower HANA footprint", "Transparent access to archived data"],
    },
    {
      tag: "Environmental Services",
      title: "Legacy Content Repository Modernized",
      body: "Terrapure moved away from an outdated, costly content management system by migrating SAP-centric documents to Neev's modern content repository, improving access while reducing the burden of legacy infrastructure.",
      benefits: ["Lower maintenance costs", "Faster document access", "Compliance-ready retention"],
    },
    {
      tag: "Consumer Electronics",
      title: "High-Volume Retail Data Kept Scalable",
      body: "A global consumer electronics company used Neev's hybrid archiving and nearline storage approach to manage massive retail transaction growth while preserving fast access to historical sales data for audits and analysis.",
      benefits: ["Improved system performance", "Faster historical data retrieval", "Secure, compliant storage"],
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>Data Archiving Solutions for SAP and Enterprise Applications</title>
        <meta name="description" content="Move structured data and documents from SAP and non-SAP application databases to secure, lower-cost storage while preserving access and compliance. SAP certified solutions. Talk to us." />
        <meta property="og:title" content="Data Archiving Solutions for SAP and Enterprise Applications" />
        <meta property="og:description" content="Move structured data and documents from SAP and non-SAP application databases to secure, lower-cost storage while preserving access and compliance. SAP certified solutions. Talk to us." />
        <meta property="og:type" content="website" />
      </Helmet>
      <SchemaJsonLd
        type="Service"
        name={"Data Archiving Solutions for SAP and Enterprise Applications"}
        description={"Move structured data and documents from SAP and non-SAP application databases to secure, lower-cost storage while preserving access and compliance."}
        serviceType={"Enterprise Data Archiving"}
        path="/data-archiving-solutions"
        breadcrumbs={[{ name: "Home", path: "/" }, { name: "Data Volume Management", path: "/data-volume-management-sap" }, { name: "Data Archiving Solutions for SAP and Enterprise Applications", path: "/data-archiving-solutions" }]}
      />
      <Navigation />

      <SolutionHero
        eyebrow="Data Volume Management"
        title="Data Archiving Solutions"
        subhead="Control enterprise data growth by moving business-complete data and documents from high-cost operational systems into secure, governed archive storage."
        imageSrc={dataArchivingSolutionsHero}
        imageAlt="Data Archiving Solutions"
      />

      {/* Intro */}
      <section
        ref={introAnim.ref as React.RefObject<HTMLElement>}
        className="relative w-full py-16 sm:py-20 overflow-hidden"
        style={{
          background:
            "linear-gradient(227.93deg, rgba(82, 191, 200, 0.01) -154.62%, rgba(244, 254, 255, 0.2) 73.72%), rgba(255, 255, 255, 0.2)",
        }}
       data-section="intro">
        <div className="relative max-w-[1440px] mx-auto px-4 sm:px-8">
          <FeatureSpread art={<SAPAccessPlate />} reverse>
            <div
              className={`max-w-[1000px] mx-auto text-center transition-all duration-1000 ${
                introAnim.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
              }`}
             data-design="section-heading">
              <h2 className="text-2xl sm:text-[32px] font-bold leading-tight lg:leading-[40px] text-foreground mb-6" data-reveal>
                Modern Data Archiving for SAP and Enterprise Applications
              </h2>
              <p className="text-base sm:text-lg leading-relaxed lg:leading-[28px] text-muted-foreground mb-6">
                Traditional archiving programs often fail because they are treated as one-time cleanup projects. Neev takes a more practical approach. Our archiving solution supports ongoing data volume management by combining archive strategy, automation, monitoring, retention controls, and long-term access.
              </p>
              <p className="text-base sm:text-lg leading-relaxed lg:leading-[28px] text-muted-foreground">
                Whether your environment includes SAP ECC, SAP S/4HANA, cloud applications, legacy ERP systems, or custom enterprise platforms, Neev helps you archive structured data and linked business documents while preserving the context users and auditors need later.
              </p>
            </div>
          </FeatureSpread>
        </div>
      </section>

      {/* Why Enterprise Data Archiving Matters */}
      <section
        ref={whyAnim.ref as React.RefObject<HTMLElement>}
        className="relative w-full py-16 sm:py-20 overflow-hidden"
        style={{
          background:
            "linear-gradient(180deg, rgba(255, 255, 255, 0.01) 0%, rgba(117, 174, 178, 0.01) 99.99%, rgba(117, 174, 178, 0.01) 100%)",
        }}
       data-section="intro">
        <div
          className="absolute w-[500px] h-[500px] right-[33px] bottom-[100px] pointer-events-none"
          style={{ background: "rgba(82, 191, 200, 0.1)", filter: "blur(50px)" }}
        />
        <div className="relative max-w-[1248px] mx-auto px-4 sm:px-8">
          <div
            className={`grid lg:grid-cols-2 gap-12 lg:gap-20 items-start transition-all duration-1000 ${
              whyAnim.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
          >
            {/* Left: eyebrow + heading + intro */}
            <div data-design="section-heading">
              <p className="text-xs font-semibold text-muted-foreground tracking-[0.2em] uppercase mb-6">
                Overview
              </p>
              <h2 className="text-2xl sm:text-[32px] font-bold leading-tight lg:leading-[40px] text-foreground mb-6" data-reveal>
                Why Enterprise Data Archiving Matters
              </h2>
              <p className="text-base sm:text-lg leading-relaxed text-muted-foreground">
                As data volumes increase, organizations face more than just storage cost pressure. Large production databases affect system performance, refresh cycles, upgrades, migrations, backup windows, disaster recovery, and audit readiness. A well-designed data storage and archiving strategy helps enterprises:
              </p>
            </div>

            {/* Right: icon + title rows */}
            <div className="divide-y divide-border/60">
              {whyMatters.map((item, i) => {
                const Icon = item.icon;
                return (
                  <div key={i} className="flex gap-4 items-center py-4 first:pt-0">
                    <Icon className="w-6 h-6 text-primary stroke-[1.5] flex-shrink-0" />
                    <p className="text-base sm:text-lg font-semibold text-foreground leading-snug">
                      {item.title}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

      </section>

      {/* Our Approach to Data Storage and Archiving */}
      <section
        ref={approachAnim.ref as React.RefObject<HTMLElement>}
        className="relative w-full py-16 sm:py-20 overflow-hidden"
        style={{
          background:
            "linear-gradient(227.93deg, rgba(82, 191, 200, 0.01) -154.62%, rgba(244, 254, 255, 0.2) 73.72%), rgba(255, 255, 255, 0.2)",
        }}
       data-section="detail">
        <div className="relative max-w-[1440px] mx-auto px-4 sm:px-8">
          <div className="diagram-spread">
            <div
              className={`max-w-[1000px] mx-auto text-center transition-all duration-1000 ${
                approachAnim.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
              }`}
             data-design="section-heading">
              <h2 className="text-2xl sm:text-[32px] font-bold leading-tight lg:leading-[40px] text-foreground mb-6" data-reveal>
                Neev's Approach to Data Storage and Archiving
              </h2>
              <p className="text-base sm:text-lg leading-relaxed lg:leading-[28px] text-muted-foreground mb-6">
                Neev helps organizations archive data without creating another heavy layer of legacy infrastructure. Our approach is based on three principles: archive the right data, store it efficiently, and keep it accessible when needed. By combining intelligent archiving with scalable storage options, Neev helps enterprises reduce production system growth while keeping historical information secure, governed, and available.
              </p>
              <p className="text-base sm:text-lg leading-relaxed lg:leading-[28px] text-muted-foreground">
                For SAP customers, Neev supports standard archiving patterns such as ArchiveLink, DMS, KPro, CMIS, HTTP content server scenarios, and archive data retrieval from SAP business transactions. For broader enterprise environments, Neev Content Suite in Cloud provides a modern archive repository and search layer for structured and unstructured historical information, with flexible storage options that align with performance, retention, and cost requirements.
              </p>
            </div>
            <ProductDiagram kind="archive" />
          </div>
        </div>
      </section>

      {/* Two Capabilities Working Together */}
      <section
        ref={capabilitiesAnim.ref as React.RefObject<HTMLElement>}
        className="relative w-full py-16 sm:py-20 overflow-hidden"
        style={{
          background:
            "linear-gradient(180deg, rgba(255, 255, 255, 0.01) 0%, rgba(117, 174, 178, 0.01) 99.99%, rgba(117, 174, 178, 0.01) 100%)",
        }}
       data-section="catalog">
        <div
          className="absolute w-[600px] h-[600px] left-[90px] bottom-[-100px] pointer-events-none"
          style={{ background: "rgba(82, 191, 200, 0.1)", filter: "blur(50px)" }}
        />
        <div className="relative max-w-[1440px] mx-auto px-4 sm:px-8">
          <div
            className={`max-w-[1000px] mx-auto text-center mb-12 sm:mb-16 transition-all duration-1000 ${
              capabilitiesAnim.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
           data-design="section-heading">
            <h2 className="text-2xl sm:text-[32px] font-bold leading-tight lg:leading-[40px] text-foreground mb-4" data-reveal>
              Two Capabilities Working Together
            </h2>
            <p className="text-base sm:text-lg leading-relaxed text-muted-foreground">
              Neev's data archiving solution includes two core capabilities that work together to operationalize archiving across your enterprise landscape.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 max-w-[1100px] mx-auto">
            {capabilities.map((cap, i) => {
              return (
                <div
                  key={i}
                  className="bg-white rounded-xl p-8 border border-[#F3F4F6] flex flex-col transition-all duration-300 hover:-translate-y-1"
                  style={{ boxShadow: "0px 4px 12px rgba(0, 0, 0, 0.15)" }}
                 data-design="panel">
                  <div className="capability-engraving">
                    <ProductVisual kind={i === 0 ? "archive" : "schedule"} />
                  </div>
                  <h3 className="text-xl font-semibold text-[#4B5563] mb-3">{cap.title}</h3>
                  <p className="text-sm leading-[22px] text-[#4B4B4B]/90 mb-5 flex-1">{cap.description}</p>
                  <Link
                    to={cap.link}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:gap-3 transition-all duration-300"
                  >
                    {cap.cta}
                    <ArrowRightIcon className="w-4 h-4" />
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Built for SAP DVM + From Archiving to Decommissioning */}
      <section
        ref={sapAnim.ref as React.RefObject<HTMLElement>}
        className="relative w-full py-16 sm:py-20 overflow-hidden"
        style={{
          background:
            "linear-gradient(227.93deg, rgba(82, 191, 200, 0.01) -154.62%, rgba(244, 254, 255, 0.2) 73.72%), rgba(255, 255, 255, 0.2)",
        }}
       data-section="detail">
        <div className="relative max-w-[1440px] mx-auto px-4 sm:px-8">
          <div
            className={`max-w-[1000px] mx-auto grid md:grid-cols-2 gap-12 transition-all duration-1000 ${
              sapAnim.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
          >
            <div data-design="section-heading">
              <h2 className="text-2xl sm:text-[28px] font-bold leading-tight text-foreground mb-5" data-reveal>
                Built for SAP Data Volume Management
              </h2>
              <p className="text-base leading-relaxed text-muted-foreground mb-4">
                For SAP customers, data archiving is a critical part of data volume management. Archiving completed business records from high-volume areas such as finance, sales, purchasing, production, HR, and document-heavy processes can reduce system size and make the landscape easier to operate.
              </p>
              <p className="text-base leading-relaxed text-muted-foreground">
                Neev supports SAP data archiving initiatives with deep experience across SAP ECC, SAP S/4HANA, ArchiveLink repositories, ADK-based archive data, linked documents, and <Link to="/sap-retrieve-archive-data/" className="text-primary hover:opacity-80 transition-opacity">archive retrieval</Link> needs. This allows organizations to reduce live system volume while keeping historical information available for business, audit, tax, and compliance requirements.
              </p>
            </div>
            <div data-design="section-heading">
              <h2 className="text-2xl sm:text-[28px] font-bold leading-tight text-foreground mb-5" data-reveal>
                From Archiving to Decommissioning
              </h2>
              <p className="text-base leading-relaxed text-muted-foreground mb-4">
                Archiving also creates long-term strategic value. Data that is archived, indexed, and governed properly today can become the foundation for future <Link to="/decommissioning-legacy-systems/" className="text-primary hover:opacity-80 transition-opacity">legacy system decommissioning</Link>.
              </p>
              <p className="text-base leading-relaxed text-muted-foreground">
                Instead of waiting until a system retirement project begins, enterprises can start reducing data volume now, improve current system performance, and preserve archive-ready historical records that can later be reused as part of a decommissioning strategy.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Key Capabilities */}
      <section
        ref={keyCapsAnim.ref as React.RefObject<HTMLElement>}
        className="relative w-full py-16 sm:py-20 overflow-hidden"
        style={{
          background:
            "linear-gradient(180deg, rgba(255, 255, 255, 0.01) 0%, rgba(117, 174, 178, 0.01) 99.99%, rgba(117, 174, 178, 0.01) 100%)",
        }}
       data-section="catalog">
        <div className="relative max-w-[1440px] mx-auto px-4 sm:px-8">
          <div
            className={`max-w-[1000px] mx-auto text-center mb-12 sm:mb-16 transition-all duration-1000 ${
              keyCapsAnim.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
           data-design="section-heading">
            <h2 className="text-2xl sm:text-[32px] font-bold leading-tight lg:leading-[40px] text-foreground mb-4" data-reveal>
              Key Capabilities of Neev's Data Archiving Software
            </h2>
            <p className="text-base sm:text-lg leading-relaxed text-muted-foreground">
              Our data archiving software and tools support the full range of archive scenarios across SAP and non-SAP enterprise systems.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 max-w-[1248px] mx-auto">
            {keyCapabilities.map((cap, i) => {
              const Icon = cap.icon;
              return (
                <div
                  key={i}
                  className="bg-white rounded-xl p-5 border border-[#F3F4F6] flex flex-col items-start gap-3 transition-all duration-300 hover:-translate-y-1"
                  style={{ boxShadow: "0px 4px 12px rgba(0, 0, 0, 0.08)" }}
                >
                  <div
                    className="w-10 h-10 rounded-[12px] flex items-center justify-center"
                    style={{ background: "rgba(82, 191, 200, 0.1)" }}
                  >
                    <Icon className="w-5 h-5 text-primary stroke-[2]" />
                  </div>
                  <p className="text-sm font-semibold text-[#4B5563] leading-snug">{cap.title}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Outcomes that move the needle */}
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
            <p className="text-base sm:text-lg leading-relaxed text-muted-foreground">
              Real results from enterprises that put Neev's data archiving solutions to work.
            </p>
          </div>

          <div className="max-w-[1248px] mx-auto grid grid-cols-1 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-[#E5E7EB]">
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
        </div>
      </section>

      {/* Customer Stories */}
      <section
        ref={storiesAnim.ref as React.RefObject<HTMLElement>}
        className="relative w-full py-16 sm:py-20 overflow-hidden"
        style={{
          background:
            "linear-gradient(227.93deg, rgba(82, 191, 200, 0.01) -154.62%, rgba(244, 254, 255, 0.2) 73.72%), rgba(255, 255, 255, 0.2)",
        }}
       data-section="stories">
        <div
          className="absolute w-[560px] h-[560px] left-[-160px] top-[20px] pointer-events-none"
          style={{
            background:
              "radial-gradient(50% 50% at 50% 50%, rgba(82, 191, 200, 0.5) 0%, rgba(82, 191, 200, 0) 100%)",
            filter: "blur(99.5px)",
          }}
        />
        <div className="relative max-w-[1440px] mx-auto px-4 sm:px-8">
          <div
            className={`max-w-[1000px] mx-auto text-center mb-12 transition-all duration-1000 ${
              storiesAnim.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
           data-design="section-heading">
            <h2 className="text-2xl sm:text-[32px] font-bold leading-tight lg:leading-[40px] text-foreground mb-4" data-reveal>
              Proven Success Across Industries
            </h2>
            <p className="text-base sm:text-lg leading-relaxed text-[#4B5563]">
              Success stories from enterprises that transformed their data archiving with Neev
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {stories.map((s, i) => (
              <div
                key={i}
                className="bg-white rounded-xl p-6 border border-[#F3F4F6]"
                style={{ boxShadow: "0px 4px 12px rgba(0, 0, 0, 0.15)" }}
               data-design="panel">
                <div
                  className="inline-block px-3 py-1 rounded-lg mb-4"
                  style={{ background: "rgba(82, 191, 200, 0.1)" }}
                >
                  <span className="text-xs font-semibold text-primary">{s.tag}</span>
                </div>
                <h3 className="text-lg font-bold text-[#4B5563] mb-3">{s.title}</h3>
                <p className="text-sm leading-relaxed text-[#4B4B4B]/90 mb-4">{s.body}</p>
                <div className="pt-3 border-t border-[#F3F4F6]">
                  <p className="text-xs font-semibold text-primary mb-2">Key Benefits:</p>
                  <ul className="list-disc list-inside space-y-1 text-xs text-[#4B5563]">
                    {s.benefits.map((b, j) => (
                      <li key={j}>{b}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DAaaS CTA Band */}
      <section
        ref={daasRef as React.RefObject<HTMLElement>}
        className={`relative w-full h-[300px] overflow-hidden transition-all duration-1000 ${
          daasVisible ? "opacity-100" : "opacity-0"
        }`}
        style={{
          background:
            "linear-gradient(270deg, rgba(50, 105, 110, 0.16) -22.29%, rgba(82, 191, 200, 0.64) 33.92%, rgba(82, 191, 200, 0.64) 64.39%, rgba(50, 105, 110, 0.16) 114.41%), #000000",
        }}
       data-section="detail">
        <div className="relative max-w-[1440px] mx-auto px-8 py-12 flex flex-col items-center justify-center h-full" data-design="section-heading">
          <h2
            className={`text-[32px] font-bold leading-[40px] text-white text-center mb-6 transition-all duration-1000 ${
              daasVisible ? "opacity-100 scale-100" : "opacity-0 scale-95"
            }`}
           data-reveal>
            Data Archiving as a Service (DAaaS)
          </h2>
          <p
            className={`text-lg leading-[28px] font-medium text-white/70 text-center max-w-[1000px] mb-8 transition-all duration-1000 delay-100 ${
              daasVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"
            }`}
          >
            Our DAaaS service is a cutting-edge, fully managed offering that optimizes SAP system performance, reduces costs, and ensures compliance with changing regulations.
          </p>
          <Button
            variant="cta"
            size="pill"
            asChild
            className={`transition-all duration-1000 delay-200 ${
              daasVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"
            }`}
          >
            <a href="/daaas/">
              Learn More
              <ArrowRightIcon className="w-4 h-4" />
            </a>
          </Button>
        </div>
      </section>

      {/* Closing narrative */}
      <section
        ref={closingAnim.ref as React.RefObject<HTMLElement>}
        className="relative w-full py-16 sm:py-20 overflow-hidden"
        style={{
          background:
            "linear-gradient(227.93deg, rgba(82, 191, 200, 0.01) -154.62%, rgba(244, 254, 255, 0.2) 73.72%), rgba(255, 255, 255, 0.2)",
        }}
       data-section="detail">
        <div className="relative max-w-[1440px] mx-auto px-4 sm:px-8">
          <div
            className={`max-w-[1000px] mx-auto text-center transition-all duration-1000 ${
              closingAnim.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
          >
            <p className="text-base sm:text-lg leading-relaxed lg:leading-[28px] text-muted-foreground mb-6">
              With over 30 years of experience in <Link to="/data-volume-management-sap/" className="text-primary hover:opacity-80 transition-opacity">enterprise data management</Link> and a legacy rooted in SAP and ERP ecosystems, Neev has helped Fortune 500 organizations across life sciences, manufacturing, retail, and the public sector streamline their information management.
            </p>
            <p className="text-base sm:text-lg leading-relaxed lg:leading-[28px] text-muted-foreground">
              Whether your goal is to simplify data volume management, retire legacy infrastructure, or prepare for platform transformation, Neev's data archiving tools and data archiving solutions provide a secure and sustainable path forward.
            </p>
          </div>
        </div>
      </section>

      <CallToAction />
      <Footer />
    </div>
  );
};

export default DataArchivingSolutions;
