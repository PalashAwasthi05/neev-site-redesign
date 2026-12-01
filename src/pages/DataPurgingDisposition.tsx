import { RecordStudy } from "@/components/RecordStudies";
import { CaseEvidence } from "@/components/CaseEvidence";
import evidencePrint from "@/assets/product-editorial/archive-bays.webp";
import ProductDiagram from "@/components/ProductDiagram";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import CallToAction from "@/components/CallToAction";
import SolutionHero from "@/components/SolutionHero";
import dataPurgingHero from "@/assets/solution-heroes/data-purging-disposition.webp";
import { Link } from "react-router-dom";
import {
  TrendingUpIcon,
  ScaleIcon,
  GaugeIcon,
  ServerCrashIcon,
  SettingsIcon,
  ShieldCheckIcon,
  PlugIcon,
  GlobeIcon,
  MousePointerClickIcon,
  BrainIcon,
  LayersIcon,
  RefreshCwIcon,
  BadgeCheckIcon,
} from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { Helmet } from "react-helmet-async";
import SchemaJsonLd from "@/components/SchemaJsonLd";

const DataPurgingDisposition = () => {
  const introAnimation = useScrollAnimation();
  const challengesAnimation = useScrollAnimation();
  const solutionsAnimation = useScrollAnimation();
  const benefitsAnimation = useScrollAnimation();
  const resultsAnimation = useScrollAnimation();

  const challenges = [
    {
      icon: TrendingUpIcon,
      title: "Exponential data growth",
      description:
        "Rapidly expanding data volumes overwhelm SAP systems, drive up storage costs, and slow down operations.",
    },
    {
      icon: ScaleIcon,
      title: "Regulatory compliance",
      description:
        "Failing to retain required records or purge expired data in line with GDPR, CCPA and SOX exposes the business to penalties.",
    },
    {
      icon: GaugeIcon,
      title: "Operational inefficiencies",
      description:
        "Bloated databases degrade reporting and day-to-day performance, making routine tasks slower and more expensive.",
    },
    {
      icon: ServerCrashIcon,
      title: "Legacy system risk",
      description: (
        <>
          Outdated platforms make purging and disposition harder, reinforcing the case for{" "}
          <Link to="/decommissioning-legacy-systems/" className="text-primary hover:underline font-semibold">
            decommissioning legacy applications
          </Link>
          .
        </>
      ),
    },
  ];

  const solutions = [
    {
      icon: SettingsIcon,
      title: "Effective retention and purge policies",
      description:
        "Define the lifespan of archived documents and data based on business needs and regulatory requirements, then enforce retention and purge rules consistently across the landscape.",
    },
    {
      icon: ShieldCheckIcon,
      title: "Built-in legal hold support",
      description:
        "Suspend disposition for data tied to litigation or audits with an inbuilt legal hold feature that prevents premature deletion and tracks releases.",
    },
    {
      icon: PlugIcon,
      title: "Seamless SAP integration",
      description:
        "Delivered as a certified SAP Add-on for on-premise and cloud deployments, working alongside SAP ILM or standalone, and supporting both SAP ECC and S/4HANA. Compatible with WebDAV storage where required, but does not depend on it.",
    },
    {
      icon: GlobeIcon,
      title: "Global compliance coverage",
      description:
        "Designed to help you navigate complex data retention regulations including GDPR, CCPA, Sarbanes-Oxley and other regional mandates.",
    },
    {
      icon: MousePointerClickIcon,
      title: "User-friendly controls inside SAP",
      description:
        "Administrators and compliance users get an intuitive interface inside SAP to configure, monitor and enforce retention policies without leaving their familiar environment.",
    },
  ];

  const benefits = [
    {
      icon: BrainIcon,
      title: "Enhanced decision-making",
      description:
        "Decluttering archives makes vital information easier to find, supporting faster and more informed business decisions.",
    },
    {
      icon: LayersIcon,
      title: "Scalable infrastructure",
      description:
        "Efficiently managing storage and archiving lowers footprint and energy consumption, supporting sustainability goals.",
    },
    {
      icon: RefreshCwIcon,
      title: "Future-ready data strategy",
      description:
        "Aligning purging and disposition with growth plans keeps systems lean and ready to scale without unnecessary overhead.",
    },
    {
      icon: BadgeCheckIcon,
      title: "Improved compliance posture",
      description:
        "Documented retention and purge policies help avoid penalties tied to non-compliance with regulations such as SOX and GDPR.",
    },
  ];

  const results = [
    {
      label: "Professional Services",
      title: "Automated Retention for 13.5 Million Archived Documents",
      description:
        "A multinational professional services company automated retention and compliance controls while migrating 13.5 million archived documents to a modern archive platform.",
      benefits: [
        "13.5 million documents governed",
        "4.7TB under retention control",
        "Automated retention enforcement",
        "Improved GDPR compliance",
      ],
    },
    {
      label: "Global Manufacturing",
      title: "Centralized Data Disposition Across Multiple SAP Systems",
      description:
        "A global manufacturer standardized retention and disposition policies across multiple SAP environments, reducing compliance risk and eliminating manual archive review processes. Supported by Neev's retention framework and automated disposition controls.",
      benefits: [
        "Centralized retention governance",
        "Automated archive disposition",
        "Reduced compliance risk",
        "Lower archive administration effort",
      ],
    },
    {
      label: "Consumer Goods",
      title: "Retention-Based Purging Eliminates Obsolete Archive Data",
      description:
        "A consumer goods organization implemented automated archive validation and purge processes to remove expired records while preserving legally required information. The solution enforced retention policies and legal holds before disposition actions were executed.",
      benefits: [
        "Automated purge validation",
        "Legal hold protection",
        "Reduced archive footprint",
        "Improved audit readiness",
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>Data Retention, Purging & Defensible Disposition</title>
        <meta name="description" content="Automate retention, legal holds, and defensible deletion across enterprise systems to reduce storage costs, privacy exposure, and compliance risk. Talk to us." />
        <meta property="og:title" content="Data Retention, Purging & Defensible Disposition" />
        <meta property="og:description" content="Automate retention, legal holds, and defensible deletion across enterprise systems to reduce storage costs, privacy exposure, and compliance risk. Talk to us." />
        <meta property="og:type" content="website" />
      </Helmet>
      <SchemaJsonLd
        type="SoftwareApplication"
        name={"Data Retention, Purging and Defensible Disposition"}
        description={"Automate retention, legal holds, and defensible deletion across enterprise systems to reduce storage costs, privacy exposure, and compliance risk."}
        applicationSubCategory={"Data Retention and Defensible Disposition"}
        path="/data-purging-disposition"
        breadcrumbs={[{ name: "Home", path: "/" }, { name: "Data Volume Management", path: "/data-volume-management-sap" }, { name: "Data Retention, Purging and Defensible Disposition", path: "/data-purging-disposition" }]}
      />
      <Navigation />

      <SolutionHero
        eyebrow="Data Governance"
        title="Data Purging and Disposition"
        subhead="Optimise storage, reduce risk and stay compliant with tailored retention, purging and legal hold."
        imageSrc={dataPurgingHero}
        imageAlt="Data Purging and Disposition"
      />

      {/* Intro */}
      <section
        ref={introAnimation.ref as React.RefObject<HTMLElement>}
        className="relative w-full py-16 sm:py-20 overflow-hidden"
        style={{
          background:
            "linear-gradient(227.93deg, rgba(82, 191, 200, 0.01) -154.62%, rgba(244, 254, 255, 0.2) 73.72%), rgba(255, 255, 255, 0.2)",
        }}
       data-section="record-study">
        <div className="record-study-spread">
          <div
            className={`max-w-[1000px] mx-auto text-center transition-all duration-1000 ${
              introAnimation.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
           data-design="section-heading">
            <h2 className="text-2xl sm:text-[32px] font-bold leading-tight lg:leading-[40px] text-foreground mb-6" data-reveal>
              Manage the Data Lifecycle With Confidence
            </h2>
            <p className="text-base sm:text-lg leading-relaxed lg:leading-[28px] text-muted-foreground">
              Managing ever-growing data volumes is critical for operational efficiency and compliance. Neev's data purging and disposition solutions help you take control of your{" "}
              <Link to="/data-archiving-solutions/" className="text-primary hover:underline font-semibold">
                archived enterprise data and documents
              </Link>{" "}
              with a Data Retention Module purpose-built for SAP. It streamlines the application of retention and purging policies and supports legal hold procedures, making it an invaluable tool for any enterprise that values data lifecycle efficiency and legal compliance.
            </p>
          </div>
          <RecordStudy kind="retention" />
        </div>
      </section>

      {/* Challenges */}
      <section
        ref={challengesAnimation.ref as React.RefObject<HTMLElement>}
        className="relative w-full py-16 sm:py-20 overflow-hidden"
        style={{
          background:
            "linear-gradient(180deg, rgba(255, 255, 255, 0.01) 0%, rgba(117, 174, 178, 0.01) 99.99%, rgba(117, 174, 178, 0.01) 100%)",
        }}
       data-section="intro">
        <div className="relative max-w-[1248px] mx-auto px-4 sm:px-8">
          <div
            className={`max-w-[1000px] mx-auto text-center mb-12 sm:mb-16 transition-all duration-1000 ${
              challengesAnimation.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
           data-design="section-heading">
            <h2 className="text-2xl sm:text-[32px] font-bold leading-tight lg:leading-[40px] text-foreground mb-4" data-reveal>
              Key Challenges in Data Purging and Disposition
            </h2>
            <p className="text-base sm:text-lg leading-relaxed lg:leading-[28px] text-muted-foreground">
              Growing data volumes, shifting regulations, and aging systems make lifecycle control harder every year.
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {challenges.map((item, index) => {
              const Icon = item.icon;
              return (
                <div
                  key={index}
                  className="bg-white rounded-xl p-6 sm:p-8 border border-[#F3F4F6] transition-all duration-300 hover:-translate-y-1"
                  style={{ boxShadow: "0px 4px 12px rgba(0, 0, 0, 0.15)" }}
                 data-design="panel">
                  <div
                    className="w-12 h-12 rounded-[15px] flex items-center justify-center mb-5"
                    style={{ background: "rgba(82, 191, 200, 0.1)" }}
                  >
                    <Icon className="w-6 h-6 text-primary stroke-[2]" />
                  </div>
                  <h3 className="text-lg sm:text-xl font-semibold text-[#4B5563] mb-3">{item.title}</h3>
                  <p className="text-sm sm:text-base leading-[22px] sm:leading-[26px] text-[#4B4B4B]/90">{item.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Solutions */}
      <section
        ref={solutionsAnimation.ref as React.RefObject<HTMLElement>}
        className="relative w-full py-16 sm:py-20 overflow-hidden"
        style={{
          background:
            "linear-gradient(227.93deg, rgba(82, 191, 200, 0.01) -154.62%, rgba(244, 254, 255, 0.2) 73.72%), rgba(255, 255, 255, 0.2)",
        }}
       data-section="detail">
        <div className="relative max-w-[1248px] mx-auto px-4 sm:px-8">
          <div className="diagram-spread">
            <div
              className={`max-w-[1000px] mx-auto text-center mb-12 sm:mb-16 transition-all duration-1000 ${
                solutionsAnimation.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
              }`}
             data-design="section-heading">
              <h2 className="text-2xl sm:text-[32px] font-bold leading-tight lg:leading-[40px] text-foreground mb-4" data-reveal>
                Neev's Data Purging and Disposition Solutions for SAP
              </h2>
              <p className="text-base sm:text-lg leading-relaxed lg:leading-[28px] text-muted-foreground">
                A retention, legal hold, and disposition toolkit built into SAP — for ECC, S/4HANA, on-premise, and cloud.
              </p>
            </div>
            <ProductDiagram kind="purge" />
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {solutions.map((item, index) => {
              const Icon = item.icon;
              return (
                <div
                  key={index}
                  className={`bg-white rounded-xl p-6 sm:p-8 border border-[#F3F4F6] transition-all duration-300 hover:-translate-y-1 ${
                    index === solutions.length - 1 && solutions.length % 2 === 1
                      ? "md:col-span-2 md:max-w-[calc(50%-0.75rem)] md:mx-auto md:w-full"
                      : ""
                  }`}
                  style={{ boxShadow: "0px 4px 12px rgba(0, 0, 0, 0.15)" }}
                 data-design="panel">
                  <div
                    className="w-12 h-12 rounded-[15px] flex items-center justify-center mb-5"
                    style={{ background: "rgba(82, 191, 200, 0.1)" }}
                  >
                    <Icon className="w-6 h-6 text-primary stroke-[2]" />
                  </div>
                  <h3 className="text-lg sm:text-xl font-semibold text-[#4B5563] mb-3">{item.title}</h3>
                  <p className="text-sm sm:text-base leading-[22px] sm:leading-[26px] text-[#4B4B4B]/90">{item.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section
        ref={benefitsAnimation.ref as React.RefObject<HTMLElement>}
        className="relative w-full py-16 sm:py-20 overflow-hidden"
        style={{
          background:
            "linear-gradient(180deg, rgba(255, 255, 255, 0.01) 0%, rgba(117, 174, 178, 0.01) 99.99%, rgba(117, 174, 178, 0.01) 100%)",
        }}
       data-section="outcomes">
        <div className="relative max-w-[1440px] mx-auto px-4 sm:px-8">
          <div
            className={`max-w-[1000px] mx-auto text-center mb-12 sm:mb-16 transition-all duration-1000 ${
              benefitsAnimation.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
           data-design="section-heading">
            <h2 className="text-2xl sm:text-[32px] font-bold leading-tight lg:leading-[40px] text-foreground mb-6" data-reveal>
              Outcomes That Move the Needle
            </h2>
            <p className="text-base sm:text-lg leading-relaxed lg:leading-[28px] text-[#4B4B4B]/90">
              When you partner with Neev Data, you gain access to tools and expertise that enhance your SAP ecosystem:
            </p>
          </div>

          <div className="max-w-[1248px] mx-auto grid grid-cols-1 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-[#E5E7EB]">
            {benefits.map((item, i) => {
              const Icon = item.icon;
              return (
                <div key={i} className="px-6 py-6 md:py-2 text-center flex flex-col items-center">
                  <div
                    className="w-12 h-12 rounded-[15px] flex items-center justify-center mb-4"
                    style={{ background: "rgba(82, 191, 200, 0.1)" }}
                  >
                    <Icon className="w-6 h-6 text-primary stroke-[2]" />
                  </div>
                  <h3 className="text-base font-semibold text-[#4B5563] mb-2">{item.title}</h3>
                  <p className="text-sm leading-[22px] text-[#4B4B4B]/90">{item.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Results */}
      <section
        ref={resultsAnimation.ref as React.RefObject<HTMLElement>}
        className="relative w-full py-16 sm:py-20 overflow-hidden"
        style={{
          background:
            "linear-gradient(227.93deg, rgba(82, 191, 200, 0.01) -154.62%, rgba(244, 254, 255, 0.2) 73.72%), rgba(255, 255, 255, 0.2)",
        }}
       data-section="stories">
        <div className="relative max-w-[1248px] mx-auto px-4 sm:px-8">
          <div
            className={`max-w-[1000px] mx-auto text-center mb-12 transition-all duration-1000 ${
              resultsAnimation.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
           data-design="section-heading">
            <h2 className="text-2xl sm:text-[32px] font-bold leading-tight lg:leading-[40px] text-foreground mb-4" data-reveal>
              Proven Success Across Industries
            </h2>
            <p className="text-base sm:text-lg leading-relaxed text-muted-foreground">
              Success stories from enterprises that transformed their data purging and disposition with Neev.
            </p>
          </div>
          <CaseEvidence stories={results} image={evidencePrint} />
        </div>
      </section>

      <section
        className="relative w-full py-20 overflow-hidden"
        style={{
          background: "linear-gradient(227.93deg, rgba(82, 191, 200, 0.01) -154.62%, rgba(244, 254, 255, 0.2) 73.72%), rgba(255, 255, 255, 0.2)",
        }}
       data-section="closing">
        <div className="relative max-w-[1440px] mx-auto px-8">
          <div className="max-w-[1000px] mx-auto text-center" data-design="section-heading">
            <h2 className="text-[32px] font-bold leading-[40px] text-foreground mb-8" data-reveal>
              Ready to De-clutter Your Archived Data?
            </h2>
            <p className="text-lg leading-[28px] text-[#4B4B4B]/90">
              Free your SAP systems from unnecessary data clutter and stay compliant with Neev Data's retention, purging and disposition solutions. Contact us today to explore how we can simplify your data lifecycle management.
            </p>
          </div>
        </div>
      </section>

      <CallToAction />
      <Footer />
    </div>
  );
};

export default DataPurgingDisposition;
