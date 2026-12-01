import { FeatureSpread, JobSequencePlate, EditorialPhoto } from "@/components/SolutionSpreads";
import ProductDiagram from "@/components/ProductDiagram";
import { Link } from "react-router-dom";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import CallToAction from "@/components/CallToAction";
import SolutionHero from "@/components/SolutionHero";
import {
  SettingsIcon,
  CalendarClockIcon,
  ListChecksIcon,
  BarChart3Icon,
} from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { Helmet } from "react-helmet-async";
import SchemaJsonLd from "@/components/SchemaJsonLd";

const ArchiveAutomation = () => {
  const introAnimation = useScrollAnimation();
  const capabilitiesAnimation = useScrollAnimation();
  const benefitsAnimation = useScrollAnimation();

  const capabilities = [
    {
      icon: SettingsIcon,
      title: "Create archive variants",
      description:
        "Centralized interface to create and maintain variants aligned to archiving objects, organizational entities (company codes, plants, countries), and residency rules — without scattered, error-prone manual setup.",
    },
    {
      icon: CalendarClockIcon,
      title: "Schedule jobs in the correct sequence",
      description:
        "Automate the full archive job chain - write, store, and delete, in the right order, with parallelization and dependency handling, so archiving runs reliably without constant administrator attention.",
    },
    {
      icon: BarChart3Icon,
      title: "Report on archive progress",
      description:
        "Real-time visibility into job status, volumes processed, errors, and throughput, so IT and business stakeholders can monitor progress and prove sustained results.",
    },
  ];

  const benefits = [
    {
      title: "Sustain the benefits of archiving",
      description:
        "Automation removes the dependency on individual experts so the gains in performance, cost, and compliance compound over time instead of eroding.",
    },
    {
      title: "Free up over-extended IT teams",
      description:
        "No more manual variant creation, sequencing, or babysitting jobs. Your team focuses on transformation work, not repetitive archive operations.",
    },
    {
      title: "Reduce the risk of incorrect archiving",
      description:
        "Standardized variants and sequenced jobs prevent the most common mistakes - wrong residency, missed dependencies, or partial runs, that put data integrity at risk.",
    },
    {
      title: "Scale with your data growth",
      description:
        "Whether you're managing one SAP system or a global landscape, automated archiving keeps pace with rising data volumes without adding headcount.",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>Archive Automation: Put Archiving on Auto-Pilot</title>
        <meta name="description" content="Automate archiving jobs, variant generation, schedules, exception handling, and reporting to reduce manual effort, prevent backlogs, and keep SAP archiving programs on track. Talk to us." />
        <meta property="og:title" content="Archive Automation: Put Archiving on Auto-Pilot" />
        <meta property="og:description" content="Automate archiving jobs, variant generation, schedules, exception handling, and reporting to reduce manual effort, prevent backlogs, and keep SAP archiving programs on track. Talk to us." />
        <meta property="og:type" content="website" />
      </Helmet>
      <SchemaJsonLd
        type="SoftwareApplication"
        name={"Archive Automation"}
        description={"Automate archiving jobs, variant generation, residence time management, schedules, exception handling, and reporting to reduce manual effort, prevent backlogs, and keep SAP archiving programs on track."}
        applicationSubCategory={"Enterprise Data Archiving Automation"}
        path="/archive-automation"
        breadcrumbs={[{ name: "Home", path: "/" }, { name: "Data Volume Management", path: "/data-volume-management-sap" }, { name: "Archive Automation", path: "/archive-automation" }]}
      />
      <Navigation />

      <SolutionHero
        eyebrow="Data Volume Management"
        title="Put Archiving on Auto-Pilot"
        subhead="Automate variant creation, job scheduling, and progress reporting so your SAP archiving runs reliably, without constant attention from scarce, expert resources."
      />

      {/* Introduction Section */}
      <section
        ref={introAnimation.ref as React.RefObject<HTMLElement>}
        className="relative w-full py-16 sm:py-20 overflow-hidden"
        style={{
          background:
            "linear-gradient(227.93deg, rgba(82, 191, 200, 0.01) -154.62%, rgba(244, 254, 255, 0.2) 73.72%), rgba(255, 255, 255, 0.2)",
        }}
       data-section="intro">
        <div className="relative max-w-[1440px] mx-auto px-4 sm:px-8">
          <FeatureSpread art={<JobSequencePlate />}>
            <div
              className={`max-w-[1000px] mx-auto text-center transition-all duration-1000 ${
                introAnimation.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
              }`}
             data-design="section-heading">
              <h2 className="text-2xl sm:text-[32px] font-bold leading-tight lg:leading-[40px] text-foreground mb-6" data-reveal>
                Archiving Automation
              </h2>
              <p className="text-base sm:text-lg leading-relaxed lg:leading-[28px] text-muted-foreground mb-6">
                Standard SAP archiving is a very manual process that requires constant attention and knowledgeable resources to manage. For organizations with large data volumes or over-extended IT teams, it is easy to fall behind on archiving activities, or to archive data incorrectly.
              </p>
              <p className="text-base sm:text-lg leading-relaxed lg:leading-[28px] text-muted-foreground">
                Neev enables organizations to automate the archiving processes, so they can <span className="font-semibold text-foreground">control and sustain the benefits of <Link to="/data-archiving-solutions/" className="text-primary hover:opacity-80 transition-opacity">data archiving</Link></span> across their SAP landscape.
              </p>
            </div>
          </FeatureSpread>
        </div>
      </section>

      {/* Key Capabilities Section */}
      <section
        ref={capabilitiesAnimation.ref as React.RefObject<HTMLElement>}
        className="relative w-full py-16 sm:py-20 overflow-hidden"
        style={{
          background:
            "linear-gradient(180deg, rgba(255, 255, 255, 0.01) 0%, rgba(117, 174, 178, 0.01) 99.99%, rgba(117, 174, 178, 0.01) 100%)",
        }}
       data-section="catalog">
        <div
          className="absolute w-[500px] h-[500px] right-[33px] bottom-[100px] pointer-events-none"
          style={{ background: "rgba(82, 191, 200, 0.1)", filter: "blur(50px)" }}
        />
        <div
          className="absolute w-[600px] h-[600px] left-[90px] bottom-[-100px] pointer-events-none"
          style={{ background: "rgba(82, 191, 200, 0.1)", filter: "blur(50px)" }}
        />

        <div className="relative max-w-[1440px] mx-auto px-4 sm:px-8">
          <div className="diagram-spread">
            <div
              className={`max-w-[1000px] mx-auto text-center mb-12 sm:mb-16 transition-all duration-1000 ${
                capabilitiesAnimation.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
              }`}
             data-design="section-heading">
              <h2 className="text-2xl sm:text-[32px] font-bold leading-tight lg:leading-[40px] text-foreground mb-4" data-reveal>
                Key Capabilities
              </h2>
              <p className="text-base sm:text-lg leading-relaxed text-muted-foreground !text-center">
                Three core building blocks that turn manual archiving into a hands-off, repeatable process.
              </p>
            </div>
            <ProductDiagram kind="schedule" />
          </div>

          <div className="grid md:grid-cols-3 gap-6 max-w-[1248px] mx-auto">
            {capabilities.map((cap, index) => {
              const Icon = cap.icon;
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
                  <h3 className="text-lg font-semibold text-[#4B5563] mb-3">{cap.title}</h3>
                  <p className="text-sm leading-[22px] text-[#4B4B4B]/90">{cap.description}</p>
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
            "linear-gradient(227.93deg, rgba(82, 191, 200, 0.01) -154.62%, rgba(244, 254, 255, 0.2) 73.72%), rgba(255, 255, 255, 0.2)",
        }}
       data-section="outcomes">
        <div className="relative max-w-[1440px] mx-auto px-4 sm:px-8">
          <FeatureSpread art={<EditorialPhoto subject="transferRail" />} reverse ink>
            <div
              className={`max-w-[1000px] mx-auto text-center mb-12 sm:mb-16 transition-all duration-1000 ${
                benefitsAnimation.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
              }`}
             data-design="section-heading">
              <h2 className="text-2xl sm:text-[32px] font-bold leading-tight lg:leading-[40px] text-foreground mb-4" data-reveal>
                Why Automate Archiving?
              </h2>
              <p className="text-base sm:text-lg leading-relaxed text-muted-foreground !text-center">
                Move from one-off projects to a sustained discipline that protects performance, cost, and compliance.
              </p>
            </div>
          </FeatureSpread>

          <div className="grid md:grid-cols-2 gap-6 max-w-[1100px] mx-auto">
            {benefits.map((benefit, index) => (
              <div
                key={index}
                className="bg-white rounded-xl p-6 border border-[#F3F4F6] flex gap-4 items-start"
                style={{ boxShadow: "0px 4px 12px rgba(0, 0, 0, 0.1)" }}
               data-design="panel">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 mt-1"
                  style={{ background: "rgba(82, 191, 200, 0.15)" }}
                >
                  <ListChecksIcon className="w-5 h-5 text-primary stroke-[2]" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-[#4B5563] mb-2">{benefit.title}</h3>
                  <p className="text-sm leading-[22px] text-[#4B4B4B]/90">{benefit.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CallToAction />
      <Footer />
    </div>
  );
};

export default ArchiveAutomation;
