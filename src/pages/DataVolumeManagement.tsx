import { FeatureSpread, EditorialPhoto, CapacityPlate } from "@/components/SolutionSpreads";
import ProductDiagram from "@/components/ProductDiagram";
import { Link } from "react-router-dom";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import CallToAction from "@/components/CallToAction";
import SolutionHero from "@/components/SolutionHero";
import dataVolumeManagementHero from "@/assets/solution-heroes/data-volume-management.webp";
import {
  ZapIcon,
  DollarSignIcon,
  CheckSquareIcon,
  ArchiveIcon,
  SettingsIcon,
  LayersIcon,
  SearchIcon,
  DatabaseIcon,
  UsersIcon,
  LeafIcon,
  FolderDownIcon,
} from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { Helmet } from "react-helmet-async";
import SchemaJsonLd from "@/components/SchemaJsonLd";

const DataVolumeManagement = () => {
  const approachAnimation = useScrollAnimation();
  const componentsAnimation = useScrollAnimation();
  const storiesAnimation = useScrollAnimation();

  const approachSteps = [
    {
      icon: SearchIcon,
      title: "Assess your SAP data growth and compliance needs",
      description: "Baseline current footprint, growth drivers, and retention requirements.",
    },
    {
      icon: CheckSquareIcon,
      title: "Define retention and purge rules",
      description: "Translate policy into table-level rules teams and auditors can defend.",
    },
    {
      icon: SettingsIcon,
      title: "Automate data transfer to tiered storage",
      description: "Move stale records to the right tier without disrupting live operations.",
    },
    {
      icon: LayersIcon,
      title: "Monitor volume trends and system health",
      description: "Track table growth, archive jobs, and DVM KPIs in one place.",
    },
    {
      icon: FolderDownIcon,
      title: "Provide on-demand access for audits or reporting",
      description: "Keep archived data searchable from SAP GUI or Fiori.",
    },
  ];

  const keyComponents = [
    {
      icon: DatabaseIcon,
      title: "Data Volume Analysis",
      description: "Analyze data distribution in your SAP system, intelligently classify tables with AI agent, and come up with a DVM plan.",
      link: "/data-volume-management/data-volume-analysis/",
    },
    {
      icon: ArchiveIcon,
      title: "Archive Platform",
      description: "Connect seamlessly using ArchiveLink storage via REST APIs to S3, Azure Blob, GCP, Oracle or BTP.",
      link: "/data-archiving-solutions/",
    },
    {
      icon: SettingsIcon,
      title: "Archive Automation",
      description: "Simply automate with batch & event driven jobs to offload stale data from live systems.",
      link: "/archive-automation/",
    },
    {
      icon: SearchIcon,
      title: "Archived Data Retrieval",
      description: "Audit, report, and lookup with ease in SAPGUI or Fiori using archive search, view, and restore.",
      link: "/sap-retrieve-archive-data/",
    },
    {
      icon: LayersIcon,
      title: "Monitoring",
      description: "Plan ahead with real-time dashboards, analysis, and alerts for data growth & storage trends.",
      link: "/data-volume-management/monitoring/",
    },
    {
      icon: UsersIcon,
      title: "Data Archiving as a Service",
      description: "Let us manage your data lifecycle with archiving, SLAs, expert support, and fixed-price plans.",
      link: "/daaas/",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>Data Volume Management Solutions in SAP & other applications</title>
        <meta name="description" content="Reduce SAP database growth, improve performance, lower storage costs, and prepare for S/4HANA with a sustainable data volume management strategy. Contact us." />
        <meta property="og:title" content="Data Volume Management Solutions in SAP & other applications" />
        <meta property="og:description" content="Reduce SAP database growth, improve performance, lower storage costs, and prepare for S/4HANA with a sustainable data volume management strategy. Contact us." />
        <meta property="og:type" content="website" />
      </Helmet>
      <SchemaJsonLd
        type="Service"
        name={"Data Volume Management Solutions in SAP and other applications"}
        description={"Reduce SAP database footprint & growth, improve performance, lower storage costs, and prepare for S/4HANA and/or cloud transformation with a sustainable data volume management strategy."}
        serviceType={"Enterprise Data Volume Management"}
        path="/data-volume-management-sap"
        breadcrumbs={[{ name: "Home", path: "/" }, { name: "Data Volume Management Solutions in SAP and other applications", path: "/data-volume-management-sap" }]}
      />
      <Navigation />

      <SolutionHero
        eyebrow="Solutions"
        title="Data Volume Management in SAP"
        subhead="SAP data grows fast, leading to slower processes, inflating storage bills, and complicated audits. Our Data Volume Management solutions keep your SAP systems lean, fast, and compliant."
        imageSrc={dataVolumeManagementHero}
        imageAlt="Data Volume Management"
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
          <FeatureSpread art={<EditorialPhoto subject="storagePartition" />}>
            <div className="max-w-[1000px] mx-auto text-justify mb-16">
              <p className="text-lg leading-[28px] mb-6 text-muted-foreground">
                Managing large volumes of enterprise data is a necessity for organizations operating in SAP environments. Unchecked data growth can lead to slower system performance, higher costs, and compliance risks. Effective data volume management in SAP ensures that operations remain efficient, compliant, and cost-effective.
              </p>
              <p className="text-lg leading-[28px] text-muted-foreground">
                At Neev Data, we offer tailored solutions to help enterprises optimize their SAP data landscapes, improving system performance while addressing compliance requirements and preparing for future growth.
              </p>
            </div>
          </FeatureSpread>

          {/* Why Is SAP Data Volume Management Critical? */}
          <div className="max-w-[1248px] mx-auto" data-design="section-heading">
            <h2 className="text-[32px] font-bold leading-[40px] text-foreground text-center mb-12" data-reveal>
              Why Is SAP Data Volume Management Critical?
            </h2>

            <p className="text-lg leading-[28px] text-[#4B4B4B]/90 text-justify mb-12">
              SAP systems handle crucial operations for enterprises, from finance to supply chain management. Over time, as data accumulates, it can create inefficiencies that impact business performance. Here's why managing data volume in SAP is essential:
            </p>

            {/* Benefits Cards */}
            <div className="grid md:grid-cols-3 gap-8">
              <div
                className="bg-white rounded-xl p-6 border border-[#F3F4F6]"
                style={{
                  boxShadow: "0px 4px 12px rgba(0, 0, 0, 0.1)",
                }}
               data-design="panel">
                <div
                  className="w-12 h-12 rounded-[15px] flex items-center justify-center mb-4"
                  style={{ background: "rgba(82, 191, 200, 0.1)" }}
                >
                  <ZapIcon className="w-6 h-6 text-primary stroke-[2]" />
                </div>
                <h3 className="text-lg font-semibold text-[#4B5563] mb-3">
                  Improved System Performance
                </h3>
                <p className="text-sm leading-[22px] text-[#4B4B4B]/90">
                  Large volumes of unnecessary data can slow down processes and affect reporting performance. Streamlining your data ensures smoother operations.
                </p>
              </div>

              <div
                className="bg-white rounded-xl p-6 border border-[#F3F4F6]"
                style={{
                  boxShadow: "0px 4px 12px rgba(0, 0, 0, 0.1)",
                }}
               data-design="panel">
                <div
                  className="w-12 h-12 rounded-[15px] flex items-center justify-center mb-4"
                  style={{ background: "rgba(82, 191, 200, 0.1)" }}
                >
                  <DollarSignIcon className="w-6 h-6 text-primary stroke-[2]" />
                </div>
                <h3 className="text-lg font-semibold text-[#4B5563] mb-3">
                  Cost Efficiency
                </h3>
                <p className="text-sm leading-[22px] text-[#4B4B4B]/90">
                  Using expensive live system storage for older data increases the total cost of ownership of enterprise business applications like SAP. Archiving and tiered storage strategies help reduce costs while preserving important information.
                </p>
              </div>

              <div
                className="bg-white rounded-xl p-6 border border-[#F3F4F6]"
                style={{
                  boxShadow: "0px 4px 12px rgba(0, 0, 0, 0.1)",
                }}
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
                  Regulations like GDPR and SOX require clear data governance, retention policies, and efficient storage solutions to meet audit and reporting needs.
                </p>
              </div>
            </div>

            {/* Closing Statement */}
            <p className="text-lg leading-[28px] text-[#4B4B4B]/90 text-justify mt-12 font-medium">
              Data management goes beyond storage. It is the foundation of efficient and agile enterprise operations.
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
        {/* Decorative Blur Elements */}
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
            {/* Left: heading + paragraphs */}
            <div className="diagram-spread diagram-column">
              <div data-design="section-heading">
                <p className="text-xs font-semibold text-muted-foreground tracking-[0.2em] uppercase mb-6">
                  Approach
                </p>
                <h2 className="text-2xl sm:text-[32px] font-bold leading-tight lg:leading-[40px] text-foreground mb-6" data-reveal>
                  How Neev Helps Manage Data Volumes in SAP Systems
                </h2>
                <p className="text-base sm:text-lg leading-relaxed lg:leading-[28px] text-muted-foreground text-justify">
                  Whether your company needs immediate help reducing data volume in online systems to support ongoing operations, or it wants to reduce the volume of data in SAP systems to support future plans for organizational growth, consolidation, and modernization, Neev can help. We align your specific business needs with a sustainable data volume management strategy to keep your SAP systems lean, flexible, and efficient, resulting in significant savings and performance improvements.
                </p>
              </div>
              <ProductDiagram kind="volume" />
            </div>

            {/* Right: icon + title + description rows */}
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
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Closing paragraph spanning full width */}
          <p className="mt-12 lg:mt-16 text-base leading-relaxed lg:leading-[28px] text-muted-foreground text-justify sm:text-lg">
            Our Data Volume Management solutions employ a combination of SAP, Neev, and third-party software add-on solutions to meet your specific business requirements.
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
        {/* Decorative Blur Elements */}
        <div
          className="absolute w-[500px] h-[500px] right-[33px] bottom-[100px] pointer-events-none"
          style={{
            background: "rgba(82, 191, 200, 0.1)",
            filter: "blur(50px)",
          }}
        />
        <div
          className="absolute w-[600px] h-[600px] left-[90px] bottom-[-100px] pointer-events-none"
          style={{
            background: "rgba(82, 191, 200, 0.1)",
            filter: "blur(50px)",
          }}
        />

        <div className="relative max-w-[1440px] mx-auto px-8" data-design="section-heading">
          {/* Title */}
          <h2 className="text-[32px] font-bold leading-[40px] text-foreground text-center mb-16 max-w-[1000px] mx-auto" data-reveal>
            Key Components of Neev's Data Volume Management Solution
          </h2>

          {/* Cards Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-[1248px] mx-auto">
            {keyComponents.map((component, index) => {
              const Icon = component.icon;
              return (
                <div
                  key={index}
                  className="bg-white rounded-xl p-6 border border-[#F3F4F6] min-h-[160px] h-full"
                  style={{
                    boxShadow: "0px 4px 12px rgba(0, 0, 0, 0.2)",
                  }}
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
                        {component.link ? (
                          <Link
                            to={component.link}
                            className="hover:text-primary transition-colors duration-300"
                          >
                            {component.title}
                          </Link>
                        ) : (
                          component.title
                        )}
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
            <p className="text-lg leading-[28px] text-[#4B4B4B]/90 text-justify">
              When you partner with Neev Data, you gain access to tools and expertise that enhance your SAP ecosystem:
            </p>
          </div>

          <div className="max-w-[1248px] mx-auto grid grid-cols-1 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-[#E5E7EB]">
            {[
              { icon: ZapIcon, title: "Optimized System Performance", description: "Reduce lag and enhance system reliability with clean and efficient data management." },
              { icon: DollarSignIcon, title: "Lower IT Costs", description: "Align value of data with cost of its storage, ensuring cost-effective system management." },
              { icon: CheckSquareIcon, title: "Compliance & Risk Management", description: "Stay audit-ready with tools that help you meet industry and regulatory requirements." },
              { icon: LeafIcon, title: "Sustainable Practices", description: "Reduce your data footprint and contribute to greener IT operations." },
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
        {/* Decorative Blur Elements */}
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
              Success stories from enterprises that transformed their data volume management with Neev.
            </p>
          </div>

          {/* Stories Grid */}
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {/* Story 1 */}
            <FeatureSpread art={<CapacityPlate before="8TB" after="2TB" fraction={.25} />}>
              <div
                className="bg-white rounded-xl p-6 border border-[#F3F4F6]"
                style={{
                  boxShadow: "0px 4px 12px rgba(0, 0, 0, 0.15)",
                }}
               data-design="panel">
                <div
                  className="inline-block px-3 py-1 rounded-lg mb-4"
                  style={{
                    background: "rgba(82, 191, 200, 0.1)",
                  }}
                >
                  <span className="text-xs font-semibold text-primary">
                    Energy Sector
                  </span>
                </div>

                <h3 className="text-lg font-bold text-[#4B5563] mb-3">
                  75% Database Reduction in 3 Months
                </h3>

                <p className="text-sm leading-relaxed text-[#4B4B4B]/90 mb-4">
                  A major energy company reduced their SAP database from 8TB to 2TB, dramatically improving system performance and reducing costs.
                </p>

                <div className="pt-3 border-t border-[#F3F4F6]">
                  <p className="text-xs font-semibold text-primary mb-2">Key Benefits:</p>
                  <ul className="list-disc list-inside space-y-1 text-xs text-[#4B5563]">
                    <li>90% faster queries</li>
                    <li>50% lower cloud costs</li>
                    <li>Full compliance maintained</li>
                  </ul>
                </div>
              </div>
            </FeatureSpread>

            {/* Story 2 */}
            <div
              className="bg-white rounded-xl p-6 border border-[#F3F4F6]"
              style={{
                boxShadow: "0px 4px 12px rgba(0, 0, 0, 0.15)",
              }}
             data-design="panel">
              <div
                className="inline-block px-3 py-1 rounded-lg mb-4"
                style={{
                  background: "rgba(82, 191, 200, 0.1)",
                }}
              >
                <span className="text-xs font-semibold text-primary">
                  Pharmaceutical
                </span>
              </div>

              <h3 className="text-lg font-bold text-[#4B5563] mb-3">
                Automated Archiving Saves 2000 Hours/Year
              </h3>

              <p className="text-sm leading-relaxed text-[#4B4B4B]/90 mb-4">
                Eliminated manual data management processes while ensuring regulatory compliance and instant data retrieval.
              </p>

              <div className="pt-3 border-t border-[#F3F4F6]">
                <p className="text-xs font-semibold text-primary mb-2">Key Benefits:</p>
                <ul className="list-disc list-inside space-y-1 text-xs text-[#4B5563]">
                  <li>Zero manual intervention</li>
                  <li>Audit-ready reporting</li>
                  <li>85% storage savings</li>
                </ul>
              </div>
            </div>

            {/* Story 3 */}
            <div
              className="bg-white rounded-xl p-6 border border-[#F3F4F6]"
              style={{
                boxShadow: "0px 4px 12px rgba(0, 0, 0, 0.15)",
              }}
             data-design="panel">
              <div
                className="inline-block px-3 py-1 rounded-lg mb-4"
                style={{
                  background: "rgba(82, 191, 200, 0.1)",
                }}
              >
                <span className="text-xs font-semibold text-primary">
                  Technology
                </span>
              </div>

              <h3 className="text-lg font-bold text-[#4B5563] mb-3">
                Scaled to 50TB Without Performance Impact
              </h3>

              <p className="text-sm leading-relaxed text-[#4B4B4B]/90 mb-4">
                A fast-growing tech company maintained optimal SAP performance despite exponential data growth through proactive volume management.
              </p>

              <div className="pt-3 border-t border-[#F3F4F6]">
                <p className="text-xs font-semibold text-primary mb-2">Key Benefits:</p>
                <ul className="list-disc list-inside space-y-1 text-xs text-[#4B5563]">
                  <li>Consistent performance</li>
                  <li>Predictable costs</li>
                  <li>Seamless scaling</li>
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
              Tailored Solutions for Your Enterprise
            </h2>
            <p className="text-lg leading-[28px] text-[#4B4B4B]/90 mb-6 text-justify">
              Every organization has unique needs when it comes to SAP data management. Whether preparing for an SAP cloud migration, ensuring compliance, or optimizing operations, Neev Data provides customized solutions that align with your business goals.
            </p>
            <p className="text-lg leading-[28px] text-[#4B4B4B]/90 text-justify">
              Don't let data overwhelm your SAP systems. Contact Neev Data today to explore how our SAP data volume management solutions can enhance your operations and deliver long-term value.
            </p>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <CallToAction />

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default DataVolumeManagement;
