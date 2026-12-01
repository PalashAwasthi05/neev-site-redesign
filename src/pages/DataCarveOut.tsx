import { RecordStudy } from "@/components/RecordStudies";
import { CaseEvidence } from "@/components/CaseEvidence";
import evidencePrint from "@/assets/product-editorial/transfer-rail.webp";
import ProductDiagram from "@/components/ProductDiagram";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import CallToAction from "@/components/CallToAction";
import SolutionHero from "@/components/SolutionHero";
import dataCarveOutHero from "@/assets/solution-heroes/data-carve-out.webp";
import {
  ScissorsIcon,
  ShuffleIcon,
  DatabaseIcon,
  ShieldCheckIcon,
  LayersIcon,
  AlertTriangleIcon,
  PuzzleIcon,
  ClockIcon,
  ArchiveIcon,
  FileCheck2Icon,
  ServerIcon,
  LockIcon,
  TrendingUpIcon,
  DollarSignIcon,

} from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { Helmet } from "react-helmet-async";
import SchemaJsonLd from "@/components/SchemaJsonLd";

const DataCarveOut = () => {
  const introAnimation = useScrollAnimation();
  const challengesAnimation = useScrollAnimation();
  const solutionsAnimation = useScrollAnimation();
  const sapAnimation = useScrollAnimation();
  const benefitsAnimation = useScrollAnimation();
  const successAnimation = useScrollAnimation();
  const closingAnimation = useScrollAnimation();

  const challenges = [
    {
      icon: LayersIcon,
      title: "Data segmentation complexity",
      description:
        "Identifying and extracting relevant online and archived data without disrupting operations is intricate, especially across interconnected systems.",
    },
    {
      icon: AlertTriangleIcon,
      title: "Compliance risks",
      description:
        "Staying aligned with regulations during and after a carve out requires robust, documented data handling processes.",
    },
    {
      icon: PuzzleIcon,
      title: "System compatibility",
      description:
        "Integrating carved out data into new environments such as SAP S/4HANA or other platforms can be a significant challenge.",
    },
    {
      icon: ClockIcon,
      title: "Time and resource constraints",
      description:
        "Managing a carve out alongside regular operations can strain teams and increase the risk of errors.",
    },
  ];

  const solutions = [
    {
      icon: ArchiveIcon,
      title: "Content Archive Platform",
      description: (
        <>
          Identify, extract, or purge only the data required for the carve out, minimizing redundancy and system overhead while honoring retention rules for live and archived data. Maintain{" "}
          <a href="/document-automation-solution/" className="text-primary hover:opacity-80 transition-opacity">
            data integrity through automated processes
          </a>{" "}
          and advanced validation so data is accurate and usable in the target environment.
        </>
      ),
    },
    {
      icon: ShuffleIcon,
      title: "Seamless migration",
      description:
        "Enable smooth transitions with expert-led SAP and non-SAP carve out data migrations, supporting compatibility and system-independent access to critical data and documents. Align data structures with the target environment for retrieval, encryption, and compliance-ready access.",
    },
    {
      icon: FileCheck2Icon,
      title: "Compliance-driven processes",
      description: (
        <>
          Implement retention policies and security protocols so all transfers and deletions are{" "}
          <a href="/data-governance-compliance/" className="text-primary hover:opacity-80 transition-opacity">
            auditable and aligned with global regulations such as GDPR, HIPAA, and CCPA
          </a>
          . Apply encryption and document lifecycle policies to mitigate risk during and after the transition.
        </>
      ),
    },
    {
      icon: ShieldCheckIcon,
      title: "Secure data archiving",
      description:
        "Archive carved out data securely, using purging and archiving techniques to remove unnecessary data and reduce storage costs while retaining essential records for audits or operational use. Provide robust tools to retrieve archived information even after legacy systems are decommissioned.",
    },
  ];

  const sapCapabilities = [
    {
      icon: ScissorsIcon,
      title: "Extract, mask, or purge selective SAP data",
      description:
        "Identify and extract, mask, or purge data from SAP ECC or S/4HANA while preserving integrity, including dependent records across complex transactional document flows. Carve out only the relevant business units, organizational entities, or legal structures to simplify migration.",
    },
    {
      icon: FileCheck2Icon,
      title: "Ensure compliance during migration",
      description:
        "Maintain alignment with retention policies, industry regulations, and privacy laws throughout the carve out, with audit trails for all data transfers and deletions to support transparency and accountability.",
    },
    {
      icon: ServerIcon,
      title: "Seamless integration",
      description:
        "Use the SAP ADK framework for controlled, complete extraction or deletion of dependent tables tied to a transaction or master data entity. Execute carve out activities from within SAP ECC or S/4HANA with support for any SAP-certified archiving system, keeping operations running with minimal disruption.",
    },
  ];

  const outcomes = [
    {
      icon: ServerIcon,
      title: "Streamlined IT landscape",
      description:
        "Out-of-scope entities are removed cleanly, leaving a leaner system that runs faster and is easier to operate.",
    },
    {
      icon: LockIcon,
      title: "Protected corporate IP",
      description:
        "Sensitive fields are masked and only relevant data moves, keeping intellectual property safe through every divestiture.",
    },
    {
      icon: TrendingUpIcon,
      title: "Future-ready scalability",
      description:
        "Carve out frameworks flex with the business, ready for the next acquisition, divestiture, or platform shift.",
    },
    {
      icon: DollarSignIcon,
      title: "Lower total cost",
      description:
        "Smaller data volumes mean lower storage, migration, and operational spend from day one.",
    },
  ];

  const successStories = [
    {
      label: "S/4HANA Transformation",
      title: "2TB of Historical Data Carved Out During S/4HANA Migration",
      description:
        "A global insurance company separated and retained 2TB of historical SAP ECC data during a Greenfield S/4HANA implementation, ensuring continued access to legacy information while simplifying the migration.",
      benefits: [
        "2TB of legacy data retained",
        "Reduced migration scope",
        "Historical data accessible post-migration",
        "Audit and compliance continuity",
      ],
    },
    {
      label: "Divestiture & Business Separation",
      title: "Business Unit Data Carve-Out Without Legacy System Dependency",
      description:
        "A large enterprise carved out historical transactions, documents, and reports for a divested business unit, preserving access to critical records while avoiding the cost and complexity of maintaining the source ERP system.",
      benefits: [
        "Faster divestiture readiness",
        "Secure access to carved-out records",
        "Reduced legacy system costs",
        "Simplified compliance management",
      ],
    },
    {
      label: "Mergers & Acquisitions",
      title: "Historical Records Preserved During Corporate Restructuring",
      description:
        "A multinational organization separated historical SAP data and documents during a corporate restructuring initiative, ensuring business users retained access to critical information after organizational changes.",
      benefits: [
        "Historical records preserved",
        "Improved data governance",
        "Support for audit requirements",
        "Reduced operational disruption",
      ],
    },
  ];



  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>Data Carve-Out Solutions for Corporate Transformation</title>
        <meta name="description" content="Identify, separate, secure, and transfer the right data and documents across enterprise systems for divestitures, spin-offs, acquisitions, and system transformations within TSA deadlines." />
        <meta property="og:title" content="Data Carve-Out Solutions for Corporate Transformation" />
        <meta property="og:description" content="Identify, separate, secure, and transfer the right data and documents across enterprise systems for divestitures, spin-offs, acquisitions, and system transformations within TSA deadlines." />
        <meta property="og:type" content="website" />
      </Helmet>
      <SchemaJsonLd
        type="Service"
        name={"Data Carve-Out Solutions for Corporate Transformation"}
        description={"Identify, separate, secure, and transfer the right data and documents across enterprise systems for divestitures, spin-offs, acquisitions, and system transformations within TSA deadlines."}
        serviceType={"Enterprise Data Carve-Out"}
        path="/data-carve-out"
        breadcrumbs={[{ name: "Home", path: "/" }, { name: "Data Volume Management", path: "/data-volume-management-sap" }, { name: "Data Carve-Out Solutions for Corporate Transformation", path: "/data-carve-out" }]}
      />
      <Navigation />

      <SolutionHero
        eyebrow="Data Governance"
        title="Effortless Data Carve Outs for Corporate Transformation"
        subhead="Streamline your carve out process with precision, security, and compliance-driven solutions for SAP and non-SAP environments."
        imageSrc={dataCarveOutHero}
        imageAlt="Data Carve Out"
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
              Precise, Compliant Data Carve Outs
            </h2>
            <p className="text-base sm:text-lg leading-relaxed lg:leading-[28px] text-muted-foreground">
              Mergers, acquisitions, and divestitures demand precise, compliant data carve outs. Neev's solutions and services ensure the right data is extracted, secured, and transitioned efficiently, so your business maintains compliance and operational continuity. From SAP carve out migrations to non-SAP system decommissioning, we deliver seamless data transitions tailored to your organization's needs.
            </p>
          </div>
          <RecordStudy kind="carve" />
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
        <div className="relative max-w-[1440px] mx-auto px-4 sm:px-8">
          <div
            className={`max-w-[1000px] mx-auto text-center mb-12 sm:mb-16 transition-all duration-1000 ${
              challengesAnimation.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
           data-design="section-heading">
            <h2 className="text-2xl sm:text-[32px] font-bold leading-tight lg:leading-[40px] text-foreground mb-4" data-reveal>
              Key Challenges in Data Carve Outs
            </h2>
            <p className="text-base sm:text-lg leading-relaxed text-muted-foreground">
              Corporate transformations often stall when data is tangled across systems, entities, and retention rules. These are the hurdles teams face most often.
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-6 max-w-[1248px] mx-auto">
            {challenges.map((item, index) => {
              const Icon = item.icon;
              return (
                <div
                  key={index}
                  className="bg-white rounded-xl p-6 border border-[#F3F4F6] transition-all duration-300 hover:-translate-y-1"
                  style={{ boxShadow: "0px 4px 12px rgba(0, 0, 0, 0.15)" }}
                 data-design="panel">
                  <div
                    className="w-12 h-12 rounded-[15px] flex items-center justify-center mb-5"
                    style={{ background: "rgba(82, 191, 200, 0.1)" }}
                  >
                    <Icon className="w-6 h-6 text-primary stroke-[2]" />
                  </div>
                  <h3 className="text-lg font-semibold text-[#4B5563] mb-3">{item.title}</h3>
                  <p className="text-sm leading-[22px] text-[#4B4B4B]/90">{item.description}</p>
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
          <div
            className={`max-w-[1000px] mx-auto text-center mb-12 sm:mb-16 transition-all duration-1000 ${
              solutionsAnimation.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
           data-design="section-heading">
            <h2 className="text-2xl sm:text-[32px] font-bold leading-tight lg:leading-[40px] text-foreground mb-4" data-reveal>
              Neev's Data Carve Out Solutions
            </h2>
            <p className="text-base sm:text-lg leading-relaxed text-muted-foreground">
              A combined platform-and-services approach to extract, migrate, and archive carve out data with precision and compliance built in.
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {solutions.map((item, index) => {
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

      {/* SAP Carve Out */}
      <section
        ref={sapAnimation.ref as React.RefObject<HTMLElement>}
        className="relative w-full py-16 sm:py-20 overflow-hidden"
        style={{
          background:
            "linear-gradient(180deg, rgba(255, 255, 255, 0.01) 0%, rgba(117, 174, 178, 0.01) 99.99%, rgba(117, 174, 178, 0.01) 100%)",
        }}
       data-section="detail">
        <div className="relative max-w-[1248px] mx-auto px-4 sm:px-8">
          <div className="diagram-spread">
            <div
              className={`max-w-[1000px] mx-auto text-center mb-12 sm:mb-16 transition-all duration-1000 ${
                sapAnimation.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
              }`}
             data-design="section-heading">
              <h2 className="text-2xl sm:text-[32px] font-bold leading-tight lg:leading-[40px] text-foreground mb-4" data-reveal>
                SAP Data Carve Out
              </h2>
              <p className="text-base sm:text-lg leading-relaxed text-muted-foreground">
                Specialized expertise to deliver smooth, compliant carve outs across both online and archived SAP data, end to end.
              </p>
            </div>
            <ProductDiagram kind="carve" />
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {sapCapabilities.map((item, index) => {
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
                  <h3 className="text-lg font-semibold text-[#4B5563] mb-3">{item.title}</h3>
                  <p className="text-sm leading-[22px] text-[#4B4B4B]/90">{item.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Additional benefits */}
      <section
        ref={benefitsAnimation.ref as React.RefObject<HTMLElement>}
        className="relative w-full py-16 sm:py-20 overflow-hidden"
        style={{
          background:
            "linear-gradient(227.93deg, rgba(82, 191, 200, 0.01) -154.62%, rgba(244, 254, 255, 0.2) 73.72%), rgba(255, 255, 255, 0.2)",
        }}
       data-section="outcomes">
        <div className="relative max-w-[1248px] mx-auto px-4 sm:px-8">
          <div
            className={`max-w-[1000px] mx-auto text-center mb-12 sm:mb-16 transition-all duration-1000 ${
              benefitsAnimation.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
           data-design="section-heading">
            <h2 className="text-2xl sm:text-[32px] font-bold leading-tight lg:leading-[40px] text-foreground mb-4" data-reveal>
              Outcomes That Move the Needle
            </h2>
            <p className="text-base sm:text-lg leading-relaxed text-muted-foreground">
              When you partner with Neev on a data carve out, you gain tools and expertise that strengthen your SAP and non-SAP ecosystem:
            </p>
          </div>
          <div className="max-w-[1248px] mx-auto grid grid-cols-1 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-[#E5E7EB]">
            {outcomes.map((item, index) => {
              const Icon = item.icon;
              return (
                <div key={index} className="px-6 py-6 md:py-2 text-center flex flex-col items-center">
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

      {/* Success stories + Why Neev */}
      <section
        ref={successAnimation.ref as React.RefObject<HTMLElement>}
        className="relative w-full py-16 sm:py-20 overflow-hidden"
        style={{
          background:
            "linear-gradient(180deg, rgba(255, 255, 255, 0.01) 0%, rgba(117, 174, 178, 0.01) 99.99%, rgba(117, 174, 178, 0.01) 100%)",
        }}
       data-section="stories">
        <div className="relative max-w-[1248px] mx-auto px-4 sm:px-8">
          <div
            className={`max-w-[1000px] mx-auto text-center mb-12 sm:mb-16 transition-all duration-1000 ${
              successAnimation.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
           data-design="section-heading">
            <h2 className="text-2xl sm:text-[32px] font-bold leading-tight lg:leading-[40px] text-foreground mb-4" data-reveal>
              Proven Success Stories Across Transformation Initiatives
            </h2>
            <p className="text-base sm:text-lg leading-relaxed text-muted-foreground">
              Success stories from enterprises that simplified complex transformations while preserving access to critical business information with Neev
            </p>
          </div>
          <CaseEvidence stories={successStories} image={evidencePrint} />

        </div>
      </section>

      {/* Closing */}
      <section
        ref={closingAnimation.ref as React.RefObject<HTMLElement>}
        className="relative w-full py-12 sm:py-16"
       data-section="closing">
        <div className="max-w-[1000px] mx-auto px-4 sm:px-8 text-center" data-design="section-heading">
          <h2 className={`text-2xl sm:text-[32px] font-bold leading-tight lg:leading-[40px] text-foreground mb-4 transition-all duration-1000 ${
            closingAnimation.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`} data-reveal>
            Simplify Your Data Carve Out with Neev
          </h2>
          <p className={`text-base sm:text-lg lg:text-xl leading-relaxed text-[#4B4B4B]/90 transition-all duration-1000 ${
            closingAnimation.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}>
            Ensure secure, efficient, and compliant data carve-outs tailored to your landscape, delivered by senior information lifecycle consultants with a proven track record. Whether you are transitioning to SAP or other platforms, our solutions deliver seamless corporate transformations.
          </p>
        </div>
      </section>

      <CallToAction />
      <Footer />
    </div>
  );
};

export default DataCarveOut;
