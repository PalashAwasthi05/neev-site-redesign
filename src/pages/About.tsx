import foundationArt from "@/assets/foundation-hero.webp";
import { Link } from "react-router-dom";
import { useEffect } from "react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MapPin } from "lucide-react";
import History from "@/components/History";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import officeInterior from "@/assets/office-interior.webp";
import officeExterior from "@/assets/office-exterior.webp";
import vishalPhoto from "@/assets/team/vishal.webp";
import jasonPhoto from "@/assets/team/jason.png";
import thomasPhoto from "@/assets/team/thomas.webp";
import anaghaPhoto from "@/assets/team/anagha.webp";
import { Helmet } from "react-helmet-async";
import SchemaJsonLd from "@/components/SchemaJsonLd";

const About = () => {
  const { ref: heroRef, isVisible: heroVisible } = useScrollAnimation();
  const { ref: storyRef, isVisible: storyVisible } = useScrollAnimation();
  const { ref: missionRef, isVisible: missionVisible } = useScrollAnimation();
  const { ref: teamRef, isVisible: teamVisible } = useScrollAnimation();
  const { ref: officeRef, isVisible: officeVisible } = useScrollAnimation();
  const { ref: ctaRef, isVisible: ctaVisible } = useScrollAnimation();
  
  useEffect(() => {
    document.title = "About Neev | Foundation for Data Management";
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>Enterprise Data Management & Archiving Experts</title>
        <meta name="description" content="Meet the leadership team helping global enterprises modernize data archiving, content management, governance, and legacy application landscapes." />
        <meta property="og:title" content="Enterprise Data Management & Archiving Experts" />
        <meta property="og:description" content="Meet the leadership team helping global enterprises modernize data archiving, content management, governance, and legacy application landscapes." />
        <meta property="og:type" content="website" />
      </Helmet>
      <SchemaJsonLd
        type="AboutPage"
        name="About Neev"
        description="Meet the leadership team helping global enterprises modernize data archiving, content management, governance, and legacy application landscapes."
        path="/about-us"
        breadcrumbs={[{ name: "Home", path: "/" }, { name: "About", path: "/about-us" }]}
      />
      <Navigation />
      <main>
        {/* Hero Section */}
        <section 
          ref={heroRef as React.RefObject<HTMLElement>}
          className={`relative pt-28 pb-16 px-4 overflow-hidden transition-all duration-1000 ${
            heroVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
         data-section="hero">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-primary/10" />
          <div className="container mx-auto max-w-4xl relative z-10">
            <h1 className={`text-5xl md:text-6xl font-bold text-foreground mb-6 text-center transition-all duration-1000 delay-100 ${
              heroVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`} data-reveal>
              About Neev
            </h1>
            <p className={`text-xl text-muted-foreground text-center max-w-[1000px] mx-auto leading-relaxed transition-all duration-1000 delay-200 ${
              heroVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}>
              Our name, <span className="text-primary font-semibold">Neev</span>, meaning "foundation," reflects our commitment to serving as a solid base for your business's data and document management needs.
            </p>
          </div>
        <div className="company-art" aria-hidden="true"><img src={foundationArt} alt="" /></div>
</section>

        {/* Company Story */}
        <section 
          ref={storyRef as React.RefObject<HTMLElement>}
          className={`py-12 px-4 transition-all duration-1000 ${
            storyVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
         data-section="intro">
          <div className="company-origin">
            <div className="container mx-auto max-w-4xl mb-6">
              <Card className="border-border/50 shadow-card" data-design="panel">
                <CardContent className="p-8 md:p-12">
                  <h2 className={`text-3xl font-bold text-foreground mb-6 transition-all duration-1000 delay-100 ${
                    storyVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'
                  }`} data-reveal>Our Story</h2>
                  <p className={`text-lg text-muted-foreground leading-relaxed transition-all duration-1000 delay-200 ${
                    storyVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
                  }`}>
                    Founded in <span className="text-primary font-semibold">2023</span>, as a spin-off from the global B2B Fintech leader{" "}
                    <span className="font-semibold">Serrala</span>, Neev brings forth the legacy of{" "}
                    <span className="font-semibold">Dolphin</span> and the{" "}
                    <span className="font-semibold">Corestone</span> product portfolio, coupled with a fresh perspective and an innovative, AI-powered approach.
                  </p>
                </CardContent>
              </Card>
            </div>
            <History />
          </div>
        </section>

        {/* Mission & Approach */}
        <section 
          ref={missionRef as React.RefObject<HTMLElement>}
          className={`py-12 px-4 bg-muted/30 transition-all duration-1000 ${
            missionVisible ? 'opacity-100' : 'opacity-0'
          }`}
         data-section="detail">
          <div className="container mx-auto max-w-6xl">
            <div className="grid md:grid-cols-2 gap-8">
              {/* Mission Card */}
              <Card className={`border-border/50 shadow-card transition-all duration-1000 delay-100 ${
                missionVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`} data-design="panel">
                <CardContent className="p-8 md:p-10">
                  <div className="flex items-start gap-4 mb-6" data-design="section-heading">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <svg
                        className="w-6 h-6 text-primary"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M13 10V3L4 14h7v7l9-11h-7z"
                        />
                      </svg>
                    </div>
                    <h2 className="text-3xl font-bold text-foreground" data-reveal>Our Mission</h2>
                  </div>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    At Neev, we believe that data should be accessible, understandable, and actionable for everyone in your organization. Our mission is to break down your data, regardless of life-cycle phase, allowing you to drive performance and scalability.
                  </p>
                  <p className="text-muted-foreground leading-relaxed">
                    We're committed to continuous innovation, exceptional customer service, and building long-term partnerships with our clients.{" "}
                    <span className="text-primary font-semibold">When you succeed, we succeed.</span>
                  </p>
                </CardContent>
              </Card>

              {/* Approach Card */}
              <Card className={`border-border/50 shadow-card transition-all duration-1000 delay-300 ${
                missionVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`} data-design="panel">
                <CardContent className="p-8 md:p-10">
                  <div className="flex items-start gap-4 mb-6" data-design="section-heading">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <svg
                        className="w-6 h-6 text-primary"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                        />
                      </svg>
                    </div>
                    <h2 className="text-3xl font-bold text-foreground" data-reveal>Our Approach</h2>
                  </div>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    We take a holistic, customer-first approach to aligning the cost and value of data. Our solutions integrate seamlessly with your existing workflows and systems.
                  </p>
                  <p className="text-muted-foreground leading-relaxed">
                    From optimizing SAP® performance to digitizing document-intensive processes, our tools grow with your business and adapt to your changing needs.{" "}
                    <span className="text-primary font-semibold">No matter where you are in your data journey, Neev can help you take the next step.</span>
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section 
          ref={teamRef as React.RefObject<HTMLElement>}
          className={`py-14 px-4 transition-all duration-1000 ${
            teamVisible ? 'opacity-100' : 'opacity-0'
          }`}
         data-section="detail">
          <div className="container mx-auto max-w-6xl">
            <div className="text-center mb-16" data-design="section-heading">
              <h2 className={`text-4xl md:text-5xl font-bold text-foreground mb-4 transition-all duration-1000 ${
                teamVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`} data-reveal>
                Meet the <span className="text-primary">Team</span>
              </h2>
              <p className={`text-lg text-muted-foreground max-w-[1000px] mx-auto transition-all duration-1000 delay-100 ${
                teamVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}>
                We are a team of experienced Product Managers, Engineers, Consultants, and Support personnel that build, implement, and support our solutions, wherever in the world you may be. We're growing — <Link to="/careers/" className="text-primary hover:opacity-80 transition-opacity">see open roles at Neev</Link>.
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                {
                  photo: vishalPhoto,
                  name: "Vishal Awasthi",
                  title: "Founder & CEO",
                  description: "Vishal leads Strategy, Product, and Engineering at Neev.",
                  linkedin: "https://www.linkedin.com/in/vishala/",
                  twitter: "https://twitter.com/Vishalaw"
                },
                {
                  photo: jasonPhoto,
                  name: "Jason Boyer",
                  title: "CCSO",
                  description: "As Chief Customer Success Officer, Jason leads the implementation and support teams at Neev",
                  linkedin: "https://www.linkedin.com/in/jason-boyer-488b797/"
                },
                {
                  photo: thomasPhoto,
                  name: "Thomas Lagner",
                  title: "Director Engineering",
                  description: "Thomas leads the Engineering function for SAP embedded products at Neev.",
                  linkedin: "https://www.linkedin.com/in/thomaslangner/"
                },
                {
                  photo: anaghaPhoto,
                  name: "Anagha Joshi",
                  title: "Product Lead",
                  description: "Anagha manages Neev's India SAP and SaaS Engineering, Support, and Services teams.",
                  linkedin: "https://www.linkedin.com/in/anagha-joshi-67b78a3/"
                }
              ].map((member, idx) => (
              <Card key={member.name} className={`border-border/50 shadow-card hover:shadow-lg transition-all duration-300 ${
                  teamVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                }`} style={{ transitionDelay: `${200 + idx * 100}ms` }} data-design="panel">
                  <CardContent className="p-6 text-center">
                    <div className="w-24 h-24 rounded-full overflow-hidden mx-auto mb-4 bg-muted">
                      <img loading="lazy" decoding="async" 
                        src={member.photo} 
                        alt={`${member.name} profile`}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <h3 className="text-xl font-bold text-foreground mb-1">{member.name}</h3>
                    <p className="text-sm text-muted-foreground mb-4">{member.title}</p>
                    <p className="text-sm text-muted-foreground mb-6">{member.description}</p>
                    <div className="flex items-center justify-center gap-2">
                      <a
                        href={member.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center w-8 h-8 rounded-full hover:bg-primary/10 transition-colors"
                        aria-label="LinkedIn"
                      >
                        <svg className="w-5 h-5 text-muted-foreground" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                        </svg>
                      </a>
                      {member.twitter && (
                        <a
                          href={member.twitter}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center w-8 h-8 rounded-full hover:bg-primary/10 transition-colors"
                          aria-label="Twitter"
                        >
                          <svg className="w-5 h-5 text-muted-foreground" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                          </svg>
                        </a>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Office Section */}
        <section 
          ref={officeRef as React.RefObject<HTMLElement>}
          className={`py-14 px-4 bg-muted/30 transition-all duration-1000 ${
            officeVisible ? 'opacity-100' : 'opacity-0'
          }`}
         data-section="detail">
          <div className="container mx-auto max-w-6xl">
            <div className="text-center mb-16" data-design="section-heading">
              <h2 className={`text-4xl md:text-5xl font-bold text-foreground mb-4 transition-all duration-1000 ${
                officeVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
              }`} data-reveal>
                Our <span className="text-primary">Office</span>
              </h2>
              <p className={`text-lg text-muted-foreground max-w-[1000px] mx-auto transition-all duration-1000 delay-100 ${
                officeVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
              }`}>
                Visit us at our modern office space in Chesterbrook, Pennsylvania.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8 mb-12">
              <div className={`rounded-lg overflow-hidden shadow-lg transition-all duration-1000 delay-200 ${
                officeVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'
              }`}>
                <img loading="lazy" decoding="async" 
                  src={officeInterior} 
                  alt="Neev office interior workspace" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className={`rounded-lg overflow-hidden shadow-lg transition-all duration-1000 delay-300 ${
                officeVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'
              }`}>
                <img loading="lazy" decoding="async" 
                  src={officeExterior} 
                  alt="Neev office building exterior" 
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <Card className={`border-border/50 shadow-card max-w-[1000px] mx-auto transition-all duration-1000 delay-400 ${
              officeVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`} data-design="panel">
              <CardContent className="p-8 text-center">
                <div className="flex items-center justify-center gap-3 mb-4">
                  <MapPin className="w-6 h-6 text-primary" />
                  <h3 className="text-2xl font-bold text-foreground">Visit Us</h3>
                </div>
                <div className="text-lg text-muted-foreground text-center mb-2">
                  851 Duportail Road, 2nd Floor
                </div>
                <div className="text-lg text-muted-foreground text-center">
                  Chesterbrook, PA 19087
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* CTA Section */}
        <section 
          ref={ctaRef as React.RefObject<HTMLElement>}
          className={`py-14 px-4 transition-all duration-1000 ${
            ctaVisible ? 'opacity-100' : 'opacity-0'
          }`}
         data-section="closing">
          <div className="container mx-auto max-w-4xl text-center" data-design="section-heading">
            <h2 className={`text-4xl font-bold text-foreground mb-6 transition-all duration-1000 ${
              ctaVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
            }`} data-reveal>
              Ready to Build Your Foundation?
            </h2>
            <p className={`text-xl text-muted-foreground mb-8 max-w-[1000px] mx-auto transition-all duration-1000 delay-100 ${
              ctaVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
            }`}>
              Let's discuss how Neev can transform your data and document management strategy.
            </p>
            <Button
              variant="cta"
              size="pill"
              asChild
              className={`transition-all duration-1000 delay-200 ${
                ctaVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
              }`}
            >
              <a href="/contact/">Get in Touch</a>
            </Button>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default About;
