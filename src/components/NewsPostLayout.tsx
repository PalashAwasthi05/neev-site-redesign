import ArticleSections from "@/components/ArticleSections";
import { ReactNode, useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Calendar, User } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Helmet } from "react-helmet-async";
import { absoluteImageUrl } from "@/lib/absoluteUrl";

export interface NewsPostMeta {
  /** URL slug (no leading slash) */
  slug: string;
  /** Visible H1 / og:title */
  title: string;
  /** Plain-text meta description (~155 chars) */
  description: string;
  /** Display author/byline */
  author: string;
  /** Human-readable date e.g. "May 28, 2026" */
  date: string;
  /** ISO date for schema, e.g. "2026-05-28" */
  isoDate: string;
  /** Imported hero image (Vite asset URL) */
  heroImage: string;
  /** Alt text for hero image */
  heroAlt: string;
  /** Display tag/category chip */
  tag?: string;
  /** Optional last-modified ISO date; defaults to isoDate */
  isoDateModified?: string;
}

interface NewsPostLayoutProps {
  meta: NewsPostMeta;
  children: ReactNode;
}

const NewsPostLayout = ({ meta, children }: NewsPostLayoutProps) => {
  useEffect(() => {
    if (!window.location.hash) window.scrollTo(0, 0);
  }, [meta.slug]);

  // NewsArticle schema — rendered through Helmet so it ships in the
  // prerendered HTML for crawlers that do not execute JavaScript.
  const SITE = "https://neevdata.com";
  // Trailing slash matches the canonical URL exactly.
  const url = `${SITE}/news/${meta.slug}/`;
  const schema = {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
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
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": url,
    },
  };

  return (
    <>
      <Helmet>
        <script type="application/ld+json">{JSON.stringify(schema)}</script>
        <title>{`${meta.title} | Neev`}</title>
        <meta name="description" content={meta.description} />
        <meta property="og:title" content={meta.title} />
        <meta property="og:description" content={meta.description} />
        <meta property="og:image" content={absoluteImageUrl(meta.heroImage)} />
        <meta property="og:type" content="article" />
        <meta property="og:site_name" content="Neev Data" />
        <meta property="article:published_time" content={meta.isoDate} />
        <meta
          property="article:modified_time"
          content={meta.isoDateModified ?? meta.isoDate}
        />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={meta.title} />
        <meta name="twitter:description" content={meta.description} />
        <meta name="twitter:image" content={absoluteImageUrl(meta.heroImage)} />
      </Helmet>
      <div className="min-h-screen bg-background">
        <Navigation />

        {/* Hero */}
        <section className="article-hero">
          <div className="article-hero-copy">
            <Link
              to="/news/"
              className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-primary transition-colors mb-6"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to all news
            </Link>

            <div className="flex items-center gap-3 text-sm text-muted-foreground mb-4 flex-wrap">
              <span className="inline-flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5" />
                {meta.date}
              </span>
              <span className="inline-flex items-center gap-1">
                <User className="w-3.5 h-3.5" />
                {meta.author}
              </span>
              {meta.tag && (
                <span className="px-2 py-0.5 rounded-full bg-primary/10 text-primary text-xs font-medium">
                  {meta.tag}
                </span>
              )}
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

        {/* Body */}
        <article className="article-body">
          <ArticleSections>{children}</ArticleSections>
        </article>

        <Footer />
      </div>
    </>
  );
};

export default NewsPostLayout;
