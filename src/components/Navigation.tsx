import { useState, useRef, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import {
  CloudArrowUpIcon,
  ServerStackIcon,
  UserGroupIcon,
  BriefcaseIcon,
  CalculatorIcon,
  CheckBadgeIcon,
  CodeBracketSquareIcon,
  CubeTransparentIcon,
  CloudIcon,
  CircleStackIcon,
  NewspaperIcon,
  DocumentTextIcon,
  BookOpenIcon,
  ChevronDownIcon,
  ArrowPathIcon,
  ChartBarIcon,
  FolderArrowDownIcon,
  EyeSlashIcon,
  TrashIcon,
  ScissorsIcon,
  LifebuoyIcon,
} from "@heroicons/react/24/outline";
import neevLogo from "@/assets/logos/neev-full.png";
import "@/styles/navigation.css";

type NavEntry = {
  title: string;
  description: string;
  href: string;
  icon: typeof CloudIcon;
  subItems?: NavEntry[];
};

type Group = "solutions" | "contentSuite" | "resources";
type Disclosure = { group: Group; pinned: boolean };

const solutionsItems: NavEntry[] = [
  {
    icon: CloudArrowUpIcon,
    title: "S/4HANA Migration",
    description: "Empower seamless enterprise data management",
    href: "/s4-hana-migration/"
  },
  {
    icon: ServerStackIcon,
    title: "Data Archiving as a Service",
    description: "Integrate archiving inside SAP",
    href: "/daaas/"
  },
  {
    icon: UserGroupIcon,
    title: "Consulting",
    description: "Expert guidance tailored to your needs",
    href: "/consulting/"
  },
  {
    icon: BriefcaseIcon,
    title: "Archive Platform",
    description: "Serverless archiving solution for SAP",
    href: "/archive-platform/"
  },
  {
    icon: CalculatorIcon,
    title: "Data Volume Management",
    description: "Optimize data footprint and boost performance",
    href: "/data-volume-management-sap/",
    subItems: [
      {
        icon: BriefcaseIcon,
        title: "Data Archiving Solutions",
        description: "Enterprise archive data solutions for SAP and beyond",
        href: "/data-archiving-solutions/",
        subItems: [
          {
            icon: BriefcaseIcon,
            title: "Archive Platform",
            description: "Serverless archiving solution for SAP",
            href: "/archive-platform/"
          },
          {
            icon: ArrowPathIcon,
            title: "Archive Automation",
            description: "Automate your archiving processes",
            href: "/archive-automation/"
          }
        ]
      },
      {
        icon: ChartBarIcon,
        title: "Data Volume Analysis",
        description: "Identify system footprint reduction opportunities",
        href: "/data-volume-management/data-volume-analysis/"
      },
      {
        icon: ChartBarIcon,
        title: "Monitoring",
        description: "Monitor data volume in real-time",
        href: "/data-volume-management/monitoring/"
      },
      {
        icon: FolderArrowDownIcon,
        title: "Archive Data Retrieval",
        description: "Retrieve archived data efficiently",
        href: "/sap-retrieve-archive-data/"
      }
    ]
  },
  {
    icon: CheckBadgeIcon,
    title: "Data Governance",
    description: "End-to-end data governance solutions",
    href: "/data-governance-compliance/",
    subItems: [
      {
        icon: EyeSlashIcon,
        title: "Data Masking",
        description: "Protect sensitive data in SAP ECC and S/4HANA",
        href: "/data-masking-sap-ecc-sap-hana/"
      },
      {
        icon: TrashIcon,
        title: "Data Purging and Disposition",
        description: "Defensible deletion and retention enforcement",
        href: "/data-purging-disposition/"
      },
      {
        icon: ScissorsIcon,
        title: "Data Carve Out",
        description: "Separate and migrate data for divestitures",
        href: "/data-carve-out/"
      }
    ]
  },
  {
    icon: CodeBracketSquareIcon,
    title: "Document Automation",
    description: "AI-driven document workflows",
    href: "/document-automation-solution/"
  },
  {
    icon: CubeTransparentIcon,
    title: "Legacy System Decommissioning",
    description: "Retire systems while preserving access",
    href: "/decommissioning-legacy-systems/"
  },
];

const contentSuiteItems: NavEntry[] = [
  {
    icon: CubeTransparentIcon,
    title: "Neev Content Suite",
    href: "/neev-content-suite/",
    description: "Overview of the full product suite"
  },
  {
    icon: CloudIcon,
    title: "Content Suite in Cloud",
    href: "/content-suite-in-cloud/",
    description: "Cloud-native content management solution"
  },
  {
    icon: CircleStackIcon,
    title: "Content Suite in SAP",
    href: "/content-suite-in-sap/",
    description: "Integrated SAP archiving and content management"
  },
];

const resourcesItems: NavEntry[] = [
  {
    icon: BookOpenIcon,
    title: "Blogs",
    href: "/blog/",
    description: "Insights and expertise from our team"
  },
  {
    icon: NewspaperIcon,
    title: "News",
    href: "/news/",
    description: "Latest company updates and announcements"
  },
  {
    icon: DocumentTextIcon,
    title: "Case Studies",
    href: "/case-studies/",
    description: "Success stories from our clients"
  },
  {
    icon: LifebuoyIcon,
    title: "Customer Support",
    href: "https://neevdata.atlassian.net/servicedesk/customer/portal/1",
    description: "Get help from our support team"
  },
];

const groups = { solutions: solutionsItems, contentSuite: contentSuiteItems, resources: resourcesItems };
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

function NavDestination({ entry, path, featured = false }: { entry: NavEntry; path: string; featured?: boolean }) {
  const external = entry.href.startsWith("https://");
  const Icon = entry.icon;
  const exact = path.replace(/\/$/, "") === entry.href.replace(/\/$/, "");
  return (
    <a href={entry.href} className={`nav-destination${featured ? " nav-destination-feature" : ""}`}
      data-current={matchesPath(path, entry.href) || undefined} aria-current={exact ? "page" : undefined}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
      {featured ? <span className="nav-feature-print" aria-hidden="true" /> : <Icon className="nav-entry-mark" aria-hidden="true" />}
      <span className="nav-entry-copy">
        <span className="nav-entry-title">{entry.title}</span>
        <span className="nav-entry-description">{entry.description}</span>
      </span>
    </a>
  );
}

function EntryList({ entries, path, nested = false }: { entries: NavEntry[]; path: string; nested?: boolean }) {
  return (
    <ul className={nested ? "nav-entry-list nav-entry-list-nested" : "nav-entry-list"}>
      {entries.map(entry => <li key={entry.href}>
        <NavDestination entry={entry} path={path} />
        {entry.subItems && <EntryList entries={entry.subItems} path={path} nested />}
      </li>)}
    </ul>
  );
}

function SolutionFamily({ entry, path, mobile, expanded, onToggle }: {
  entry: NavEntry; path: string; mobile: boolean; expanded: boolean; onToggle: () => void;
}) {
  const toggleRef = useRef<HTMLButtonElement>(null);
  const id = `nav-mobile-family-${entry.href.split("/")[1]}`;
  return <div className="nav-solution-family" onKeyDown={event => {
    if (mobile && expanded && event.key === "Escape") {
      event.stopPropagation();
      onToggle();
      toggleRef.current?.focus();
    }
  }}>
    <div className="nav-family-heading">
      <NavDestination entry={entry} path={path} />
      {mobile && <button ref={toggleRef} type="button" className="nav-family-toggle"
        aria-label={`Show ${entry.title} pages`} aria-controls={id}
        aria-expanded={expanded} onClick={onToggle}><ChevronDownIcon aria-hidden="true" /></button>}
    </div>
    {mobile ? <div id={id} className="nav-fold" data-open={expanded} aria-hidden={!expanded}
      {...(!expanded ? { inert: "" } : {})}>
      <div className="nav-fold-clip"><EntryList entries={entry.subItems!} path={path} /></div>
    </div> : <EntryList entries={entry.subItems!} path={path} />}
  </div>;
}

function MenuContents({ group, path, mobile = false }: { group: Group; path: string; mobile?: boolean }) {
  const [family, setFamily] = useState<string | null>(null);
  if (group === "solutions") {
    return <div className="nav-solutions-index">
      <EntryList entries={solutionsItems.filter(entry => !entry.subItems)} path={path} />
      {solutionsItems.filter(entry => entry.subItems).map(entry => <SolutionFamily key={entry.href}
        entry={entry} path={path} mobile={mobile} expanded={family === entry.href}
        onToggle={() => setFamily(current => current === entry.href ? null : entry.href)} />)}
    </div>;
  }
  const entries = groups[group];
  const featured = group === "contentSuite" ? contentSuiteItems[0] : resourcesItems[2];
  return <div className={`nav-feature-index nav-feature-${group}`}>
    <NavDestination entry={featured} path={path} featured />
    <EntryList entries={entries.filter(entry => entry !== featured)} path={path} />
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
    const active = includesPage(groups[group], path);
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
            data-current={includesPage(groups[group], path) || undefined} aria-expanded={open} aria-controls={`nav-mobile-panel-${group}`}>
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
