import { useState, useRef, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { ChevronDownIcon } from "@heroicons/react/24/outline";
import { caseStudies } from "@/data/caseStudies";
import neevLogo from "@/assets/logos/neev-full.png";
import "@/styles/navigation.css";

type NavEntry = {
  title: string;
  description: string;
  href: string;
  subItems?: NavEntry[];
};

type Group = "solutions" | "contentSuite" | "resources";
type Disclosure = { group: Group; pinned: boolean };

type MenuColumn = { label: string; entries: NavEntry[] };

const groups: Record<Group, { columns: MenuColumn[]; featuredStory: string }> = {
  solutions: {
    featuredStory: "streamlining-s4hana-migration-large-beverage-bottling-company",
    columns: [
      {
        label: "Archiving & migration",
        entries: [
          {
            title: "S/4HANA Migration",
            description: "Empower seamless enterprise data management",
            href: "/s4-hana-migration/"
          },
          {
            title: "Data Archiving as a Service",
            description: "Integrate archiving inside SAP",
            href: "/daaas/"
          },
          {
            title: "Archive Platform",
            description: "Serverless archiving solution for SAP",
            href: "/archive-platform/"
          },
          {
            title: "Legacy System Decommissioning",
            description: "Retire systems while preserving access",
            href: "/decommissioning-legacy-systems/"
          },
        ],
      },
      {
        label: "Management & automation",
        entries: [
          {
            title: "Data Volume Management",
            description: "Optimize data footprint and boost performance",
            href: "/data-volume-management-sap/",
            subItems: [
              {
                title: "Data Archiving Solutions",
                description: "Enterprise archive data solutions for SAP and beyond",
                href: "/data-archiving-solutions/",
                subItems: [
                  {
                    title: "Archive Platform",
                    description: "Serverless archiving solution for SAP",
                    href: "/archive-platform/"
                  },
                  {
                    title: "Archive Automation",
                    description: "Automate your archiving processes",
                    href: "/archive-automation/"
                  }
                ]
              },
              {
                title: "Data Volume Analysis",
                description: "Identify system footprint reduction opportunities",
                href: "/data-volume-management/data-volume-analysis/"
              },
              {
                title: "Monitoring",
                description: "Monitor data volume in real-time",
                href: "/data-volume-management/monitoring/"
              },
              {
                title: "Archive Data Retrieval",
                description: "Retrieve archived data efficiently",
                href: "/sap-retrieve-archive-data/"
              }
            ]
          },
          {
            title: "Data Governance",
            description: "End-to-end data governance solutions",
            href: "/data-governance-compliance/",
            subItems: [
              {
                title: "Data Masking",
                description: "Protect sensitive data in SAP ECC and S/4HANA",
                href: "/data-masking-sap-ecc-sap-hana/"
              },
              {
                title: "Data Purging and Disposition",
                description: "Defensible deletion and retention enforcement",
                href: "/data-purging-disposition/"
              },
              {
                title: "Data Carve Out",
                description: "Separate and migrate data for divestitures",
                href: "/data-carve-out/"
              }
            ]
          },
          {
            title: "Document Automation",
            description: "AI-driven document workflows",
            href: "/document-automation-solution/"
          },
          {
            title: "Consulting",
            description: "Expert guidance tailored to your needs",
            href: "/consulting/"
          },
        ],
      },
    ],
  },
  contentSuite: {
    featuredStory: "enhancing-sap-data-archiving-with-neevs-cloud-based-solutions",
    columns: [
      {
        label: "Platform overview",
        entries: [
          {
            title: "Neev Content Suite",
            href: "/neev-content-suite/",
            description: "Overview of the full product suite"
          },
        ],
      },
      {
        label: "Deployment options",
        entries: [
          {
            title: "Content Suite in Cloud",
            href: "/content-suite-in-cloud/",
            description: "Cloud-native content management solution"
          },
          {
            title: "Content Suite in SAP",
            href: "/content-suite-in-sap/",
            description: "Integrated SAP archiving and content management"
          },
        ],
      },
    ],
  },
  resources: {
    featuredStory: "how-terrapure-transformed-its-content-management",
    columns: [
      {
        label: "Insights & news",
        entries: [
          {
            title: "Blogs",
            href: "/blog/",
            description: "Insights and expertise from our team"
          },
          {
            title: "News",
            href: "/news/",
            description: "Latest company updates and announcements"
          },
        ],
      },
      {
        label: "Customer resources",
        entries: [
          {
            title: "Case Studies",
            href: "/case-studies/",
            description: "Success stories from our clients"
          },
          {
            title: "Customer Support",
            href: "https://neevdata.atlassian.net/servicedesk/customer/portal/1",
            description: "Get help from our support team"
          },
        ],
      },
    ],
  },
};
const topLinks: { title: string; href?: string; group?: Group }[] = [
  { title: "Home", href: "/" },
  { title: "Solutions", group: "solutions" },
  { title: "Content Suite", group: "contentSuite", href: "/neev-content-suite/" },
  { title: "About Us", href: "/about-us/" },
  { title: "Resources", group: "resources" },
];

function matchesPath(path: string, href: string) {
  const target = href.replace(/\/$/, "");
  return href === "/" ? path === "/" : path === target || path.startsWith(target + "/");
}

function includesPage(entries: NavEntry[], path: string): boolean {
  return entries.some(entry => matchesPath(path, entry.href) || (entry.subItems && includesPage(entry.subItems, path)));
}

function NavDestination({ entry, path }: { entry: NavEntry; path: string }) {
  const external = entry.href.startsWith("https://");
  const exact = path.replace(/\/$/, "") === entry.href.replace(/\/$/, "");
  return <a href={entry.href} className="nav-destination"
    data-current={matchesPath(path, entry.href) || undefined} aria-current={exact ? "page" : undefined}
    {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
    <span className="nav-entry-title">{entry.title}</span>
    <span className="nav-entry-description">{entry.description}</span>
  </a>;
}

function RelatedLinks({ entries, path }: { entries: NavEntry[]; path: string }) {
  return <ul className="nav-related-links">
    {entries.map(entry => <li key={entry.href}>
      <NavDestination entry={entry} path={path} />
      {entry.subItems && <RelatedLinks entries={entry.subItems} path={path} />}
    </li>)}
  </ul>;
}

function MenuEntry({ entry, path, scope, expanded, onToggle }: {
  entry: NavEntry; path: string; scope: string; expanded: boolean; onToggle: () => void;
}) {
  const toggleRef = useRef<HTMLButtonElement>(null);
  if (!entry.subItems) return <li><NavDestination entry={entry} path={path} /></li>;
  const id = `nav-${scope}-family-${entry.href.split("/")[1]}`;
  return <li onKeyDown={event => {
    if (expanded && event.key === "Escape") {
      event.stopPropagation();
      onToggle();
      toggleRef.current?.focus();
    }
  }}>
    <div className="nav-family-row">
      <NavDestination entry={entry} path={path} />
      <button ref={toggleRef} className="nav-family-toggle" type="button" aria-expanded={expanded}
        aria-label={`Show ${entry.title} pages`} aria-controls={id} onClick={onToggle}>
        <ChevronDownIcon aria-hidden="true" />
      </button>
    </div>
    <div id={id} className="nav-fold" data-open={expanded} aria-hidden={!expanded}
      {...(!expanded ? { inert: "" } : {})}>
      <div className="nav-fold-clip"><RelatedLinks entries={entry.subItems} path={path} /></div>
    </div>
  </li>;
}

function MenuContents({ group, path, mobile = false }: { group: Group; path: string; mobile?: boolean }) {
  const [family, setFamily] = useState<string | null>(null);
  const { columns, featuredStory } = groups[group];
  const story = caseStudies.find(study => study.slug === featuredStory);
  return <div className="nav-menu-layout">
    {columns.map(column => <div key={column.label} className="nav-menu-column">
      <div className="nav-column-label">{column.label}</div>
      <ul className="nav-menu-links" aria-label={column.label}>
        {column.entries.map(entry => <MenuEntry key={entry.href} entry={entry} path={path}
          scope={mobile ? "mobile" : "desktop"} expanded={family === entry.href}
          onToggle={() => setFamily(current => current === entry.href ? null : entry.href)} />)}
      </ul>
    </div>)}
    {story && <div className="nav-menu-feature">
      <a className="nav-story-link" href={`/case-studies/${story.slug}/`}>
        <span className="nav-story-photo"><img src={story.image} alt="" loading="lazy" decoding="async" /></span>
        <span className="nav-column-label">Case Studies</span>
        <span className="nav-story-title">{story.title}<ArrowUpRight aria-hidden="true" /></span>
      </a>
    </div>}
  </div>;
}

export default function Navigation() {
  const path = useLocation().pathname;
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileVisited, setMobileVisited] = useState(false);
  const [disclosure, setDisclosure] = useState<Disclosure | null>(null);
  const navRef = useRef<HTMLElement>(null);
  const mobileToggle = useRef<HTMLButtonElement>(null);
  const leaveTimeout = useRef<ReturnType<typeof setTimeout>>();

  function cancelLeave() {
    clearTimeout(leaveTimeout.current);
  }
  function close() {
    cancelLeave();
    setDisclosure(null);
    setMobileOpen(false);
  }
  function toggle(group: Group) {
    cancelLeave();
    setDisclosure(current => current?.group === group && current.pinned ? null : { group, pinned: true });
  }

  useEffect(() => {
    // Switching between the desktop panel and the mobile sheet starts with a clean disclosure.
    const layout = window.matchMedia("(min-width: 1024px)");
    layout.addEventListener("change", close);
    return () => { layout.removeEventListener("change", close); cancelLeave(); };
  }, []);

  useEffect(() => { close(); }, [path]);
  useEffect(() => {
    if (!disclosure && !mobileOpen) return;
    function outside(event: PointerEvent) {
      if (event.target instanceof Node && !navRef.current?.contains(event.target)) close();
    }
    function escape(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      const hasFocus = navRef.current?.contains(document.activeElement);
      if (disclosure) {
        const id = `nav-${mobileOpen ? "mobile" : "desktop"}-toggle-${disclosure.group}`;
        setDisclosure(null);
        if (hasFocus) document.getElementById(id)?.focus();
      } else {
        setMobileOpen(false);
        if (hasFocus) mobileToggle.current?.focus();
      }
      cancelLeave();
    }
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("keydown", escape);
    };
  }, [disclosure, mobileOpen]);

  function desktopGroup(title: string, group: Group, href?: string) {
    const open = disclosure?.group === group;
    const active = groups[group].columns.some(column => includesPage(column.entries, path));
    const panelId = `nav-desktop-panel-${group}`;
    return <div key={group} className="nav-junction" data-group={group} data-open={open || undefined}
      onPointerEnter={event => {
        if (event.pointerType !== "mouse") return;
        cancelLeave();
        setDisclosure(current => current?.group === group ? current : { group, pinned: false });
      }}
      onPointerLeave={event => {
        if (event.pointerType !== "mouse" || disclosure?.pinned || document.getElementById(panelId)?.contains(document.activeElement)) return;
        cancelLeave();
        leaveTimeout.current = setTimeout(() => setDisclosure(current => current?.group === group && !current.pinned ? null : current), 140);
      }}
      onBlur={event => {
        if (open && !event.currentTarget.contains(event.relatedTarget)) {
          cancelLeave();
          setDisclosure(null);
        }
      }}>
      {href && <a className="nav-top-label" href={href} data-current={active || undefined}>{title}</a>}
      <button id={`nav-desktop-toggle-${group}`} type="button" className={href ? "nav-split-toggle" : "nav-top-label nav-top-toggle"}
        aria-label={href ? `Show ${title} pages` : undefined}
        aria-expanded={open} aria-controls={panelId} data-current={active || undefined}
        onClick={() => toggle(group)} onKeyDown={event => {
          if (event.key !== "ArrowDown") return;
          event.preventDefault();
          cancelLeave();
          setDisclosure({ group, pinned: true });
          requestAnimationFrame(() => document.querySelector<HTMLAnchorElement>(`#${panelId} a`)?.focus());
        }}>
        {!href && title}<ChevronDownIcon aria-hidden="true" />
      </button>
      <div id={panelId} className={`nav-dropdown nav-dropdown-${group}`} hidden={!open}
        {...(!open ? { inert: "" } : {})}>
        <MenuContents group={group} path={path} />
      </div>
    </div>;
  }

  return <nav ref={navRef} className="neev-nav fixed inset-x-0 top-0 z-50" aria-label="Main navigation"
    onBlur={event => {
      if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) close();
    }}>
    <div className="mx-auto">
      <div className="flex items-center justify-between">
        <Link to="/" aria-label="Neev Home"><img src={neevLogo} alt="Neev" width="92" height="29" decoding="async" /></Link>
        <div className="hidden md:flex items-center justify-center flex-1 nav-desktop-links">
          {topLinks.map(item => item.group ? desktopGroup(item.title, item.group, item.href) :
            <a key={item.title} href={item.href} className="nav-top-label" data-current={matchesPath(path, item.href!) || undefined}>{item.title}</a>)}
        </div>
        <div className="hidden md:flex items-center"><a href="/contact/" className="nav-contact">Contact</a></div>
        <button ref={mobileToggle} className="md:hidden nav-mobile-toggle" type="button" aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen} aria-controls="nav-mobile-sheet" onClick={() => {
            setDisclosure(null);
            setMobileVisited(true);
            setMobileOpen(value => !value);
          }}>
          {mobileOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
      </div>
    </div>
    <div id="nav-mobile-sheet" className="nav-mobile-sheet" hidden={!mobileOpen}
      {...(!mobileOpen ? { inert: "" } : {})}>
      {mobileVisited && <>{topLinks.map(item => {
        const group = item.group;
        if (!group) return <a key={item.title} className="nav-mobile-label" href={item.href} data-current={matchesPath(path, item.href!) || undefined} onClick={close}>{item.title}</a>;
        const open = disclosure?.group === group;
        return <div key={group}>
          <button type="button" id={`nav-mobile-toggle-${group}`} className="nav-mobile-label" onClick={() => toggle(group)}
            data-current={groups[group].columns.some(column => includesPage(column.entries, path)) || undefined} aria-expanded={open} aria-controls={`nav-mobile-panel-${group}`}>
            {item.title}<ChevronDownIcon aria-hidden="true" />
          </button>
          <div id={`nav-mobile-panel-${group}`} className="nav-fold" data-open={open} aria-hidden={!open}
            {...(!open ? { inert: "" } : {})}>
            <div className="nav-fold-clip"><div className="nav-mobile-panel"><MenuContents group={group} path={path} mobile /></div></div>
          </div>
        </div>;
      })}
      <a href="/contact/" className="nav-mobile-contact" onClick={close}>Contact</a></>}
    </div>
  </nav>;
}
