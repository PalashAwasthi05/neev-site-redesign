import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { useEffect, useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Helmet } from "react-helmet-async";
import SchemaJsonLd from "@/components/SchemaJsonLd";
import BlogCard from "@/components/blog/BlogCard";
import BlogSidebar from "@/components/blog/BlogSidebar";
import { getSortedPosts } from "@/data/blogPostsList";

const POSTS_PER_PAGE = 10;

const Blog = () => {
  const [visibleCount, setVisibleCount] = useState(POSTS_PER_PAGE);

  useEffect(() => {
    document.title = "Blogs | Neev — Data & Document Management Insights";
    window.scrollTo(0, 0);
  }, []);

  const sortedPosts = useMemo(() => getSortedPosts(), []);
  const visiblePosts = sortedPosts.slice(0, visibleCount);
  const hasMore = visibleCount < sortedPosts.length;

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>Enterprise Data Management Blog</title>
        <meta name="description" content="Explore practical insights on data and document archiving, legacy system decommissioning, compliance, content management, AI search, and enterprise modernization." />
        <meta property="og:title" content="Enterprise Data Management Blog" />
        <meta property="og:description" content="Explore practical insights on data and document archiving, legacy system decommissioning, compliance, content management, AI search, and enterprise modernization." />
        <meta property="og:type" content="website" />
      </Helmet>
      <SchemaJsonLd
        type="CollectionPage"
        name="Blog"
        description="Insights on SAP data archiving, migration, governance, and enterprise data management."
        path="/blog"
        breadcrumbs={[{ name: "Home", path: "/" }, { name: "Blog", path: "/blog" }]}
      />
      <Navigation />

      {/* Hero */}
      <section className="pt-32 pb-8" data-section="hero">
        <div className="max-w-6xl mx-auto px-8">
          <h1 className="text-3xl sm:text-4xl font-bold text-foreground mb-4" data-reveal>
            Blogs
          </h1>
          <p className="text-lg leading-[28px] text-muted-foreground">
            Insights on SAP data archiving, migration, governance, and
            enterprise data management.
          </p>
        </div>
      </section>

      {/* Post List + Sidebar */}
      <section className="pb-20" data-section="detail">
        <div className="max-w-6xl mx-auto px-8 grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_260px] gap-12">
          <BlogSidebar collection />
          <div className="min-w-0 lg:col-start-1 lg:row-start-1">
            <div className="space-y-12">
              {visiblePosts.map((post) => (
                <BlogCard key={post.slug} post={post} />
              ))}
            </div>

            {hasMore && (
              <div className="flex justify-center mt-12">
                <Button
                  variant="outline"
                  onClick={() => setVisibleCount((n) => n + POSTS_PER_PAGE)}
                >
                  Load more
                </Button>
              </div>
            )}
          </div>

        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Blog;
