import { FeatureSpread, EditorialPhoto } from "@/components/SolutionSpreads";
import ProductVisual from "@/components/ProductVisual";
import ProductDiagram from "@/components/ProductDiagram";
import { Database, Lock, CloudLightning, DollarSign, ShieldAlert, Scale, Rocket, Cpu, TrendingDown, ShieldCheck, Lightbulb, Award, Layers, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { useRef } from "react";
import CallToAction from "@/components/CallToAction";
import SolutionHero from "@/components/SolutionHero";
import legacySystemDecommissioningHero from "@/assets/solution-heroes/legacy-system-decommissioning.webp";
import { Helmet } from "react-helmet-async";
import SchemaJsonLd from "@/components/SchemaJsonLd";

const inlineLink = "text-primary hover:opacity-80 transition-opacity";

const LegacySystemDecommissioning = () => {
  const overviewAnimation = useScrollAnimation();
  const solutionAnimation = useScrollAnimation();
  const challengesAnimation = useScrollAnimation();
  const benefitsAnimation = useScrollAnimation();
  const outcomesAnimation = useScrollAnimation();
  const whyAnimation = useScrollAnimation();
  const contactFormRef = useRef<HTMLDivElement>(null);

  return (
    <div className="min-h-screen bg-white">
      <Helmet>
        <title>Legacy System Decommissioning with Proven Success</title>
        <meta name="description" content="Retire SAP and non-SAP legacy applications while preserving secure, searchable access to historical data for audits, compliance, and operations. Talk to us." />
        <meta property="og:title" content="Legacy System Decommissioning with Proven Success" />
        <meta property="og:description" content="Retire SAP and non-SAP legacy applications while preserving secure, searchable access to historical data for audits, compliance, and operations. Talk to us." />
        <meta property="og:type" content="website" />
      </Helmet>
      <SchemaJsonLd
        type="Service"
        name={"Legacy System Decommissioning"}
        description={"Retire SAP and non-SAP legacy applications while preserving secure, searchable access to historical data for audits, compliance, and operations."}
        serviceType={"Legacy Application Decommissioning"}
        path="/decommissioning-legacy-systems"
        breadcrumbs={[{ name: "Home", path: "/" }, { name: "Data Volume Management", path: "/data-volume-management-sap" }, { name: "Legacy System Decommissioning", path: "/decommissioning-legacy-systems" }]}
      />
      <Navigation />

      <SolutionHero
        eyebrow="Solutions"
        title="Legacy System Decommissioning"
        subhead="Retain critical data while retiring outdated systems to reduce costs, enhance security, and modernize your enterprise."
        imageSrc={legacySystemDecommissioningHero}
        imageAlt="Legacy System Decommissioning"
      />

      {/* Overview + 3-step Process */}
      <section
        ref={overviewAnimation.ref as React.RefObject<HTMLElement>}
        className="relative overflow-hidden py-16 lg:py-20"
        style={{
          background: 'linear-gradient(94.27deg, rgba(67, 125, 130, 0.14) 14.66%, rgba(75, 85, 99, 0.02) 96.4%), #FFFDF9'
        }}
       data-section="intro">
        <div className="relative max-w-[1440px] mx-auto">
          <FeatureSpread art={<EditorialPhoto subject="archiveBays" />} reverse>
            <div className="px-4 sm:px-8 lg:px-[112px] mb-12 lg:mb-[80px]">
              <p className={`text-base lg:text-lg leading-relaxed lg:leading-[28px] mb-6 transition-all duration-1000 delay-200 ${
                overviewAnimation.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`} style={{ color: 'rgba(15, 15, 15, 0.75)', fontFamily: 'Inter' }}>
                As enterprises modernize and adopt cutting-edge technologies, many aim to streamline operations by decommissioning legacy applications. However, these systems often linger, maintained solely for historical data, driving unnecessary cost and risk.
              </p>

              <p className={`text-base lg:text-lg leading-relaxed lg:leading-[28px] transition-all duration-1000 delay-400 ${
                overviewAnimation.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`} style={{ color: 'rgba(15, 15, 15, 0.75)', fontFamily: 'Inter' }}>
                Neev Data's <strong>legacy system decommissioning</strong> framework retires outdated systems while keeping data secure and accessible, with both SAP-embedded and cloud-native options that modernize IT infrastructure and minimize compliance risk.
              </p>
            </div>
          </FeatureSpread>

          {/* Challenges of Maintaining Legacy Systems — DVM-style two column */}
          <div
            ref={challengesAnimation.ref as React.RefObject<HTMLDivElement>}
            className="px-4 sm:px-8 lg:px-[112px] mb-12 lg:mb-[80px]"
          >
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">
              <div data-design="section-heading">
                <p className="text-xs font-semibold text-muted-foreground tracking-[0.2em] uppercase mb-6">
                  Challenges
                </p>
                <h2 className="text-2xl sm:text-[32px] font-bold leading-tight lg:leading-[40px] text-foreground mb-6" data-reveal>
                  Challenges of Maintaining Legacy Systems
                </h2>
                <p className="text-base sm:text-lg leading-relaxed lg:leading-[28px] text-muted-foreground">
                  Holding on to legacy applications drains budgets and exposes the business to compliance and security risk. Before you can modernize, you need a clear-eyed view of what it actually costs to keep these systems alive.
                </p>
              </div>

              <div className="space-y-8">
                {[
                  { icon: DollarSign, title: "High Costs", desc: "Specialized expertise, licenses, and compute/storage make legacy systems expensive to keep alive." },
                  { icon: ShieldAlert, title: "Security Risks", desc: "Dormant systems on outdated OS, databases, and apps expose you to breaches and compliance gaps." },
                  { icon: Scale, title: "Regulatory Compliance", desc: "Inactive systems must still retain data for legal and audit purposes—a burden without modern tooling." },
                  { icon: Rocket, title: "Modernization Delays", desc: "Holding on to legacy apps slows adoption of agile, innovative platforms and digital transformation." },
                ].map((c, i) => {
                  const Icon = c.icon;
                  return (
                    <div key={i} className="flex gap-4 items-start">
                      <Icon className="w-7 h-7 text-primary stroke-[1.5] flex-shrink-0 mt-1" />
                      <div className="flex-1">
                        <h3 className="text-base sm:text-lg font-semibold text-foreground mb-1 leading-snug">
                          {c.title}
                        </h3>
                        <p className="text-sm sm:text-base leading-relaxed text-muted-foreground">
                          {c.desc}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* Neev's Legacy System Decommissioning Solution */}
      <section
        ref={solutionAnimation.ref as React.RefObject<HTMLElement>}
        className="relative py-16 lg:py-24 bg-white"
       data-section="detail">
        <div className="diagram-spread">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-8" data-design="section-heading">
            <h2 className={`text-2xl sm:text-[32px] font-bold leading-tight lg:leading-[40px] text-[#0E0E0E] text-center mb-4 transition-all duration-1000 ${
              solutionAnimation.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`} style={{ fontFamily: 'Inter' }} data-reveal>
              Neev Data's Legacy System Decommissioning Solution
            </h2>
            <p className="text-base lg:text-lg text-center max-w-[820px] mx-auto mb-12" style={{ color: 'rgba(15, 15, 15, 0.7)', fontFamily: 'Inter' }}>
              Neev's Decommissioning solutions provide a comprehensive approach to retaining data while retiring outdated systems within an enterprise-grade content lifecycle management framework.
            </p>
          </div>
          <ProductDiagram kind="retired" />
        </div>
        <div className="diagram-details">
          {/* Three Process Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 mb-12">
              {[
                { num: 1, icon: Database, title: "Extract and Preserve", desc: "Object-centric extraction of data + documents from SAP and non-SAP systems" },
                { num: 2, icon: Lock, title: "Govern & Retain", desc: "Compliant storage with retention policies and legal holds" },
                { num: 3, icon: CloudLightning, title: "Access & Retrieve", desc: "Fast search via SAP GUI/Fiori and web portal—without the legacy runtime" },
              ].map((card) => {
                const Icon = card.icon;
                return (
                  <div key={card.num} className="relative w-full h-auto min-h-[260px] rounded-2xl p-6 sm:p-8" style={{
                    background: 'linear-gradient(135deg, rgba(82, 191, 200, 0.10) 0%, rgba(255, 253, 249, 0.95) 60%, rgba(255, 255, 255, 1) 100%)',
                    border: '1px solid rgba(82, 191, 200, 0.18)',
                    boxShadow: '0px 4px 12px rgba(0, 0, 0, 0.05), inset 0px 4px 24px rgba(255, 255, 255, 0.0392157)'
                  }}>
                    <div className="absolute top-6 right-6 text-5xl leading-[58px]" style={{ color: 'rgba(75, 75, 75, 0.9)', fontFamily: 'Inter' }}>{card.num}</div>
                    <div className="w-20 h-20 rounded-full flex items-center justify-center mb-6" style={{ background: 'rgba(82, 191, 200, 0.1)' }}>
                      <Icon className="w-12 h-12" style={{ color: '#52BFC8' }} strokeWidth={2} />
                    </div>
                    <h3 className="text-lg font-semibold leading-[22px] text-[#0E0E0E] mb-3" style={{ fontFamily: 'Inter' }}>{card.title}</h3>
                    <p className="text-base leading-[19px]" style={{ color: 'rgba(75, 75, 75, 0.9)', fontFamily: 'Inter' }}>{card.desc}</p>
                  </div>
                );
              })}
            </div>

            <p className="text-base lg:text-lg text-center max-w-[820px] mx-auto mb-12" style={{ color: 'rgba(15, 15, 15, 0.7)', fontFamily: 'Inter' }}>
              Our <Link to="/consulting/" className={inlineLink}>consultants</Link> provide a comprehensive approach to retaining data while retiring outdated systems within an enterprise-grade content lifecycle management framework.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                {
                  title: "Advanced Decommissioning and Archiving Technology",
                  body: (<>Robust tools and technologies for decommissioning, with flexible migration and storage options for legacy data, built on Neev's <Link to="/data-archiving-solutions/" className={inlineLink}>archive platform</Link>.</>)
                },
                {
                  title: "Centralized Data Management for Compliance",
                  body: (<>Efficiently <Link to="/data-purging-disposition/" className={inlineLink}>manage data and document retention</Link>, ensuring regulatory and audit requirements are met.</>)
                },
                {
                  title: "Seamless Access to Decommissioned Data",
                  body: (<>Access decommissioned data directly from <Link to="/content-suite-in-sap/" className={inlineLink}>SAP</Link> or a <Link to="/content-suite-in-cloud/" className={inlineLink}>cloud-native SaaS</Link> application.</>)
                },
                {
                  title: "Unified Archive Repository",
                  body: <>A single <Link to="/archive-platform/" className={inlineLink}>archive platform</Link> that integrates with live SAP or other archive-enabled enterprise applications.</>
                },
                {
                  title: "Repeatable Decommissioning Methodology",
                  body: <>A structured, repeatable approach starting with <Link to="/data-volume-management/data-volume-analysis/" className={inlineLink}>data volume analysis</Link> for <strong>decommissioning legacy systems</strong>—SAP, non-SAP, ADK, ArchiveLink, KPro, GOS, or custom databases.</>
                },
              ].map((item, i) => (
                <div key={i} className="rounded-xl bg-white p-6" style={{ border: '1px solid #F3F4F6', boxShadow: '0px 4px 12px rgba(0, 0, 0, 0.08)' }}>
                  <h3 className="text-lg font-semibold text-[#0E0E0E] mb-2" style={{ fontFamily: 'Inter' }}>{item.title}</h3>
                  <p className="text-sm leading-relaxed" style={{ color: 'rgba(75, 75, 75, 0.9)', fontFamily: 'Inter' }}>{item.body}</p>
                </div>
              ))}
            </div>
        </div>
      </section>


      <section
        ref={benefitsAnimation.ref as React.RefObject<HTMLElement>}
        className="relative py-16 lg:py-24 bg-white"
       data-section="outcomes">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-8" data-design="section-heading">
          <h2 className="text-2xl sm:text-[32px] font-bold text-[#0E0E0E] text-center mb-12" style={{ fontFamily: 'Inter' }} data-reveal>
            Benefits of Decommissioning Legacy Applications
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {
                icon: Cpu,
                title: "Modernize IT Infrastructure",
                body: (<>Cloud, mobile, IoT, and AI keep raising the bar. Retain critical data while retiring outdated infrastructure to clear the path for newer, more agile platforms—including <Link to="/s4-hana-migration/" className={inlineLink}>S/4HANA migration</Link>.</>)
              },
              {
                icon: TrendingDown,
                title: "Reduce Costs",
                body: <>Move essential data out of obsolete systems into accessible, fully supported repositories—cutting infrastructure and support spend while keeping data easily retrievable.</>
              },
              {
                icon: ShieldCheck,
                title: "Address Security & Compliance Risks",
                body: (<>Eliminate the security risk vectors of legacy VMs running outdated OS/DB/apps. Pair reliable historical access with controlled disposition through strong <Link to="/data-governance-compliance/" className={inlineLink}>data governance</Link>.</>)
              },
              {
                icon: Lightbulb,
                title: "Enable Innovation",
                body: <>Normalize legacy data into open formats (like JSON) that downstream BI and AI systems can consume securely—so teams focus on growth, not maintenance.</>
              },
            ].map((b, i) => {
              const Icon = b.icon;
              return (
                <div key={i} className="rounded-xl bg-white p-6" style={{ border: '1px solid #F3F4F6', boxShadow: '0px 4px 12px rgba(0, 0, 0, 0.08)' }}>
                  <div className="w-12 h-12 rounded-full flex items-center justify-center mb-3" style={{ background: 'rgba(82, 191, 200, 0.1)' }}>
                    <Icon className="w-6 h-6" style={{ color: '#52BFC8' }} strokeWidth={2} />
                  </div>
                  <h3 className="text-lg font-semibold text-[#0E0E0E] mb-2" style={{ fontFamily: 'Inter' }}>{b.title}</h3>
                  <p className="text-sm leading-relaxed" style={{ color: 'rgba(75, 75, 75, 0.9)', fontFamily: 'Inter' }}>{b.body}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Outcomes that move the needle */}
      <section
        ref={outcomesAnimation.ref as React.RefObject<HTMLElement>}
        className="relative w-full py-20 overflow-hidden"
       data-section="outcomes">
        <div className="relative max-w-[1440px] mx-auto px-8">
          <div className="max-w-[1000px] mx-auto text-center mb-16" data-design="section-heading">
            <h2 className="text-[32px] font-bold leading-[40px] text-foreground mb-6" style={{ fontFamily: 'Inter' }} data-reveal>
              Outcomes That Move the Needle
            </h2>
            <p className="text-lg leading-[28px] text-[#4B4B4B]/90">
              Our work with decommissioning legacy applications has helped enterprises across industries reduce cost, mitigate risk, and modernize operations.
            </p>
          </div>

          <div className="max-w-[1248px] mx-auto grid grid-cols-1 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-[#E5E7EB]">
            {[
              { icon: TrendingDown, title: "60–80% TCO Reduction", description: "Cut infrastructure, license, and support spend by retiring legacy runtimes." },
              { icon: Rocket, title: "10x Faster Audit Retrieval", description: "Locate and serve historical records in seconds via SAP GUI/Fiori or web portal." },
              { icon: ShieldCheck, title: "Certified Compliance", description: "SOC 2–aligned controls with retention policies and legal holds built in." },
              { icon: Cpu, title: "Modernization Unlocked", description: "Free up budget and talent to invest in S/4HANA, cloud, and AI initiatives." },
            ].map(({ icon: Icon, title, description }, i) => (
              <div key={i} className="px-6 py-6 md:py-2 text-center flex flex-col items-center">
                <div
                  className="w-12 h-12 rounded-[15px] flex items-center justify-center mb-4"
                  style={{ background: "rgba(82, 191, 200, 0.1)" }}
                >
                  <Icon className="w-6 h-6 text-primary stroke-[2]" />
                </div>
                <h3 className="text-base font-semibold text-[#4B5563] mb-2">
                  {title}
                </h3>
                <p className="text-sm leading-[22px] text-[#4B4B4B]/90">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Neev Data */}
      <section
        ref={whyAnimation.ref as React.RefObject<HTMLElement>}
        className="relative py-16 lg:py-24 bg-white"
       data-section="intro">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-8" data-design="section-heading">
          <h2 className="text-2xl sm:text-[32px] font-bold text-[#0E0E0E] text-center mb-12" style={{ fontFamily: 'Inter' }} data-reveal>
            Why Enterprises Trust Neev Data
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Award, title: "Comprehensive Expertise", desc: "Decades of experience leading legacy system decommissioning projects across industries." },
              { icon: ShieldCheck, title: "Secure by Design", desc: "Solutions vetted by external auditors and built to meet the highest security standards." },
              { icon: Layers, title: "Scalable Solutions", desc: "An adaptable framework for both SAP and non-SAP estates, sized to your requirements." },
              { icon: Sparkles, title: "Future-Ready", desc: "Clear barriers of outdated systems to prepare your organization for modernization." },
            ].map((c, i) => {
              const Icon = c.icon;
              return (
                <div key={i} className="rounded-xl bg-white p-6" style={{ border: '1px solid #F3F4F6', boxShadow: '0px 4px 12px rgba(0, 0, 0, 0.08)' }}>
                  <div className="w-12 h-12 rounded-full flex items-center justify-center mb-3" style={{ background: 'rgba(82, 191, 200, 0.1)' }}>
                    <Icon className="w-6 h-6" style={{ color: '#52BFC8' }} strokeWidth={2} />
                  </div>
                  <h3 className="text-base font-semibold text-[#0E0E0E] mb-2" style={{ fontFamily: 'Inter' }}>{c.title}</h3>
                  <p className="text-sm leading-relaxed" style={{ color: 'rgba(75, 75, 75, 0.9)', fontFamily: 'Inter' }}>{c.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Customer Success Stories */}
      <section
        className="relative w-full min-h-[600px] py-20 overflow-hidden"
        style={{
          background: "linear-gradient(227.93deg, rgba(82, 191, 200, 0.01) -154.62%, rgba(244, 254, 255, 0.2) 73.72%), rgba(255, 255, 255, 0.2)",
        }}
       data-section="stories">
        <div
          className="absolute w-[560px] h-[560px] left-[-160px] top-[20px] pointer-events-none"
          style={{
            background: "radial-gradient(50% 50% at 50% 50%, rgba(82, 191, 200, 0.5) 0%, rgba(82, 191, 200, 0) 100%)",
            filter: "blur(99.5px)",
          }}
        />

        <div className="relative max-w-[1440px] mx-auto px-8">
          <div className="max-w-[1000px] mx-auto text-center mb-12" data-design="section-heading">
            <h2 className="text-[32px] font-bold leading-[40px] text-foreground mb-4" data-reveal>
              Proven Success Across Industries
            </h2>
            <p className="text-lg leading-[28px] text-[#4B5563]">
              Success stories from organizations that reduced legacy system costs, preserved access to historical information, and modernized their application landscape with Neev.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {[
              {
                tag: "S/4HANA Transformation",
                industry: "Insurance",
                title: "2TB Legacy SAP System Retired After S/4HANA Migration",
                desc: "A global insurance company decommissioned its legacy SAP ECC environment after a Greenfield S/4HANA implementation, while preserving access to historical data and documents required for audits and reporting.",
                benefits: [
                  "2TB of historical data retained",
                  "Reduced legacy infrastructure costs",
                  "Continued access to archived records",
                  "Audit-ready information management",
                ],
              },
              {
                tag: "Archive Repository Modernization",
                industry: "Professional Services",
                title: "13.5 Million Historical Documents Migrated from a Legacy Repository",
                desc: "A multinational professional services company replaced an aging archive platform and migrated 13.5 million historical documents (4.7TB) to a modern cloud-based repository as part of its SAP RISE journey.",
                benefits: [
                  "13.5 million documents migrated",
                  "4.7TB of historical content preserved",
                  "Migration completed in 1 week",
                  "Faster and more reliable access to archived information",
                ],
              },
              {
                tag: "Enterprise Archive Consolidation",
                industry: "Food & Beverage",
                title: "Unified Historical Data Access Across 8 SAP Systems",
                desc: "An international beverage company consolidated archive management across 8 SAP systems and 6 global locations, enabling standardized access to historical business information while reducing long-term operational complexity.",
                benefits: [
                  "8 SAP systems consolidated",
                  "6 locations supported globally",
                  "Seamless access to historical data",
                  "Simplified archive administration",
                ],
              },
            ].map((story, i) => (
              <div
                key={i}
                className="bg-white rounded-xl p-6 border border-[#F3F4F6] flex flex-col"
                style={{ boxShadow: "0px 4px 12px rgba(0, 0, 0, 0.15)" }}
               data-design="panel">
                <div className="legacy-record-specimen" aria-hidden="true">
                  <ProductVisual kind={i === 0 ? "retired" : i === 1 ? "archive" : "search"} />
                </div>
                <div
                  className="inline-block px-3 py-1 rounded-lg mb-4 self-start"
                  style={{ background: "rgba(82, 191, 200, 0.1)" }}
                >
                  <span className="text-xs font-semibold text-primary">{story.tag}</span>
                </div>

                <h3 className="text-lg font-bold text-[#4B5563] mb-3">{story.title}</h3>

                {i === 1 && (
                  <div className="mb-4">
                    <span className="inline-block px-3 py-1 rounded-full bg-muted text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                      Industry · {story.industry}
                    </span>
                  </div>
                )}

                <p className="text-sm leading-relaxed text-[#4B4B4B]/90 mb-4">{story.desc}</p>

                {i === 0 && (
                  <div className="mb-4">
                    <span className="inline-block px-3 py-1 rounded-full bg-muted text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                      Industry · {story.industry}
                    </span>
                  </div>
                )}

                <div className="pt-3 border-t border-[#F3F4F6]">
                  <p className="text-xs font-semibold text-primary mb-2">Key Benefits:</p>
                  <ul className="list-disc list-inside space-y-1 text-xs text-[#4B5563]">
                    {story.benefits.map((b, j) => (
                      <li key={j}>{b}</li>
                    ))}
                  </ul>
                </div>

                {i === 2 && (
                  <div className="mt-4 pt-4 border-t border-[#F3F4F6]">
                    <span className="inline-block px-3 py-1 rounded-full bg-muted text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                      Industry · {story.industry}
                    </span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <CallToAction ref={contactFormRef} />


      <Footer />
    </div>
  );
};

export default LegacySystemDecommissioning;
