import { RecordStudy } from "@/components/RecordStudies";
import { CaseEvidence } from "@/components/CaseEvidence";
import evidencePrint from "@/assets/product-editorial/optical-reader.webp";
import ProductDiagram from "@/components/ProductDiagram";
import { Link } from "react-router-dom";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import CallToAction from "@/components/CallToAction";
import SolutionHero from "@/components/SolutionHero";
import archiveDataRetrievalHero from "@/assets/solution-heroes/archive-data-retrieval.webp";
import {
  SearchIcon,
  ShieldCheckIcon,
  LayersIcon,
  PuzzleIcon,
  GaugeIcon,
  FileCheck2Icon,
  AlertTriangleIcon,
  ClockIcon,
  DollarSignIcon,
  LeafIcon,
} from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { Helmet } from "react-helmet-async";
import SchemaJsonLd from "@/components/SchemaJsonLd";

const ArchiveDataRetrieval = () => {
  const introAnimation = useScrollAnimation();
  const challengesAnimation = useScrollAnimation();
  const capabilitiesAnimation = useScrollAnimation();
  const benefitsAnimation = useScrollAnimation();
  const successAnimation = useScrollAnimation();

  const challenges = [
    {
      icon: LayersIcon,
      title: "Complex Retrieval Processes",
      description:
        "Finding and working with archived data in SAP can be difficult given the limitations of the native SAP ADK/AS framework and legacy archiving solutions. Users struggle to locate specific data sets or documents buried in transactional flows, and the lack of a business-friendly standalone search tool disrupts workflows during audits or legal investigations.",
    },
    {
      icon: AlertTriangleIcon,
      title: "Compliance Risks",
      description:
        "Businesses need to retrieve archived data while staying aligned with frameworks like GDPR, HIPAA, and local tax regulations. Failure to access accurate data on time, or to apply retention and masking policies, can result in fines, reputational damage, and operational setbacks.",
    },
    {
      icon: ClockIcon,
      title: "High Resource Costs",
      description:
        "Inefficient retrieval processes consume significant time and IT resources. That translates into higher operational costs and reduced productivity for teams that depend on timely access to archived data for reporting and decision-making.",
    },
  ];

  const capabilities = [
    {
      icon: SearchIcon,
      title: "Streamlined Search Capabilities",
      description:
        "Easily retrieve archived data in SAP, including structured (ADK files) and unstructured (SAP DMS, ArchiveLink, KPro/SAPOffice or CMIS) content. Advanced filters let users locate data by transaction type, pre-defined attributes, full-text content, or date ranges, eliminating guesswork during audits, reporting, or compliance reviews.",
    },
    {
      icon: PuzzleIcon,
      title: "Integration with SAP Standard UI",
      description:
        "Access archived data alongside online data through standard SAP GUI Tcodes, Fiori apps, or Neev's dedicated Archive Search application. ArchiveAccess enhances SAP's standard AS framework, offloading ZARIX index data to leading open-source search engines so the database stays lean and core SAP modules retain native search coverage, with no need for non-clean-core ABAP add-ons.",
    },
    {
      icon: GaugeIcon,
      title: "Performance-Optimized Access",
      description:
        "Speed up retrieval across SAP ECC and modern S/4HANA environments. Best-in-class indexing and search engines remove bottlenecks, reduce system load, and give every department fast, reliable access to archived information.",
    },
    {
      icon: FileCheck2Icon,
      title: "Compliance-Ready Features",
      description:
        "Meet audit and legal hold requirements with advanced retention governance. ArchiveAccess keeps archived data aligned with privacy and retention policies so you can respond confidently to regulatory or legal requests while reducing the risk of non-compliance penalties.",
    },
  ];

  const benefits = [
    {
      icon: DollarSignIcon,
      title: "Cost Efficiency",
      description:
        "Reduce operational costs by shortening the residence period for SAP data archiving through stronger business buy-in.",
    },
    {
      icon: ShieldCheckIcon,
      title: "Enhanced Compliance",
      description:
        "Ensure every retrieval process adheres to privacy laws and industry retention policies, helping your organization maintain a strong compliance record.",
    },
    {
      icon: LeafIcon,
      title: "Sustainable Practices",
      description:
        "Transition to SAP S/4HANA while retaining easy access to archived data. Our solutions adapt to evolving needs, ensuring long-term usability and flexibility.",
    },
  ];

  const successStories = [
    {
      label: "Insurance Sector",
      title: "20+ Years of Legacy SAP Data Accessible After S/4HANA Migration",
      description:
        "A global insurance company migrated to SAP S/4HANA while maintaining seamless access to historical SAP ECC data and documents for audits and reporting.",
      benefits: [
        "2 TB of historical SAP data retained",
        "Access to 20+ years of records",
        "No dependency on legacy ECC for retrieval",
        "Audit-ready archive access",
      ],
    },
    {
      label: "Beverage Industry",
      title: "Archived Data Access Standardized Across 8 SAP Systems",
      description:
        "An international beverage company standardized archiving across 8 SAP systems and 6 global locations, providing consistent access to archived information while controlling data growth.",
      benefits: [
        "8 SAP systems unified under one archive strategy",
        "6 global locations supported",
        "~0% annual database growth achieved",
        "Seamless access to archived data",
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>SAP Archive Data Retrieval & Search</title>
        <meta name="description" content="Give business users fast, secure access to archived and online SAP data and documents for audits, reporting, legal discovery, and daily operations. Talk to us." />
        <meta property="og:title" content="SAP Archive Data Retrieval & Search" />
        <meta property="og:description" content="Give business users fast, secure access to archived and online SAP data and documents for audits, reporting, legal discovery, and daily operations. Talk to us." />
        <meta property="og:type" content="website" />
      </Helmet>
      <SchemaJsonLd
        type="SoftwareApplication"
        name={"SAP Archive Data Retrieval and Search"}
        description={"Give business users fast, secure access to archived and online SAP data and documents for audits from within and outside the SAP systems, reporting, legal discovery, and daily operations."}
        applicationSubCategory={"SAP Archive Data Retrieval and Search"}
        path="/sap-retrieve-archive-data"
        breadcrumbs={[{ name: "Home", path: "/" }, { name: "Data Volume Management", path: "/data-volume-management-sap" }, { name: "SAP Archive Data Retrieval and Search", path: "/sap-retrieve-archive-data" }]}
      />
      <Navigation />

      <SolutionHero
        eyebrow="Data Volume Management"
        title="Retrieve SAP Archived Data Easily"
        subhead="Access archived information seamlessly for compliance, audits, and operational efficiency, without disrupting the way your business users already work in SAP."
        imageSrc={archiveDataRetrievalHero}
        imageAlt="Archive Data Retreival"
      />

      {/* Introduction Section */}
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
              Archive Data Retrieval
            </h2>
            <p className="text-base sm:text-lg leading-relaxed lg:leading-[28px] text-muted-foreground mb-6">
              For businesses running on SAP, accessing archived data is essential for compliance, audits, and operational insight. Seamless archive access is also key to securing business buy-in for an archiving initiative, the foundation of a sound <Link to="/data-volume-management-sap/" className="text-primary hover:underline">data volume management</Link> strategy.
            </p>
            <p className="text-base sm:text-lg leading-relaxed lg:leading-[28px] text-muted-foreground">
              Neev simplifies how you retrieve SAP archived data, ensuring secure, efficient, and compliant access. Our SAP-embedded and cloud-native solutions reduce time spent searching for data, improve audit accuracy, and align with global compliance standards.
            </p>
          </div>
          <RecordStudy kind="lookup" />
        </div>
      </section>

      {/* Challenges Section */}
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
              Challenges in Retrieving Archived Data in SAP
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6 max-w-[1248px] mx-auto">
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

      {/* Capabilities Section */}
      <section
        ref={capabilitiesAnimation.ref as React.RefObject<HTMLElement>}
        className="relative w-full py-16 sm:py-20 overflow-hidden"
        style={{
          background:
            "linear-gradient(227.93deg, rgba(82, 191, 200, 0.01) -154.62%, rgba(244, 254, 255, 0.2) 73.72%), rgba(255, 255, 255, 0.2)",
        }}
       data-section="catalog">
        <div
          className="absolute w-[500px] h-[500px] right-[33px] bottom-[100px] pointer-events-none"
          style={{ background: "rgba(82, 191, 200, 0.1)", filter: "blur(50px)" }}
        />

        <div className="relative max-w-[1248px] mx-auto px-4 sm:px-8">
          <div className="diagram-spread">
            <div
              className={`max-w-[1000px] mx-auto text-center mb-12 sm:mb-16 transition-all duration-1000 ${
                capabilitiesAnimation.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
              }`}
             data-design="section-heading">
              <h2 className="text-2xl sm:text-[32px] font-bold leading-tight lg:leading-[40px] text-foreground mb-4" data-reveal>
                ArchiveAccess: an Advanced Archive Retrieval Solution
              </h2>
              <p className="text-base sm:text-lg leading-relaxed text-muted-foreground">
                ArchiveAccess empowers organizations to retrieve SAP archived data quickly, with secure, efficient, and reliable access to essential business information. It integrates with the rest of Neev's Content Suite in SAP, including data purging and archiving, archive automation, and content archive, for a holistic approach to data lifecycle management.
              </p>
            </div>
            <ProductDiagram kind="retrieve" />
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {capabilities.map((cap, index) => {
              const Icon = cap.icon;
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
                  <h3 className="text-lg sm:text-xl font-semibold text-[#4B5563] mb-3">{cap.title}</h3>
                  <p className="text-sm sm:text-base leading-[22px] sm:leading-[26px] text-[#4B4B4B]/90">{cap.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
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
            <h2 className="text-2xl sm:text-[32px] font-bold leading-tight lg:leading-[40px] text-foreground mb-4" data-reveal>
              Outcomes That Move the Needle
            </h2>
            <p className="text-base sm:text-lg leading-relaxed text-muted-foreground">
              ArchiveAccess delivers measurable gains in cost, compliance, and long-term access to your SAP archived data.
            </p>
          </div>

          <div className="max-w-[1248px] mx-auto grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#E5E7EB]">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon;
              return (
                <div key={index} className="px-6 py-6 md:py-2 text-center flex flex-col items-center">
                  <div
                    className="w-12 h-12 rounded-[15px] flex items-center justify-center mb-4"
                    style={{ background: "rgba(82, 191, 200, 0.1)" }}
                  >
                    <Icon className="w-6 h-6 text-primary stroke-[2]" />
                  </div>
                  <h3 className="text-base font-semibold text-[#4B5563] mb-2">{benefit.title}</h3>
                  <p className="text-sm leading-[22px] text-[#4B4B4B]/90">{benefit.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Success Stories Section */}
      <section
        ref={successAnimation.ref as React.RefObject<HTMLElement>}
        className="relative w-full py-16 sm:py-20 overflow-hidden"
        style={{
          background:
            "linear-gradient(227.93deg, rgba(82, 191, 200, 0.01) -154.62%, rgba(244, 254, 255, 0.2) 73.72%), rgba(255, 255, 255, 0.2)",
        }}
       data-section="stories">
        <div className="relative max-w-[1248px] mx-auto px-4 sm:px-8">
          <div
            className={`max-w-[1000px] mx-auto text-center mb-12 sm:mb-16 transition-all duration-1000 ${
              successAnimation.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
           data-design="section-heading">
            <h2 className="text-2xl sm:text-[32px] font-bold leading-tight lg:leading-[40px] text-foreground mb-4" data-reveal>
              Proven Success Across Industries
            </h2>
            <p className="text-base sm:text-lg leading-relaxed text-muted-foreground text-center">
              Success stories from enterprises that transformed their archive data retrieval with Neev.
            </p>
          </div>

          <CaseEvidence stories={successStories} image={evidencePrint} />
        </div>
      </section>

      <section className="relative w-full py-12 sm:py-16" data-section="detail">
        <div className="max-w-[1000px] mx-auto px-4 sm:px-8 text-center">
          <p className="text-base sm:text-lg lg:text-xl leading-relaxed text-[#4B4B4B]/90">
            Simplify your data retrieval processes with Neev Data. Whether you need quick access for audits or seamless integration into SAP systems, we have the tools you need.
          </p>
        </div>
      </section>

      <CallToAction />
      <Footer />
    </div>
  );
};

export default ArchiveDataRetrieval;
