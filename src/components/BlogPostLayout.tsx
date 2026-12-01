import ArticleSections from "@/components/ArticleSections";
import { ReactNode, useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Calendar, User } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import BlogSidebar from "@/components/blog/BlogSidebar";
import { Helmet } from "react-helmet-async";
import { absoluteImageUrl } from "@/lib/absoluteUrl";
import {
  getTaxonomy,
  categorySlug,
  tagSlug,
} from "@/data/blogTaxonomy";


export interface BlogPostMeta {
  /** URL slug (no leading slash) — must be unique per post */
  slug: string;
  /** Visible H1 */
  title: string;
  /** Exact <title> / og:title as on neevdata.com (includes site suffix) */
  seoTitle?: string;
  /** Plain-text meta description (~155 chars) */
  description: string;
  /** Display author name */
  author: string;
  /** Human-readable date e.g. "January 15, 2026" */
  date: string;
  /** ISO date for schema, e.g. "2026-01-15" */
  isoDate: string;
  /** Imported hero image (Vite asset URL) */
  heroImage: string;
  /** Alt text for hero image */
  heroAlt: string;
  /** Display tag/category chip */
  tag?: string;
  /** Optional last-modified date; defaults to isoDate */
  isoDateModified?: string;
}

interface BlogPostLayoutProps {
  meta: BlogPostMeta;
  children: ReactNode;
}

const BlogPostLayout = ({ meta, children }: BlogPostLayoutProps) => {
  const taxonomy = getTaxonomy(meta.slug);
  const category = taxonomy?.category;
  const tags = taxonomy?.tags ?? [];

  // Set document.title + scroll to top (description is owned by Helmet)
  useEffect(() => {
    const previousTitle = document.title;
    document.title = meta.seoTitle ?? `${meta.title} | Neev`;
    if (!window.location.hash) window.scrollTo(0, 0);

    return () => {
      document.title = previousTitle;
    };
  }, [meta.slug, meta.title, meta.seoTitle]);

  // BlogPosting schema — rendered through Helmet so it is present in the
  // prerendered HTML for crawlers that do not execute JavaScript.
  // NOTE: every post must have a category in src/data/blogTaxonomy.ts — it is
  // emitted as articleSection below and is required on all blog posts.
  const SITE = "https://neevdata.com";
  // Trailing slash matches the canonical URL exactly.
  const url = `${SITE}/blog/${meta.slug}/`;
  const schema: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: meta.title,
    description: meta.description,
    image: [absoluteImageUrl(meta.heroImage)],
    author: {
      "@type": "Person",
      name: meta.author,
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
  if (category) schema.articleSection = category;
  if (tags.length) schema.keywords = tags.join(", ");

  return (
    <>
    <Helmet>
      <script type="application/ld+json">{JSON.stringify(schema)}</script>
      <title>{meta.seoTitle ?? `${meta.title} | Neev`}</title>
      <meta name="description" content={meta.description} />
      <meta property="og:title" content={meta.seoTitle ?? meta.title} />
      <meta property="og:description" content={meta.description} />
      <meta property="og:image" content={absoluteImageUrl(meta.heroImage)} />
      <meta property="og:type" content="article" />
      <meta property="og:author" content={meta.author} />
      <meta property="article:published_date" content={meta.isoDate} />
      <meta property="article:modified_time" content={meta.isoDateModified ?? meta.isoDate} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:image" content={absoluteImageUrl(meta.heroImage)} />
    </Helmet>
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Hero */}
      <section className="article-hero">
        <div className="article-hero-copy">
          <Link
            to="/blog/"
            className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-primary transition-colors mb-6"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to all blogs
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
            {category ? (
              <Link
                to={`/blog/category/${categorySlug(category)}/`}
                className="px-2 py-0.5 rounded-full bg-primary/10 text-primary text-xs font-medium hover:bg-primary/20 transition-colors"
              >
                {category}
              </Link>
            ) : (
              meta.tag && (
                <span className="px-2 py-0.5 rounded-full bg-primary/10 text-primary text-xs font-medium">
                  {meta.tag}
                </span>
              )
            )}
            {tags.map((t) => (
              <Link
                key={t}
                to={`/blog/tag/${tagSlug(t)}/`}
                className="px-2 py-0.5 rounded-full bg-muted text-muted-foreground text-xs font-medium hover:bg-primary/10 hover:text-primary transition-colors"
              >
                #{t}
              </Link>
            ))}
          </div>


          <h1 data-reveal className="text-3xl sm:text-4xl font-bold text-foreground mb-6 leading-tight">
            {meta.title}
          </h1>
        </div>

        <div className="article-hero-image">
          <div className="overflow-visible rounded-xl">
            <img
              src={meta.heroImage}
              alt={meta.heroAlt}
              width={1500}
              height={1000}
              {...({ fetchpriority: "high" } as Record<string, string>)}
              decoding="async"
              className="w-full h-auto aspect-[3/2] object-cover rounded-xl"
            />

          </div>
        </div>
      </section>

      {/* Body */}
      <article className="article-body">
        <ArticleSections supplemental={<BlogSidebar />}>{children}</ArticleSections>
      </article>

      <Footer />
    </div>    
    </>
  );
};

export default BlogPostLayout;
