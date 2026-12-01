import NewsPostLayout, { NewsPostMeta } from "@/components/NewsPostLayout";
import heroImg from "@/assets/news/sap-store.webp";

const meta: NewsPostMeta = {
  slug: "neev-content-suite-in-cloud-now-available-on-sap-store",
  title: "Neev Content Suite in Cloud Now Available on SAP® Store",
  description:
    "Neev Data Corp.'s Content Suite in Cloud is now on SAP® Store — an API-led, AI-powered content management suite for SAP S/4HANA Cloud and non-SAP apps.",
  author: "Neev Data",
  date: "September 25, 2025",
  isoDate: "2025-09-25",
  heroImage: heroImg,
  heroAlt: "Neev Content Suite in Cloud Now Available on SAP® Store",
  tag: "Press release",
};

const NewsPost_ContentSuiteCloudSapStore = () => (
  <NewsPostLayout meta={meta}>
    <p>
      Chesterbrook, PA – September 5, 2025 – Neev Data Corp. today announced
      that its{" "}
      <a
        href="https://www.sap.com/uk/products/technology-platform/partners/neev-data-corp-content-suite.html"
        target="_blank"
        rel="noopener noreferrer"
      >
        Content Suite in Cloud
      </a>{" "}
      is now available on SAP® Store, the online marketplace for SAP and partner offerings. Content Suite in
      Cloud integrates with SAP S/4HANA® Cloud and delivers an API-led,
      AI-powered content management suite for both SAP and non-SAP
      applications.
    </p>

    <p>
      "Neev Content Suite in Cloud brings unprecedented flexibility to
      enterprises managing legacy and modern systems together," said Vishal
      Awasthi, CEO of Neev Data Corp. "By combining serverless scalability
      with deep SAP integration, we give customers control over their
      data-eliminating vendor lock-in, ensuring compliance, and transforming
      long‑term archives from hidden cost centers into searchable, governed
      assets."
    </p>

    <h2>Key Capabilities of Neev Content Suite in Cloud</h2>
    <ul>
      <li>
        Unified access across SAP and non-SAP landscapes with deep S/4HANA
        Cloud integration.
      </li>
      <li>
        Compliance-ready retention and audit controls for regulated industries
        and long-term data preservation.
      </li>
      <li>
        Serverless, auto-scaling architecture - performance without
        infrastructure overhead.
      </li>
      <li>
        Integration with AI-powered semantic search and intelligent assistants
        to accelerate discovery and workflows.
      </li>
      <li>
        Open, portable data using JSON and REST APIs to avoid lock‑in and
        simplify interoperability.
      </li>
    </ul>

    <p>
      Content Suite in Cloud is available for purchase or for a free trial
      request on SAP Store. To learn more or to schedule a demo, visit
      store.sap.com or contact Neev Data.
    </p>

    <p>
      SAP Store, found at store.sap.com, delivers a simplified and connected
      digital customer experience for finding, trying, buying and renewing
      more than 2,300 solutions from SAP and its partners. There, customers
      can find the SAP solutions and SAP-validated solutions they need to grow
      their business. And for each purchase made through SAP Store, SAP will
      plant a tree.
    </p>

    <p>
      Neev Data Corp. is a partner in the SAP PartnerEdge® program. The SAP
      PartnerEdge program provides the enablement tools, benefits and support
      to facilitate building high-quality, disruptive applications focused on
      specific business needs – quickly and cost-effectively.
    </p>

    <h2>About Neev Data Corp.</h2>
    <p>
      Neev Data Corp. is a Delaware C corporation headquartered in
      Chesterbrook, Pennsylvania. The company specializes in enterprise data
      and document management. With its flagship Neev Content Suite, Neev
      helps global enterprises implement application aware data and{" "}
      <a
        href="https://neevdata.com/content-suite-in-sap-data-archiving-solution-ilm"
        target="_blank"
        rel="noopener noreferrer"
      >
        document archiving
      </a>{" "}
      workflows for active enterprise application like S/4HANA,{" "}
      <a
        href="https://neevdata.com/decommissioning-legacy-systems/"
        target="_blank"
        rel="noopener noreferrer"
      >
        decommission legacy systems
      </a>
      , reduce costs, and ensure compliance through modern, cloud-native as
      well as SAP-embedded solutions. Neev Data is ISO 27001 and SOC 2
      certified and holds SAP S/4HANA Clean Core certifications.
    </p>

    <p>
      SAP and other SAP products and services mentioned herein as well as
      their respective logos are trademarks or registered trademarks of SAP SE
      in Germany and other countries. Please see{" "}
      <a
        href="https://www.sap.com/copyright"
        target="_blank"
        rel="noopener noreferrer"
      >
        https://www.sap.com/copyright
      </a>{" "}
      for additional trademark information and notices. All other product and
      service names mentioned are the trademarks of their respective
      companies.
    </p>

    <p>
      <strong>For more information, press only:</strong>
      <br />
      <a href="mailto:info@neevdata.com">info@neevdata.com</a>
    </p>
  </NewsPostLayout>
);

export default NewsPost_ContentSuiteCloudSapStore;
