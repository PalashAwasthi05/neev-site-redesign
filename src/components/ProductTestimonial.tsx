interface ProductTestimonialProps {
  quote: string;
  attribution: string;
  result: string;
  supportingResult: string;
}

export default function ProductTestimonial({ quote, attribution, result, supportingResult }: ProductTestimonialProps) {
  return <section className="suite-testimony" data-section="stories">
    <div className="suite-testimony-inner">
      <div data-reveal>
        <blockquote>{quote}</blockquote>
        <p>{attribution}</p>
      </div>
      <div className="suite-testimony-results" data-reveal>
        <h4>{result}</h4>
        <p>{supportingResult}</p>
      </div>
    </div>
  </section>;
}
