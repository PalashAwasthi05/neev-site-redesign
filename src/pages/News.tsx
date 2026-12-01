import "@/styles/editorial-details.css";
import "@/styles/story-illustrations.css";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { useEffect } from "react";
import { Link } from "react-router-dom";
import { Calendar, ArrowRight } from "lucide-react";
import { Helmet } from "react-helmet-async";
import SchemaJsonLd from "@/components/SchemaJsonLd";
import s4hanaCloudCert from "@/assets/news/s4hana-cloud-cert.webp";
import sapStore from "@/assets/news/sap-store.webp";
import archive360 from "@/assets/news/archive360.webp";
import cleanCore from "@/assets/news/clean-core.webp";
import asug from "@/assets/news/asug.webp";
import soc2 from "@/assets/news/soc2.webp";
import iso27001 from "@/assets/news/iso27001.webp";
import sapphire2024 from "@/assets/news/sapphire2024.webp";
import serrala from "@/assets/news/serrala.webp";

interface NewsItem {
  title: string;
  slug: string;
  excerpt: string;
  date: string;
  isoDate: string;
  image: string;
  imageAlt: string;
  tag: string;
}

const newsItems: NewsItem[] = [
  {
    title:
      "Neev Data Achieves Dual SAP S/4HANA Cloud Certification for Content Suite",
    slug: "neev-data-achieves-dual-sap-s-4hana-cloud-certification-for-content-suite",
    excerpt:
      "Neev Content Suite has achieved dual SAP integration certification for both SAP S/4HANA Cloud Public Edition (GROW with SAP) and Private Edition (RISE with SAP).",
    date: "May 28, 2026",
    isoDate: "2026-05-28",
    image: s4hanaCloudCert,
    imageAlt:
      "Neev Content Suite SAP S/4HANA Cloud certified content management solution supporting public and private cloud",
    tag: "Certification",
  },
  {
    title: "Neev Content Suite in Cloud Now Available on SAP® Store",
    slug: "neev-content-suite-in-cloud-now-available-on-sap-store",
    excerpt:
      "Neev Data Corp. announced that its Content Suite in Cloud is now available on SAP® Store, the online marketplace for SAP and partner offerings.",
    date: "September 25, 2025",
    isoDate: "2025-09-25",
    image: sapStore,
    imageAlt: "Neev Content Suite in Cloud Now Available on SAP® Store",
    tag: "Press release",
  },
  {
    title:
      "Neev Data and Archive360 Partnership Delivers Breakthrough in Governing Operational and Legacy ERP System Historic Data",
    slug: "neevdata-archive360-partnership-breakthrough-in-governing-operational-and-legacy-erp",
    excerpt:
      "Neev Data and Archive360 announce a strategic partnership combining application-aware SAP archiving with cloud-native, AI-driven governance for a unified compliance layer.",
    date: "August 19, 2025",
    isoDate: "2025-08-19",
    image: archive360,
    imageAlt: "Archive 360 & Neev Partnership Press Release",
    tag: "Partnership",
  },
  {
    title:
      "Neev Content Suite in Cloud Earns SAP Certification for Clean Core with SAP S/4HANA Cloud",
    slug: "neev-content-suite-in-cloud-earns-sap-certification-for-clean-core-with-sap-s-4hana-cloud",
    excerpt:
      "Content Suite in Cloud 2410 has achieved the SAP Certified for Clean Core with SAP S/4HANA Cloud certification from the SAP Integration and Certification Centre.",
    date: "December 3, 2024",
    isoDate: "2024-12-03",
    image: cleanCore,
    imageAlt:
      "Neev Content Suite in Cloud Earns SAP Certification for Clean Core with SAP S/4HANA Cloud",
    tag: "Certification",
  },
  {
    title:
      "Neev Joins Americas' SAP Users' Group: A Commitment to Innovation",
    slug: "a-commitment-to-innovation",
    excerpt:
      "Neev Data announces its official membership in the Americas' SAP Users' Group (ASUG), strengthening its engagement within the SAP community across North America.",
    date: "October 8, 2024",
    isoDate: "2024-10-08",
    image: asug,
    imageAlt: "Neev Joins Americas' SAP Users' Group",
    tag: "Company",
  },
  {
    title:
      "Neev Secures SOC 2 Type 2 Certification: A New Milestone in Data Security",
    slug: "neev-secures-soc-2-type-2-certification",
    excerpt:
      "Neev has achieved SOC 2 Type 2 certification, reinforcing its commitment to rigorous data protection standards across the Neev Content Suite SaaS platform.",
    date: "August 2, 2024",
    isoDate: "2024-08-02",
    image: soc2,
    imageAlt: "Neev Secures SOC 2 Type 2 Certification",
    tag: "Certification",
  },
  {
    title:
      "Breaking New Ground: Neev and EBA Achieve ISO 27001 Certification",
    slug: "neev-and-eba-achieve-iso-certification",
    excerpt:
      "Neev and sister company EBA in India have attained ISO 27001 certification, the internationally recognized standard for information security management systems.",
    date: "July 18, 2024",
    isoDate: "2024-07-18",
    image: iso27001,
    imageAlt: "Neev and EBA Achieve ISO 27001 Certification",
    tag: "Certification",
  },
  {
    title:
      "Embracing Innovation and Collaboration: Insights from SAP Partner Connect and SAP SAPPHIRE 2024",
    slug: "recap-sap-partner-connect-sap-sapphire-2024",
    excerpt:
      "Reflections from SAP Partner Connect and SAP SAPPHIRE 2024: a year focused on AI, an easier cloud transition, and maintaining a lean and clean core.",
    date: "June 21, 2024",
    isoDate: "2024-06-21",
    image: sapphire2024,
    imageAlt: "SAP SAPPHIRE 2024 & Partner Connect Recap",
    tag: "Events",
  },
  {
    title:
      "Serrala Consolidates its Corestone Product Portfolio into a New Company, 'Neev'",
    slug: "serrala-consolidates-its-corestone-product-portfolio-new-company-neev",
    excerpt:
      "Serrala consolidates its Corestone product portfolio into a new, dedicated company called 'Neev', focusing exclusively on data and document management solutions.",
    date: "June 12, 2023",
    isoDate: "2023-06-12",
    image: serrala,
    imageAlt: "SAP data management solutions - Neev - Chesterbrook, PA",
    tag: "Company",
  },
];

const News = () => {
  useEffect(() => {
    document.title = "News | Neev Data — Press Releases & Company Updates";
    if (!window.location.hash) window.scrollTo(0, 0);
  }, []);

  const sortedNews = [...newsItems].sort((a, b) =>
    b.isoDate.localeCompare(a.isoDate),
  );

  const years = Array.from(new Set(sortedNews.map(item => item.isoDate.slice(0, 4))));

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>Company News and Product Updates</title>
        <meta
          name="description"
          content="Read the latest announcements, product updates, partnerships, events, and milestones shaping our enterprise data management and archiving solutions."
        />
        <meta
          property="og:title"
          content="Company News and Product Updates"
        />
        <meta
          property="og:description"
          content="Read the latest announcements, product updates, partnerships, events, and milestones shaping our enterprise data management and archiving solutions."
        />
        <meta property="og:type" content="website" />
      </Helmet>
      <SchemaJsonLd
        type="CollectionPage"
        name="News"
        description="Latest announcements, certifications, partnerships, and events from Neev."
        path="/news"
        breadcrumbs={[{ name: "Home", path: "/" }, { name: "News", path: "/news" }]}
      />
      <Navigation />

      {/* Hero */}
      <section className="pt-32 pb-16" data-section="hero">
        <div className="max-w-4xl mx-auto px-8">
          <h1 className="text-3xl sm:text-4xl font-bold text-foreground mb-4" data-reveal>
            News
          </h1>
          <p className="text-lg leading-[28px] text-muted-foreground">
            Press releases, certifications, partnerships, and the latest
            company updates from Neev Data.
          </p>
          <nav className="year-links" aria-label="News by year">{years.map(year => <a href={`#news-${year}`} key={year}>{year}</a>)}</nav>
        </div>
      </section>

      {/* Post List */}
      <section className="pb-20" data-section="detail">
        <div className="max-w-4xl mx-auto px-8">
          <div className="news-archive">
            {years.map(year => <section className="news-year" key={year} id={`news-${year}`}>
              <h2 className="archive-year">{year}</h2>
              <div>{sortedNews.filter(item => item.isoDate.startsWith(year)).map(item => (
              <Link
                key={item.slug}
                to={`/news/${item.slug}/`}
                className="group block" data-lead-news={item.slug === sortedNews[0]?.slug || undefined}
              >
                <article className="grid md:grid-cols-5 gap-8 items-start">
                  <div className="md:col-span-2 overflow-hidden rounded-xl">
                    <img
                      src={item.image}
                      alt={item.imageAlt}
                      loading={item.slug === sortedNews[0]?.slug ? "eager" : "lazy"}
                      decoding="async"
                      className="w-full aspect-video object-cover rounded-xl group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="md:col-span-3" data-design="section-heading">
                    <div className="flex items-center gap-3 text-sm text-muted-foreground mb-3 flex-wrap">
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5" />
                        {item.date}
                      </span>
                      <span className="px-2 py-0.5 rounded-full bg-primary/10 text-primary text-xs font-medium">
                        {item.tag}
                      </span>
                    </div>
                    <h2 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors mb-3 leading-snug" data-reveal>
                      {item.title}
                    </h2>
                    <p className="text-muted-foreground leading-relaxed mb-4">
                      {item.excerpt}
                    </p>
                    <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary">
                      Read more{" "}
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </span>
                  </div>
                </article>
              </Link>
              ))}</div>
            </section>)}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default News;
