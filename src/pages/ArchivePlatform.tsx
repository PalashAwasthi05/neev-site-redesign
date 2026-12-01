import { FeatureSpread, SAPAccessPlate, EditorialPhoto } from "@/components/SolutionSpreads";
import ProductDiagram from "@/components/ProductDiagram";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import CallToAction from "@/components/CallToAction";
import ProductVisual from "@/components/ProductVisual";
import SolutionHero from "@/components/SolutionHero";
import archivePlatformHero from "@/assets/solution-heroes/archive-platform.webp";
import { Button } from "@/components/ui/button";
import {
  ArrowRightIcon,
  CloudIcon,
  ServerIcon,
  ShieldCheckIcon,
  RefreshCwIcon,
  FileArchiveIcon,
  PlugIcon,
  LockIcon,
  ArchiveRestoreIcon,
  BarChart,
  Database,
  FileText,
  Globe2,
  Layers,
} from "lucide-react";

import { SiGooglecloud } from "react-icons/si";
import { VscAzure } from "react-icons/vsc";
import { FaAws } from "react-icons/fa";
import { GrOracle } from "react-icons/gr";
import { Link } from "react-router-dom";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { Helmet } from "react-helmet-async";
import SchemaJsonLd from "@/components/SchemaJsonLd";

const ArchivePlatform = () => {
  const introAnimation = useScrollAnimation();
  const modernAnimation = useScrollAnimation();
  const capabilitiesAnimation = useScrollAnimation();
  const sapAnimation = useScrollAnimation();
  const useCasesAnimation = useScrollAnimation();
  const provenAnimation = useScrollAnimation();
  const storiesAnimation = useScrollAnimation();
  const { ref: daasRef, isVisible: daasVisible } = useScrollAnimation();


  const objectStores = [
    { name: "Amazon S3", Icon: FaAws, color: "#FF9900" },
    { name: "Microsoft Azure Blob Storage", Icon: VscAzure, color: "#0078D4" },
    { name: "Google Cloud Storage", Icon: SiGooglecloud, color: "#4285F4" },
    { name: "Oracle Cloud Object Storage", Icon: GrOracle, color: "#F80000" },
  ];

  const capabilities = [
    {
      icon: ServerIcon,
      title: "Serverless Deployment",
      description: "No dedicated infrastructure or database required.",
    },
    {
      icon: RefreshCwIcon,
      title: "Zero Maintenance Overhead",
      description: "No manual updates or patch cycles to manage.",
    },
    {
      icon: LockIcon,
      title: "Encryption in Transit and at Rest",
      description: "Enterprise-grade security built in by default.",
    },
    {
      icon: FileArchiveIcon,
      title: "Compression",
      description: "Save additional storage without compromising accessibility.",
    },
    {
      icon: ShieldCheckIcon,
      title: "Retention Management",
      description: "Automate retention periods, legal holds, and compliance workflows.",
    },
    {
      icon: PlugIcon,
      title: "Seamless Integration",
      description:
        "Out-of-the-box support for SAP ArchiveLink, DMS, KPro, CMIS, and HTTP Content Server scenarios.",
    },
  ];

  const useCases = [
    {
      title: "Decommissioning Legacy Systems",
      description: "Retain critical information after sunsetting older ERP or CRM systems.",
      href: "/decommissioning-legacy-systems/",
    },
    {
      title: "Regulatory Compliance",
      description: "Meet data retention obligations across geographies and industries (GDPR, HIPAA, SOX, etc.).",
      href: "/data-governance-compliance/",
    },
    {
      title: "S/4HANA Modernization",
      description: "Prepare for or support S/4HANA migrations by archiving inactive records and documents.",
      href: "/s4-hana-migration/",
    },
    {
      title: "Cost Optimization",
      description: "Reduce operational database size, improve backup speeds, and minimize storage overhead.",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>Archive Platform for Enterprise Data and Content</title>
        <meta name="description" content="Modernize long-term storage, access and management of historical data, documents, and business records across SAP and non-SAP systems with a secure, searchable archive platform. Talk to us." />
        <meta property="og:title" content="Archive Platform for Enterprise Data and Content" />
        <meta property="og:description" content="Modernize long-term storage, access and management of historical data, documents, and business records across SAP and non-SAP systems with a secure, searchable archive platform. Talk to us." />
        <meta property="og:type" content="website" />
      </Helmet>
      <SchemaJsonLd
        type="SoftwareApplication"
        name={"Neev Archive Platform"}
        description={"Modernize long-term storage, access and management of historical data, documents, and business records across SAP and non-SAP systems with a secure, searchable archive platform."}
        applicationSubCategory={"Enterprise Data and Content Archiving Platform"}
        path="/archive-platform"
        breadcrumbs={[{ name: "Home", path: "/" }, { name: "Data Volume Management", path: "/data-volume-management-sap" }, { name: "Neev Archive Platform", path: "/archive-platform" }]}
      />
      <Navigation />

      <SolutionHero
        eyebrow="Solutions"
        title="Archive Platform"
        subhead="Secure, scalable foundation for storing and accessing archived enterprise data and documents"
        imageSrc={archivePlatformHero}
        imageAlt="Archive Platform"
      />

      {/* Introduction Section */}
      <section
        ref={introAnimation.ref as React.RefObject<HTMLElement>}
        className={`relative w-full py-20 overflow-hidden transition-all duration-1000 ${
          introAnimation.isVisible ? "opacity-100" : "opacity-0"
        }`}
        style={{
          background:
            "linear-gradient(227.93deg, rgba(82, 191, 200, 0.01) -154.62%, rgba(244, 254, 255, 0.2) 73.72%), rgba(255, 255, 255, 0.2)",
        }}
       data-section="intro">
        <div className="relative max-w-[1440px] mx-auto px-8">
          <FeatureSpread art={<EditorialPhoto subject="archiveBays" />}>
            <div className="max-w-[1000px] mx-auto" data-design="section-heading">
              <h2 className="text-[32px] font-bold leading-[40px] text-foreground mb-8 text-center text-balance" data-reveal>
                Future-Proof Your Information Infrastructure with Modern Data Archiving Solutions
              </h2>
              <div className="max-w-4xl mx-auto">
                <p className="text-lg leading-[28px] mb-6 text-muted-foreground">
                  Neev Archive Platform is the secure, scalable foundation for storing and accessing archived enterprise data and documents. It is designed for organizations that need to move historical information out of operational as well as legacy systems while keeping it searchable, governed, and available for business, audit, compliance, and decommissioning needs.
                </p>
                <p className="text-lg leading-[28px] mb-6 text-muted-foreground">
                  Unlike traditional archive repositories that often require heavy infrastructure and ongoing administration, Neev’s platform is built for modern enterprise landscapes. It supports cloud-native archive storage, deep SAP integration, metadata-driven access, retention controls, and long-term retrieval across SAP and non-SAP environments.
                </p>
              </div>
            </div>
          </FeatureSpread>
        </div>
      </section>

      {/* Modern Archiving / Object Stores Section */}
      <section
        ref={modernAnimation.ref as React.RefObject<HTMLElement>}
        className={`relative w-full py-20 overflow-hidden transition-all duration-1000 ${
          modernAnimation.isVisible ? "opacity-100" : "opacity-0"
        }`}
        style={{
          background:
            "linear-gradient(227.93deg, rgba(82, 191, 200, 0.01) -154.62%, rgba(244, 254, 255, 0.2) 73.72%), rgba(255, 255, 255, 0.2)",
        }}
       data-section="detail">
        <div
          className="absolute w-[560px] h-[560px] left-[-160px] top-[20px] pointer-events-none"
          style={{
            background:
              "radial-gradient(50% 50% at 50% 50%, rgba(82, 191, 200, 0.5) 0%, rgba(82, 191, 200, 0) 100%)",
            filter: "blur(99.5px)",
          }}
        />
        <div className="relative max-w-[1440px] mx-auto px-8">
          <div className="diagram-spread">
            <div className="max-w-[1000px] mx-auto mb-12" data-design="section-heading">
              <h2 className="text-[32px] font-bold leading-[40px] text-foreground mb-8 text-center text-balance" data-reveal>
                Modern Archiving, Designed for the Way Enterprises Operate Today
              </h2>
              <p className="text-lg leading-[28px] mb-6 text-muted-foreground max-w-4xl mx-auto">
                Legacy archiving platforms often require extensive infrastructure, ongoing administration, and custom integration work. Neev changes that. Our solution eliminates unnecessary layers by connecting enterprise systems like SAP directly to leading cloud object stores such as:
              </p>
            </div>
            <ProductDiagram kind="platform" />
          </div>

          <div className="relative max-w-[1068px] mx-auto mb-12 rounded-3xl bg-primary/10 px-6 py-16 md:px-12 md:py-20 overflow-hidden">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
              {objectStores.map((store, index) => {
                const Icon = store.Icon;
                return (
                  <div
                    key={index}
                    className="group bg-white rounded-2xl shadow-card border border-border/50 h-32 md:h-36 flex flex-col items-center justify-center px-4 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
                   data-design="panel">
                    <Icon
                      className="w-12 h-12 md:w-14 md:h-14 mb-2 transition-transform duration-300 group-hover:scale-110"
                      style={{ color: store.color }}
                    />
                    <h3 className="text-xs md:text-sm font-medium text-muted-foreground text-center">
                      {store.name}
                    </h3>
                  </div>
                );
              })}
            </div>
          </div>


          <p className="text-lg leading-[28px] text-muted-foreground max-w-4xl mx-auto">
            This least-hop connection model reduces latency, eliminates redundancy, and improves access speeds, whether archiving customer invoices from SAP or storing historical HR records from a cloud-based HCM system.
          </p>
        </div>
      </section>

      {/* Intelligent, Lean, and Compliant Capabilities Section */}
      <section
        ref={capabilitiesAnimation.ref as React.RefObject<HTMLElement>}
        className={`relative w-full py-20 overflow-hidden transition-all duration-1000 ${
          capabilitiesAnimation.isVisible ? "opacity-100" : "opacity-0"
        }`}
        style={{
          background:
            "linear-gradient(180deg, rgba(255, 255, 255, 0.01) 0%, rgba(117, 174, 178, 0.01) 99.99%, rgba(117, 174, 178, 0.01) 100%)",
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

        <div className="relative max-w-[1440px] mx-auto px-8">
          <div className="max-w-[1000px] mx-auto text-center mb-16" data-design="section-heading">
            <h2 className="text-[32px] font-bold leading-[40px] text-foreground mb-6" data-reveal>
              Intelligent, Lean, and Compliant Data and Document Archiving
            </h2>
            <p className="text-lg leading-[28px] text-muted-foreground">
              Built for performance and scale, Neev's Archive Platform offers a streamlined yet powerful set of capabilities that help IT and data management teams support governance, satisfy audits, and reduce total cost of ownership.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-[1248px] mx-auto">
            {capabilities.map((capability, index) => {
              const Icon = capability.icon;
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
                        {capability.title}
                      </h3>
                      <p className="text-sm leading-[20px] text-[#4B4B4B]/90">
                        {capability.description}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SAP Integration Section */}
      <section
        ref={sapAnimation.ref as React.RefObject<HTMLElement>}
        className={`relative w-full py-20 overflow-hidden transition-all duration-1000 ${
          sapAnimation.isVisible ? "opacity-100" : "opacity-0"
        }`}
        style={{
          background:
            "linear-gradient(227.93deg, rgba(82, 191, 200, 0.01) -154.62%, rgba(244, 254, 255, 0.2) 73.72%), rgba(255, 255, 255, 0.2)",
        }}
       data-section="detail">
        <div className="relative max-w-[1440px] mx-auto px-8">
          <FeatureSpread art={<SAPAccessPlate />} reverse>
            <div className="max-w-[1000px] mx-auto" data-design="section-heading">
              <h2 className="text-[32px] font-bold leading-[40px] text-foreground mb-8 text-center text-balance" data-reveal>
                SAP Integration
              </h2>
              <div className="max-w-4xl mx-auto">
                <p className="text-lg leading-[28px] mb-6 text-muted-foreground">
                  For SAP-centric environments, Neev Archive Platform supports standard SAP archiving and content access patterns, including ArchiveLink, DMS, KPro, CMIS, and HTTP content server scenarios. It can support archive access from SAP business transactions while also enabling modern archive search and long-term storage outside the production SAP database.
                </p>
                <p className="text-lg leading-[28px] text-muted-foreground">
                  This makes the platform useful for SAP data volume management, SAP document archiving, S/4HANA modernization, and archive repository replacement initiatives.
                </p>
              </div>
            </div>
          </FeatureSpread>
        </div>
      </section>

      {/* Strategic Value / Use Cases Section */}
      <section
        ref={useCasesAnimation.ref as React.RefObject<HTMLElement>}
        className={`relative w-full py-20 overflow-hidden transition-all duration-1000 ${
          useCasesAnimation.isVisible ? "opacity-100" : "opacity-0"
        }`}
        style={{
          background:
            "linear-gradient(227.93deg, rgba(82, 191, 200, 0.01) -154.62%, rgba(244, 254, 255, 0.2) 73.72%), rgba(255, 255, 255, 0.2)",
        }}
       data-section="detail">
        <div className="relative max-w-[1440px] mx-auto px-8">
          <div className="archive-feature mb-16" data-design="section-heading">
            <div><h2 className="text-[32px] font-bold leading-[40px] text-foreground mb-6 text-center text-balance" data-reveal>
              Unlock Strategic Value with Flexible Data Archiving
            </h2>
            <p className="text-lg leading-[28px] text-muted-foreground mb-6 max-w-4xl mx-auto">
              Our platform isn't just about offloading data. It's about empowering enterprises to do more with less. Neev enables intelligent lifecycle management by categorizing and preserving business-complete information while freeing up production systems for optimal performance.
            </p>
            </div>
            <ProductVisual kind="archive" />
          </div>

          <div className="max-w-[1248px] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {useCases.map((useCase, index) => (
              <div
                key={index}
                className="bg-white rounded-xl p-6 border border-[#F3F4F6]"
                style={{ boxShadow: "0px 4px 12px rgba(0, 0, 0, 0.1)" }}
               data-design="panel">
                <div
                  className="w-12 h-12 rounded-[15px] flex items-center justify-center mb-4"
                  style={{ background: "rgba(82, 191, 200, 0.1)" }}
                >
                  <ArchiveRestoreIcon className="w-6 h-6 text-primary stroke-[2]" />
                </div>
                <h3 className="text-lg font-semibold text-[#4B5563] mb-3">
                  {useCase.href ? (
                    <Link to={useCase.href} className="hover:text-primary hover:underline">
                      {useCase.title}
                    </Link>
                  ) : (
                    useCase.title
                  )}
                </h3>
                <p className="text-sm leading-[22px] text-[#4B4B4B]/90">
                  {useCase.description}
                </p>
              </div>
            ))}
          </div>

          <p className="text-lg leading-[28px] text-muted-foreground max-w-4xl mx-auto">
            With Neev, your archived data is not locked away. Our solution supports robust search,{" "}
            <Link to="/sap-retrieve-archive-data/" className="text-primary hover:underline">
              retrieval
            </Link>
            , and access controls, enabling business users and auditors to locate information on demand, when and where it's needed.
          </p>
        </div>
      </section>

      {/* DAaaS CTA Section (preserved) */}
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

      {/* Success Stories Section */}
      <section
        ref={storiesAnimation.ref as React.RefObject<HTMLElement>}
        className={`relative w-full py-20 overflow-hidden transition-all duration-1000 ${
          storiesAnimation.isVisible ? "opacity-100" : "opacity-0"
        }`}
        style={{
          background: "linear-gradient(232.77deg, #F4FEFF 27.53%, #FFFFFF 89.15%)",
        }}
       data-section="stories">
        <div
          className="absolute w-[500px] h-[500px] right-[-100px] top-[80px] pointer-events-none"
          style={{ background: "rgba(82, 191, 200, 0.1)", filter: "blur(80px)" }}
        />
        <div className="relative max-w-[1248px] mx-auto px-8">
          <div className="max-w-[1000px] mx-auto text-center mb-14" data-design="section-heading">
            <h2 className="text-[32px] font-bold leading-[40px] text-foreground mb-6 text-balance" data-reveal>
              Proven at Enterprise Scale, Across SAP and Non-SAP Landscapes
            </h2>
            <p className="text-lg leading-[28px] text-muted-foreground">
              From early S/4HANA on RISE adopters to multinational manufacturers consolidating data from 100+ source systems, leading enterprises rely on Neev Archive Platform as their long-term archive of record.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* SAP Story */}
            <div
              className="relative rounded-[20px] p-8 lg:p-10 flex flex-col"
              style={{
                background: "rgba(117, 174, 178, 0.05)",
                border: "1px solid rgba(14, 14, 14, 0.1)",
                boxShadow: "0px 4px 12px 5px rgba(14, 14, 14, 0.08)",
                backdropFilter: "blur(4px)",
              }}
            >
              <div className="flex items-center gap-3 mb-4">
                <span className="text-xs font-semibold uppercase tracking-wider text-primary bg-primary/10 px-3 py-1 rounded-full">
                  SAP · Professional Services
                </span>
              </div>
              <h3 className="text-xl lg:text-2xl font-bold text-[#0E0E0E] mb-4 leading-snug">
                A global professional services and consulting leader retires legacy ArchiveLink on its RISE with S/4HANA journey
              </h3>
              <p className="text-base leading-[26px] text-muted-foreground mb-6">
                As one of the earliest adopters of <strong>SAP S/4HANA on RISE</strong>, this firm needed to exit a legacy ArchiveLink content server and move to a modern, cloud-native archive. Neev migrated the full document and ADK estate to its <strong>serverless archive platform on Microsoft Azure Blob Storage</strong>, in record time and with no disruption to live SAP business processes. The platform continues to power their ongoing SAP data and document management today.
              </p>

              <div className="grid grid-cols-2 gap-3 mt-auto">
                <div className="rounded-xl p-4" style={{ background: "rgba(82, 191, 200, 0.08)" }}>
                  <FileText className="w-5 h-5 text-primary mb-2" />
                  <div className="text-lg font-bold text-foreground">13.5 million</div>
                  <div className="text-xs text-muted-foreground leading-tight">documents migrated off legacy ArchiveLink</div>
                </div>
                <div className="rounded-xl p-4" style={{ background: "rgba(82, 191, 200, 0.08)" }}>
                  <Database className="w-5 h-5 text-primary mb-2" />
                  <div className="text-lg font-bold text-foreground">4.7 TB</div>
                  <div className="text-xs text-muted-foreground leading-tight">of SAP ADK archive files moved to Azure Blob</div>
                </div>
                <div className="rounded-xl p-4" style={{ background: "rgba(82, 191, 200, 0.08)" }}>
                  <BarChart className="w-5 h-5 text-primary mb-2" />
                  <div className="text-lg font-bold text-foreground">1 week</div>
                  <div className="text-xs text-muted-foreground leading-tight">cutover with no impact to live SAP transactions</div>
                </div>
                <div className="rounded-xl p-4" style={{ background: "rgba(82, 191, 200, 0.08)" }}>
                  <CloudIcon className="w-5 h-5 text-primary mb-2" />
                  <div className="text-lg font-bold text-foreground">RISE-ready</div>
                  <div className="text-xs text-muted-foreground leading-tight">serverless platform, zero archive infrastructure to manage</div>
                </div>
              </div>
            </div>

            {/* Non-SAP Story */}
            <div
              className="relative rounded-[20px] p-8 lg:p-10 flex flex-col"
              style={{
                background: "rgba(117, 174, 178, 0.05)",
                border: "1px solid rgba(14, 14, 14, 0.1)",
                boxShadow: "0px 4px 12px 5px rgba(14, 14, 14, 0.08)",
                backdropFilter: "blur(4px)",
              }}
            >
              <div className="flex items-center gap-3 mb-4">
                <span className="text-xs font-semibold uppercase tracking-wider text-primary bg-primary/10 px-3 py-1 rounded-full">
                  Non-SAP · Medical Devices
                </span>
              </div>
              <h3 className="text-xl lg:text-2xl font-bold text-[#0E0E0E] mb-4 leading-snug">
                A global medical devices manufacturer consolidates 100+ source systems onto a single private-cloud archive
              </h3>
              <p className="text-base leading-[26px] text-muted-foreground mb-6">
                This multinational uses Neev Archive Platform as its <strong>global archive of record</strong> for data and documents from ERPs, enterprise business applications, and legacy systems retired over decades. Deployed on a <strong>private AWS Cloud with Amazon S3</strong> as the persistence layer, the platform supports compliant long-term retention, retrieval, and decommissioning across the group.
              </p>

              <div className="grid grid-cols-2 gap-3 mt-auto">
                <div className="rounded-xl p-4" style={{ background: "rgba(82, 191, 200, 0.08)" }}>
                  <Layers className="w-5 h-5 text-primary mb-2" />
                  <div className="text-lg font-bold text-foreground">100+</div>
                  <div className="text-xs text-muted-foreground leading-tight">in-house and legacy applications archived on one platform</div>
                </div>
                <div className="rounded-xl p-4" style={{ background: "rgba(82, 191, 200, 0.08)" }}>
                  <Globe2 className="w-5 h-5 text-primary mb-2" />
                  <div className="text-lg font-bold text-foreground">Global</div>
                  <div className="text-xs text-muted-foreground leading-tight">deployment across regions and business units</div>
                </div>
                <div className="rounded-xl p-4" style={{ background: "rgba(82, 191, 200, 0.08)" }}>
                  <CloudIcon className="w-5 h-5 text-primary mb-2" />
                  <div className="text-lg font-bold text-foreground">Private AWS</div>
                  <div className="text-xs text-muted-foreground leading-tight">cloud deployment with Amazon S3 as persistence layer</div>
                </div>
                <div className="rounded-xl p-4" style={{ background: "rgba(82, 191, 200, 0.08)" }}>
                  <ShieldCheckIcon className="w-5 h-5 text-primary mb-2" />
                  <div className="text-lg font-bold text-foreground">Multi-ERP</div>
                  <div className="text-xs text-muted-foreground leading-tight">SAP, non-SAP, and legacy data governed in one archive</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Proven Archive Data Solution Section */}

      <section
        ref={provenAnimation.ref as React.RefObject<HTMLElement>}
        className={`relative w-full py-20 overflow-hidden transition-all duration-1000 ${
          provenAnimation.isVisible ? "opacity-100" : "opacity-0"
        }`}
        style={{
          background:
            "linear-gradient(227.93deg, rgba(82, 191, 200, 0.01) -154.62%, rgba(244, 254, 255, 0.2) 73.72%), rgba(255, 255, 255, 0.2)",
        }}
       data-section="detail">
        <div className="relative max-w-[1440px] mx-auto px-8">
          <div className="max-w-[1000px] mx-auto" data-design="section-heading">
            <h2 className="text-[32px] font-bold leading-[40px] text-foreground mb-8 text-center text-balance" data-reveal>
              A Proven Archive Platform Designed for Long-Term Enterprise Use
            </h2>
            <div className="max-w-4xl mx-auto">
              <p className="text-lg leading-[28px] mb-6 text-muted-foreground">
                Archive platforms need to last longer than the systems they replace. Neev Archive Platform is designed to preserve enterprise information in a way that is secure, accessible, and adaptable as systems, regulations, and business needs change.
              </p>
              <p className="text-lg leading-[28px] mb-10 text-muted-foreground">
                Whether you are replacing a legacy content repository, supporting SAP archiving, preparing for S/4HANA, or retiring old applications, Neev Archive Platform provides a durable foundation for governed archive access.
              </p>
              <p className="text-xl leading-[30px] font-medium text-foreground text-center text-balance">
                Looking for a modern archive platform for SAP and enterprise content? Talk to us.
              </p>
            </div>
          </div>
        </div>
      </section>

      <CallToAction />
      <Footer />
    </div>
  );
};

export default ArchivePlatform;
