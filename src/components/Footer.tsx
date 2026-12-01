import { Link } from "react-router-dom";
import neevLogo from "@/assets/logos/neev-full.png";
import { Linkedin, Mail } from "lucide-react";
const Footer = () => {
  const footerLinks = {
    company: [{
      label: "About",
      href: "/about-us/"
    }, {
      label: "Careers",
      href: "/careers/"
    }, {
      label: "Contact",
      href: "/contact/"
    }],
    solutions: [{
      label: "S/4HANA Migration",
      href: "/s4-hana-migration/"
    }, {
      label: "Data Archiving as a Service",
      href: "/daaas/"
    }, {
      label: "Consulting",
      href: "/consulting/"
    }, {
      label: "Archive Platform",
      href: "/archive-platform/"
    }, {
      label: "Data Volume Management",
      href: "/data-volume-management-sap/"
    }, {
      label: "Data Governance",
      href: "/data-governance-compliance/"
    }, {
      label: "Document Automation",
      href: "/document-automation-solution/"
    }, {
      label: "Legacy System Decommissioning",
      href: "/decommissioning-legacy-systems/"
    }],
    contentSuite: [{
      label: "Neev Content Suite",
      href: "/neev-content-suite/"
    }, {
      label: "Content Suite in Cloud",
      href: "/content-suite-in-cloud/"
    }, {
      label: "Content Suite in SAP",
      href: "/content-suite-in-sap/"
    }],
    resources: [{
      label: "Blogs",
      href: "/blog/"
    }, {
      label: "News",
      href: "/news/"
    }, {
      label: "Case Studies",
      href: "/case-studies/"
    }, {
      label: "Customer Support",
      href: "https://neevdata.atlassian.net/servicedesk/customer/portal/1"
    }]
  };
  return <footer className="relative text-background py-16 overflow-hidden" style={{ backgroundColor: "#1a1a2e" }}>
      {/* Subtle texture overlay */}
      <div className="absolute inset-0 pointer-events-none" style={{ background: "linear-gradient(to bottom right, #1a1a2e, rgba(26, 26, 46, 0.95))" }} />
      
      <div className="relative max-w-[1440px] mx-auto px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-16 mb-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link to="/" aria-label="Neev Home">
              <img loading="lazy" decoding="async" src={neevLogo} alt="Neev Logo" className="h-10 mb-4 brightness-0 invert" />
            </Link>
            <p className="text-sm text-background/70 max-w-sm leading-relaxed mb-6">
              Data and Document management solutions for SAP and other Enterprise systems. Archiving, migration, and governance made simple.
            </p>
            {/* Social Icons */}
            <div className="flex items-center gap-4">
              <a href="https://www.linkedin.com/company/neevdata/" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-background/10 flex items-center justify-center hover:bg-primary/20 hover:scale-110 transition-all duration-300" aria-label="Neev Data on LinkedIn">
                <Linkedin className="w-5 h-5" />
                <span className="sr-only">Neev Data on LinkedIn</span>
              </a>
              <a href="mailto:info@neevdata.com" className="w-10 h-10 rounded-full bg-background/10 flex items-center justify-center hover:bg-primary/20 hover:scale-110 transition-all duration-300" aria-label="Email Neev Data">
                <Mail className="w-5 h-5" />
                <span className="sr-only">Email Neev Data</span>
              </a>

            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-semibold mb-6 text-base">Company</h4>
            <ul className="space-y-3">
              {footerLinks.company.map(link => <li key={link.label}>
                  <a href={link.href} className="text-sm text-background/80 hover:text-primary hover:underline transition-all duration-300">
                    {link.label}
                  </a>
                </li>)}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-6 text-base">Solutions</h4>
            <ul className="space-y-3">
              {footerLinks.solutions.map(link => <li key={link.label}>
                  <a href={link.href} className="text-sm text-background/80 hover:text-primary hover:underline transition-all duration-300">
                    {link.label}
                  </a>
                </li>)}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-6 text-base">Content Suite</h4>
            <ul className="space-y-3">
              {footerLinks.contentSuite.map(link => <li key={link.label}>
                  <a href={link.href} className="text-sm text-background/80 hover:text-primary hover:underline transition-all duration-300">
                    {link.label}
                  </a>
                </li>)}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-6 text-base">Resources</h4>
            <ul className="space-y-3">
              {footerLinks.resources.map(link => <li key={link.label}>
                  <a href={link.href} className="text-sm text-background/80 hover:text-primary hover:underline transition-all duration-300">
                    {link.label}
                  </a>
                </li>)}
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-8 border-t border-background/10">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-xs text-background/70">
              © {new Date().getFullYear()} Neev. All rights reserved.
            </p>
            <a href="/privacy-policy/" className="text-xs text-background/70 hover:text-primary hover:underline transition-colors">
              Privacy Policy
            </a>
          </div>
        </div>
      </div>
    </footer>;
};
export default Footer;
