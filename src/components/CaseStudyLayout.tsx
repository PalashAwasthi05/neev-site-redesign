import ArticleSections from "@/components/ArticleSections";
import { ReactNode, useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Calendar, Building2, Briefcase } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Helmet } from "react-helmet-async";
import { absoluteImageUrl } from "@/lib/absoluteUrl";

export interface CaseStudyMeta {
  slug: string;
  title: string;
  description: string;
  clientName?: string;
  industry?: string;
  date: string;
  isoDate: string;
  heroImage: string;
  heroAlt: string;
  tags?: string[];
  isoDateModified?: string;
}

interface CaseStudyLayoutProps {
  meta: CaseStudyMeta;
  children: ReactNode;
}

const CaseStudyLayout = ({ meta, children }: CaseStudyLayoutProps) => {
  useEffect(() => {
    if (!window.location.hash) window.scrollTo(0, 0);
  }, [meta.slug]);

  // Article schema — rendered through Helmet so it ships in the prerendered
  // HTML for crawlers that do not execute JavaScript.
  const SITE = "https://neevdata.com";
  // Trailing slash matches the canonical URL exactly.
  const url = `${SITE}/case-studies/${meta.slug}/`;
  const schema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: meta.title,
    description: meta.description,
    image: [absoluteImageUrl(meta.heroImage)],
    author: {
      "@type": "Organization",
      name: "Neev Data",
    },
    publisher: {
      "@type": "Organization",
      name: "Neev Data",
      logo: {
        "@type": "ImageObject",
        url: `${SITE}/neev-main-logo.png`,
      },
    },
    datePublished: meta.isoDate,
    dateModified: meta.isoDateModified ?? meta.isoDate,
    url,
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
  };

  return (
    <>
      <Helmet>
        <script type="application/ld+json">{JSON.stringify(schema)}</script>
        <title>{`${meta.title} | Neev Customer Stories`}</title>
        <meta name="description" content={meta.description} />
        <meta property="og:title" content={meta.title} />
        <meta property="og:description" content={meta.description} />
        <meta property="og:image" content={absoluteImageUrl(meta.heroImage)} />
        <meta property="og:type" content="article" />
        <meta property="og:site_name" content="Neev Data" />
        <meta property="article:published_time" content={meta.isoDate} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={meta.title} />
        <meta name="twitter:description" content={meta.description} />
        <meta name="twitter:image" content={absoluteImageUrl(meta.heroImage)} />
      </Helmet>
      <div className="min-h-screen bg-background">
        <Navigation />

        <section className="article-hero">
          <div className="article-hero-copy">
            <Link
              to="/case-studies/"
              className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-primary transition-colors mb-6"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to all customer stories
            </Link>

            <div className="flex items-center gap-3 text-sm text-muted-foreground mb-4 flex-wrap">
              <span className="inline-flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5" />
                {meta.date}
              </span>
              {meta.clientName && (
                <span className="inline-flex items-center gap-1">
                  <Building2 className="w-3.5 h-3.5" />
                  {meta.clientName}
                </span>
              )}
              {meta.industry && (
                <span className="inline-flex items-center gap-1">
                  <Briefcase className="w-3.5 h-3.5" />
                  {meta.industry}
                </span>
              )}
              {meta.tags?.map((t) => (
                <span
                  key={t}
                  className="px-2 py-0.5 rounded-full bg-primary/10 text-primary text-xs font-medium"
                >
                  {t}
                </span>
              ))}
            </div>

            <h1 data-reveal className="text-3xl sm:text-4xl font-bold text-foreground mb-6 leading-tight">
              {meta.title}
            </h1>
          </div>

          <div className="article-hero-image">
            <div className="overflow-hidden rounded-xl">
              <img
                src={meta.heroImage}
                alt={meta.heroAlt}
                {...({ fetchpriority: "high" } as Record<string, string>)}
                decoding="async"
                className="w-full aspect-video object-cover"
              />
            </div>
          </div>
        </section>

        <article className="article-body">
          <ArticleSections>{children}</ArticleSections>
        </article>

        <Footer />
      </div>
    </>
  );
};

export default CaseStudyLayout;
