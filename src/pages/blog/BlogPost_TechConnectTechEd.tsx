import BlogPostLayout, { BlogPostMeta } from "@/components/BlogPostLayout";
import heroImage from "@/assets/blog/tech-connect-teched-hero.webp";

const meta: BlogPostMeta = {
  slug: "tech-connect-teched-next-era-of-data-and-ai",
  title:
    "From Tech Connect to TechEd: What these SAP Shows Tell Us About the Next Era of Data and AI",
  seoTitle: "From Tech Connect to TechEd: What these SAP Shows Tell Us About the Next Era of Data and AI - Neev",
  description:
    "Key takeaways from SAP Tech Connect and TechEd on AI, data management, and the future of SAP modernization for enterprise leaders.",
  author: "Vishal Awasthi",
  date: "November 19, 2025",
  isoDate: "2025-11-19",
  heroImage,
  heroAlt:
    "From Tech Connect to TechEd — What these SAP Shows Tell Us About the Next Era of Data and AI",
  tag: "Events",
};

const BlogPost_TechConnectTechEd = () => (
  <BlogPostLayout meta={meta}>
    <p>
      Two SAP events – <strong>Tech Connect in Louisville</strong> and{" "}
      <strong>TechEd in Berlin</strong> – unfolded almost simultaneously this
      year.
    </p>
    <p>
      One delivered hands-on insights from partners and customers modernizing
      SAP landscapes, the other unveiled SAP's strategic roadmap for AI, data,
      and extensibility.
    </p>
    <p>Taken together, the two shows told a remarkably consistent story:</p>
    <p>
      <strong>
        SAP's future is unified, intelligent, and increasingly dependent on
        governed, reusable data.
      </strong>
    </p>
    <p>
      Below are my reflections across both events, with a specific perspective
      on topics we focus on at Neev every day – SAP data, archiving,
      modernization, and automation.
    </p>

    <h2>1. From Dual Workstreams to a Unified Extraction Layer</h2>
    <p>
      At Tech Connect, discussions with customers at our booth and post sessions
      were refreshingly aligned:
    </p>
    <p>
      they want to stop running two separate extraction efforts – one for
      archiving and one for migration.
    </p>
    <p>The "One Extraction. Two Outcomes." mindset resonated strongly:</p>
    <ul>
      <li>Extract once from ECC</li>
      <li>Govern once</li>
      <li>
        Use the same validated dataset for archiving, SDT migration, analytics,
        and future reuse
      </li>
    </ul>
    <p>This shift isn't just an efficiency improvement – it's a strategy.</p>
    <p>
      It reduces reconciliation cycles, avoids duplicate work, and sets up
      organizations for reuse across the lifecycle.
    </p>
    <p>
      What struck me is how well this practical customer demand now mirrors
      SAP's own messaging at TechEd.
    </p>

    <h2>2. Business Data Cloud and SAP's Zero-Copy Principle</h2>
    <p>
      One of SAP's strongest signals this year is the move toward{" "}
      <strong>zero-copy data access</strong> within{" "}
      <strong>Business Data Cloud (BDC)</strong>.
    </p>
    <p>
      The idea: stop moving data around; let tools and models access governed
      datasets in place.
    </p>
    <p>
      This aligns precisely with where the broader ecosystem is heading – data
      should be authoritative, connected, and reusable – not duplicated.
    </p>
    <p>
      Even patterns we see in our own work, such as our roadmap on exporting
      archived datasets in Parquet into HANA Data Lake (HDL), map naturally to
      this future:{" "}
      <strong>one governed source, many consumers, zero duplication.</strong>
    </p>

    <h2>3. RPT-1: Structured-Data AI Arrives</h2>
    <p>
      SAP's announcement of <strong>RPT-1</strong>, its relational pretrained
      transformer model, is arguably the most important AI update of the show.
    </p>
    <p>
      RPT-1 is designed not just for unstructured text, but for SAP's world of{" "}
      <strong>
        tables, joins, relationships, hierarchies, and transactional context
      </strong>
      .
    </p>
    <p>For enterprises with decades of ECC and S/4 data, this is significant:</p>
    <ul>
      <li>Structured historical data becomes an asset for AI</li>
      <li>High-quality archive data can fuel future reasoning</li>
      <li>The value of well-governed legacy data only increases</li>
    </ul>
    <p>
      AI is finally coming to where the business actually lives: inside
      structured systems of record and related unstructured content outside.
    </p>

    <h2>4. Joule Agents, Joule Studio, and the Ecosystem of "SAP-Aware Automation"</h2>
    <p>
      TechEd devoted enormous attention to <strong>Joule</strong> and the new{" "}
      <strong>Joule Agents</strong> framework – SAP's move to operational,
      task-driven, SAP-contextual AI automation.
    </p>
    <p>Key updates included:</p>
    <ul>
      <li>
        <strong>Custom agents in Joule Studio</strong> (GA in December) with
        AI-assisted design, triggers, A2A flows, monitoring, and MCP support
      </li>
      <li>
        <strong>Pro-code agents</strong> using open-source frameworks like
        CrewAI and LangGraph, with SAP identity/governance
      </li>
      <li>
        <strong>MCP Gateway</strong> enabling agents to use custom APIs, legacy
        SAP data, and 3rd party systems
      </li>
      <li>
        <strong>Joule for Developers</strong> supporting ABAP, Java, JS, with
        AI-driven custom code migration
      </li>
    </ul>
    <p>This is early, but meaningful.</p>
    <p>
      At Neev, we're quietly exploring how future Joule Skills could streamline
      access to archived SAP content – allowing users to query historical or
      decommissioned data conversationally rather than navigating screens.
    </p>
    <p>
      <em>
        Too early to talk publicly about, but aligned with where SAP is heading.
      </em>
    </p>

    <h2>5. SAP Build, Extensibility, and a More Open Developer Experience</h2>
    <p>
      TechEd also revealed a pragmatic trend –{" "}
      <strong>
        developers want their own tools. SAP is letting them have it – with
        governance.
      </strong>
    </p>
    <p>Announcements included:</p>
    <ul>
      <li>
        SAP Build opened to curated AI coding assistants like Cursor, Windsurf,
        Claude Code
      </li>
      <li>SAP Build for <strong>VS Code</strong> (extensions for CAP, Fiori, UI5, Mobile)</li>
      <li>AI in Workzone for content summaries and insights</li>
      <li>Prompt optimizer + no-code AI testing playground</li>
    </ul>
    <p>This signals a more open SAP developer experience – with governance rails intact.</p>

    <h2>6. HANA Cloud MCP: Multi-Model Access for Agents and AI</h2>
    <p>
      A quieter but important announcement was{" "}
      <strong>MCP for SAP HANA Cloud</strong>, enabling agents to interact with:
    </p>
    <ul>
      <li>relational</li>
      <li>document</li>
      <li>graph</li>
      <li>spatial</li>
      <li>vector</li>
    </ul>
    <p>…data models inside one in-memory engine.</p>
    <p>
      This was perhaps the clearest proof that SAP wants AI to{" "}
      <em>operate directly on governed enterprise data</em> – not on isolated
      exports or unmanaged data lakes.
    </p>
    <p>
      Again, this matches where many of us are heading: unified, multi-model
      access without extra copies.
    </p>

    <h2>7. Integration Suite: AI-Driven Resilience</h2>
    <p>TechEd also emphasized:</p>
    <ul>
      <li>Self-healing integrations</li>
      <li>Joule-powered anomaly detection</li>
      <li>Pattern-based recommendations in API Management</li>
    </ul>
    <p>
      These updates matter for S/4 transformations, where integrations often
      become the long tail of project risk.
    </p>

    <h3>Synthesis: Two shows, one direction</h3>
    <p>Across both events, a coherent pattern emerged:</p>
    <ul>
      <li>
        <strong>Tech Connect</strong> showed real-world demand for
        simplification in data extraction, archiving, and migration
      </li>
      <li>
        <strong>TechEd</strong> showed SAP's bet on unified data, agentic AI,
        and zero-copy access
      </li>
    </ul>
    <p>The alignment is striking:</p>
    <table>
      <thead>
        <tr>
          <th>Market Need (Tech Connect)</th>
          <th>SAP Direction (TechEd)</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>One extraction for archiving + migration</td>
          <td>Zero-copy access in Business Data Cloud</td>
        </tr>
        <tr>
          <td>Reusable, governed datasets</td>
          <td>RPT-1 relational AI model</td>
        </tr>
        <tr>
          <td>Simplified user interaction</td>
          <td>Joule Agents + Skills</td>
        </tr>
        <tr>
          <td>Open, flexible development</td>
          <td>Build + VS Code + open code assistants</td>
        </tr>
      </tbody>
    </table>
    <p>
      Both signals point to the same future –{" "}
      <strong>govern once, reuse everywhere</strong> – for compliance,
      migration, analytics, and AI.
    </p>
    <p>
      This year's TechEd and Tech Connect made it clear that SAP's data and AI
      future is converging around simplicity, governance, and reuse.
    </p>
    <p>
      Whether we call it <strong>zero-copy</strong>, <strong>a unified extraction layer</strong>, or simply <strong>good data discipline</strong>, the direction is unmistakable.
    </p>
    <p>
      The more intelligently we extract, govern, and retain data today, the more
      capable our intelligent systems will be tomorrow.
    </p>
  </BlogPostLayout>
);

export default BlogPost_TechConnectTechEd;
