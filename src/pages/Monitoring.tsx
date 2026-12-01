import { FeatureSpread, MonitoringPlate } from "@/components/SolutionSpreads";
import ProductDiagram from "@/components/ProductDiagram";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import CallToAction from "@/components/CallToAction";
import SolutionHero from "@/components/SolutionHero";
import { ActivityIcon } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { Helmet } from "react-helmet-async";
import SchemaJsonLd from "@/components/SchemaJsonLd";
import monitoringHero from "@/assets/solution-heroes/monitoring.webp";

const Monitoring = () => {
  const introAnimation = useScrollAnimation();
  const sectionsAnimation = useScrollAnimation();

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>Data Archiving Monitoring & Analytics</title>
        <meta name="description" content="Track data growth, archiving activity, exceptions, and KPIs across enterprise SAP environments to identify risks and keep lifecycle programs on course. Talk to us." />
        <meta property="og:title" content="Data Archiving Monitoring & Analytics" />
        <meta property="og:description" content="Track data growth, archiving activity, exceptions, and KPIs across enterprise SAP environments to identify risks and keep lifecycle programs on course. Talk to us." />
        <meta property="og:type" content="website" />
      </Helmet>
      <SchemaJsonLd
        type="SoftwareApplication"
        name={"SAP Data Archiving Monitoring and Analytics"}
        description={"Track data growth, archiving activity, exceptions, and KPIs across enterprise SAP environments to identify risks and keep lifecycle programs on course."}
        applicationSubCategory={"SAP Data Archiving Monitoring and Analytics"}
        path="/data-volume-management/monitoring"
        breadcrumbs={[{ name: "Home", path: "/" }, { name: "Data Volume Management", path: "/data-volume-management-sap" }, { name: "SAP Data Archiving Monitoring and Analytics", path: "/data-volume-management/monitoring" }]}
      />
      <Navigation />

      <SolutionHero
        eyebrow="Data Volume Management"
        title="Monitoring"
        subhead="Reports and KPI Monitors for archiving opportunities and execution efficacy"
        imageSrc={monitoringHero}
        imageAlt="Monitoring"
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
          <FeatureSpread art={<MonitoringPlate />} reverse>
            <div
              className={`max-w-[1000px] mx-auto text-center transition-all duration-1000 ${
                introAnimation.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
              }`}
             data-design="section-heading">
              <p className="text-base sm:text-lg leading-relaxed lg:leading-[28px] text-muted-foreground">
                Without ongoing visibility, archiving gains erode quickly. Neev's monitoring combines standard SAP reports, our proprietary DVM reports, and dashboards in SAP BTP so you can see exactly where data is growing, how archiving is performing, and how your KPIs compare to peers.
              </p>
            </div>
          </FeatureSpread>
        </div>
      </section>

      {/* Two Capability Sections */}
      <section
        ref={sectionsAnimation.ref as React.RefObject<HTMLElement>}
        className="relative w-full py-16 sm:py-20 overflow-hidden"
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

        <div className="relative max-w-[1248px] mx-auto px-4 sm:px-8 space-y-10">
          {/* Block */}
          <div className="diagram-spread">
            <div
              className={`bg-white rounded-xl p-6 sm:p-10 border border-[#F3F4F6] grid lg:grid-cols-[auto_1fr] gap-6 lg:gap-10 items-start transition-all duration-1000 ${
                sectionsAnimation.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
              }`}
              style={{ boxShadow: "0px 4px 12px rgba(0, 0, 0, 0.15)" }}
             data-design="panel">
              <div
                className="w-16 h-16 rounded-[20px] flex items-center justify-center flex-shrink-0"
                style={{ background: "rgba(82, 191, 200, 0.1)" }}
              >
                <ActivityIcon className="w-8 h-8 text-primary stroke-[2]" />
              </div>
              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-foreground mb-3">
                  Continuous Monitoring of DVM Execution Efficiency
                </h2>
                <p className="text-base leading-relaxed text-muted-foreground mb-3">
                  Our DVM Monitoring periodically collects key table growth and archiving metrics. This information is visualized in a SAP BTP hosted application so you can measure the efficacy of your DVM execution at any time.
                </p>
                <p className="text-base leading-relaxed text-muted-foreground">
                  Neev's senior information lifecycle consultants use these KPIs to benchmark your performance against peers and suggest concrete improvement opportunities.
                </p>
              </div>
            </div>
            <ProductDiagram kind="monitor" />
          </div>
        </div>
      </section>

      <CallToAction />
      <Footer />
    </div>
  );
};

export default Monitoring;
