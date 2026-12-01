import "@/styles/editorial-details.css";
import { useEffect, useRef, type ReactNode } from "react";
import { ChevronDown } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import {
  getAllCategories,
  categorySlug,
  slugsInCategory,
} from "@/data/blogTaxonomy";
import { getSortedPosts } from "@/data/blogPostsList";

interface BlogSidebarProps {
  /** Number of recent posts to show under Archives. */
  recentCount?: number;
  collection?: boolean;
}

function IndexGroup({ title, collapsible, expandOnDesktop = false, children }: {
  title: string;
  collapsible: boolean;
  expandOnDesktop?: boolean;
  children: ReactNode;
}) {
  const details = useRef<HTMLDetailsElement>(null);
  useEffect(() => {
    if (!collapsible || !expandOnDesktop) return;
    const desktop = window.matchMedia("(min-width: 1024px)");
    const sync = () => {
      if (details.current) details.current.open = desktop.matches;
    };
    sync();
    desktop.addEventListener("change", sync);
    return () => desktop.removeEventListener("change", sync);
  }, [collapsible, expandOnDesktop]);

  const heading = <h2 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-4">{title}</h2>;
  if (!collapsible) return <div>{heading}{children}</div>;
  return (
    <details ref={details} className="blog-index-group">
      <summary>{heading}<ChevronDown aria-hidden="true" size={16} /></summary>
      {children}
    </details>
  );
}

const BlogSidebar = ({ recentCount = 8, collection = false }: BlogSidebarProps) => {
  const { pathname } = useLocation();
  const categories = getAllCategories();
  const counts = categories.map(c => slugsInCategory(c).length);
  const largest = Math.max(1, ...counts);
  const recent = getSortedPosts().slice(0, recentCount);

  return (
    <aside className={collection ? "blog-index-rail self-start lg:col-start-2 lg:row-start-1" : "space-y-10 self-start"}>
      <IndexGroup title="Categories" collapsible={collection} expandOnDesktop>
        <ul className="topic-index">
          {categories.map((c, i) => {
            const slug = categorySlug(c);
            const to = `/blog/category/${slug}`;
            const isActive = pathname.replace(/\/$/, "") === to;
            return (
              <li key={c}>
                <Link
                  to={to + "/"}
                  aria-current={isActive ? "page" : undefined}
                  className={`block text-sm transition-colors ${
                    isActive
                      ? "text-primary font-medium"
                      : "text-foreground/80 hover:text-primary"
                  }`}
                >
                  <span>{c}</span><span className="topic-total" aria-label={`${counts[i]} posts`}>{counts[i]}</span>
                  <span className="topic-track" aria-hidden="true"><i style={{ width: `${counts[i] / largest * 100}%` }} /></span>
                </Link>
              </li>
            );
          })}
        </ul>
      </IndexGroup>

      <IndexGroup title="Archives" collapsible={collection}>
        <ul className="space-y-3">
          {recent.map((post) => (
            <li key={post.slug}>
              <Link
                to={`/blog/${post.slug}/`}
                className="block group"
              >
                <span className="block text-sm text-foreground/80 group-hover:text-primary transition-colors leading-snug">
                  {post.title}
                </span>
                <span className="block text-xs text-muted-foreground mt-1">
                  {post.date}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </IndexGroup>
    </aside>
  );
};

export default BlogSidebar;
