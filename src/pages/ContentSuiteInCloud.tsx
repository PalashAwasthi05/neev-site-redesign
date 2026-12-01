import cloudObjects from "@/assets/product-editorial/storage-partition.webp";
import { CloudDocumentDrawing } from "@/components/SuiteIllustrations";
import ProductDiagram from "@/components/ProductDiagram";
import ProductTestimonial from "@/components/ProductTestimonial";
import ProductVisual from "@/components/ProductVisual";
import SolutionHero from "@/components/SolutionHero";
import { useState } from "react";
import { Zap, CloudLightning, DollarSign, Gauge, Shield, Expand, Award, Globe, Lock, Eye, Code, ArrowRight, UploadCloud, BarChart, KeyRound, Users, Search, Archive, FileCog } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { z } from "zod";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { useWordAnimation, AnimatedWords } from "@/hooks/useWordAnimation";
import { useRef } from "react";
import CallToAction from "@/components/CallToAction";
import { Helmet } from "react-helmet-async";
import SchemaJsonLd from "@/components/SchemaJsonLd";

const contactSchema = z.object({
  name: z.string().trim().min(1, { message: "Name is required" }).max(100, { message: "Name must be less than 100 characters" }),
  email: z.string().trim().email({ message: "Invalid email address" }).max(255, { message: "Email must be less than 255 characters" }),
  company: z.string().trim().min(1, { message: "Company is required" }).max(100, { message: "Company must be less than 100 characters" }),
  message: z.string().trim().max(1000, { message: "Message must be less than 1000 characters" }).optional(),
});

const ContentSuiteInCloud = () => {
  //const { toast } = useToast();
  const heroAnimation = useScrollAnimation();
  const { ref: heroTitleRef, isVisible: heroTitleVisible } = useWordAnimation();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    message: "",
  });
  // const [errors, setErrors] = useState<Record<string, string>>({});
  // const [isSubmitting, setIsSubmitting] = useState(false);
  const contactFormRef = useRef(null);
  const scrollToContact = () => {
    contactFormRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  // const handleSubmit = async (e: React.FormEvent) => {
  //   e.preventDefault();
  //   setErrors({});
  //   setIsSubmitting(true);

  //   try {
  //     const validatedData = contactSchema.parse(formData);

  //     // Here you would typically send the data to your backend
  //     // For now, we'll just show a success message
  //     console.log("Form submitted:", validatedData);

  //     toast({
  //       title: "Message sent!",
  //       description: "We'll get back to you soon.",
  //     });

  //     // Reset form
  //     setFormData({ name: "", email: "", company: "", message: "" });
  //   } catch (error) {
  //     if (error instanceof z.ZodError) {
  //       const fieldErrors: Record<string, string> = {};
  //       error.errors.forEach((err) => {
  //         if (err.path[0]) {
  //           fieldErrors[err.path[0].toString()] = err.message;
  //         }
  //       });
  //       setErrors(fieldErrors);
  //     }
  //   } finally {
  //     setIsSubmitting(false);
  //   }
  // };

  // const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
  //   const { name, value } = e.target;
  //   setFormData(prev => ({ ...prev, [name]: value }));
  //   // Clear error for this field when user starts typing
  //   if (errors[name]) {
  //     setErrors(prev => ({ ...prev, [name]: "" }));
  //   }
  // };

  const enterpriseFeatures = [
    {
      icon: CloudLightning,
      title: "Cloud native infrastructure",
      description: "Native integration with your Cloud platform, with an API-first approach; No convoluted adapters.",
    },
    {
      icon: DollarSign,
      title: "Lower your bills",
      description: "Reduce your data volume and only pay for what you store, with rapid access to archived data.",
    },
    {
      icon: Gauge,
      title: "Lightning-fast performance",
      description: "Sub-second response times with an event-based architecture. Never wait for your documents again.",
    },
    {
      icon: Shield,
      title: "Keep your data secure",
      description: "Industry-leading, ISO27001 and SOC 2 compliant security with continuous threat monitoring and government-grade encryption.",
    },
    {
      icon: Expand,
      title: "Grow with confidence",
      description: "Seamlessly integrate scalable JSON-based data store with any data source, simplified by tenant segregation.",
    },
  ];

  const securityFeatures = [
    {
      icon: Award,
      title: "SOC 2 Compliant",
      description: "Certified systems, designed to keep sensitive enterprise data safe",
    },
    {
      icon: Globe,
      title: "Azure Hosted",
      description: "Leveraging Microsoft's robust global security infrastructure",
    },
    {
      icon: Lock,
      title: "ISO 27001 Certified",
      description: "Commitment to information security management excellence",
    },
    {
      icon: Eye,
      title: "24/7 Monitoring",
      description: "Continuous security monitoring and rapid incident response",
    },
    {
      icon: KeyRound,
      title: "SSO via OpenID Connect",
      description: "Single sign-on through OIDC for seamless enterprise identity integration",
    },
    {
      icon: Users,
      title: "Role-Based Access Control",
      description: "Granular RBAC to enforce least-privilege access across users, teams, and APIs",
    },
  ];

  const integrations = [
    "Salesforce", "Microsoft Office", "SAP", "Oracle", "Workday", "JIRA",
    "Hitachi", "AWS S3", "Azure Blob", "GCP/OCI Object Store", "Netapp", "MinIO"
  ];

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>Cloud Content Management & Enterprise Archive Platform</title>
        <meta name="description" content="Store, manage, search, and export enterprise data & documents with a secure, API-first cloud-native platform for SAP & non-SAP applications. SAP BTP, S/4HANA Cloud RISE & GROW, SOC 2 Type 2 Certified." />
        <meta property="og:title" content="Cloud Content Management & Enterprise Archive Platform" />
        <meta property="og:description" content="Store, manage, search, and export enterprise data & documents with a secure, API-first cloud-native platform for SAP & non-SAP applications. SAP BTP, S/4HANA Cloud RISE & GROW, SOC 2 Type 2 Certified." />
        <meta property="og:type" content="website" />
      </Helmet>
      <SchemaJsonLd
        type="SoftwareApplication"
        name={"Neev Content Suite in Cloud"}
        description={"Store, manage, search, and export enterprise data and documents with a secure, API-first cloud-native platform for SAP (CMIS) and non-SAP applications."}
        applicationSubCategory={"Cloud Content Management and Enterprise Archiving"}
        path="/content-suite-in-cloud"
        breadcrumbs={[{ name: "Home", path: "/" }, { name: "Content Suite", path: "/neev-content-suite" }, { name: "Neev Content Suite in Cloud", path: "/content-suite-in-cloud" }]}
      />
      <Navigation />

      {/* Hero Section */}
      <SolutionHero eyebrow="Content Suite in Cloud" title="Every File. One Home." continuation="Zero Wait." subhead="Archive, search, and act, right from your Cloud solution, powered by AI." onCtaClick={scrollToContact} />

      {/* Why Enterprises Choose Section */}
      <section className="suite-cloud-opening relative w-full bg-gradient-soft py-24 overflow-hidden" data-section="intro">
        {/* Glow Effects */}
        <div className="absolute w-[560px] h-[560px] -left-[160px] top-0 rounded-full blur-[99.5px] pointer-events-none"
          style={{ background: 'radial-gradient(50% 50% at 50% 50%, rgba(82, 191, 200, 0.5) 0%, rgba(82, 191, 200, 0) 100%)' }} />
        <div className="absolute w-[600px] h-[600px] left-[1000px] top-[100px] rounded-full blur-[50px] pointer-events-none"
          style={{ background: 'rgba(45, 212, 191, 0.05)' }} />

        <div className="relative max-w-[1440px] mx-auto px-4 lg:px-[138px]">
          {/* Heading */}
          <div className="max-w-[1000px] mx-auto mb-[54px] text-center" data-design="section-heading">
            <h2 className="text-[32px] font-bold leading-[40px] text-black mb-[10px] text-center" data-reveal>
              Why Enterprises Choose Content Suite in Cloud
            </h2>
            <p className="text-lg leading-[28px] text-foreground/70 text-center">
              An AI-Ready toolkit with security, intelligence, and performance at its core.
            </p>
          </div>

          <div className="suite-cloud-benefits">
            <article className="suite-cloud-infrastructure">
              <img width="1440" height="960" src={cloudObjects} alt="" loading="lazy" decoding="async" />
              <div>
                <h3>{enterpriseFeatures[0].title}</h3>
                <p>{enterpriseFeatures[0].description}</p>
              </div>
            </article>
            <div className="suite-cloud-benefit-list">
              {enterpriseFeatures.slice(1).map(({ icon: Icon, title, description }) => (
                <article key={title}>
                  <Icon size={23} strokeWidth={1.45} aria-hidden="true" />
                  <div><h3>{title}</h3><p>{description}</p></div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section data-section="catalog" className="suite-cloud-services" aria-labelledby="cloud-services-title">
        <div>
          <header className="suite-services-heading">
            <p>Cloud-Native Microservices</p>
            <h2 id="cloud-services-title" data-reveal>Content Suite in Cloud Components</h2>
          </header>
          <div className="suite-service-grid">
            <article className="suite-service">
              <CloudDocumentDrawing kind="search" />
              <div className="flex-1">
                <h3 className="text-[28px] font-bold leading-[36px] text-foreground mb-6">Content Search</h3>
                <div className="space-y-8">
                  <div>
                    <h4 className="text-lg font-semibold leading-6 text-[#4B4B4B]/90 mb-3">Powerful Search Tools</h4>
                    <p className="text-base leading-relaxed text-[#4B4B4B]/70">
                      Locate archived & live business data and documents through both classic and AI based query options.
                    </p>
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold leading-6 text-[#4B4B4B]/90 mb-3">Simple Extraction</h4>
                    <p className="text-base leading-relaxed text-[#4B4B4B]/70">
                      Discovered data & documents can be mass extracted and simply converted to any format.
                    </p>
                  </div>
                </div>
              </div>
            </article>
            <article className="suite-service">
              <CloudDocumentDrawing kind="loader" />
              <div className="flex-1">
                <h3 className="text-[28px] font-bold leading-[36px] text-foreground mb-6">Content Loader</h3>
                <div className="space-y-8">
                  <div>
                    <h4 className="text-lg font-semibold leading-6 text-[#4B4B4B]/90 mb-3">Mass Document Handling</h4>
                    <p className="text-base leading-relaxed text-[#4B4B4B]/70">
                      Content Loader microservice for mass application data indexing, scheduled or sync API-based.
                    </p>
                  </div>
                </div>
              </div>
            </article>
            <article className="suite-service">
              <CloudDocumentDrawing kind="archive" />
              <div className="flex-1">
                <h3 className="text-[28px] font-bold leading-[36px] text-foreground mb-6">Lightweight Content Archive</h3>
                <div className="space-y-8">
                  <div>
                    <h4 className="text-lg font-semibold leading-6 text-[#4B4B4B]/90 mb-3">Compliant Archive Storage</h4>
                    <p className="text-base leading-relaxed text-[#4B4B4B]/70">
                      Compliant, lean, scalable and secure archive storage, accessible through modern REST APIs. Seamlessly integrate with leading cloud object stores and other Neev products.
                    </p>
                  </div>
                </div>
              </div>
            </article>
            <article className="suite-service">
              <CloudDocumentDrawing kind="workflow" />
              <div className="flex-1">
                <h3 className="text-[28px] font-bold leading-[36px] text-foreground mb-6">Document Automation</h3>
                <div className="space-y-8">
                  <div>
                    <h4 className="text-lg font-semibold leading-6 text-[#4B4B4B]/90 mb-3">AI-Powered Documents</h4>
                    <p className="text-base leading-relaxed text-[#4B4B4B]/70">
                      Automatically import, classify, and index documents with AI-powered OCR, barcodes, and GenAI based metadata extraction. Monitor folders and emails in real time, then sync and export data to your downstream applications, and a desktop app for manual tweaks.
                    </p>
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold leading-6 text-[#4B4B4B]/90 mb-3">Advanced Document Services</h4>
                    <p className="text-base leading-relaxed text-[#4B4B4B]/70">
                      Leverage our APIs for format conversion, bundling, watermarking, and OCR layering. Easily import or export documents in bulk to downstream applications.
                    </p>
                  </div>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section data-section="detail" className="suite-cloud-security" aria-labelledby="cloud-security-title">
        <div className="suite-security-spread">
          <header>
            <h2 id="cloud-security-title" data-reveal>Enterprise-Grade Security &amp; Trust</h2>
            <p>Built on Microsoft Azure with comprehensive compliance, continuous monitoring, and enterprise-grade security</p>
          </header>
          <div className="suite-proof">
            <div className="suite-proof-marks"><span>ISO 27001</span><span>SOC 2</span></div>
            <div className="suite-proof-object"><ProductVisual kind="governance" /></div>
            <h3>Trusted by 250+</h3>
            <p>Global Enterprises</p>
          </div>
          <div className="suite-security-list">
            {securityFeatures.map(({ icon: Icon, title, description }) => (
              <article key={title}>
                <Icon size={22} strokeWidth={1.45} aria-hidden="true" />
                <div><h3>{title}</h3><p>{description}</p></div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Digital Ecosystem Section */}
      <section className="relative w-full min-h-[900px] bg-gradient-soft py-24 overflow-hidden" data-section="detail">
        {/* Glow Effects */}
        <div className="absolute w-[560px] h-[560px] -left-[185px] bottom-0 rounded-full blur-[99.5px] pointer-events-none"
          style={{ background: 'radial-gradient(50% 50% at 50% 50%, rgba(82, 191, 200, 0.5) 0%, rgba(82, 191, 200, 0) 100%)' }} />
        <div className="absolute w-[600px] h-[600px] left-[1000px] top-[100px] rounded-full blur-[50px] pointer-events-none"
          style={{ background: 'rgba(45, 212, 191, 0.05)' }} />

        <div className="relative max-w-[1440px] mx-auto px-4 lg:px-[138px]">
          {/* Heading */}
          <div className="diagram-spread">
            <div className="max-w-[1000px] mx-auto mb-[54px] text-center" data-design="section-heading">
              <h2 className="text-[36px] font-bold leading-[44px] text-foreground mb-[10px]" data-reveal>
                Connect with Your Digital Ecosystem
              </h2>
              <p className="text-[16px] leading-[19px] text-foreground/70">
                Native integration with the enterprise tools your teams rely on every day
              </p>
            </div>
            <ProductDiagram kind="cloud" />
          </div>

          {/* Integration Badges */}
          <div className="flex flex-wrap justify-center gap-3 mb-[65px]">
            {integrations.map((integration, index) => (
              <div
                key={index}
                className="px-4 h-10 flex items-center bg-black/5 border border-black/10 rounded-xl shadow-soft"
              >
                <span className="text-[16px] leading-[19px] text-black text-center">{integration}</span>
              </div>
            ))}
          </div>

          {/* API and Workflows Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-[1162px]">
            {/* Developer-First API */}
            <div className="bg-black/[0.01] border border-black/10 rounded-2xl shadow-soft p-12"
              style={{ boxShadow: '0px 1px 3px rgba(0, 0, 0, 0.05)' }} data-design="panel">
              <div className="w-16 h-16 rounded-2xl flex items-center justify-center mb-8"
                style={{ background: 'rgba(82, 191, 200, 0.1)' }}>
                <Code className="w-9 h-9 text-primary" strokeWidth={4} />
              </div>
              <h3 className="text-[28px] font-semibold leading-[34px] text-gray-600 mb-6">
                Developer-First API
              </h3>
              <p className="text-[22px] leading-[27px] text-gray-700/90 mb-12">
                RESTful APIs with comprehensive documentation, SDKs, and sandbox environment for rapid integration and testing
              </p>
            </div>

            {/* Custom Workflows */}
            <div className="rounded-2xl shadow-soft p-12 border border-black/10"
              style={{
                background: 'linear-gradient(90deg, rgba(154, 184, 186, 0.8) 0%, rgba(82, 191, 200, 0.8) 83.2%)',
                boxShadow: '0px 1px 3px rgba(0, 0, 0, 0.05)'
              }} data-design="panel">
              <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mb-8">
                <UploadCloud className="w-9 h-9 text-white" strokeWidth={3} />
              </div>
              <h3 className="text-[28px] font-semibold leading-[34px] text-white mb-6">
                Custom Workflows
              </h3>
              <p className="text-[22px] leading-[27px] text-white/90 mb-12">
                Enable sophisticated automation with our tools and enable custom AI actions across your stack
              </p>
            </div>
          </div>

          {/* Platform CTA */}
          <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-3 text-center">
            <span className="text-[16px] leading-[19px] text-foreground/70">
              Explore the platform live:
            </span>
            <a
              href="https://staging.neevdata.cloud/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-primary hover:opacity-80 transition-opacity font-medium"
            >
              <span className="text-[16px] leading-[19px]">staging.neevdata.cloud</span>
              <ArrowRight className="w-4 h-4" strokeWidth={2} />
            </a>
          </div>
        </div>
      </section>

      {/* Success Stories Section */}
      <ProductTestimonial quote={"\"We now find critical documents in seconds instead of hours.\""} attribution={"-Global Life Sciences Company's LOB Lead"} result="85% Faster search" supportingResult="50% Smaller archive" />

      {/* Call To Action Section */}
      <CallToAction ref={contactFormRef} />

      <Footer />
    </div>
  );
};

export default ContentSuiteInCloud;