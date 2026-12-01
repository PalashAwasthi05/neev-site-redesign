import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import FoundationVisual from "./FoundationVisual";
import kraftLogo from "@/assets/logos/kraft.png";
import unitedTechLogo from "@/assets/logos/united-technologies.png";
import appleLogo from "@/assets/logos/apple.png";
import honeywellLogo from "@/assets/logos/honeywell.png";
import sonyLogo from "@/assets/logos/sony.png";
import cloroxLogo from "@/assets/logos/clorox.webp";
import accentureLogo from "@/assets/logos/accenture.png";
import cocaColaLogo from "@/assets/logos/coca-cola.png";
import mckessonLogo from "@/assets/logos/mckesson.png";

const Hero = () => {
  const logos = [kraftLogo, unitedTechLogo, appleLogo, honeywellLogo, sonyLogo, cloroxLogo, accentureLogo, cocaColaLogo, mckessonLogo];
  return (
    <section className="landing-hero">
      <div className="hero-heading">
        <h1><span data-reveal>The Foundation for your</span> <span data-reveal data-reveal-delay="100">Business Data and Documents</span></h1>
        <div className="hero-summary">
          <p data-reveal data-reveal-delay="200">Shrink your ERP, slash costs, and stay compliant with Neev's information life-cycle management solutions.</p>
          <div data-reveal data-reveal-delay="300"><Button variant="cta" size="pill" asChild><a href="/contact/">Get Started<ArrowRight className="ml-4 h-4 w-4" /></a></Button></div>
        </div>
      </div>
      <FoundationVisual />
      <div className="hero-partners" data-motion-loop>
        <div className="partner-window">
          <div className="partner-marquee">
            {[0, 1].map(copy => (
              <div className="partner-track" key={copy} aria-hidden={copy === 1 ? true : undefined}>
                {logos.map((logo, i) => <span className="partner-logo" key={logo}><img src={logo} alt={copy === 0 ? `Partner logo ${i + 1}` : ""} loading="lazy" decoding="async" /></span>)}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
export default Hero;
