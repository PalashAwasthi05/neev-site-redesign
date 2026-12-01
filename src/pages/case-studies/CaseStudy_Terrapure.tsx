import { StoryDiagram } from "@/components/EditorialDiagrams";
import CaseStudyLayout, { CaseStudyMeta } from "@/components/CaseStudyLayout";
import heroImg from "@/assets/case-studies/editorial/environment.webp";

const meta: CaseStudyMeta = {
  slug: "how-terrapure-transformed-its-content-management",
  title: "How Terrapure Transformed Its Content Management",
  description:
    "Terrapure Environmental replaced an aging, costly CMS with Neev's serverless content repository — accelerating SAP divestiture and keeping critical documents compliant and accessible.",
  clientName: "Terrapure Environmental",
  industry: "Environmental Services",
  date: "September 23, 2024",
  isoDate: "2024-09-23",
  heroImage: heroImg,
  heroAlt: "A reclaimed aluminum ingot.",
  tags: ["Content Management", "SAP Divestiture", "Cloud Migration"],
};

const CaseStudy_Terrapure = () => (
  <CaseStudyLayout meta={meta}>
    <h2>Case Study</h2>
    <p>
      When you're leading the charge in environmental sustainability like
      Terrapure Environmental, staying ahead of the curve isn't just an
      option — it's a necessity. Known for their innovative approach to
      minimizing waste and maximizing the recovery of valuable by-products,
      Terrapure found themselves at a crossroads. Their content management
      system (CMS) was outdated, complex, and draining resources that could
      be better spent driving their mission forward. Faced with an urgent
      need to modernize, they sought a solution that could not only meet
      their current needs but also propel them into the future. Enter Neev
      — a partner capable of transforming their content management from a
      burden to a strategic asset.
    </p>

    <h2>The Challenge: Outdated and Costly Infrastructure</h2>
    <p>
      As Terrapure was divesting from its previous SAP landscape, it faced
      a pressing need to migrate its data rapidly. The existing content
      management system was not only old but also complex and expensive to
      maintain. This aging infrastructure posed significant risks, including
      high operational costs, inefficiencies in data retrieval, and
      potential non-compliance with regulatory requirements. For Terrapure,
      the stakes were high: they needed to ensure that critical SAP-centric
      documents were retained and easily accessible, all while reducing the
      financial burden of an outdated system.
    </p>

    <h2>The Solution: Neev's Modern Content Repository</h2>
    <p>
      Terrapure's business needs demanded a solution that was not only
      robust but also agile and cost-effective. Neev provided the answer. By
      migrating their data to Neev's serverless content repository,
      Terrapure was able to seamlessly transition away from the legacy
      system. The migration process was swift and efficient, thanks to
      Neev's modern architecture, which is designed to handle large-scale
      data transfers with minimal disruption to business operations.
    </p>
    <p>
      Neev's platform also offered significant improvements in data
      accessibility. SAP documents, which are critical for regulatory
      compliance and operational efficiency, became easier to access and
      manage. The user-friendly interface and advanced search functionalities
      of Neev's system ensured that Terrapure's team could quickly locate
      and utilize the information they needed, streamlining their workflows
      and enhancing productivity.
    </p>

    <StoryDiagram kind="repository" />

    <h2>The Results: Cost Savings and Operational Efficiency</h2>
    <p>
      The move to Neev's content repository yielded substantial benefits
      for Terrapure. One of the most immediate advantages was the
      significant reduction in maintenance costs. The new system's
      streamlined architecture and lower operational overheads meant that
      Terrapure could reallocate resources that were previously tied up in
      maintaining the old CMS.
    </p>
    <p>
      Moreover, the successful migration ensured that Terrapure remained
      compliant with regulatory requirements, a critical aspect of their
      business. The ability to retain and easily access necessary documents
      mitigated the risk of non-compliance, safeguarding the company's
      operations.
    </p>
    <p>
      The modernization of Terrapure's content management infrastructure
      also positioned the company for future growth. With a flexible and
      scalable system in place, Terrapure can continue to expand its
      operations and explore new opportunities, confident that its data
      management capabilities are robust and reliable.
    </p>

    <h2>Conclusion: A Strategic Partnership for Long-Term Success</h2>
    <p>
      Terrapure's experience highlights the importance of aligning
      technology solutions with business needs. By partnering with Neev,
      Terrapure not only overcame the challenges of an outdated CMS but
      also set the stage for long-term operational success. The rapid and
      successful migration to Neev's content repository exemplifies how
      businesses can leverage modern technology to enhance efficiency,
      reduce costs, and ensure compliance in a competitive market.
    </p>
    <p>
      For companies facing similar challenges, Terrapure's case serves as a
      compelling example of the benefits of investing in a modern,
      flexible, and cost-effective content management solution. With Neev,
      the path to operational excellence is clear, and the future is
      bright.
    </p>
  </CaseStudyLayout>
);

export default CaseStudy_Terrapure;
