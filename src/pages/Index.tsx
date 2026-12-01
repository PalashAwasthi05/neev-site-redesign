import "@/styles/landing.css";
import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import Results from "@/components/Results";
import Solutions from "@/components/Solutions";
import HowItWorks from "@/components/HowItWorks";
import LandingTrust from "@/components/LandingTrust";
import LandingCaseStudies from "@/components/LandingCaseStudies";
import CallToAction from "@/components/CallToAction";
import Footer from "@/components/Footer";
import { Helmet } from "react-helmet-async";
import { useLandingMotion } from "@/hooks/useLandingMotion";

const Index = () => {
  const motionRef = useLandingMotion();
  return (
    <div ref={motionRef} className="landing-page min-h-screen bg-background">
      <Helmet>
        <title>Enterprise Data Archiving & Content Management Solutions</title>
        <meta name="description" content="Archive, govern, retrieve, and automate enterprise data and documents across SAP and non-SAP systems while reducing cost, risk, and complexity. ISO 27001 and SOC 2 Type 2 Certified." />
        <meta property="og:title" content="Enterprise Data Archiving & Content Management Solutions" />
        <meta property="og:description" content="Archive, govern, retrieve, and automate enterprise data and documents across SAP and non-SAP systems while reducing cost, risk, and complexity. ISO 27001 and SOC 2 Type 2 Certified." />
        <meta property="og:type" content="website" />
      </Helmet>
      <Navigation />
      <main>
        <Hero />
        <Results />
        <HowItWorks />
        <Solutions />
        <LandingTrust />
        <LandingCaseStudies />
        <CallToAction />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
