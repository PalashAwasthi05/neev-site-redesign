import { useEffect } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { ArrowLeft } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import BlogCard from "@/components/blog/BlogCard";
import BlogSidebar from "@/components/blog/BlogSidebar";
import { findTagBySlug, slugsWithTag } from "@/data/blogTaxonomy";
import { getPostsBySlugs } from "@/data/blogPostsList";

const BlogTag = () => {
  const { slug = "" } = useParams();
  const tag = findTagBySlug(slug);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!tag) {
    return <Navigate to="/blog/" replace />;
  }

  const posts = getPostsBySlugs(slugsWithTag(tag));
  const title = `#${tag} — Blog | Neev`;
  const description = `Blog posts from Neev tagged with ${tag}.`;

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>{title}</title>
        <meta name="description" content={description} />
        <meta name="robots" content="noindex, follow" />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:type" content="website" />
      </Helmet>
      <Navigation />

      <section className="pt-32 pb-8" data-section="hero">
        <div className="max-w-6xl mx-auto px-8">
          <Link
            to="/blog/"
            className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-primary transition-colors mb-6"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to all blogs
          </Link>
          <div className="text-xs font-semibold uppercase tracking-wider text-primary mb-3">
            Tag
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold text-foreground mb-3" data-reveal>
            #{tag}
          </h1>
          <p className="text-muted-foreground">
            {posts.length} post{posts.length === 1 ? "" : "s"} tagged with this topic.
          </p>
        </div>
      </section>

      <section className="pb-20" data-section="detail">
        <div className="max-w-6xl mx-auto px-8 grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_260px] gap-12">
          <BlogSidebar collection />
          <div className="space-y-12 min-w-0 lg:col-start-1 lg:row-start-1">
            {posts.map((post) => (
              <BlogCard key={post.slug} post={post} />
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default BlogTag;
