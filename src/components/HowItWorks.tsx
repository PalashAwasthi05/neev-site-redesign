import { useState } from "react";
import { Link } from "react-router-dom";
import { Cloud, Database, ArrowUpRight } from "lucide-react";

import ContentSuiteVisual from "./ContentSuiteVisual";
import { useSuiteScroll } from "@/hooks/useSuiteScroll";
import "@/styles/suite-scroll.css";

const HowItWorks = () => {
  const [activeTab, setActiveTab] = useState<"cloud" | "sap">("cloud");
  const { storyRef, frameRef, activeStep, selectStep } = useSuiteScroll();

  const selectSuite = (suite: "cloud" | "sap") => {
    setActiveTab(suite);
    selectStep(0);
  };

  const cloudSteps = [
    {
      number: "1",
      title: "Connect",
      description:
        "Gather and convert data (structured, unstructured - live or legacy) into cloud-ready formats.",
    },
    {
      number: "2",
      title: "Store",
      description:
        "Archive everything in popular cloud object stores with instant indexing, protecting data with enterprise-grade, SOC2 compliant encryption.",
    },
    {
      number: "3",
      title: "Access and Automate",
      description:
        "Securely expose data to people and systems, streamline operations, enhance collaboration, and drive growth like never before by applying the suite of products offered.",
    },
  ];

  const sapSteps = [
    {
      number: "1",
      title: "Install",
      description:
        "Drop our SAP-certified transports, link your cloud object store, and unlock powerful SAP-native archiving in minutes—with no extra learning curve.",
    },
    {
      number: "2",
      title: "Archive",
      description:
        "Seamlessly automate data archiving, migrate content from legacy archives, capture documents and metadata while maintaining compliance and retention policies.",
    },
    {
      number: "3",
      title: "Retrieve",
      description:
        "Access your archived records natively in SAP (GUI/Fiori) or from our SaaS (Web/APIs), feed SAP workflows, or train AI—with industry-leading performance and security.",
    },
  ];

  const currentSteps = activeTab === "cloud" ? cloudSteps : sapSteps;
  const descriptionText =
    activeTab === "cloud"
      ? "Our cloud-native solution provides flexibility and scalability without the need for clunky on-premise infrastructure."
      : "Our SAP embedded content suite provides industry standard tools, right from your SAP systems.";

  return (
    <section className="landing-process landing-section" aria-labelledby="process-heading">
      <div className="landing-container">
        <header className="process-heading" data-reveal>
          <div>
            <h2 id="process-heading">Neev Content Suite</h2>
            <p className="process-subtitle">A simple 3 step process, no matter where your data is.</p>
          </div>
          <Link className="process-link" to="/neev-content-suite/">Learn More<ArrowUpRight aria-hidden="true" /></Link>
        </header>
        <div className="process-story" ref={storyRef}>
          <div className="process-content" ref={frameRef}>
            <div className="process-tabs" role="group" aria-label="Neev Content Suite">
              <button type="button" aria-pressed={activeTab === "cloud"} aria-controls="process-details" onClick={() => selectSuite("cloud")}><Cloud aria-hidden="true" />Content Suite in Cloud</button>
              <button type="button" aria-pressed={activeTab === "sap"} aria-controls="process-details" onClick={() => selectSuite("sap")}><Database aria-hidden="true" />Content Suite in SAP</button>
            </div>
            <div id="process-details" className="process-layout">
              <ContentSuiteVisual activeStep={activeStep} isSap={activeTab === "sap"} />
              <div className="process-narrative">
                <p className="process-description">{descriptionText}</p>
                <ol className="process-steps" aria-label="Process steps">
                  {currentSteps.map((step, index) => (
                    <li key={step.number} className={activeStep === index ? "is-active" : undefined}>
                      <h3>
                        <button type="button" aria-pressed={activeStep === index} aria-describedby={`process-step-${index}`} onClick={() => selectStep(index)}>
                          <span className="process-step-number" aria-hidden="true">{step.number.padStart(2, "0")}</span>
                          <span>{step.title}</span>
                          <span className="process-step-indicator" aria-hidden="true" />
                        </button>
                      </h3>
                      <p id={`process-step-${index}`}>{step.description}</p>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
export default HowItWorks;
