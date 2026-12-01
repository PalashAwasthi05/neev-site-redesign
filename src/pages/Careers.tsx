import { CareerDiagram } from "@/components/EditorialDiagrams";
import officeInterior from "@/assets/office-interior.webp";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { MapPin, Briefcase, Linkedin, Mail } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { Helmet } from "react-helmet-async";

type Job = {
  id: string;
  title: string;
  team: string;
  location: string;
  type: string;
  summary: string;
  responsibilities: string[];
  requirements: string[];
  niceToHave?: string[];
};

const jobs: Job[] = [
  {
    id: "fde-archiving-ai",
    title: "Forward Deployed Engineer – Archiving & AI Automation",
    team: "Engineering & Delivery",
    location: "Hybrid (Philadelphia area preferred)",
    type: "Full-time",
    summary:
      "Bridge customer implementations, automation engineering, and product development. Lead SAP data archiving and legacy decommissioning projects while shaping Neev's cloud-native platform with real-world insights.",
    responsibilities: [
      "Lead or support SAP data archiving and system decommissioning implementations across ECC, S/4HANA, and non-SAP ERP environments.",
      "Perform data volume analysis, archiving object design, and implementation planning across FI, CO, MM, SD, HR, and more.",
      "Configure SAP archiving frameworks including ArchiveLink, ILM, and Neev document repository integrations.",
      "Develop automation tools and scripts (Python, ABAP, or similar) to streamline archiving analysis, extraction, validation, and delivery tasks.",
      "Provide customer-driven feedback to product engineering to influence the Content Suite roadmap.",
      "Assist in developing AI-driven capabilities for document management, search, and data lifecycle management.",
      "Support pre-sales engagements with technical expertise during architecture discussions, pilots, and PoCs.",
    ],
    requirements: [
      "Extensive experience with SAP data archiving, ILM, or SAP data lifecycle management solutions.",
      "Strong understanding of SAP ECC or S/4HANA architecture and data structures (Finance, Logistics, HR).",
      "Experience with SAP archiving objects, ArchiveLink, and external content repositories.",
      "Proficiency with Python or similar scripting for automation, data analysis, or integration.",
      "Experience integrating SAP via RFC, APIs, OData, or similar mechanisms.",
      "Excellent communication skills — able to translate complex technical concepts into practical guidance.",
    ],
    niceToHave: [
      "SAP system decommissioning or legacy retirement experience.",
      "Familiarity with Microsoft Azure, AWS, or SAP BTP.",
      "Exposure to AI/ML frameworks in enterprise automation.",
      "Experience with modern data platforms or ECM/document management systems.",
    ],
  },
  {
    id: "tpm-content-suite-cloud",
    title: "Technical Product Manager – Content Suite in Cloud (MEAN)",
    team: "Product & Engineering",
    location: "Hybrid (Philadelphia area preferred)",
    type: "Full-time",
    summary:
      "Shape and drive Neev's flagship cloud-native SaaS platform. Bridge engineering, product, and customer needs to define requirements, prioritize the roadmap, and deliver solutions that decommission legacy systems and manage data at scale.",
    responsibilities: [
      "Own product requirements and translate customer, partner, and market needs into clear specifications and backlog items.",
      "Collaborate with engineering teams (MEAN microservices, MongoDB, Azure) to guide design, architecture, and feature development.",
      "Partner with Sales, Customer Success, and Implementation on pilots, PoCs, and onboarding.",
      "Define and track product KPIs — scalability, search performance, compliance, cost efficiency.",
      "Provide technical product leadership in customer and partner discussions.",
      "Plan releases across generative AI features, compliance modules, and integration use cases.",
      "Support L2/L3 escalations and provide tactical CloudOps coverage in US time zone.",
    ],
    requirements: [
      "5+ years in technical product management, solution architecture, or senior engineering in SaaS/enterprise software.",
      "Strong understanding of cloud-native multi-tenant applications, ideally MEAN (MongoDB, Express, Angular, Node.js).",
      "Hands-on familiarity with distributed systems, APIs, and data flows.",
      "Proven ability to write PRDs, define user stories, and manage agile backlogs (Jira / Azure DevOps).",
      "Direct experience with enterprise customers gathering requirements and supporting adoption.",
      "Bachelor's in Computer Science, Engineering, or related (Master's preferred).",
    ],
    niceToHave: [
      "Azure cloud services, Docker/Kubernetes, and CI/CD pipelines.",
      "Enterprise content management, archiving, or ERP (SAP strongly preferred).",
      "Compliance frameworks: ISO, SOC 2, GDPR, NARA.",
      "Generative AI in enterprise workflows (semantic search, intelligent agents, extraction).",
    ],
  },
  {
    id: "tpm-sap-data-archiving",
    title: "Technical Project Manager – SAP Data Archiving",
    team: "Project Delivery",
    location: "Hybrid (Philadelphia area preferred)",
    type: "Full-time",
    summary:
      "Lead complex SAP data and document archiving projects that deliver measurable business value. Blend hands-on SAP technical knowledge with strategic project leadership across enterprise engagements.",
    responsibilities: [
      "Lead planning, execution, and delivery of SAP Archiving and Neev Content Suite implementations.",
      "Manage scope, timelines, budgets, and resources with clear stakeholder communication.",
      "Facilitate blueprinting sessions, design reviews, and go-live support planning.",
      "Oversee SAP Archiving/DVM design and execution using SARA, archiving objects, and ILM tools.",
      "Optimize customer data lifecycle in compliance with retention policies (GDPR, SOX, etc.).",
      "Integrate archiving with third-party solutions and cloud storage (Azure, GCP, AWS, Neev SaaS).",
      "Prepare and deliver status reports to stakeholders and leadership.",
    ],
    requirements: [
      "Proven experience managing SAP Data Archiving or Data Lifecycle Management projects end-to-end.",
      "Hands-on SAP expertise: SARA, archiving objects, ILM, ArchiveLink, external repositories.",
      "Familiarity with SAP modules — FI, CO, MM, SD, HR — and custom objects.",
      "Strong stakeholder management across business, IT, and third-party vendors.",
      "PMP, PRINCE2, or equivalent PM certification preferred.",
      "Excellent written and verbal communication.",
    ],
  },
  {
    id: "sap-data-archive-consultant",
    title: "SAP Data Archive Consultant (T2)",
    team: "Consulting",
    location: "Hybrid (Philadelphia area preferred)",
    type: "Full-time",
    summary:
      "Serve as a technical resource on customer projects, leading best-practice implementations of Neev, Dolphin, Serrala, and SAP standard data archiving and decommissioning solutions.",
    responsibilities: [
      "Day-to-day SAP archiving execution and reporting.",
      "Develop deep understanding of Neev products and provide SME guidance to customers and partners.",
      "Participate in installation/implementation project organization and guidance.",
      "Join customer meetings — kick-offs, weekly checkpoints, wrap-ups.",
      "Author documentation, presentations, knowledge transfer materials, and reports.",
      "Assist with L2 support and root-cause analysis of product issues.",
      "Travel up to 15% annually.",
    ],
    requirements: [
      "Bachelor's degree in Computer Science, IT, or related field.",
      "Minimum 1 year hands-on with SAP Data Archiving in ECC or S/4HANA.",
      "Proficient in SAP Data Archiving processes and tools.",
      "Knowledge of SAP ECC or S/4HANA and functional business processes (FI, CO, MM, SD).",
      "Strong understanding of database concepts within SAP data structures.",
      "Excellent verbal and written communication; strong analytical and problem-solving skills.",
    ],
    niceToHave: [
      "Functional SAP experience or SAP ILM experience.",
      "Familiarity with ArchiveLink and content server configurations.",
    ],
  },
  {
    id: "sales-enablement-inside-sales",
    title: "Sales Enablement & Inside Sales Associate",
    team: "Go-to-Market",
    location: "Hybrid (Philadelphia area preferred)",
    type: "Full-time",
    summary:
      "Hands-on role combining sales coordination, partner support, and light outbound execution. Keep the sales engine running while building the foundation to grow into a direct sales or partner account role.",
    responsibilities: [
      "Support AEs and leadership with meeting prep, scheduling, follow-ups, and customer communication.",
      "Maintain CRM accuracy, pipeline hygiene, and reporting dashboards.",
      "Create and update sales decks, proposals, and one-pagers with marketing.",
      "Coordinate with partner AEs on renewals, upgrades, and joint opportunities.",
      "Execute targeted outreach (email/LinkedIn/event follow-up) for direct prospects and inbound leads.",
      "Track and report GTM metrics — opportunities, stage movement, campaign conversions.",
      "Assist with event logistics, webinars, and customer briefings.",
    ],
    requirements: [
      "2–4 years in SaaS sales support, inside sales, or marketing coordination.",
      "Strong organizational and presentation-building skills (PowerPoint, HubSpot, Excel, GenAI tools).",
      "Clear, professional communicator comfortable with customers and partners.",
      "Self-starter who thrives in a fast-moving, entrepreneurial environment.",
    ],
    niceToHave: [
      "Familiarity with SAP, enterprise software, or data management industry.",
    ],
  },
];

const applyHref = (job: Job) =>
  `mailto:careers@neevdata.com?subject=${encodeURIComponent(
    `Application – ${job.title}`,
  )}&body=${encodeURIComponent(
    `Hi Neev team,\n\nI'd like to apply for the ${job.title} role.\n\nBrief background:\n\nResume attached.\n\nThanks,`,
  )}`;

const Careers = () => {
  const { ref: heroRef, isVisible: heroVisible } = useScrollAnimation();
  const { ref: listRef, isVisible: listVisible } = useScrollAnimation();
  const { ref: whyRef, isVisible: whyVisible } = useScrollAnimation();

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>Careers at Neev | Build the Foundation for Enterprise Data</title>
        <meta
          name="description"
          content="Join Neev Data. Open roles in engineering, consulting, product, and go-to-market — helping enterprises archive, govern, and modernize SAP and non-SAP data."
        />
        <meta
          property="og:title"
          content="Careers at Neev | Build the Foundation for Enterprise Data"
        />
        <meta
          property="og:description"
          content="Join Neev Data. Open roles in engineering, consulting, product, and go-to-market — helping enterprises archive, govern, and modernize SAP and non-SAP data."
        />
        <meta property="og:type" content="website" />
        <script type="application/ld+json">
          {JSON.stringify(
            jobs.map((j) => ({
              "@context": "https://schema.org",
              "@type": "JobPosting",
              title: j.title,
              description: j.summary,
              employmentType: j.type,
              hiringOrganization: {
                "@type": "Organization",
                name: "Neev Data",
                sameAs: "https://neevdata.com",
              },
              jobLocation: {
                "@type": "Place",
                address: j.location,
              },
            })),
          )}
        </script>
      </Helmet>

      <Navigation />

      <main>
        {/* Hero */}
        <section
          ref={heroRef as React.RefObject<HTMLElement>}
          className={`relative pt-32 sm:pt-36 lg:pt-44 pb-16 sm:pb-24 px-4 overflow-hidden transition-all duration-1000 ${
            heroVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
         data-section="hero">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-primary/10" />
          <div className="container mx-auto max-w-4xl relative z-10 text-center">
            <Badge variant="secondary" className="mb-6">
              We're hiring
            </Badge>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6" data-reveal>
              Build the foundation for enterprise data
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Neev — meaning "foundation" — helps global enterprises archive,
              govern, and modernize data across SAP and non-SAP landscapes.
              Join a team of senior information lifecycle consultants and
              engineers shaping how the world's largest systems retire, migrate,
              and stay compliant.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 mt-8">
              <Button asChild variant="cta" size="pill">
                <a href="#open-roles">View open roles</a>
              </Button>
              <Button asChild variant="outline" size="pill">
                <a href="mailto:careers@neevdata.com">
                  <Mail className="mr-1" /> careers@neevdata.com
                </a>
              </Button>
            </div>
          </div>
        <figure className="company-art careers-office"><img src={officeInterior} alt="The Neev office in Chesterbrook, Pennsylvania" /></figure>
</section>

        {/* Why Neev */}
        <section
          ref={whyRef as React.RefObject<HTMLElement>}
          className={`py-16 px-4 transition-all duration-1000 ${
            whyVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
         data-section="detail">
          <div className="container mx-auto max-w-5xl">
            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  kind: "craft" as const,
                  title: "Deep enterprise craft",
                  body: "Work with senior information lifecycle consultants on SAP ECC, S/4HANA, and complex non-SAP landscapes for global brands.",
                },
                {
                  kind: "loop" as const,
                  title: "Product + delivery loop",
                  body: "What we learn in customer projects flows straight into Content Suite in SAP and Content Suite in Cloud.",
                },
                {
                  kind: "cloud" as const,
                  title: "Modern, AI-forward",
                  body: "Cloud-native platform on MongoDB and Azure, with generative AI applied to search, extraction, and lifecycle automation.",
                },
              ].map((card) => (
                <div
                  key={card.title}
                  className="rounded-lg border bg-card p-6 shadow-sm hover:shadow-md transition-shadow duration-300"
                 data-design="panel">
                  <CareerDiagram kind={card.kind} />
                  <h3 className="text-lg font-semibold mb-2 text-foreground">
                    {card.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {card.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Open Roles */}
        <section
          id="open-roles"
          ref={listRef as React.RefObject<HTMLElement>}
          className={`py-16 px-4 bg-muted/30 transition-all duration-1000 ${
            listVisible
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-10"
          }`}
         data-section="detail">
          <div className="container mx-auto max-w-4xl">
            <div className="mb-10" data-design="section-heading">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-3" data-reveal>
                Open roles
              </h2>
              <p className="text-muted-foreground">
                {jobs.length} positions across engineering, consulting, product,
                and go-to-market. Click any role to expand.
              </p>
            </div>

            <Accordion type="single" collapsible className="space-y-3">
              {jobs.map((job) => (
                <AccordionItem
                  key={job.id}
                  value={job.id}
                  className="rounded-lg border bg-card px-5 shadow-sm hover:shadow-md transition-all duration-300"
                >
                  <AccordionTrigger className="hover:no-underline py-5">
                    <div className="flex flex-col items-start text-left gap-2 w-full pr-4">
                      <div className="text-base md:text-lg font-semibold text-foreground">
                        {job.title}
                      </div>
                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted-foreground">
                        <span className="inline-flex items-center gap-1">
                          <Briefcase className="w-3.5 h-3.5" /> {job.team}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5" /> {job.location}
                        </span>
                        <span>{job.type}</span>
                      </div>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="pb-6">
                    <p className="text-sm md:text-base text-muted-foreground leading-relaxed mb-6">
                      {job.summary}
                    </p>

                    <div className="grid md:grid-cols-2 gap-6 mb-6">
                      <div>
                        <h4 className="text-sm font-semibold text-foreground mb-2 uppercase tracking-wide">
                          What you'll do
                        </h4>
                        <ul className="space-y-2 text-sm text-muted-foreground list-disc pl-5">
                          {job.responsibilities.map((r, i) => (
                            <li key={i} className="leading-relaxed">
                              {r}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h4 className="text-sm font-semibold text-foreground mb-2 uppercase tracking-wide">
                          What you'll bring
                        </h4>
                        <ul className="space-y-2 text-sm text-muted-foreground list-disc pl-5">
                          {job.requirements.map((r, i) => (
                            <li key={i} className="leading-relaxed">
                              {r}
                            </li>
                          ))}
                        </ul>
                        {job.niceToHave && job.niceToHave.length > 0 && (
                          <>
                            <h4 className="text-sm font-semibold text-foreground mt-5 mb-2 uppercase tracking-wide">
                              Nice to have
                            </h4>
                            <ul className="space-y-2 text-sm text-muted-foreground list-disc pl-5">
                              {job.niceToHave.map((r, i) => (
                                <li key={i} className="leading-relaxed">
                                  {r}
                                </li>
                              ))}
                            </ul>
                          </>
                        )}
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-3 pt-2 border-t">
                      <Button asChild variant="cta" size="pill" className="mt-4">
                        <a href={applyHref(job)}>
                          Apply via email
                        </a>
                      </Button>
                      <Button
                        asChild
                        variant="outline"
                        size="pill"
                        className="mt-4"
                      >
                        <a
                          href="https://www.linkedin.com/company/neevdata/jobs/"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <Linkedin className="mr-1" /> See on LinkedIn
                        </a>
                      </Button>
                    </div>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>

        {/* No fit CTA */}
        <section className="py-20 px-4" data-section="detail">
          <div className="container mx-auto max-w-3xl text-center" data-design="section-heading">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4" data-reveal>
              Don't see the right role?
            </h2>
            <p className="text-muted-foreground mb-6">
              We're always interested in senior SAP archiving, ILM, and
              cloud-native engineering talent. Send a note and tell us where
              you'd add the most value.
            </p>
            <Button asChild variant="cta" size="pill">
              <a href="mailto:careers@neevdata.com?subject=Introduction">
                <Mail className="mr-1" /> Get in touch
              </a>
            </Button>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Careers;
