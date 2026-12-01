import { Children, cloneElement, isValidElement, useEffect, useRef, useState, type HTMLAttributes, type ReactNode } from "react";
import "@/styles/editorial-details.css";

function textOf(node: ReactNode): string {
  return Children.toArray(node).map(child =>
    isValidElement(child) ? textOf(child.props.children) : String(child)
  ).join("");
}

type Props = {
  children: ReactNode;
  supplemental?: ReactNode;
  policy?: boolean;
};

export default function ArticleSections({ children, supplemental, policy = false }: Props) {
  const rail = useRef<HTMLElement>(null);
  const [current, setCurrent] = useState("");
  useEffect(() => {
    const links = rail.current?.querySelectorAll<HTMLAnchorElement>('a[href^="#"]');
    if (!links?.length) return;
    const headings = Array.from(links, link => document.getElementById(link.hash.slice(1)))
      .filter((heading): heading is HTMLElement => heading !== null);
    let frame = 0;
    const update = () => {
      frame = 0;
      const passed = headings.filter(heading => heading.getBoundingClientRect().top <= 125);
      setCurrent(passed[passed.length - 1]?.id ?? "");
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [children]);

  const entries: { label: string; id: string }[] = [];
  const content = Children.map(children, child => {
    if (!isValidElement<HTMLAttributes<HTMLElement>>(child)) return child;
    if (child.type === "ul") {
      const items = Children.toArray(child.props.children);
      const labeled = items.length > 1 && items.every(item => {
        if (!isValidElement(item) || item.type !== "li") return false;
        const first = Children.toArray(item.props.children)[0];
        return isValidElement(first) && first.type === "strong";
      });
      if (labeled) return cloneElement(child, { className: `evidence-list ${child.props.className || ""}` });
    }
    const label = child.type === "h2" ? textOf(child.props.children) : policy ? child.props.title : undefined;
    if (typeof label !== "string" || !label.trim()) return child;
    const stem = label.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    const id = child.props.id || `section-${entries.length + 1}-${stem}`;
    entries.push({ label, id });
    return cloneElement(child, { id });
  });

  return <div className="reading-layout">
    {entries.length > 1 && <nav ref={rail} className="reading-outline" aria-label={policy ? "Privacy policy sections" : "Article sections"}>
      <ol>{entries.map(entry => <li key={entry.id}><a aria-current={current === entry.id ? "location" : undefined} href={`#${entry.id}`}>{entry.label}</a></li>)}</ol>
    </nav>}
    <div className={policy ? "policy-copy" : "prose-blog reading-copy"}>{content}</div>
    {supplemental && <div className="reading-resources">{supplemental}</div>}
  </div>;
}
