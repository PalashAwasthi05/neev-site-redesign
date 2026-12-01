import foundationArt from "@/assets/foundation-hero.webp";

/** Decorative architectural illustration; all page content lives in HTML. */
const FoundationVisual = () => (
  <div className="foundation-visual" data-reveal data-reveal-delay="180" aria-hidden="true">
    <img src={foundationArt} alt="" width={2172} height={724} fetchPriority="high" decoding="async" />
  </div>
);

export default FoundationVisual;
