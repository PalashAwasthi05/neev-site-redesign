import { RecordStudy } from "@/components/RecordStudies";
import { CaseEvidence } from "@/components/CaseEvidence";
import evidencePrint from "@/assets/product-editorial/storage-partition.webp";
import ProductDiagram from "@/components/ProductDiagram";
import { Link } from "react-router-dom";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import CallToAction from "@/components/CallToAction";
import SolutionHero from "@/components/SolutionHero";
import dataMaskingHero from "@/assets/solution-heroes/data-masking.webp";
import {
  ZapIcon,
  KeyIcon,
  ArchiveIcon,
  SlidersHorizontalIcon,
  GlobeIcon,
  CheckCircle2Icon,
  PuzzleIcon,
  SettingsIcon,
  TrendingUpIcon,
} from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { Helmet } from "react-helmet-async";
import SchemaJsonLd from "@/components/SchemaJsonLd";

const DataMasking = () => {
  const introAnimation = useScrollAnimation();
  const featuresAnimation = useScrollAnimation();
  const benefitsAnimation = useScrollAnimation();
  const businessAnimation = useScrollAnimation();
  const whyAnimation = useScrollAnimation();
  const successAnimation = useScrollAnimation();
  const closingAnimation = useScrollAnimation();

  const features = [
    {
      icon: ZapIcon,
      title: "Dynamic masking and real-time protection",
      description:
        "Automatically mask sensitive fields such as customer and financial data in real time during queries, so users only ever see what they are authorized to see.",
    },
    {
      icon: KeyIcon,
      title: "Advanced data encryption",
      description:
        "Encrypt data at the field level so that even in the event of a breach, the underlying information remains inaccessible.",
    },
    {
      icon: ArchiveIcon,
      title: "Online and archived data coverage",
      description:
        "Protect sensitive information across active SAP systems and long-term archives, keeping security and compliance consistent over the full data lifecycle.",
    },
    {
      icon: SlidersHorizontalIcon,
      title: "User-friendly controls",
      description:
        "Simplify policy management through intuitive interfaces that let governance teams enforce data privacy rules across SAP modules without deep technical effort.",
    },
    {
      icon: GlobeIcon,
      title: "Global compliance",
      href: "/data-governance-compliance/",
      description:
        "Stay aligned with GDPR, CCPA, HIPAA, LGPD, and other regional privacy regulations across every SAP environment.",
    },
  ];

  const benefits = [
    {
      icon: CheckCircle2Icon,
      title: "Audit-ready every quarter",
      description: "Pass GDPR, CCPA, and HIPAA reviews without scrambling, with traceable evidence on demand.",
    },
    {
      icon: PuzzleIcon,
      title: "Zero disruption to SAP operations",
      description: "Roll out privacy controls across ECC, HANA, and S/4HANA without downtime or rework.",
    },
    {
      icon: SettingsIcon,
      title: "Faster, safer release cycles",
      description: "Ship features sooner by giving dev, test, and prod teams realistic data they can use immediately.",
    },
    {
      icon: TrendingUpIcon,
      title: "Privacy that keeps pace with growth",
      description: "Protect sensitive data as volumes, modules, and cloud footprints expand — no re-platforming required.",
    },
  ];

  const businessBenefits = [
    {
      title: "Reduced breach impact",
      description: "Limit financial and reputational fallout when incidents occur by ensuring exposed records remain unreadable to unauthorized parties.",
    },
    {
      title: "Faster development cycles",
      description: "Equip engineering and analytics teams with realistic, anonymized datasets so projects ship without waiting on privacy reviews.",
    },
    {
      title: "Stronger stakeholder trust",
      description: "Demonstrate measurable data protection to customers, partners, and auditors with consistent, evidence-backed safeguards.",
    },
    {
      title: "Lower audit overhead",
      description: "Cut the time and effort spent preparing for internal reviews and external regulatory audits with traceable masking policies.",
    },
  ];

  const whyNeev = [
    {
      title: "Deep expertise",
      description: "Backed by more than 30 years of dedicated focus on SAP information lifecycle management.",
    },
    {
      title: "Proven solutions",
      description: "Trusted by Fortune 500 companies to safeguard sensitive data across complex SAP landscapes.",
    },
    {
      title: "Future ready",
      description: "Scalable, cloud-compatible solutions that support ongoing SAP modernization.",
    },
  ];

  const successStories = [
    {
      label: "Global retailer",
      title: "Data masking across SAP ECC",
      description:
        "A multinational retailer faced compliance challenges due to extensive customer data stored in SAP ECC. Neev implemented role-based data masking to anonymize customer and transaction records across production and testing environments.",
      benefits: [
        "Achieved GDPR compliance",
        "Secured sensitive customer data during third-party audits",
        "Reduced the risk of data breaches in non-production systems",
      ],
    },
    {
      label: "Healthcare provider",
      title: "Protecting patient records in S/4HANA",
      description:
        "A leading healthcare company needed to mask patient records in SAP S/4HANA while preserving performance for analytics and reporting. Neev deployed dynamic masking to provide secure access to critical data without disrupting operations.",
      benefits: [
        "Complied with HIPAA requirements",
        "Enhanced database security with no latency impact",
        "Improved stakeholder trust in data privacy measures",
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>Data Masking for SAP ECC and S/4HANA</title>
        <meta name="description" content="Protect sensitive SAP and other application data in production and non-production systems with dynamic masking and encryption for stronger privacy (e.g. GDPR, HIPAA) and compliance." />
        <meta property="og:title" content="Data Masking for SAP ECC and S/4HANA" />
        <meta property="og:description" content="Protect sensitive SAP and other application data in production and non-production systems with dynamic masking and encryption for stronger privacy (e.g. GDPR, HIPAA) and compliance." />
        <meta property="og:type" content="website" />
      </Helmet>
      <SchemaJsonLd
        type="SoftwareApplication"
        name={"Data Masking for SAP ECC and S/4HANA"}
        description={"Protect sensitive SAP and other application data in production and non-production systems with dynamic masking and encryption for stronger privacy and compliance."}
        applicationSubCategory={"SAP Data Masking"}
        path="/data-masking-sap-ecc-sap-hana"
        breadcrumbs={[{ name: "Home", path: "/" }, { name: "Data Volume Management", path: "/data-volume-management-sap" }, { name: "Data Masking for SAP ECC and S/4HANA", path: "/data-masking-sap-ecc-sap-hana" }]}
      />
      <Navigation />

      <SolutionHero
        eyebrow="Data Governance"
        title="Data Masking in SAP ECC and S/4HANA"
        subhead="Anonymize sensitive SAP data such as personal identifiers and financial records while keeping it usable for testing, development, and operations, with dynamic obfuscation built for SAP ECC and S/4HANA."
        imageSrc={dataMaskingHero}
        imageAlt="Data Masking"
      />

      {/* Intro */}
      <section
        ref={introAnimation.ref as React.RefObject<HTMLElement>}
        className="relative w-full py-16 sm:py-20 overflow-hidden"
        style={{
          background:
            "linear-gradient(227.93deg, rgba(82, 191, 200, 0.01) -154.62%, rgba(244, 254, 255, 0.2) 73.72%), rgba(255, 255, 255, 0.2)",
        }}
       data-section="process">
        <div className="relative max-w-[1440px] mx-auto px-4 sm:px-8">
          <div className="diagram-spread">
            <div
              className={`max-w-[1000px] mx-auto text-center transition-all duration-1000 ${
                introAnimation.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
              }`}
             data-design="section-heading">
              <h2 className="text-2xl sm:text-[32px] font-bold leading-tight lg:leading-[40px] text-foreground mb-6" data-reveal>
                How Data Masking Works in SAP ECC and S/4HANA
              </h2>
              <p className="text-base sm:text-lg leading-relaxed lg:leading-[28px] text-muted-foreground">
                Data masking is a vital strategy for enterprises that must comply with privacy regulations like GDPR and HIPAA. It anonymizes sensitive information such as personal identifiers and financial records while maintaining its usability across testing, development, and operational environments. Neev's advanced data masking solutions are integrated within SAP ECC and S/4HANA, offering dynamic data masking and robust encryption across both online and archived environments, so sensitive information stays protected without disrupting day-to-day workflows.
              </p>
            </div>
            <ProductDiagram kind="mask" />
          </div>
        </div>
      </section>

      {/* Features */}
      <section
        ref={featuresAnimation.ref as React.RefObject<HTMLElement>}
        className="relative w-full py-16 sm:py-20 overflow-hidden"
        style={{
          background:
            "linear-gradient(180deg, rgba(255, 255, 255, 0.01) 0%, rgba(117, 174, 178, 0.01) 99.99%, rgba(117, 174, 178, 0.01) 100%)",
        }}
       data-section="catalog">
        <div className="relative max-w-[1248px] mx-auto px-4 sm:px-8">
          <div
            className={`max-w-[1000px] mx-auto text-center mb-12 sm:mb-16 transition-all duration-1000 ${
              featuresAnimation.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
           data-design="section-heading">
            <h2 className="text-2xl sm:text-[32px] font-bold leading-tight lg:leading-[40px] text-foreground mb-4" data-reveal>
              Key Features
            </h2>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {features.map((cap, index) => {
              const Icon = cap.icon;
              const isLastOdd = index === features.length - 1 && features.length % 2 === 1;
              return (
                <div
                  key={index}
                  className={`bg-white rounded-xl p-6 sm:p-8 border border-[#F3F4F6] transition-all duration-300 hover:-translate-y-1 ${
                    isLastOdd ? "md:col-span-2 md:max-w-[calc(50%-0.75rem)] md:mx-auto md:w-full" : ""
                  }`}
                  style={{ boxShadow: "0px 4px 12px rgba(0, 0, 0, 0.15)" }}
                 data-design="panel">
                  <div
                    className="w-12 h-12 rounded-[15px] flex items-center justify-center mb-5"
                    style={{ background: "rgba(82, 191, 200, 0.1)" }}
                  >
                    <Icon className="w-6 h-6 text-primary stroke-[2]" />
                  </div>
                  <h3 className="text-lg sm:text-xl font-semibold text-[#4B5563] mb-3">
                    {(cap as { href?: string }).href ? (
                      <Link to={(cap as { href: string }).href} className="hover:text-primary transition-colors">
                        {cap.title}
                      </Link>
                    ) : (
                      cap.title
                    )}
                  </h3>
                  <p className="text-sm sm:text-base leading-[22px] sm:leading-[26px] text-[#4B4B4B]/90">{cap.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Key benefits */}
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
              When you partner with Neev Data, you gain measurable improvements across security, compliance, and operations:
            </p>
          </div>
          <div className="max-w-[1248px] mx-auto grid grid-cols-1 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-[#E5E7EB]">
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

      {/* Business benefits */}
      <section
        ref={businessAnimation.ref as React.RefObject<HTMLElement>}
        className="relative w-full py-16 sm:py-20 overflow-hidden"
        style={{
          background:
            "linear-gradient(180deg, rgba(255, 255, 255, 0.01) 0%, rgba(117, 174, 178, 0.01) 99.99%, rgba(117, 174, 178, 0.01) 100%)",
        }}
       data-section="record-study">
        <div className="relative max-w-[1248px] mx-auto px-4 sm:px-8">
          <div className="record-study-spread">
            <div
            className={`max-w-[1000px] mx-auto text-center mb-12 sm:mb-16 transition-all duration-1000 ${
              businessAnimation.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
           data-design="section-heading">
            <h2 className="text-2xl sm:text-[32px] font-bold leading-tight lg:leading-[40px] text-foreground mb-4" data-reveal>
              Secure, Protect, and Comply with Advanced Data Masking Solutions for SAP and Other Enterprise Applications
            </h2>
            <p className="text-base sm:text-lg leading-relaxed text-muted-foreground">
              Measurable benefits for your business beyond compliance.
            </p>
          </div>
            <RecordStudy kind="mask" />
          </div>
          <div className="grid md:grid-cols-2 gap-6 mt-12">
            {businessBenefits.map((item, index) => (
              <div
                key={index}
                className="bg-white rounded-xl p-6 border border-[#F3F4F6]"
                style={{ boxShadow: "0px 4px 12px rgba(0, 0, 0, 0.1)" }}
               data-design="panel">
                <h3 className="text-lg font-semibold text-[#4B5563] mb-2">{item.title}</h3>
                <p className="text-sm leading-[22px] text-[#4B4B4B]/90">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Success stories */}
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
              Proven Success Across Industries
            </h2>
            <p className="text-base sm:text-lg leading-relaxed text-muted-foreground">
              Success stories from enterprises that transformed their data masking with Neev.
            </p>
          </div>
          <CaseEvidence stories={successStories} image={evidencePrint} resultHeading="Results" />
        </div>
      </section>

      {/* Closing line */}
      <section
        ref={closingAnimation.ref as React.RefObject<HTMLElement>}
        className="relative w-full py-12 sm:py-16"
       data-section="closing">
        <div className="max-w-[1000px] mx-auto px-4 sm:px-8 text-center" data-design="section-heading">
          <h2 className={`text-2xl sm:text-[32px] font-bold leading-tight lg:leading-[40px] text-foreground mb-4 transition-all duration-1000 ${
            closingAnimation.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`} data-reveal>
            Take the Next Step Toward Data Privacy Excellence
          </h2>
          <p className={`text-base sm:text-lg lg:text-xl leading-relaxed text-[#4B4B4B]/90 transition-all duration-1000 ${
            closingAnimation.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}>
            Secure your SAP ECC and S/4HANA environments with Neev's advanced data masking solutions, protecting sensitive information while keeping your business agile. <Link to="/contact/" className="text-primary hover:underline font-semibold">Contact us today</Link>.
          </p>
        </div>
      </section>

      <CallToAction />
      <Footer />
    </div>
  );
};

export default DataMasking;
