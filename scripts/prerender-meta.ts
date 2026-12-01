/**
 * Build-time prerendering of per-route <head> metadata.
 *
 * Runs after `vite build` (postbuild hook). For every static route in
 * src/App.tsx it writes dist/<route>/index.html — a copy of the SPA shell with
 * that route's title, description, canonical, og:title, og:description, og:url
 * and og:image/twitter:image substituted in. Non-JS crawlers (social preview
 * bots, some AI crawlers) then see correct per-page metadata; the SPA still
 * boots and takes over normally on the client.
 *
 * Works with any static host that resolves /path -> /path/index.html
 * (Azure Static Web Apps, GitHub Pages, Netlify, Lovable hosting).
 */

import { readFileSync, writeFileSync, mkdirSync, existsSync } from "fs";
import { resolve, dirname, join } from "path";
import { fileURLToPath, pathToFileURL } from "url";
import {
  getAllCategories,
  getAllTags,
  categorySlug,
  tagSlug,
} from "../src/data/blogTaxonomy";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(__dirname, "..");
const DIST = join(ROOT, "dist");
const BASE_URL = "https://neevdata.com";
/** Fallback og:image when a page has no hero image of its own. */
const DEFAULT_OG_IMAGE = `${BASE_URL}/neev-main-logo.png`;

/** Hard safety cap — publish rejects builds over 50k files. */
const MAX_PRERENDER_PAGES = 500;

// ---------------------------------------------------------------- helpers

// Build HTML entity strings at runtime so the source never contains a raw
// entity that tooling might rewrite.
const ENT_AMP = "&" + "amp;";
const ENT_LT = "&" + "lt;";
const ENT_GT = "&" + "gt;";
const ENT_QUOT = "&" + "quot;";

const decodeEntities = (s: string) =>
  s
    .replace(new RegExp(ENT_AMP, "g"), "&")
    .replace(new RegExp(ENT_LT, "g"), "<")
    .replace(new RegExp(ENT_GT, "g"), ">")
    .replace(new RegExp(ENT_QUOT, "g"), '"')
    .replace(/&#39;/g, "'");

const escapeAttr = (s: string) =>
  s
    .replace(/&/g, ENT_AMP)
    .replace(/</g, ENT_LT)
    .replace(/>/g, ENT_GT)
    .replace(/"/g, ENT_QUOT);

const escapeHtml = (s: string) =>
  s.replace(/&/g, ENT_AMP).replace(/</g, ENT_LT).replace(/>/g, ENT_GT);

/** Reads a JS string literal value for `key:` inside an object literal. */
function readStringField(src: string, key: string): string | undefined {
  const re = new RegExp(`\\b${key}\\s*:\\s*((?:"(?:[^"\\\\]|\\\\.)*"|'(?:[^'\\\\]|\\\\.)*'|\`(?:[^\`\\\\]|\\\\.)*\`)(?:\\s*\\+\\s*(?:"(?:[^"\\\\]|\\\\.)*"|'(?:[^'\\\\]|\\\\.)*'|\`(?:[^\`\\\\]|\\\\.)*\`))*)`, "s");
  const m = src.match(re);
  if (!m) return undefined;
  const joined = m[1]
    .split(/\s*\+\s*/)
    .map((lit) => lit.slice(1, -1))
    .join("")
    .replace(/\\"/g, '"')
    .replace(/\\'/g, "'")
    .replace(/\\n/g, " ")
    .trim();
  return joined || undefined;
}

interface PageMeta {
  title?: string;
  description?: string;
  /** Absolute og:image URL, when resolvable. */
  image?: string;
}

/** Extracts <title> / meta description from a page component's <Helmet>. */
function extractPageMeta(src: string): PageMeta {
  const meta: PageMeta = {};

  const titleMatch = src.match(/<title>([\s\S]*?)<\/title>/);
  if (titleMatch) {
    let t = titleMatch[1].trim();
    // Handle <title>{"..."}</title> and <title>{`...`}</title>
    const expr = t.match(/^\{\s*(["'`])([\s\S]*?)\1\s*\}$/);
    if (expr) t = expr[2];
    if (t && !t.includes("{")) meta.title = decodeEntities(t.replace(/\s+/g, " ").trim());
  }

  const descMatch = src.match(
    /<meta\s+name="description"\s+content="([^"]*)"/,
  );
  if (descMatch) meta.description = decodeEntities(descMatch[1].replace(/\s+/g, " ").trim());

  return meta;
}

/**
 * Extracts metadata from content pages that render through a shared layout
 * (blog posts, news posts, case studies) driven by a `meta` object literal.
 */
function extractLayoutMeta(src: string, suffix: string): PageMeta {
  const seoTitle = readStringField(src, "seoTitle");
  const title = readStringField(src, "title");
  const description = readStringField(src, "description");
  return {
    title: seoTitle ?? (title ? `${title}${suffix}` : undefined),
    description,
  };
}

/** Layout components whose <title> is derived from the meta object. */
const LAYOUT_SUFFIXES: Array<[string, string]> = [
  ["BlogPostLayout", " | Neev"],
  ["NewsPostLayout", " | Neev"],
  ["CaseStudyLayout", " | Neev Customer Stories"],
];

// ----------------------------------------------------- image resolution

/**
 * Builds a map from import variable name -> source path for a component
 * source string. Only matches default imports (`import X from "..."`).
 */
function collectImports(src: string): Map<string, string> {
  const imports = new Map<string, string>();
  for (const m of src.matchAll(
    /import\s+([A-Za-z0-9_$]+)\s+from\s+"([^"]+)"/g,
  )) {
    imports.set(m[1], m[2]);
  }
  return imports;
}

/** Resolves an import specifier to a source path relative to the project root. */
function resolveImportPath(
  spec: string,
  fromFile: string,
): string | undefined {
  if (spec.startsWith("@/")) {
    return join("src", spec.slice(2));
  }
  if (spec.startsWith("./") || spec.startsWith("../")) {
    return join(dirname(fromFile), spec);
  }
  if (spec.startsWith("/")) {
    return spec.slice(1);
  }
  // Bare module / unknown — not an asset import.
  return undefined;
}

/** Looks up a source asset path in the Vite manifest and returns "/assets/..." */
function manifestPath(
  manifest: Record<string, { file: string }>,
  sourcePath: string,
): string | undefined {
  const entry = manifest[sourcePath] ?? manifest[`/${sourcePath}`];
  if (!entry) return undefined;
  return `/${entry.file}`;
}

/** Extracts the per-page og:image from a page or layout component. */
function extractImage(
  src: string,
  fromFile: string,
  manifest: Record<string, { file: string }>,
): string | undefined {
  const imports = collectImports(src);

  // Layout pages: `heroImage: <var>` in a meta object literal.
  const heroVarMatch = src.match(/\bheroImage\s*:\s*([A-Za-z0-9_$]+)/);
  if (heroVarMatch) {
    const spec = imports.get(heroVarMatch[1]);
    if (spec) {
      const resolved = resolveImportPath(spec, fromFile);
      if (resolved) {
        const file = manifestPath(manifest, resolved.replace(/\\/g, "/"));
        if (file) return `${BASE_URL}${file}`;
      }
    }
  }

  // Solution pages using SolutionHero: `imageSrc={<var>}`.
  const imageSrcMatch = src.match(/imageSrc\s*=\s*\{?\s*([A-Za-z0-9_$]+)\s*\}?/);
  if (imageSrcMatch) {
    const spec = imports.get(imageSrcMatch[1]);
    if (spec) {
      const resolved = resolveImportPath(spec, fromFile);
      if (resolved) {
        const file = manifestPath(manifest, resolved.replace(/\\/g, "/"));
        if (file) return `${BASE_URL}${file}`;
      }
    }
  }

  return undefined;
}

// ---------------------------------------------------------- route discovery

// The route table lives in src/AppRoutes.tsx so it can be shared between the
// browser entry (BrowserRouter) and the SSR entry (StaticRouter).
const appSrc = readFileSync(join(ROOT, "src/AppRoutes.tsx"), "utf8");

const imports = new Map<string, string>();
for (const m of appSrc.matchAll(
  /import\s+([A-Za-z0-9_$]+)\s+from\s+"(\.\/[^"]+)"/g,
)) {
  imports.set(m[1], m[2]);
}
// Lazy-loaded routes: const Foo = lazy(() => import("./pages/Foo"));
for (const m of appSrc.matchAll(
  /const\s+([A-Za-z0-9_$]+)\s*=\s*lazy\(\s*\(\)\s*=>\s*import\("(\.\/[^"]+)"\)\s*\)/g,
)) {
  imports.set(m[1], m[2]);
}

interface Route {
  path: string;
  component: string;
}

const routes: Route[] = [];
for (const m of appSrc.matchAll(
  /<Route\s+path="([^"]+)"\s+element=\{<([A-Za-z0-9_$]+)\s*\/>\}/g,
)) {
  const [, path, component] = m;
  if (path.includes(":") || path === "*") continue; // dynamic / catch-all
  routes.push({ path, component });
}

// --------------------------------------------------------------- prerender

if (!existsSync(join(DIST, "index.html"))) {
  console.warn("[prerender-meta] dist/index.html not found — skipping.");
  process.exit(0);
}

const shell = readFileSync(join(DIST, "index.html"), "utf8");

const manifestFile = join(DIST, ".vite", "manifest.json");
const manifest = existsSync(manifestFile)
  ? (JSON.parse(readFileSync(manifestFile, "utf8")) as Record<string, { file: string }>)
  : {};
if (!existsSync(manifestFile)) {
  console.warn(
    "[prerender-meta] Vite manifest not found — og:image will use the logo fallback.",
  );
}

const applyMeta = (html: string, url: string, meta: PageMeta) => {
  let out = html;

  if (meta.title) {
    const t = escapeHtml(meta.title);
    out = out.replace(/<title>[\s\S]*?<\/title>/, `<title>${t}</title>`);
    out = out.replace(
      /<meta property="og:title"[\s\S]*?\/>/,
      `<meta property="og:title" content="${escapeAttr(meta.title)}" />`,
    );
  }

  if (meta.description) {
    const d = escapeAttr(meta.description);
    out = out.replace(
      /<meta name="description"[\s\S]*?\/>/,
      `<meta name="description" content="${d}" />`,
    );
    out = out.replace(
      /<meta property="og:description"[\s\S]*?\/>/,
      `<meta property="og:description" content="${d}" />`,
    );
  }

  out = out.replace(
    /<meta property="og:url"[\s\S]*?\/>/,
    `<meta property="og:url" content="${url}" />\n  <link rel="canonical" href="${url}" />`,
  );

  const image = meta.image ?? DEFAULT_OG_IMAGE;
  out = out.replace(
    /<meta property="og:image"[^>]*\/>/,
    `<meta property="og:image" content="${image}" />`,
  );
  out = out.replace(
    /<meta name="twitter:image"[^>]*\/>/,
    `<meta name="twitter:image" content="${image}" />`,
  );

  return out;
};

// ------------------------------------------------------------- body render
// The SSR bundle (dist-ssr/entry-prerender.js, produced by `vite build --ssr`)
// renders each route's React tree to HTML so crawlers that don't execute JS
// see real content — headings, copy and links — instead of an empty #root.

interface RenderResult {
  html: string;
  head: string;
}

type RenderFn = (url: string) => Promise<RenderResult | string>;

let renderRoute: RenderFn | undefined;
const SSR_ENTRY = join(ROOT, "dist-ssr", "entry-prerender.js");

if (existsSync(SSR_ENTRY)) {
  try {
    const mod = (await import(pathToFileURL(SSR_ENTRY).href)) as {
      render?: RenderFn;
    };
    renderRoute = mod.render;
  } catch (error) {
    console.warn(
      "[prerender-meta] Failed to load the SSR bundle — falling back to head-only output.",
      error,
    );
  }
} else {
  console.warn(
    "[prerender-meta] dist-ssr/entry-prerender.js not found — head-only output. Run `vite build --ssr src/entry-prerender.tsx --outDir dist-ssr`.",
  );
}

let bodyRendered = 0;
let bodyFailed = 0;

/**
 * Renders `routePath` and substitutes the markup into <div id="root">.
 * A failure is never fatal — the page falls back to the head-only shell.
 */
async function applyBody(html: string, routePath: string): Promise<string> {
  if (!renderRoute) return html;
  try {
    const result = await renderRoute(routePath);
    const markup = typeof result === "string" ? result : result.html;
    const head = typeof result === "string" ? "" : result.head;
    if (!markup.trim()) {
      bodyFailed++;
      return html;
    }
    bodyRendered++;
    let out = html.replace(
      /<div id="root"><\/div>/,
      `<div id="root">${markup}</div>`,
    );

    // Only the JSON-LD blocks are taken from Helmet — title/description/og
    // tags are already written by applyMeta, and duplicating them would
    // create the multi-tag issues the head handling exists to prevent.
    const jsonLd = (
      head.match(
        /<script[^>]*type="application\/ld\+json"[^>]*>[\s\S]*?<\/script>/g,
      ) ?? []
    ).join("\n  ");
    if (jsonLd) {
      out = out.replace("</head>", `  ${jsonLd}\n  </head>`);
    }
    return out;
  } catch (error) {
    bodyFailed++;
    console.warn(
      `[prerender-meta] Body render failed for ${routePath} — head-only.`,
      error instanceof Error ? error.message : error,
    );
    return html;
  }
}

let written = 0;
let skipped = 0;


for (const route of routes) {
  if (written >= MAX_PRERENDER_PAGES) {
    console.warn(
      `[prerender-meta] Reached MAX_PRERENDER_PAGES (${MAX_PRERENDER_PAGES}) — stopping.`,
    );
    break;
  }

  const rel = imports.get(route.component);
  if (!rel) {
    skipped++;
    continue;
  }

  const file = join(ROOT, "src", rel.replace(/^\.\//, "") + ".tsx");
  if (!existsSync(file)) {
    skipped++;
    continue;
  }

  const fromFile = join("src", rel.replace(/^\.\//, "") + ".tsx");
  const src = readFileSync(file, "utf8");
  const layout = LAYOUT_SUFFIXES.find(([name]) =>
    new RegExp(`\\b${name}\\b`).test(src),
  );
  const meta = layout
    ? extractLayoutMeta(src, layout[1])
    : extractPageMeta(src);

  const image = extractImage(src, fromFile.replace(/\\/g, "/"), manifest);
  if (image) meta.image = image;

  if (!meta.title && !meta.description && !meta.image) {
    skipped++;
    continue;
  }

  const url = route.path === "/" ? `${BASE_URL}/` : `${BASE_URL}${route.path.replace(/\/?$/, "/")}`;
  const html = await applyBody(applyMeta(shell, url, meta), route.path);

  const outPath =
    route.path === "/"
      ? join(DIST, "index.html")
      : join(DIST, route.path.replace(/^\//, ""), "index.html");

  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, html, "utf8");
  written++;
}

// ------------------------------------------- blog category & tag pages
// These routes are dynamic (:slug) so the loop above skips them. Without a
// prerendered file they fall back to the root shell, whose canonical points at
// the homepage. Write a self-referencing, noindexed shell for each instead.

const addNoindex = (html: string) =>
  html.replace(
    /<link rel="canonical"([^>]*)\/>/,
    `<link rel="canonical"$1/>\n  <meta name="robots" content="noindex, follow" />`,
  );

const taxonomyPages: Array<{ path: string; meta: PageMeta }> = [
  ...getAllCategories().map((c) => ({
    path: `/blog/category/${categorySlug(c)}`,
    meta: {
      title: `${c} — Blog | Neev`,
      description: `Blog posts from Neev in the ${c} category.`,
    } as PageMeta,
  })),
  ...getAllTags().map((t) => ({
    path: `/blog/tag/${tagSlug(t)}`,
    meta: {
      title: `#${t} — Blog | Neev`,
      description: `Blog posts from Neev tagged with ${t}.`,
    } as PageMeta,
  })),
];

for (const page of taxonomyPages) {
  const url = `${BASE_URL}${page.path.replace(/\/?$/, "/")}`;
  const html = await applyBody(
    addNoindex(applyMeta(shell, url, page.meta)),
    page.path,
  );
  const outPath = join(DIST, page.path.replace(/^\//, ""), "index.html");
  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, html, "utf8");
  written++;
}

console.log(
  `[prerender-meta] Wrote ${written} page(s); skipped ${skipped} route(s) without extractable metadata.`,
);
console.log(
  `[prerender-meta] Body rendered for ${bodyRendered} page(s); ${bodyFailed} fell back to head-only.`,
);

