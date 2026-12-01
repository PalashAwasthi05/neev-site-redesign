import { RecordStudy } from "@/components/RecordStudies";
import evidencePrint from "@/assets/product-editorial/optical-reader.webp";
import ProductDiagram from "@/components/ProductDiagram";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { UploadIcon, TargetIcon, CheckSquareIcon, CompassIcon, FileTextIcon, CodeIcon } from "lucide-react";
import documentAutomationHero from "@/assets/solution-heroes/document-automation.webp";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { useRef } from "react";
import CallToAction from "@/components/CallToAction";
import SolutionHero from "@/components/SolutionHero";
import { Helmet } from "react-helmet-async";
import SchemaJsonLd from "@/components/SchemaJsonLd";

const capabilities = [
  {
    icon: UploadIcon,
    title: "Automated Ingestion",
    description:
      "Monitor folders, emails, SFTP and batch uploads; auto-capture invoices, statements and attachments.",
  },
  {
    icon: TargetIcon,
    title: "AI Extraction & OCR",
    description:
      "Field, table and free-text extraction using OCR + GenAI for high accuracy and low manual touch.",
  },
  {
    icon: CheckSquareIcon,
    title: "Intelligent Indexing",
    description:
      "Auto-classify and index by metadata, barcode, filename or XML; map to SAP business keys.",
  },
  {
    icon: CompassIcon,
    title: "Workflow & Routing",
    description:
      "Route documents into SAP transactions or custom workflows with human-in-the-loop exceptions.",
  },
  {
    icon: FileTextIcon,
    title: "Document Services",
    description:
      "Mass export, format conversion, bundling, watermarking, OCR layering and mass printing/export.",
  },
  {
    icon: CodeIcon,
    title: "APIs & Integration",
    description:
      "REST APIs, ArchiveLink/SAP hooks, SSO support (Azure AD / OIDC), and JSON document DB for flexible ingestion.",
  },
];

const steps = [
  {
    n: "1",
    title: "Capture",
    description: "Watch folders, email, or bulk upload; auto-ingest files from your sources.",
  },
  {
    n: "2",
    title: "Extract",
    description: "Neev's OCR + AI extract fields, classify, attach business keys.",
  },
  {
    n: "3",
    title: "Route & Act",
    description: "Push documents to downstream apps or workflows, using mass-output tools.",
  },
];

const stats = [
  { value: "80%", label: "Time reduction for automation" },
  { value: "Instant", label: "Document finding" },
  { value: "SOC 2", label: "Certified compliance" },
];

const DocumentAutomation = () => {
  const comparisonAnimation = useScrollAnimation();
  const capabilitiesAnimation = useScrollAnimation();
  const howItWorksAnimation = useScrollAnimation();
  const outcomesAnimation = useScrollAnimation();
  const contactFormRef = useRef<HTMLDivElement>(null);

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>Enterprise Document Automation Solutions</title>
        <meta name="description" content="Automate AI-led document capture, classification, routing, storage, and search across enterprise applications to reduce manual work and speed processing. Talk to us." />
        <meta property="og:title" content="Enterprise Document Automation Solutions" />
        <meta property="og:description" content="Automate AI-led document capture, classification, routing, storage, and search across enterprise applications to reduce manual work and speed processing. Talk to us." />
        <meta property="og:type" content="website" />
      </Helmet>
      <SchemaJsonLd
        type="SoftwareApplication"
        name={"Enterprise Document Automation Solutions"}
        description={"Automate AI-led document capture, classification, routing, storage, and search across enterprise applications to reduce manual work and speed processing."}
        applicationSubCategory={"Enterprise Document Automation"}
        path="/document-automation-solution"
        breadcrumbs={[{ name: "Home", path: "/" }, { name: "Content Suite", path: "/neev-content-suite" }, { name: "Enterprise Document Automation Solutions", path: "/document-automation-solution" }]}
      />
      <Navigation />

      <SolutionHero
        eyebrow="Solutions"
        title="Document Automation"
        subhead="AI turns documents into data and integrates with downstream apps, shipping automation in days, not months."
        imageSrc={documentAutomationHero}
        imageAlt="Document Automation"
      />

      {/* From Manual Coordination to Intelligent Automation */}
      <section
        ref={comparisonAnimation.ref as React.RefObject<HTMLElement>}
        className="w-full bg-background py-16 lg:py-24 px-6 sm:px-8"
       data-section="detail">
        <div className="max-w-[1200px] mx-auto">
          <div
            className={`max-w-[1000px] mx-auto text-center mb-12 lg:mb-16 transition-all duration-1000 ${
              comparisonAnimation.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
           data-design="section-heading">
            <h2 className="text-2xl sm:text-[32px] font-bold leading-tight lg:leading-[40px] text-black mb-4" data-reveal>
              From Manual Coordination to Intelligent Automation
            </h2>
            <p className="text-muted-foreground text-base sm:text-lg leading-relaxed text-center">
              Business documents are stuck in inboxes, folders, and legacy systems; they're slow to find, error-prone, and a constant drag on audits, reporting, and migrations. Neev automates gathering and exporting this data, with AI.
            </p>
          </div>

          <div className="record-comparison">
            <article>
              <RecordStudy kind="manual" />
              <h3>Without Neev</h3>
              <p>Limited data, heavy manual labor, and risk-prone continuous export</p>
              <div className="record-turnaround"><span>Live in</span><strong>Days? Weeks?</strong></div>
            </article>
            <article>
              <RecordStudy kind="automated" />
              <h3>With Neev</h3>
              <p>Clean, searchable data, integrated to your downstream apps</p>
              <div className="record-turnaround"><span>Live in</span><strong>Hours</strong></div>
            </article>
          </div>
        </div>
      </section>

      {/* Core Capabilities */}
      <section
        ref={capabilitiesAnimation.ref as React.RefObject<HTMLElement>}
        className="w-full bg-muted/30 py-16 lg:py-24 px-6 sm:px-8"
       data-section="catalog">
        <div className="max-w-[1200px] mx-auto">
          <div
            className={`max-w-[1000px] mx-auto text-center mb-12 lg:mb-16 transition-all duration-1000 ${
              capabilitiesAnimation.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
           data-design="section-heading">
            <h2 className="text-2xl sm:text-[32px] font-bold leading-tight lg:leading-[40px] text-black mb-4" data-reveal>
              Core Capabilities
            </h2>
            <p className="text-muted-foreground text-base sm:text-lg leading-relaxed text-center">
              Everything you need to move enterprise documents from raw files to structured, searchable, and actionable data.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {capabilities.map(({ icon: Icon, title, description }) => (
              <div
                key={title}
                className="rounded-xl p-6 bg-card border border-border shadow-sm"
               data-design="panel">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">{title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section
        ref={howItWorksAnimation.ref as React.RefObject<HTMLElement>}
        className="w-full bg-background py-16 lg:py-24 px-6 sm:px-8"
       data-section="process">
        <div className="max-w-[1200px] mx-auto">
          <div className="diagram-spread">
            <div
              className={`max-w-[1000px] mx-auto text-center mb-12 lg:mb-16 transition-all duration-1000 ${
                howItWorksAnimation.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
              }`}
             data-design="section-heading">
              <h2 className="text-2xl sm:text-[32px] font-bold leading-tight lg:leading-[40px] text-black mb-4" data-reveal>
                How It Works
              </h2>
              <p className="text-muted-foreground text-base sm:text-lg leading-relaxed !text-center">
                A simple three-step flow from source files to downstream systems.
              </p>
            </div>
            <ProductDiagram kind="capture" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 max-w-[1000px] mx-auto">
            {steps.map(({ n, title, description }) => (
              <div key={n} className="flex flex-col items-center text-center">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                  <span className="text-lg font-semibold text-primary">{n}</span>
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">{title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed max-w-[320px]">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Outcomes */}
      <section
        ref={outcomesAnimation.ref as React.RefObject<HTMLElement>}
        className="w-full bg-muted/30 py-16 lg:py-24 px-6 sm:px-8"
       data-section="outcomes">
        <div className="max-w-[1200px] mx-auto">
          <div
            className={`max-w-[1000px] mx-auto text-center mb-12 lg:mb-16 transition-all duration-1000 ${
              outcomesAnimation.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
           data-design="section-heading">
            <h2 className="text-2xl sm:text-[32px] font-bold leading-tight lg:leading-[40px] text-black mb-4" data-reveal>
              Outcomes
            </h2>
            <p className="text-muted-foreground text-base sm:text-lg leading-relaxed !text-center">
              Join hundreds of enterprise customers who automate with Neev.
            </p>
          </div>

          <div className="record-outcome-stats">
            {stats.map(({ value, label }) => (
              <div key={label}><strong>{value}</strong><span>{label}</span></div>
            ))}
          </div>
          <div className="record-quotation">
            <img src={evidencePrint} alt="" width="960" height="720" loading="lazy" decoding="async" />
            <div>
              <span className="record-evidence-label">Customer Success Story</span>
              <h3>How a F500 unlocked data from millions of documents</h3>
              <blockquote>"We are now able to leverage all of the information that we have locked in our documents and provide amazing new experiences to our customers that they have been asking for years."</blockquote>
            </div>
          </div>
        </div>
      </section>

      <CallToAction ref={contactFormRef} />

      <Footer />
    </div>
  );
};

export default DocumentAutomation;
