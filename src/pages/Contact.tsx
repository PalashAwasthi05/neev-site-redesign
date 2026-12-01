import officeExterior from "@/assets/office-exterior.webp";
import "@/styles/editorial-details.css";
import Navigation from "@/components/Navigation";
import CallToAction from "@/components/CallToAction";
import Footer from "@/components/Footer";
import { Phone, Mail, MapPin, LifeBuoy, Linkedin } from "lucide-react";
import { Helmet } from "react-helmet-async";
import SchemaJsonLd from "@/components/SchemaJsonLd";

const Contact = () => {
  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>Contact Enterprise Data Management Experts</title>
        <meta name="description" content="Need help with data archiving, legacy decommissioning, content management, governance, or product support? Talk with an expert." />
        <meta property="og:title" content="Contact Enterprise Data Management Experts" />
        <meta property="og:description" content="Need help with data archiving, legacy decommissioning, content management, governance, or product support? Talk with an expert." />
        <meta property="og:type" content="website" />
      </Helmet>
      <SchemaJsonLd
        type="ContactPage"
        name="Contact Neev"
        description="Need help with data archiving, legacy decommissioning, content management, governance, or product support? Talk with an expert."
        path="/contact"
        breadcrumbs={[{ name: "Home", path: "/" }, { name: "Contact", path: "/contact" }]}
      />
      <Navigation />
      <main className="pt-[70px]">
        {/* Hero */}
        <section className="px-8 pt-20 pb-12" data-section="hero">
          <div className="contact-opening max-w-[1120px] mx-auto">
            <div className="max-w-[1000px]">
              <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6" data-reveal>
                Let's talk
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
                Whether you're planning an S/4HANA migration, tackling runaway
                data growth, or modernizing how you archive and retrieve
                business content, our senior information lifecycle consultants
                are here to help. Reach out with your questions or challenges,
                and we will respond within one business day.
              </p>
            </div>
            <figure className="office-print"><img src={officeExterior} alt="Neev’s office building in Chesterbrook, Pennsylvania" /></figure>
          </div>
        </section>

        {/* Contact details */}
        <section className="px-8 pb-16" data-section="detail">
          <div className="max-w-[1120px] mx-auto">
            <div className="contact-directory">
            {/* General Inquiries */}
            <div className="rounded-2xl border border-border bg-card p-8" data-design="panel">
              <h2 className="text-2xl font-semibold text-foreground mb-6" data-reveal>
                General Inquiries
              </h2>
              <ul className="space-y-4 text-muted-foreground">
                <li className="flex items-start gap-3">
                  <Phone className="w-5 h-5 mt-0.5 text-muted-foreground shrink-0" />
                  <a
                    href="tel:+16107085805"
                    className="text-primary hover:opacity-80 transition-opacity"
                  >
                    +1 610 708 5805
                  </a>
                </li>
                <li className="flex items-start gap-3">
                  <Mail className="w-5 h-5 mt-0.5 text-muted-foreground shrink-0" />
                  <a
                    href="mailto:info@neevdata.com"
                    className="text-primary hover:opacity-80 transition-opacity"
                  >
                    info@neevdata.com
                  </a>
                </li>
                <li className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 mt-0.5 text-muted-foreground shrink-0" />
                  <span>
                    851 Duportail Road, 2nd Floor,
                    <br />
                    Chesterbrook, PA 19087
                  </span>
                </li>
              </ul>
            </div>

            {/* Product Support */}
            <div className="rounded-2xl border border-border bg-card p-8" data-design="panel">
              <h2 className="text-2xl font-semibold text-foreground mb-6" data-reveal>
                Product Support
              </h2>
              <ul className="space-y-4 text-muted-foreground">
                <li className="flex items-start gap-3">
                  <Phone className="w-5 h-5 mt-0.5 text-muted-foreground shrink-0" />
                  <a
                    href="tel:+16107085805"
                    className="text-primary hover:opacity-80 transition-opacity"
                  >
                    +1 610 708 5805
                  </a>
                </li>
                <li className="flex items-start gap-3">
                  <Mail className="w-5 h-5 mt-0.5 text-muted-foreground shrink-0" />
                  <a
                    href="mailto:support@neevdata.com"
                    className="text-primary hover:opacity-80 transition-opacity"
                  >
                    support@neevdata.com
                  </a>
                </li>
                <li className="flex items-start gap-3">
                  <LifeBuoy className="w-5 h-5 mt-0.5 text-muted-foreground shrink-0" />
                  <a
                    href="https://neevdata.atlassian.net/servicedesk/customer/portal/1"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary hover:opacity-80 transition-opacity"
                  >
                    support.neevdata.com
                  </a>
                </li>
              </ul>
            </div>
            </div>
          </div>
        </section>

        {/* Follow us */}
        <section className="px-8 pb-20" data-section="detail">
          <div className="max-w-[1120px] mx-auto">
            <div>
            <a
              href="https://www.linkedin.com/company/neevdata/"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 rounded-2xl border border-border bg-card p-6 sm:p-8 hover:border-primary/50 transition-colors"
            >
              <div className="flex items-center gap-4">
                <span className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-muted text-foreground group-hover:text-primary transition-colors shrink-0">
                  <Linkedin className="w-5 h-5" />
                </span>
                <div data-design="section-heading">
                  <h2 className="text-lg font-semibold text-foreground" data-reveal>
                    Follow our work on LinkedIn
                  </h2>
                  <p className="text-sm text-muted-foreground">
                    Insights on data archiving, S/4HANA migration, and information lifecycle management.
                  </p>
                </div>
              </div>
              <span className="text-sm font-medium text-primary group-hover:opacity-80 transition-opacity shrink-0">
                linkedin.com/company/neevdata →
              </span>
            </a>
            </div>
          </div>
        </section>

        <CallToAction />
      </main>
      <Footer />
    </div>
  );
};

export default Contact;
