import { Link } from "react-router-dom";
import { Calendar, User, ArrowRight } from "lucide-react";
import {
  getTaxonomy,
  categorySlug,
  tagSlug,
} from "@/data/blogTaxonomy";

export interface BlogCardPost {
  title: string;
  slug: string;
  excerpt: string;
  date: string;
  isoDate: string;
  author: string;
  image: string;
  imageAlt: string;
}

interface BlogCardProps {
  post: BlogCardPost;
}

const BlogCard = ({ post }: BlogCardProps) => {
  const taxonomy = getTaxonomy(post.slug);
  const category = taxonomy?.category;
  const tags = taxonomy?.tags ?? [];

  return (
    <article className="resource-card grid md:grid-cols-5 gap-8 items-start">
      <Link
        to={`/blog/${post.slug}/`}
        className="md:col-span-2 overflow-hidden rounded-xl group block"
      >
        <img
          src={post.image}
          alt={post.imageAlt}
          loading="lazy"
          width={1500}
          height={1000}
          className="w-full h-auto aspect-[3/2] object-cover rounded-xl group-hover:scale-105 transition-transform duration-300"
        />

      </Link>
      <div className="md:col-span-3">
        <div className="flex items-center gap-3 text-sm text-muted-foreground mb-3 flex-wrap">
          <span className="inline-flex items-center gap-1">
            <Calendar className="w-3.5 h-3.5" />
            {post.date}
          </span>
          <span className="inline-flex items-center gap-1">
            <User className="w-3.5 h-3.5" />
            {post.author}
          </span>
          {category && (
            <Link
              to={`/blog/category/${categorySlug(category)}/`}
              className="px-2 py-0.5 rounded-full bg-primary/10 text-primary text-xs font-medium hover:bg-primary/20 transition-colors"
            >
              {category}
            </Link>
          )}
          {tags.slice(0, 2).map((t) => (
            <Link
              key={t}
              to={`/blog/tag/${tagSlug(t)}/`}
              className="px-2 py-0.5 rounded-full bg-muted text-muted-foreground text-xs font-medium hover:bg-primary/10 hover:text-primary transition-colors"
            >
              #{t}
            </Link>
          ))}
        </div>
        <Link to={`/blog/${post.slug}/`} className="group block">
          <h2 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors mb-3 leading-snug">
            {post.title}
          </h2>
          <p className="text-muted-foreground leading-relaxed mb-4">
            {post.excerpt}
          </p>
          <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary">
            Read more{" "}
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </span>
        </Link>
      </div>
    </article>
  );
};

export default BlogCard;
