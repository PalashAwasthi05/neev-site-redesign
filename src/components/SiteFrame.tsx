import { type ReactNode } from "react";
import { useLocation } from "react-router-dom";
import { useLandingMotion } from "@/hooks/useLandingMotion";
import "@/styles/interior.css";
import "@/styles/solution-spreads.css";

/** Shared design surface; route contents remain the original source of copy. */
export default function SiteFrame({ children }: { children: ReactNode }) {
  const { pathname } = useLocation();
  const path = pathname.replace(/\/$/, "") || "/";
  if (path === "/") return <>{children}</>;
  return <InteriorFrame key={path} path={path}>{children}</InteriorFrame>;
}

function InteriorFrame({path, children}: {path: string; children: ReactNode}) {
  const motionRef = useLandingMotion();
  const article = /^\/(blog|news|case-studies)\//.test(path) && !/\/(category|tag)\//.test(path);
  const collection = /^\/(blog|news|case-studies)(\/|$)/.test(path) && !article;
  const company = ["/about-us", "/careers", "/contact"].includes(path);
  return <div ref={motionRef} className={`interior-site ${article ? "editorial-page" : collection ? "collection-page" : company ? "company-page" : "product-page"}`}
    data-page={path.slice(1).replace(/\//g, "-")} key={path}>{children}</div>;
}
