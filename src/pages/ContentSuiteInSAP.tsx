import { useDiagramScroll } from "@/hooks/useDiagramScroll";
import { SapInterfaceDrawing, ArchiveSequence } from "@/components/SuiteIllustrations";
import ProductDiagram from "@/components/ProductDiagram";
import ProductTestimonial from "@/components/ProductTestimonial";
import SolutionHero from "@/components/SolutionHero";
import { useState } from "react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import {
  Search,
  Archive,
  RefreshCw,
  CheckCircle,
  Server,
  Key,
  Paperclip,
  Zap,
  Shield,
  FastForward,
  Cloud,
  Settings,
  Code,
  Smartphone
} from "lucide-react";
import { z } from "zod";
import { Helmet } from "react-helmet-async";
import SchemaJsonLd from "@/components/SchemaJsonLd";

const contactSchema = z.object({
  name: z.string().trim().min(1, { message: "Name is required" }).max(100, { message: "Name must be less than 100 characters" }),
  email: z.string().trim().email({ message: "Invalid email address" }).max(255, { message: "Email must be less than 255 characters" }),
  company: z.string().trim().min(1, { message: "Company is required" }).max(100, { message: "Company must be less than 100 characters" }),
  message: z.string().trim().max(1000, { message: "Message must be less than 1000 characters" }).optional(),
});

const ContentSuiteInSAP = () => {
  const costRangeRef = useDiagramScroll<HTMLDivElement>();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    message: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: "" }));
    }
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const result = contactSchema.safeParse(formData);
    if (!result.success) {
      const nextErrors: Record<string, string> = {};
      for (const issue of result.error.issues) {
        const field = String(issue.path[0]);
        nextErrors[field] ??= issue.message;
      }
      setErrors(nextErrors);
      const firstField = event.currentTarget.elements.namedItem(String(result.error.issues[0].path[0]));
      if (firstField instanceof HTMLElement) firstField.focus();
      return;
    }

    setErrors({});
    const { name, email, company, message } = result.data;
    const subject = "Content Suite in SAP inquiry";
    const body = [`Full Name: ${name}`, `Email: ${email}`, `Company: ${company}`, "", message || ""].join("\r\n");
    window.location.href = `mailto:info@neevdata.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <div className="min-h-screen bg-white">
      <Helmet>
        <title>SAP Content Management & Enterprise Archiving Platform</title>
        <meta name="description" content="Archive, store, manage, search, and retrieve SAP data and documents with certified, embedded tools for ArchiveLink, DMS, KPro, ADK, and more. SAP S/4HANA NetWeaver and ArchiveLink certified." />
        <meta property="og:title" content="SAP Content Management & Enterprise Archiving Platform" />
        <meta property="og:description" content="Archive, store, manage, search, and retrieve SAP data and documents with certified, embedded tools for ArchiveLink, DMS, KPro, ADK, and more. SAP S/4HANA NetWeaver and ArchiveLink certified." />
        <meta property="og:type" content="website" />
      </Helmet>
      <SchemaJsonLd
        type="SoftwareApplication"
        name={"Neev Content Suite in SAP"}
        description={"Archive, store, manage, search, and retrieve SAP data and documents with certified, embedded tools for ArchiveLink, DMS, KPro, ADK, and more."}
        applicationSubCategory={"SAP Content Management and Enterprise Archiving"}
        path="/content-suite-in-sap"
        breadcrumbs={[{ name: "Home", path: "/" }, { name: "Content Suite", path: "/neev-content-suite" }, { name: "Neev Content Suite in SAP", path: "/content-suite-in-sap" }]}
        sameAs={["https://www.sap.com/products/technology-platform/partners/neev-data-corp-content-suite.html", "https://www.softwareadvice.com/cms/neev-data-profile/"]}
      />
      <Navigation />

      {/* Hero Section */}
      <SolutionHero eyebrow="Content Suite in SAP" title="Archive Smarter" continuation="Inside SAP" subhead="As an SAP Partner, Neev offers embedded archiving and lightning-fast search, without ever leaving SAP." />

      {/* Hook Section - Why Enterprises Choose */}
      <section
        className="relative w-full py-20 overflow-hidden"
        style={{
          background: 'linear-gradient(227.93deg, rgba(82, 191, 200, 0.01) -154.62%, rgba(244, 254, 255, 0.2) 73.72%), rgba(255, 255, 255, 0.2)'
        }}
       data-section="intro">
        {/* Decorative Blurs */}
        <div
          className="absolute w-[560px] h-[560px] -left-40 top-[-116px]"
          style={{
            background: 'radial-gradient(50% 50% at 50% 50%, rgba(82, 191, 200, 0.5) 0%, rgba(82, 191, 200, 0) 100%)',
            filter: 'blur(99.5px)'
          }}
        />
        <div
          className="absolute w-[600px] h-[600px] right-[440px] -top-[560px]"
          style={{
            background: 'rgba(45, 212, 191, 0.05)',
            filter: 'blur(50px)'
          }}
        />

        <div className="relative max-w-[1164px] mx-auto px-4 sm:px-8">
          {/* Heading */}
          <div className="max-w-[1000px] mx-auto text-center mb-12 lg:mb-16" data-design="section-heading">
            <h2 className="text-2xl sm:text-[32px] font-bold leading-tight lg:leading-[40px] text-black mb-4" data-reveal>
              Why Enterprises Choose<br />
              <span className="text-primary">Content Suite in SAP</span>
            </h2>
            <p className="text-base lg:text-lg leading-relaxed lg:leading-[28px] text-black/70">
              An AI-Ready toolkit with security, intelligence, and performance at its core, integrated with SAP.
            </p>
          </div>

          <div className="suite-sap-pair">
            <article className="suite-sap-interface">
              <SapInterfaceDrawing />
              <div>
                <h3>SAP-Certified Add-On</h3>
                <p>Seamless installation and upgrades within your SAP systems using ArchiveLink, CMIS &amp; UI5 plug-ins, delivered via transport/SAR.</p>
              </div>
            </article>
            <article className="suite-sap-return">
              <div ref={costRangeRef} data-diagram-scroll className="suite-cost-range" aria-hidden="true">
                <span>40–60%</span>
                <div className="suite-cost-scale">
                  {Array.from({ length: 30 }, (_, i) => <i key={i} data-draw="mark" data-step={Math.floor(i / 6)} className={i >= 12 && i < 18 ? "in-range" : undefined} />)}
                </div>
              </div>
              <div>
                <h3>Rapid ROI</h3>
                <p>Go live in hours, not weeks, no matter how large your data. Witness your TCO fall by 40-60% within the first quarter alone.</p>
              </div>
            </article>
          </div>

          {/* Bottom Five Cards */}
          <div className="suite-sap-benefits grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6">
            {/* Full ArchiveLink Coverage */}
            <div className="bg-white border border-gray-100 shadow-sm rounded-xl p-4 flex flex-col items-center text-center" data-design="panel">
              <div className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center mb-3">
                <Archive className="w-[18px] h-[18px] text-primary" strokeWidth={2} />
              </div>
              <h4 className="text-base font-semibold text-gray-600 mb-2 leading-[19px]">
                Full ArchiveLink Coverage
              </h4>
              <p className="text-xs leading-[15px] text-gray-700/90">
                Inbound/outbound, DMS, KPro, printlists, ADK, DART, through one interface
              </p>
            </div>

            {/* Serverless, Cloud-Ready */}
            <div className="bg-white border border-gray-100 shadow-sm rounded-xl p-4 flex flex-col items-center text-center" data-design="panel">
              <div className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center mb-3">
                <Cloud className="w-[18px] h-[18px] text-primary" strokeWidth={2} />
              </div>
              <h4 className="text-base font-semibold text-gray-600 mb-2 leading-[19px]">
                Serverless, Cloud-Ready
              </h4>
              <p className="text-xs leading-[15px] text-gray-700/90">
                KPro-based storage to S3, Azure BLOB, GCP, Oracle, BTP. No more middleware servers, just your object store.
              </p>
            </div>

            {/* Life-Cycle Enhancement */}
            <div className="bg-white border border-gray-100 shadow-sm rounded-xl p-4 flex flex-col items-center text-center" data-design="panel">
              <div className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center mb-3">
                <Settings className="w-[18px] h-[18px] text-primary" strokeWidth={2} />
              </div>
              <h4 className="text-base font-semibold text-gray-600 mb-2 leading-[19px]">
                Life-Cycle Enhancement
              </h4>
              <p className="text-xs leading-[15px] text-gray-700/90">
                At-rest encryption, caching, compression, and SSL gateways, simply configurable.
              </p>
            </div>

            {/* API-Ready */}
            <div className="bg-white border border-gray-100 shadow-sm rounded-xl p-4 flex flex-col items-center text-center" data-design="panel">
              <div className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center mb-3">
                <Code className="w-[18px] h-[18px] text-primary" strokeWidth={2} />
              </div>
              <h4 className="text-base font-semibold text-gray-600 mb-2 leading-[19px]">
                API-Ready
              </h4>
              <p className="text-xs leading-[15px] text-gray-700/90">
                RESTful hooks for to downstream applications & workflows. Build custom dashboards with low-code UIs in hours, not months
              </p>
            </div>

            {/* GUI & Fiori Ready */}
            <div className="bg-white border border-gray-100 shadow-sm rounded-xl p-4 flex flex-col items-center text-center" data-design="panel">
              <div className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center mb-3">
                <Smartphone className="w-[18px] h-[18px] text-primary" strokeWidth={2} />
              </div>
              <h4 className="text-base font-semibold text-gray-600 mb-2 leading-[19px]">
                GUI & Fiori Ready
              </h4>
              <p className="text-xs leading-[15px] text-gray-700/90">
                Deploy seamlessly in SAPGUI or as a Fiori/BTP extension. No extra learning curve; same screens, same buttons.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section - Core Modules */}
      <section
        className="relative w-full py-20 overflow-hidden"
        style={{
          background: 'linear-gradient(180deg, rgba(255, 255, 255, 0.01) 0%, rgba(117, 174, 178, 0.01) 99.99%, rgba(117, 174, 178, 0.01) 100%)'
        }}
       data-section="catalog">
        {/* Decorative Blurs */}
        <div
          className="absolute w-[500px] h-[500px] right-[-67px] top-[40px]"
          style={{
            background: 'rgba(82, 191, 200, 0.1)',
            filter: 'blur(50px)'
          }}
        />
        <div
          className="absolute w-[600px] h-[600px] left-[90px] top-[393px]"
          style={{
            background: 'rgba(82, 191, 200, 0.1)',
            filter: 'blur(50px)'
          }}
        />
        <div
          className="absolute w-[560px] h-[560px] -left-40 -top-[328px]"
          style={{
            background: 'radial-gradient(50% 50% at 50% 50%, rgba(82, 191, 200, 0.5) 0%, rgba(82, 191, 200, 0) 100%)',
            filter: 'blur(99.5px)'
          }}
        />
        <div
          className="absolute w-[600px] h-[600px] right-[123px] top-[1045px]"
          style={{
            background: 'rgba(82, 191, 200, 0.1)',
            filter: 'blur(50px)'
          }}
        />

        <div className="relative max-w-[1150px] mx-auto px-4 sm:px-8">
          {/* Badge and Heading */}
          <div className="diagram-spread">
            <div className="flex flex-col items-center mb-16" data-design="section-heading">
              <div className="flex items-center gap-2 px-6 py-2 bg-primary/10 rounded-full mb-6">
                <Zap className="w-5 h-5 text-primary" strokeWidth={2} />
                <span className="text-sm text-primary">Cloud-Native Microservices</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold leading-tight lg:leading-[44px] text-[#0E0E0E]" data-reveal>
                Core Modules
              </h2>
            </div>
            <ProductDiagram kind="sap" />
          </div>

          {/* Modules List */}
          <div className="sap-module-list space-y-8">
            {/* Advanced SAP Search */}
            <div className="flex flex-col sm:flex-row items-start gap-4 sm:gap-8">
              <div className="flex-shrink-0 w-[75px] h-[75px] rounded-[15px] bg-primary/10 flex items-center justify-center">
                <Search className="w-9 h-9 text-primary" strokeWidth={3} />
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-semibold text-[#0E0E0E] mb-2">
                  Advanced SAP Search
                </h3>
                <p className="text-base leading-[19px] text-gray-700/90">
                  Quickly find live and archived SAP process data and documents via custom reports, filters and background jobs. Mass-extract and convert to any format on demand.
                </p>
              </div>
            </div>

            {/* Serverless SAP Archive */}
            <div className="flex flex-col sm:flex-row items-start gap-4 sm:gap-8">
              <div className="flex-shrink-0 w-[75px] h-[75px] rounded-[15px] bg-primary/10 flex items-center justify-center">
                <Archive className="w-9 h-9 text-primary" strokeWidth={3} />
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-semibold text-[#0E0E0E] mb-2">
                  Serverless SAP Archive
                </h3>
                <p className="text-base leading-[19px] text-gray-700/90">
                  SAP-certified, cloud-agnostic ArchiveLink interface supporting DMS/KPro/HTTP. Lean, fast to deploy, huge cost savings on S3, Azure BLOB, GCP, Oracle, SAP BTP.
                </p>
              </div>
            </div>

            {/* Automated Archiving */}
            <div className="suite-feature-archive">
              <div className="flex-1">
                <h3 className="text-xl font-semibold text-[#0E0E0E] mb-2">
                  Automated Archiving
                </h3>
                <p className="text-base leading-[19px] text-gray-700/90">
                  Orchestrate end-to-end archiving with scheduling, write/store/delete/indexing/post-processing steps, reusable variants, and catch-up archiving for backlogs — plus DB KPI monitoring and insights for smarter archive strategies.
                </p>
              </div>
              <ArchiveSequence />
            </div>

            {/* Compliance & Retention */}
            <div className="flex flex-col sm:flex-row items-start gap-4 sm:gap-8">
              <div className="flex-shrink-0 w-[75px] h-[75px] rounded-[15px] bg-primary/10 flex items-center justify-center">
                <CheckCircle className="w-9 h-9 text-primary" strokeWidth={3} />
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-semibold text-[#0E0E0E] mb-2">
                  Compliance & Retention
                </h3>
                <p className="text-base leading-[19px] text-gray-700/90">
                  Define and enforce GDPR, legal-hold and retention rules in ECC & S/4 with or without SAP ILM. Low-footprint engine with flexible rule customization.
                </p>
              </div>
            </div>

            {/* Migration Tools */}
            <div className="flex flex-col sm:flex-row items-start gap-4 sm:gap-8">
              <div className="flex-shrink-0 w-[75px] h-[75px] rounded-[15px] bg-primary/10 flex items-center justify-center">
                <Server className="w-9 h-9 text-primary" strokeWidth={3} />
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-semibold text-[#0E0E0E] mb-2">
                  Migration Tools
                </h3>
                <p className="text-base leading-[19px] text-gray-700/90">
                  Move archives between SAP-certified stores—cut costs without disrupting user access or compliance.
                </p>
              </div>
            </div>

            {/* Configurable Access */}
            <div className="flex flex-col sm:flex-row items-start gap-4 sm:gap-8">
              <div className="flex-shrink-0 w-[75px] h-[75px] rounded-[15px] bg-primary/10 flex items-center justify-center">
                <Key className="w-9 h-9 text-primary" strokeWidth={3} />
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-semibold text-[#0E0E0E] mb-2">
                  Configurable Access
                </h3>
                <p className="text-base leading-[19px] text-gray-700/90">
                  Transparent, role-based access in SAPGUI and Fiori. Approve aggressive residence times and maximize ROI.
                </p>
              </div>
            </div>

            {/* Audit & Extraction */}
            <div className="flex flex-col sm:flex-row items-start gap-4 sm:gap-8">
              <div className="flex-shrink-0 w-[75px] h-[75px] rounded-[15px] bg-primary/10 flex items-center justify-center">
                <Paperclip className="w-9 h-9 text-primary" strokeWidth={3} />
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-semibold text-[#0E0E0E] mb-2">
                  Audit & Extraction
                </h3>
                <p className="text-base leading-[19px] text-gray-700/90">
                  Table-based extraction cockpit for DB and archive files. Flexible exports for forensic and audit scenarios.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Success Stories Section */}
      <ProductTestimonial quote={"\"Neev halved and enabled migration of over 24 TB of our data to S/4HANA over a weekend, with no downtime. With no more data overlap, we save millions yearly.\""} attribution={"-Leading Global Beverage Brand"} result="65% Faster operations" supportingResult="50% Smaller archive" />

      {/* Call to Action Section */}
      <section className="relative w-full py-20 overflow-hidden bg-white" data-section="closing">
        {/* Decorative Blur */}
        <div
          className="absolute w-[452px] h-[452px] -left-[43px] top-[190px]"
          style={{
            background: 'rgba(82, 191, 200, 0.1)',
            filter: 'blur(24px)'
          }}
        />

        <div className="relative max-w-[1120px] mx-auto px-8">
          {/* Container */}
          <div
            className="relative rounded-[24px] p-12 flex items-center justify-between gap-12"
            style={{
              background: 'rgba(255, 255, 255, 0.6)',
              border: '1px solid #FFFFFF',
              boxShadow: '0px 4px 10px rgba(75, 75, 75, 0.1), inset 0px 4px 4px rgba(75, 75, 75, 0.1)',
              backdropFilter: 'blur(24px)'
            }}
          >
            {/* Left Side - Text Content */}
            <div className="flex-1 text-center" data-design="section-heading">
              <h2 className="text-3xl sm:text-4xl font-bold leading-tight lg:leading-[44px] text-[#0E0E0E] mb-6" data-reveal>
                Ready to transform<br />your data life cycle?
              </h2>
              <p className="text-base leading-[19px] text-black/60 max-w-[310px] mx-auto">
                Join the hundreds of companies unlocking the full potential of their data with Neev.
              </p>
            </div>

            {/* Right Side - Contact Form */}
            <div
              className="w-[512px] rounded-2xl p-8"
              style={{
                background: 'rgba(255, 255, 255, 0.5)',
                border: '1px solid rgba(255, 255, 255, 0.6)',
                boxShadow: '0px 4px 10px rgba(0, 0, 0, 0.05)',
                backdropFilter: 'blur(4px)'
              }}
            >
              <h3 className="text-xl font-semibold text-[#0E0E0E] text-center mb-6">
                Contact Us
              </h3>

              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                {/* Name */}
                <div>
                  <label htmlFor="sap-contact-name" className="block text-sm font-medium text-black/70 mb-1">
                    Full Name
                  </label>
                  <input
                    type="text"
                    id="sap-contact-name"
                    name="name"
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? "sap-contact-name-error" : undefined}
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Your name"
                    className="w-full h-10 px-4 rounded-lg text-sm font-medium text-black/40 placeholder:text-black/40"
                    style={{
                      background: 'rgba(255, 255, 255, 0.7)',
                      border: '1px solid rgba(82, 191, 200, 0.2)'
                    }}
                  />
                  {errors.name && (
                    <p id="sap-contact-name-error" className="text-xs text-red-500 mt-1">{errors.name}</p>
                  )}
                </div>

                {/* Email */}
                <div>
                  <label htmlFor="sap-contact-email" className="block text-sm font-medium text-black/70 mb-1">
                    Email
                  </label>
                  <input
                    type="email"
                    id="sap-contact-email"
                    name="email"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? "sap-contact-email-error" : undefined}
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="Your email"
                    className="w-full h-10 px-4 rounded-lg text-sm font-medium text-black/40 placeholder:text-black/40"
                    style={{
                      background: 'rgba(255, 255, 255, 0.7)',
                      border: '1px solid rgba(82, 191, 200, 0.2)'
                    }}
                  />
                  {errors.email && (
                    <p id="sap-contact-email-error" className="text-xs text-red-500 mt-1">{errors.email}</p>
                  )}
                </div>

                {/* Company */}
                <div>
                  <label htmlFor="sap-contact-company" className="block text-sm font-medium text-black/70 mb-1">
                    Company
                  </label>
                  <input
                    type="text"
                    id="sap-contact-company"
                    name="company"
                    aria-invalid={Boolean(errors.company)}
                    aria-describedby={errors.company ? "sap-contact-company-error" : undefined}
                    value={formData.company}
                    onChange={handleInputChange}
                    placeholder="Your company"
                    className="w-full h-10 px-4 rounded-lg text-sm font-medium text-black/40 placeholder:text-black/40"
                    style={{
                      background: 'rgba(255, 255, 255, 0.7)',
                      border: '1px solid rgba(82, 191, 200, 0.2)'
                    }}
                  />
                  {errors.company && (
                    <p id="sap-contact-company-error" className="text-xs text-red-500 mt-1">{errors.company}</p>
                  )}
                </div>

                {/* Message */}
                <div>
                  <label htmlFor="sap-contact-message" className="block text-sm font-medium text-black/70 mb-1">
                    Message (Optional)
                  </label>
                  <input
                    type="text"
                    id="sap-contact-message"
                    name="message"
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? "sap-contact-message-error" : undefined}
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder="How can we help?"
                    className="w-full h-10 px-4 rounded-lg text-sm font-medium text-black/40 placeholder:text-black/40"
                    style={{
                      background: 'rgba(255, 255, 255, 0.7)',
                      border: '1px solid rgba(82, 191, 200, 0.2)'
                    }}
                  />
                  {errors.message && (
                    <p id="sap-contact-message-error" className="text-xs text-red-500 mt-1">{errors.message}</p>
                  )}
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className="w-full h-9 bg-cta text-cta-foreground text-sm font-medium rounded-lg transition-opacity hover:opacity-90 disabled:opacity-50"
                >
                  Open email draft
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default ContentSuiteInSAP;
