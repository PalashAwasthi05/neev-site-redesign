import { Star } from "lucide-react";

const Testimonials = () => {
  const testimonials = [
    {
      rating: 5,
      title: "Migration from Legacy Document Management to Neev Content Suite",
      pros: "Ease of Implementation - we needed to quickly replace a legacy document storage system for S/4HANA ahead of a contract renewal. The [Neev] team worked with us to expedite the contract and setup and we were able to implement the [Neev Solution] on an accelerated schedule. The solution worked with our existing [Azure BLOB] storage solutions so we were able to leverage our negotiated storage rates that we use for our whole company and eliminate the need for third party servers. The transition was so seamless we were able to make the changes without any downtime or user impact.",
      cons: "None - I only wish we had heard about it sooner.",
      author: "Chris - Sr Manager Business Applications",
      industry: "Modern Food Production - CA",
    },
    {
      rating: 5,
      title: "Fast, easy to use and future proven - Neev Content Suite",
      intro: "Using Neev Archive in SAP for years, we did not have any outage or issue. Checking logs is a job of minutes and does not require any admin. We process a huge amount of data and documents and had no single issue - we intend to upgrade and use even more functionality to holistically cover more in the ILM area.",
      pros: "Rock solid, robust, easy to use, minimal effort to install, works almost w/o and Operator and is future proven technology. Compared to other solutions CAS has no backpack of a database and uses true Web Technology. Compare to other competitors on the market, CAS is cost efficient, transparent and there are no hidden cost. Also the specialists behind CAS are really specialists and help, if necessary, in a fast and pragmatic way.",
      cons: "Nothing we found so far, we do need to implement their the lifecycle management component to apply retention policies",
      author: "Anonymous User - Director IT",
      industry: "Chemicals",
    },
    {
      rating: 5,
      title: "Great Solution to Archive old system",
      intro: "Neev team is very knowledgeable, easy to work with. They understand SAP Doc Mgmt and data. Great team",
      pros: "Ability to mirror SAP structure and provide a easy to use UI. Allowed us to archive and decommission an old ERP system.",
      cons: "Timeline went a little long but delivered on budget.",
      author: "FRANK W. - IT Director",
      industry: "Oil & Energy",
    },
  ];

  return (
    <section className="landing-testimonials landing-section" aria-labelledby="testimonials-heading">
      <div className="landing-container">
        <header className="testimonials-heading" data-reveal>
          <h2 id="testimonials-heading">What Our Clients Are Saying</h2>
          <p>Discover how we've helped businesses across industries transform their data.</p>
        </header>
        <div className="client-stories">
          {testimonials.map(testimonial => (
            <article className="client-story" key={testimonial.author}>
              <div className="story-source" data-reveal>
                <div className="story-rating" aria-label={`${testimonial.rating} out of 5 stars`}>
                  {Array.from({ length: testimonial.rating }, (_, i) => <Star key={i} aria-hidden="true" />)}
                </div>
                <h3>{testimonial.title}</h3>
                <div className="story-author"><p>{testimonial.author}</p><p>{testimonial.industry}</p></div>
              </div>
              <div className="story-text" data-reveal data-reveal-delay="120">
                {testimonial.intro && <p className="story-intro">{testimonial.intro}</p>}
                <p><strong>Pros:</strong> {testimonial.pros}</p>
                <p><strong>Cons:</strong> {testimonial.cons}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
export default Testimonials;
