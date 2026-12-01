import { StoryDiagram } from "@/components/EditorialDiagrams";
import CaseStudyLayout, { CaseStudyMeta } from "@/components/CaseStudyLayout";
import heroImg from "@/assets/case-studies/editorial/retail.webp";

const meta: CaseStudyMeta = {
  slug: "from-data-overload-to-retail-triumph-effective-data-volume-management-case-study",
  title:
    "From Data Overload to Retail Triumph: A Case Study in Effective Data Volume Management",
  description:
    "A global consumer-electronics retailer processing 25 billion transactions a year tamed runaway data growth with Neev's hybrid archiving and nearline storage — gaining performance, scale, and audit-ready compliance.",
  clientName: "Global Consumer Electronics Retailer",
  industry: "Retail / Consumer Electronics",
  date: "July 24, 2024",
  isoDate: "2024-07-24",
  heroImage: heroImg,
  heroAlt: "A curling paper receipt.",
  tags: ["Data Volume Management", "Retail", "Hybrid Archiving"],
};

const CaseStudy_RetailDvm = () => (
  <CaseStudyLayout meta={meta}>
    <p>
      Customer electronics are constantly evolving, and so is the way we buy
      them. One company, a world-renowned manufacturer and retailer of
      cutting-edge consumer electronics, was experiencing this firsthand.
      Their online retail business was booming, generating a staggering 25
      billion transactions every year. But this success came with a
      challenge: managing an ever-growing mountain of data.
    </p>

    <h2>The Problem: Data Growth Outpaces Infrastructure</h2>
    <p>
      The company's existing infrastructure simply couldn't handle the
      massive volume of data. This was impacting system performance,
      stability, and functionality. Not only that, but regulations required
      them to keep this data secure for long periods for audits. They
      needed a way to store this data securely and compliantly, without it
      hindering their day-to-day operations.
    </p>

    <h2>Neev to the Rescue: Archiving, Security, and Compliance</h2>
    <p>
      Neev stepped in to become the data management hero this company
      needed. Neev's data archiving solutions helped the company:
    </p>
    <ul>
      <li>
        <strong>Free Up Space:</strong> Move inactive data out of production
        systems, making them run faster and smoother.
      </li>
      <li>
        <strong>Scale for the Future:</strong> Accommodate even more data
        growth as the business continued to expand.
      </li>
      <li>
        <strong>Fast Data Retrieval:</strong> Access historical sales data
        quickly and easily for analysis.
      </li>
      <li>
        <strong>Keep Data Safe:</strong> Implement robust security measures
        to protect sensitive customer data.
      </li>
      <li>
        <strong>Comply with Regulations:</strong> Enforce data retention
        policies and meet audit requirements with ease.
      </li>
    </ul>

    <h2>The Winning Solution: A Hybrid Approach</h2>
    <p>
      Neev implemented a hybrid storage model, combining traditional
      archiving with nearline storage for frequently accessed data like
      sales information. This allowed for additional compression and faster
      retrieval speeds. Data encryption ensured the security of sensitive
      customer data, and Neev's auditing tools made responding to audits a
      breeze.
    </p>

    <StoryDiagram kind="hybrid" />

    <h2>Neev: Your Data Management Partner</h2>
    <p>
      With over 100 satisfied customers globally, Neev is an expert in data
      lifecycle management. They offer a variety of solutions to reduce
      your system footprint, improve performance, and lower costs. Whether
      you're in retail, manufacturing, or another industry, Neev can help
      you leverage your existing SAP investments to fuel innovation and
      business success.
    </p>

    <h3>Ready to learn more?</h3>
    <p>Contact Neev today!</p>
  </CaseStudyLayout>
);

export default CaseStudy_RetailDvm;
