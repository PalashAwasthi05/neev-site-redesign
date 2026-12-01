import BlogPostLayout, { BlogPostMeta } from "@/components/BlogPostLayout";
import heroImg from "@/assets/blog/mongodb-nyc-2025-hero.webp";
import contentSuiteImg from "@/assets/blog/mongodb-nyc-2025-content-suite.webp";
import aiAgentsImg from "@/assets/blog/mongodb-nyc-2025-ai-agents.png";

const meta: BlogPostMeta = {
  slug: "mongodb-local-nyc-2025-practical-notes-for-enterprise-archiving-ai-content-suite-in-cloud",
  title:
    "MongoDB.local NYC 2025: Practical notes for enterprise archiving, AI, and why our Content Suite in Cloud bets on MongoDB",
  seoTitle: "MongoDB.local NYC 2025: Practical notes for enterprise archiving, AI, and why our Content Suite in Cloud bets on MongoDB - Neev",
  description:
    "Key takeaways from MongoDB.local NYC 2025 on enterprise archiving, AI-powered search, and why Neev's Content Suite uses MongoDB.",
  author: "Vishal Awasthi",
  date: "October 7, 2025",
  isoDate: "2025-10-07",
  heroImage: heroImg,
  heroAlt: "MongoDB.local NYC 2025 Perspectives",
  tag: "Events",
};

const BlogPost_MongoDbLocalNyc2025 = () => (
  <BlogPostLayout meta={meta}>
    <p>
      We were back at Javits this week for MongoDB.local NYC. Dev Ittycheria's
      recap underscored three items that matter directly to our customers:
      MongoDB 8.2, <strong>Search + Vector Search for self-managed
      deployments (public preview)</strong>, and the{" "}
      <strong>Application Modernization Platform (AMP)</strong>. MongoDB also
      highlighted first-party <strong>Voyage AI</strong> embedding models and
      rerankers aimed at higher-quality retrieval for AI applications.
    </p>

    <h2>What Changed This Year (and Why It Matters)</h2>
    <ul>
      <li>
        <strong>Search + Vector Search for self-managed</strong>: Public
        preview brings the same unified retrieval pattern (keyword + vector) to
        Community Edition and Enterprise Server via the mongot sidecar. For
        regulated or on-prem environments, this reduces friction and avoids
        running an external search stack.
      </li>
      <li>
        <strong>First-party embeddings and rerankers</strong>: Voyage AI models
        are now part of the platform story, improving recall and ranking
        quality for RAG and agents.
      </li>
      <li>
        <strong>AMP (Application Modernization Platform)</strong>: A
        structured path for modernizing legacy applications and data into the
        MongoDB platform, supported by AI-assisted tooling and services.
      </li>
    </ul>

    <h2>How Content Suite in Cloud Uses MongoDB</h2>
    <p>
      Our architecture keeps <strong>archival payloads</strong> in tiered
      object storage (Azure Blob or S3) with WORM/lifecycle controls and uses{" "}
      <strong>MongoDB as the indexing and search layer</strong>. This gives
      us:
    </p>
    <ul>
      <li>
        <strong>Fast discovery across decades</strong> of SAP and non-SAP
        records (metadata, derived attributes, and references to binary
        content).
      </li>
      <li>
        <strong>Stable, low-cost durability</strong> for the heavy bits in
        object storage.
      </li>
      <li>
        <strong>Flexible schemas</strong> to represent multi-system history
        without fragile joins.
      </li>
    </ul>
    <p>
      With <strong>self-managed Search + Vector Search</strong> now in
      preview, customers who cannot use Atlas still gain semantic retrieval
      capabilities on-prem or private cloud. We will support this path where
      it simplifies operations and governance.
    </p>

    <img loading="lazy" decoding="async" width={1024} height={683} src={contentSuiteImg} alt="Content Suite in Cloud and MongoDB" />

    <h2>"Ask the Archive" and Agentic Workflows</h2>
    <p>Two near-term improvements benefit from these releases:</p>
    <ul>
      <li>
        <strong>Ask the Archive</strong>: Better embeddings and rerankers
        improve answer quality and reduce latency for conversational access to
        historical documents, policies, and transactions.
      </li>
      <li>
        <strong>Agentic helpers</strong> for compliance and migration: Native
        search/vector plus high-quality embeddings make tool-using agents more
        reliable (long-term memory, short-term working context, and grounded
        actions).
      </li>
    </ul>

    <img loading="lazy" decoding="async" width={1024} height={1024} src={aiAgentsImg} alt="Building AI Agents with MongoDB" />

    <h2>Side Note – Badge Earned!</h2>
    <p>
      While I no longer actively code, I attended an insightful hands-on
      workshop on Agentic AI and earned the{" "}
      <strong>"Building AI Agents with MongoDB"</strong> credential. This
      badge validates hands-on skills in creating a multi-tool agent backed by
      MongoDB data, defining decision logic across tools, and implementing{" "}
      <strong>long-term and short-term memory</strong> on MongoDB. It was fun
      getting first-hand experience in building agents and gave me lots of
      ideas I can't wait to share with our product team.
    </p>

    <h2>AMP vs. Neev's Decommissioning: Complementary Motions</h2>
    <p>
      MongoDB's <strong>AMP</strong> accelerates modernization into the
      MongoDB platform. Our <strong>Approach One</strong> focuses on{" "}
      <strong>safe decommissioning</strong> of legacy systems while preserving
      complete, queryable history for audit, legal, and business access. In
      practice, many estates need both motions: retire risk and cost now, then
      modernize targeted workloads with clear boundaries.
    </p>

    <h2>New: Shrinking Oversized MongoDB Clusters (and the 16 MB Document Limit)</h2>
    <p>
      We see increasing spend from oversized collections, very large
      documents, and cold history kept online. We are formalizing a{" "}
      <strong>MongoDB Collection Shrink &amp; Archive</strong> offering that:
    </p>
    <ul>
      <li>
        <strong>Profiles hot vs. cold</strong> data, indexes, and query paths.
      </li>
      <li>
        <strong>Right-sizes documents and arrays</strong> to steer clear of
        the <strong>16 MiB BSON document size limit</strong> and pathological
        growth patterns (splitting, bucketing, and externalizing large blobs).
      </li>
      <li>
        <strong>Archives cold slices</strong> to object storage while
        maintaining lightweight index stubs in MongoDB for seamless retrieval.
      </li>
      <li>
        <strong>Reduces index bloat</strong> and rebuilds only what plans
        actually need.
      </li>
    </ul>
    <p>
      Expected outcomes: smaller working sets, faster backups, lower storage
      costs, and more predictable performance—without losing compliance-grade
      history.
    </p>

    <h2>What This Enables for Our Customers</h2>
    <ul>
      <li>
        <strong>Higher-quality retrieval</strong> for Q&amp;A over
        multi-decade archives (embeddings + rerankers).
      </li>
      <li>
        <strong>On-prem viable semantic search</strong> where Atlas is not an
        option (self-managed preview).
      </li>
      <li>
        <strong>Clear separation of concerns</strong>: decommission safely
        now; modernize what matters with AMP later.
      </li>
    </ul>
    <p>
      Taken together, the NYC announcements validate the direction we have
      been pursuing: durable archives in object storage, MongoDB as a fast,
      flexible index, and AI features that make historical data actually
      usable. Over the next quarter we will fold native embeddings and
      self-managed search/vector into <strong>Ask the Archive</strong>,
      expand our agentic helpers for compliance and migration, and pilot our{" "}
      <strong>Collection Shrink &amp; Archive</strong> offering with a few
      large clusters. Our goal is simple: reduce risk and cost while
      increasing the speed at which your teams find and use trusted records.
      If you are weighing modernization with AMP, decommissioning with our
      Approach One, or a hybrid, we are happy to review your landscape and
      share concrete patterns and benchmarks.
    </p>
  </BlogPostLayout>
);

export default BlogPost_MongoDbLocalNyc2025;
