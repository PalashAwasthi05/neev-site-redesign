import { type ReactNode } from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { absoluteImageUrl } from "@/lib/absoluteUrl";
import ProductVisual from "@/components/ProductVisual";

interface SolutionHeroProps {
  eyebrow?: string;
  title: string;
  subhead: ReactNode;
  continuation?: string;
  imageSrc?: string;
  imageAlt?: string;
  ctaLabel?: string;
  ctaHref?: string;
  onCtaClick?: () => void;
}

export default function SolutionHero({ eyebrow, title, subhead, continuation, imageSrc, ctaLabel = "Book a Demo", ctaHref = "/contact/", onCtaClick }: SolutionHeroProps) {
  const ogImage = imageSrc && imageSrc !== "/placeholder.svg" ? absoluteImageUrl(imageSrc) : undefined;
  // Keep the original component's displayed title, including its SAP prefix.
  const displayTitle = title.replace(/^Archived\s+/, "").replace(/^SAP\s+/, "Archived SAP ");
  return <>
    {ogImage && <Helmet><meta property="og:image" content={ogImage} /><meta name="twitter:image" content={ogImage} /></Helmet>}
    <section className="product-hero">
      <div className="product-hero-inner">
        <div className="product-hero-copy" data-reveal>
          {eyebrow && <p className="product-context">{eyebrow}</p>}
          <h1>{displayTitle}</h1>
          {continuation && <h2 className="product-hero-continuation">{continuation}</h2>}
          <p className="product-hero-description">{subhead}</p>
          {onCtaClick ? <button className="site-button" onClick={onCtaClick}>{ctaLabel}</button> : <Link className="site-button" to={ctaHref}>{ctaLabel}</Link>}
        </div>
        <div className="product-hero-art" data-reveal data-reveal-delay="140"><ProductVisual /></div>
      </div>
    </section>
  </>;
}
