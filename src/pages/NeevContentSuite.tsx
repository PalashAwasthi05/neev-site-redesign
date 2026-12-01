import overviewPrint from "@/assets/product-editorial/archive-bays.webp";
import { WorkstationDrawing } from "@/components/SuiteIllustrations";
import ProductDiagram from "@/components/ProductDiagram";
import SolutionHero from "@/components/SolutionHero";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import CallToAction from "@/components/CallToAction";
import {
  ServerStackIcon,
  CloudIcon,
  CheckCircleIcon,
  ArrowRightIcon,
  ShieldCheckIcon,
  CubeTransparentIcon,
  CloudArrowUpIcon,
  LockClosedIcon,
  MagnifyingGlassIcon,
  DocumentMagnifyingGlassIcon,
  ArrowPathIcon,
  ArrowsRightLeftIcon,
  ComputerDesktopIcon,
} from "@heroicons/react/24/outline";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { useWordAnimation, AnimatedWords } from "@/hooks/useWordAnimation";
import heroImg from "@/assets/solution-heroes/content-suite.webp";
import { Helmet } from "react-helmet-async";
import SchemaJsonLd from "@/components/SchemaJsonLd";

const NeevContentSuite = () => {
  const heroAnimation = useScrollAnimation();
  const { ref: heroTitleRef, isVisible: heroTitleVisible } = useWordAnimation();
  const stacksAnimation = useScrollAnimation();
  const featuresAnimation = useScrollAnimation();
  const capabilitiesAnimation = useScrollAnimation();

  const stacks = [
    {
      icon: ServerStackIcon,
      eyebrow: "SAP On-Premise or RISE",
      title: "Content Suite in SAP",
      description:
        "SAP-embedded stack that brings search, compliance, archiving, and migration capabilities directly inside your SAP landscape.",
      components: [
        "Content Search",
        "Content Compliance",
        "Content Archive",
        "Audit Support",
        "Archive Automation",
        "Content Migration",
      ],
      href: "/content-suite-in-sap/",
      cta: "Explore Content Suite in SAP",
    },
    {
      icon: CloudIcon,
      eyebrow: "Non-SAP or Cloud Applications",
      title: "Content Suite in Cloud",
      description:
        "Cloud-native, SaaS or private-cloud stack for managing content across non-SAP and cloud applications, with API-first services.",
      components: [
        "Content Search",
        "Content Compliance",
        "Content Archive",
        "Document Service",
        "Content Loader",
        "Content Capture",
      ],
      href: "/content-suite-in-cloud/",
      cta: "Explore Content Suite in Cloud",
    },
  ];

  const keyFeatures = [
    {
      icon: ShieldCheckIcon,
      title: "SAP Certified Integration",
      description: "Certified to plug seamlessly into SAP standard archiving and content interfaces.",
    },
    {
      icon: CubeTransparentIcon,
      title: "Comprehensive content management tools",
      description: "A unified set of components for search, archive, compliance, capture, and migration.",
    },
    {
      icon: CloudArrowUpIcon,
      title: "Cloud-native and on-premise solutions",
      description: "Deploy in your data center, in private cloud, or as fully managed SaaS.",
    },
    {
      icon: LockClosedIcon,
      title: "Enhanced security and compliance",
      description: "Enterprise-grade access controls and audit trails to meet regulatory demands.",
    },
  ];

  const capabilities = [
    {
      icon: MagnifyingGlassIcon,
      title: "Improved content search and retrieval",
      description:
        "Find archived and live business documents fast with powerful filters and AI-assisted search.",
    },
    {
      icon: DocumentMagnifyingGlassIcon,
      title: "Enhanced audit support and compliance",
      description:
        "Built-in tooling for legal hold, retention enforcement, and audit-ready data access.",
    },
    {
      icon: ArrowPathIcon,
      title: "Archiving and automation",
      description:
        "Automate archive jobs end-to-end and reduce manual effort across the data lifecycle.",
    },
    {
      icon: ArrowsRightLeftIcon,
      title: "Seamless content migration",
      description:
        "Move content between legacy ECM systems, SAP, and modern cloud stores with confidence.",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>Enterprise Content Management & Archiving Suite</title>
        <meta name="description" content="Manage archiving, content search, document automation, governance, and migration across SAP, cloud, and other enterprise applications. Comes in two stacks – SAP embedded, and cloud-native." />
        <meta property="og:title" content="Enterprise Content Management & Archiving Suite" />
        <meta property="og:description" content="Manage archiving, content search, document automation, governance, and migration across SAP, cloud, and other enterprise applications. Comes in two stacks – SAP embedded, and cloud-native." />
        <meta property="og:type" content="website" />
      </Helmet>
      <SchemaJsonLd
        type="SoftwareApplication"
        name={"Neev Content Suite"}
        description={"Manage archiving, content search, document automation, governance, and migration across SAP, cloud, and other enterprise applications."}
        applicationSubCategory={"Enterprise Content Management and Archiving"}
        path="/neev-content-suite"
        breadcrumbs={[{ name: "Home", path: "/" }, { name: "Neev Content Suite", path: "/neev-content-suite" }]}
      />
      <Navigation />

      {/* Hero */}
      <SolutionHero eyebrow="Neev Content Suite" title="The next-generation, API-led, AI-enabled product suite" subhead="Seamless data and document management for both SAP and non-SAP applications." imageSrc={heroImg} />

      <section className="suite-story-section" data-section="intro" aria-labelledby="suite-overview-heading">
        <div className="suite-introduction">
          <header>
            <h2 id="suite-overview-heading" data-reveal>Designed to reduce the complexities of legacy ECM systems</h2>
          </header>
          <figure className="suite-archive-print">
            <img src={overviewPrint} width="1440" height="960" loading="lazy" decoding="async" alt="" />
          </figure>
          <div className="suite-introduction-copy">
            <p>
              <span className="font-semibold text-foreground">Neev Content Suite</span> is our
              next-generation, modern, API-led and AI-enabled data &amp; document management
              product suite, designed to simplify content management for both SAP and non-SAP
              applications.
            </p>
            <p>
              The suite offers a comprehensive set of software components to enhance efficiency,
              ensure compliance, and support seamless content migration and archiving — reducing
              the need for the complex infrastructures typically required by legacy ECM systems.
            </p>
            <p>
              By leveraging the capabilities and scale of SAP as well as leading hyperscaler
              platforms, the Neev Content Suite integrates seamlessly into existing workflows and
              infrastructure — whether on-premise or in the cloud.
            </p>
          </div>
        </div>
      </section>

      {/* Two product stacks */}
      <section
        ref={stacksAnimation.ref as React.RefObject<HTMLElement>}
        className="relative w-full py-16 sm:py-20 overflow-hidden"
        style={{
          background:
            "linear-gradient(180deg, rgba(255, 255, 255, 0.01) 0%, rgba(117, 174, 178, 0.04) 100%)",
        }}
       data-section="catalog">
        <div className="relative max-w-[1248px] mx-auto px-4 sm:px-8">
          <div className="diagram-spread">
            <div
              className={`max-w-[1000px] mx-auto text-center mb-12 sm:mb-16 transition-all duration-1000 ${
                stacksAnimation.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
              }`}
             data-design="section-heading">
              <h2 className="text-2xl sm:text-[32px] font-bold leading-tight lg:leading-[40px] text-foreground mb-4" data-reveal>
                Available in two robust stacks
              </h2>
              <p className="text-base sm:text-lg leading-relaxed text-muted-foreground">
                Choose the deployment model that fits your landscape — both share the same modern,
                API-led foundation.
              </p>
            </div>
            <ProductDiagram kind="suite" />
          </div>

          <div className="suite-stacks grid md:grid-cols-2 gap-8">
            {stacks.map((stack, index) => {
              const Icon = stack.icon;
              return (
                <a
                  key={index}
                  href={stack.href}
                  className="group flex flex-col bg-white rounded-2xl p-8 sm:p-10 border border-[#F3F4F6] transition-all duration-300 hover:-translate-y-1 hover:border-primary/30"
                  style={{ boxShadow: "0px 4px 16px rgba(0, 0, 0, 0.06)" }}
                >
                  <div className="flex items-start gap-4 mb-6">
                    <div
                      className="w-14 h-14 rounded-[15px] flex items-center justify-center flex-shrink-0"
                      style={{ background: "rgba(82, 191, 200, 0.1)" }}
                    >
                      <Icon className="w-7 h-7 text-primary stroke-[1.75]" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-primary mb-1">
                        {stack.eyebrow}
                      </p>
                      <h3 className="text-xl sm:text-2xl font-bold text-foreground">
                        {stack.title}
                      </h3>
                    </div>
                  </div>

                  <p className="text-base leading-relaxed text-muted-foreground mb-6">
                    {stack.description}
                  </p>

                  <p className="text-sm font-semibold text-foreground mb-3 uppercase tracking-wider">
                    Components
                  </p>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2 mb-8">
                    {stack.components.map((c) => (
                      <li
                        key={c}
                        className="flex items-start gap-2 text-sm text-[#4B4B4B]/90"
                      >
                        <CheckCircleIcon className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                        <span>{c}</span>
                      </li>
                    ))}
                  </ul>

                  <span className="mt-auto inline-flex items-center gap-2 text-primary font-semibold text-sm group-hover:gap-3 transition-all">
                    {stack.cta}
                    <ArrowRightIcon className="w-4 h-4" />
                  </span>
                </a>
              );
            })}
          </div>

        </div>
      </section>

      <section data-section="detail" className="suite-workstation" aria-labelledby="workstation-title">
        <div className="suite-workstation-spread">
          <WorkstationDrawing />
          <div className="suite-workstation-copy">
            <p>Workstation Components</p>
            <h2 id="workstation-title" data-reveal>Document Archiving for Desktop and Server</h2>
            <p>Lightweight workstation components extend the Neev Content Suite to end-user
              workflows — for desktop archiving as well as server-based archiving running
              on-premise or in the cloud.</p>
            <div className="suite-endpoints">
              <ComputerDesktopIcon aria-hidden="true" />
              <span>Desktop &nbsp;·&nbsp; Server (on-premise or Cloud)</span>
            </div>
          </div>
        </div>
      </section>

      {/* Key Features */}
      <section
        ref={featuresAnimation.ref as React.RefObject<HTMLElement>}
        className="relative w-full py-16 sm:py-20 overflow-hidden"
        style={{
          background:
            "linear-gradient(227.93deg, rgba(82, 191, 200, 0.01) -154.62%, rgba(244, 254, 255, 0.2) 73.72%), rgba(255, 255, 255, 0.2)",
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
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {keyFeatures.map((f, i) => {
              const Icon = f.icon;
              return (
                <div
                  key={i}
                  className="bg-white rounded-xl p-6 border border-[#F3F4F6] transition-all duration-300 hover:-translate-y-1"
                  style={{ boxShadow: "0px 4px 12px rgba(0, 0, 0, 0.08)" }}
                 data-design="panel">
                  <div
                    className="w-12 h-12 rounded-[15px] flex items-center justify-center mb-5"
                    style={{ background: "rgba(82, 191, 200, 0.1)" }}
                  >
                    <Icon className="w-6 h-6 text-primary stroke-[1.75]" />
                  </div>
                  <h3 className="text-base font-semibold text-[#4B5563] mb-2">{f.title}</h3>
                  <p className="text-sm leading-[22px] text-[#4B4B4B]/90">{f.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Capabilities */}
      <section
        ref={capabilitiesAnimation.ref as React.RefObject<HTMLElement>}
        className="relative w-full py-16 sm:py-20 overflow-hidden"
        style={{
          background:
            "linear-gradient(180deg, rgba(255, 255, 255, 0.01) 0%, rgba(117, 174, 178, 0.04) 100%)",
        }}
       data-section="catalog">
        <div className="relative max-w-[1248px] mx-auto px-4 sm:px-8">
          <div
            className={`max-w-[1000px] mx-auto text-center mb-12 sm:mb-16 transition-all duration-1000 ${
              capabilitiesAnimation.isVisible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-4"
            }`}
           data-design="section-heading">
            <h2 className="text-2xl sm:text-[32px] font-bold leading-tight lg:leading-[40px] text-foreground mb-4" data-reveal>
              Built-in capabilities across the content lifecycle
            </h2>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {capabilities.map((c, i) => {
              const Icon = c.icon;
              return (
                <div
                  key={i}
                  className="flex items-start gap-5 bg-white rounded-xl p-6 sm:p-8 border border-[#F3F4F6]"
                  style={{ boxShadow: "0px 4px 12px rgba(0, 0, 0, 0.08)" }}
                 data-design="panel">
                  <div
                    className="w-12 h-12 rounded-[15px] flex items-center justify-center flex-shrink-0"
                    style={{ background: "rgba(82, 191, 200, 0.1)" }}
                  >
                    <Icon className="w-6 h-6 text-primary stroke-[1.75]" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-[#4B5563] mb-2">{c.title}</h3>
                    <p className="text-sm sm:text-base leading-[24px] text-[#4B4B4B]/90">
                      {c.description}
                    </p>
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

export default NeevContentSuite;
