import { RecordStudy } from "@/components/RecordStudies";
import { CaseEvidence } from "@/components/CaseEvidence";
import evidencePrint from "@/assets/product-editorial/archive-bays.webp";
import ProductDiagram from "@/components/ProductDiagram";
import { Link } from "react-router-dom";
import { useRef } from "react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import CallToAction from "@/components/CallToAction";
import SolutionHero from "@/components/SolutionHero";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { Helmet } from "react-helmet-async";
import SchemaJsonLd from "@/components/SchemaJsonLd";
import dataGovernanceHero from "@/assets/solution-heroes/data-governance.webp";
import {
  ShieldIcon,
  LockIcon,
  ClipboardCheckIcon,
  ServerCrashIcon,
  EyeOffIcon,
  TrashIcon,
  GitBranchIcon,
  CloudIcon,
  DatabaseIcon,
  ArchiveIcon,
  RefreshCwIcon,
  ScaleIcon,
  ZapIcon,
  BriefcaseIcon,
  RocketIcon,
} from "lucide-react";

const DataGovernance = () => {
  const contactFormRef = useRef(null);
  const approachAnimation = useScrollAnimation();

  const challenges = [
    {
      icon: ScaleIcon,
      title: "Increasingly Complex Regulations",
      description:
        "Retaining data for compliance can be complex for global businesses subject to multiple corporate, industry, and jurisdictional requirements. Laws like GDPR, CCPA, and HIPAA demand meticulous handling, retention policies, and privacy controls — with non-compliance leading to substantial fines and reputational damage.",
    },
    {
      icon: LockIcon,
      title: "Data Security Threats",
      description:
        "Protecting sensitive data is critical, but rapid retrieval is equally important for responding to audits and inquiries. Expanding data environments create vulnerabilities to breaches, requiring robust governance strategies.",
    },
    {
      icon: ClipboardCheckIcon,
      title: "Audits and Accountability",
      description:
        "Organizations must be prepared to respond to compliance audits with accurate, organized, and accessible data records.",
    },
    {
      icon: ServerCrashIcon,
      title: "Legacy System Limitations",
      description: (
        <>
          Aging infrastructure often lacks the tools to support modern governance and compliance needs, making{" "}
          <Link to="/decommissioning-legacy-systems/" className="text-primary hover:underline">
            decommissioning legacy applications
          </Link>{" "}
          a critical step.
        </>
      ),
    },
  ];

  const solutions = [
    {
      icon: EyeOffIcon,
      title: "Data Masking",
      description:
        "Anonymize sensitive customer, employee, and financial data. Enable safe use in non-production environments — testing and reporting — with field, table, or system level masking or encryption.",
      link: "/data-masking-sap-ecc-sap-hana/",
    },
    {
      icon: TrashIcon,
      title: "Retention Management",
      description:
        "Automate data purging workflows based on complex retention rules and legal holds. Securely manage end-of-lifecycle deletion while retaining critical information, with detailed reports for audits.",
      link: "/data-purging-disposition/",
    },
    {
      icon: GitBranchIcon,
      title: "Corporate Transformation",
      description:
        "Facilitate secure data carve-outs for mergers, acquisitions, or divestitures while ensuring compliance, with accelerated carve-out and legacy decommissioning for SAP systems.",
      link: "/data-carve-out/",
    },
    {
      icon: CloudIcon,
      title: "Flexible Storage Solutions",
      description:
        "Adopt scalable storage across cloud, hybrid, and on-premises systems. Leverage native lifecycle features of Azure Blob, AWS S3, or GCP Object Store, and manage data centrally across systems.",
    },
  ];

  const outcomes = [
    {
      icon: ShieldIcon,
      title: "Risk Reduction",
      description:
        "Minimize vulnerabilities and exposure to penalties with robust compliance strategies.",
    },
    {
      icon: ZapIcon,
      title: "Operational Efficiency",
      description:
        "Save time and resources with automated processes for governance and regulatory adherence.",
    },
    {
      icon: BriefcaseIcon,
      title: "Industry Expertise",
      description:
        "Decades of experience across healthcare, financial services, and manufacturing.",
    },
    {
      icon: RocketIcon,
      title: "Future-Ready Solutions",
      description:
        "Prepare for evolving regulatory demands with scalable, platform-agnostic tools.",
    },
  ];

  const stories = [
    {
      label: "Global Manufacturer",
      title: "GDPR-Compliant Data Masking at Scale",
      description:
        "A global manufacturer protected sensitive customer and product data through advanced masking techniques, ensuring GDPR compliance.",
      benefits: [
        "Sensitive PII safeguarded",
        "Safe non-production data use",
        "Full GDPR compliance",
      ],
    },
    {
      label: "Healthcare",
      title: "Automated Retention for HIPAA Compliance",
      description:
        "A healthcare organization automated retention policies, achieving HIPAA compliance and reducing audit preparation time by 40%.",
      benefits: [
        "HIPAA compliance achieved",
        "40% faster audit prep",
        "Automated lifecycle controls",
      ],
    },
    {
      label: "Financial Services",
      title: "Compliant Data Carve-Out During Restructuring",
      description:
        "A financial leader managed data carve-outs during a corporate restructuring, maintaining full compliance while streamlining transitions.",
      benefits: [
        "Secure data carve-out",
        "Full regulatory compliance",
        "Streamlined transition",
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>Enterprise Data Governance & Compliance Solutions</title>
        <meta name="description" content="Apply retention (e.g. SOX), privacy (e.g. GDPR), masking, legal hold, and deletion controls across enterprise data and documents to reduce risk and simplify audits. Talk to us." />
        <meta property="og:title" content="Enterprise Data Governance & Compliance Solutions" />
        <meta property="og:description" content="Apply retention (e.g. SOX), privacy (e.g. GDPR), masking, legal hold, and deletion controls across enterprise data and documents to reduce risk and simplify audits. Talk to us." />
        <meta property="og:type" content="website" />
      </Helmet>
      <SchemaJsonLd
        type="Service"
        name={"Enterprise Data Governance and Compliance Solutions"}
        description={"Apply retention (e.g. SOX), privacy (e.g. GDPR), masking, legal hold, and deletion controls across enterprise data and documents to reduce risk and simplify audits."}
        serviceType={"Enterprise Data Governance and Compliance"}
        path="/data-governance-compliance"
        breadcrumbs={[{ name: "Home", path: "/" }, { name: "Data Volume Management", path: "/data-volume-management-sap" }, { name: "Enterprise Data Governance and Compliance Solutions", path: "/data-governance-compliance" }]}
      />
      <Navigation />

      <SolutionHero
        eyebrow=""
        title="Data Governance and Compliance Services"
        subhead="Build trust and minimize risks with end-to-end data governance and regulatory compliance solutions for SAP and enterprise systems."
        imageSrc={dataGovernanceHero}
        imageAlt="Data Governance"
      />

      {/* Introduction Section */}
      <section
        className="relative w-full py-20 overflow-hidden"
        style={{
          background:
            "linear-gradient(227.93deg, rgba(82, 191, 200, 0.01) -154.62%, rgba(244, 254, 255, 0.2) 73.72%), rgba(255, 255, 255, 0.2)",
        }}
       data-section="record-study">
        <div className="record-study-spread">
          <div className="record-study-intro">
            <p className="text-lg leading-[28px] mb-6 text-muted-foreground">
              With increased regulatory oversight and legal and fiscal retention requirements, organizations need to retain data for long periods, sometimes according to complex rules. Managing data and documents throughout the information lifecycle and ensuring information is secure and properly retained from initial creation through eventual destruction is a lengthy and cumbersome process. Business, Legal, and IT groups must work together to meet retention and data privacy requirements. Neev Data's <Link to="/consulting/" className="text-primary hover:opacity-80 transition-opacity">data governance and compliance consulting</Link> services simplify the process of applying retention and privacy rules to data and documents in SAP systems so organizations can quickly set and comply with regulations.
            </p>
            <p className="text-lg leading-[28px] text-muted-foreground">
              Our Audit and Compliance solutions use Neev Data Management software add-ons, along with SAP and third-party software, to meet your specific business requirements.
            </p>
          </div>

          <RecordStudy kind="governance" />
        </div>
      </section>

      <section data-section="intro">
        <div>
          {/* Challenges */}
          <div className="max-w-[1248px] mx-auto" data-design="section-heading">
            <h2 className="text-[32px] font-bold leading-[40px] text-foreground text-center mb-12" data-reveal>
              Challenges in Data Governance and Regulatory Compliance
            </h2>

            <div className="grid md:grid-cols-2 gap-8">
              {challenges.map(({ icon: Icon, title, description }, i) => (
                <div
                  key={i}
                  className="bg-white rounded-xl p-6 border border-[#F3F4F6]"
                  style={{ boxShadow: "0px 4px 12px rgba(0, 0, 0, 0.1)" }}
                 data-design="panel">
                  <div
                    className="w-12 h-12 rounded-[15px] flex items-center justify-center mb-4"
                    style={{ background: "rgba(82, 191, 200, 0.1)" }}
                  >
                    <Icon className="w-6 h-6 text-primary stroke-[2]" />
                  </div>
                  <h3 className="text-lg font-semibold text-[#4B5563] mb-3">
                    {title}
                  </h3>
                  <p className="text-sm leading-[22px] text-[#4B4B4B]/90">
                    {description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Core Solutions */}
      <section
        ref={approachAnimation.ref as React.RefObject<HTMLElement>}
        className="relative w-full py-20 overflow-hidden"
        style={{
          background:
            "linear-gradient(180deg, rgba(255, 255, 255, 0.01) 0%, rgba(117, 174, 178, 0.01) 99.99%, rgba(117, 174, 178, 0.01) 100%)",
        }}
       data-section="detail">
        <div
          className="absolute w-[500px] h-[500px] right-[33px] bottom-[100px] pointer-events-none"
          style={{ background: "rgba(82, 191, 200, 0.1)", filter: "blur(50px)" }}
        />
        <div
          className="absolute w-[600px] h-[600px] left-[90px] bottom-[-100px] pointer-events-none"
          style={{ background: "rgba(82, 191, 200, 0.1)", filter: "blur(50px)" }}
        />

        <div className="diagram-spread">
          <div className="relative max-w-[1440px] mx-auto px-8" data-design="section-heading">
            <h2 className="text-[32px] font-bold leading-[40px] text-foreground text-center mb-6 max-w-[1000px] mx-auto" data-reveal>
              Strengthen Data Governance and Compliance with Our Solutions
            </h2>
            <p className="text-lg leading-[28px] text-[#4B4B4B]/90 text-center mb-16 max-w-[1000px] mx-auto">
              For enterprises running SAP, Neev Data offers tailored data governance and compliance services for both online and archived data. Solutions work with SAP ILM or standalone, and support both ECC and S/4HANA.
            </p>
          </div>
          <ProductDiagram kind="governance" />
        </div>
        <div className="diagram-details">
          <div className="grid md:grid-cols-2 gap-6 max-w-[1000px] mx-auto">
              {solutions.map(({ icon: Icon, title, description, link }, i) => (
                <div
                  key={i}
                  className="bg-white rounded-xl p-6 border border-[#F3F4F6] h-full"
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
                        {link ? (
                          <Link to={link} className="hover:text-primary transition-colors duration-300">
                            {title}
                          </Link>
                        ) : (
                          title
                        )}
                      </h3>
                      <p className="text-sm leading-[20px] text-[#4B4B4B]/90">
                        {description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
        </div>
      </section>

      {/* SAP-Specific Solutions */}
      <section
        className="relative w-full py-20 overflow-hidden"
        style={{
          background:
            "linear-gradient(227.93deg, rgba(82, 191, 200, 0.01) -154.62%, rgba(244, 254, 255, 0.2) 73.72%), rgba(255, 255, 255, 0.2)",
        }}
       data-section="detail">
        <div className="relative max-w-[1440px] mx-auto px-8">
          <div className="max-w-[1000px] mx-auto text-center mb-12" data-design="section-heading">
            <h2 className="text-[32px] font-bold leading-[40px] text-foreground mb-6" data-reveal>
              Data Governance and Compliance in SAP Systems
            </h2>
            <p className="text-lg leading-[28px] text-[#4B4B4B]/90">
              For enterprises running SAP systems, Neev Data offers tailored solutions to address online as well as archived data compliance and governance within this specialized ecosystem. These solutions can work with SAP ILM, or standalone, and can support both ECC as well as S/4HANA.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 max-w-[1248px] mx-auto">
            {[
              {
                icon: DatabaseIcon,
                title: "Data Masking in SAP ECC and SAP S/4HANA",
                description:
                  "Safeguard sensitive data in SAP systems with advanced masking tools. Neev Data's masking solutions integrate seamlessly with SAP ECC and SAP S/4HANA, ensuring compliance with GDPR and other data privacy laws.",
                link: "/data-masking-sap-ecc-sap-hana/",
              },
              {
                icon: ArchiveIcon,
                title: "Retention and Governance",
                description:
                  "Automate retention processes within SAP systems to comply with global and local regulations. Can work with, but does not require, WebDAV compliant storage. Apply complex retention requirements to online or archived data and documents, ensuring information in SAP systems is compliant and adaptable to changing regulations.",
              },
              {
                icon: RefreshCwIcon,
                title: "Secure SAP System Transformations",
                description:
                  "Ensure compliance during SAP transitions, including S/4HANA migrations, by securely archiving and decommissioning legacy systems.",
                link: "/decommissioning-legacy-systems/",
              },
            ].map(({ icon: Icon, title, description, link }, i) => (
              <div
                key={i}
                className="bg-white rounded-xl p-6 border border-[#F3F4F6] h-full"
                style={{ boxShadow: "0px 4px 12px rgba(0, 0, 0, 0.15)" }}
               data-design="panel">
                <div
                  className="w-12 h-12 rounded-[15px] flex items-center justify-center mb-4"
                  style={{ background: "rgba(82, 191, 200, 0.1)" }}
                >
                  <Icon className="w-6 h-6 text-primary stroke-[2]" />
                </div>
                <h3 className="text-lg font-semibold text-[#4B5563] mb-3">
                  {link ? (
                    <Link to={link} className="hover:text-primary transition-colors duration-300">
                      {title}
                    </Link>
                  ) : (
                    title
                  )}
                </h3>
                <p className="text-sm leading-[22px] text-[#4B4B4B]/90">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>


      {/* Outcomes That Move the Needle */}
      <section className="relative w-full py-20 overflow-hidden" data-section="outcomes">
        <div className="relative max-w-[1440px] mx-auto px-8">
          <div className="max-w-[1000px] mx-auto text-center mb-16" data-design="section-heading">
            <h2 className="text-[32px] font-bold leading-[40px] text-foreground mb-6" data-reveal>
              Outcomes That Move the Needle
            </h2>
            <p className="text-lg leading-[28px] text-[#4B4B4B]/90">
              Trust Neev Data to keep you compliant with measurable results across data governance and regulatory compliance.
            </p>
          </div>

          <div className="max-w-[1248px] mx-auto grid grid-cols-1 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-[#E5E7EB]">
            {outcomes.map(({ icon: Icon, title, description }, i) => (
              <div key={i} className="px-6 py-6 md:py-2 text-center flex flex-col items-center">
                <div
                  className="w-12 h-12 rounded-[15px] flex items-center justify-center mb-4"
                  style={{ background: "rgba(82, 191, 200, 0.1)" }}
                >
                  <Icon className="w-6 h-6 text-primary stroke-[2]" />
                </div>
                <h3 className="text-base font-semibold text-[#4B5563] mb-2">{title}</h3>
                <p className="text-sm leading-[22px] text-[#4B4B4B]/90">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Proven Success Section */}
      <section
        className="relative w-full py-20 overflow-hidden"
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

        <div className="relative max-w-[1440px] mx-auto px-8">
          <div className="max-w-[1000px] mx-auto text-center mb-12" data-design="section-heading">
            <h2 className="text-[32px] font-bold leading-[40px] text-foreground mb-4" data-reveal>
              Proven Success Across Industries
            </h2>
            <p className="text-lg leading-[28px] text-[#4B5563]">
              Success stories from enterprises that transformed their data governance with Neev.
            </p>
          </div>

          <CaseEvidence stories={stories} image={evidencePrint} />
        </div>
      </section>

      {/* Ready CTA copy */}
      <section
        className="relative w-full py-20 overflow-hidden"
        style={{
          background:
            "linear-gradient(227.93deg, rgba(82, 191, 200, 0.01) -154.62%, rgba(244, 254, 255, 0.2) 73.72%), rgba(255, 255, 255, 0.2)",
        }}
       data-section="closing">
        <div className="relative max-w-[1440px] mx-auto px-8">
          <div className="max-w-[1000px] mx-auto text-center" data-design="section-heading">
            <h2 className="text-[32px] font-bold leading-[40px] text-foreground mb-8" data-reveal>
              Ready to Elevate Your Data Governance?
            </h2>
            <p className="text-lg leading-[28px] text-[#4B4B4B]/90 text-justify">
              Achieve seamless compliance, robust governance, and operational excellence with Neev Data. Whether modernizing systems or ensuring audit readiness, our data governance and compliance services have you covered.
            </p>
          </div>
        </div>
      </section>

      <CallToAction ref={contactFormRef} />
      <Footer />
    </div>
  );
};

export default DataGovernance;
