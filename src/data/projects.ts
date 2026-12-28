import type { Project } from "@/types";

/* ============================================================================
   PROJECTS / CASE STUDIES
   ----------------------------------------------------------------------------
   Case study content is curated here. Include only information approved for public sharing.

   How to use it:
   - Each object here generates a sheet on the homepage (if `featured: true`),
     a row on /projects, and a full case study page at /projects/<slug>.
   - Adding/removing a project needs no component changes — the routes are
     generated from this array via generateStaticParams().
   - `approach.diagram.image` is the drop-in slot for a real architecture
     diagram: put a file in /public and set the path. Until then, the
     `stages` below render as a styled flow diagram automatically.
   - Keep 3–4 featured projects. More than that and the section loses its
     hierarchy.
   ========================================================================= */

export const projects: Project[] = [
  /* ------------------------------------------------------------------ 00 */
  {
    slug: "mcp-integration-hub",
    title: "MCP Integration Hub",
    tagline: "One interface for a growing tool ecosystem",
    summary:
      "I led a team of 3–4 building a centralized Model Context Protocol hub: 50+ servers and 700+ tools behind one consistent interface, supplying curated knowledge and agent workflows to internal applications.",
    period: "2026 - Present",
    category: "AI Platform",
    featured: true,

    highlights: [
      { value: "50+", label: "MCP servers" },
      { value: "700+", label: "Tools exposed to agents" },
      { value: "10+", label: "Internal applications supplied" },
    ],

    tags: ["MCP", "FastMCP", "FastAPI", "Docker", "Azure Container Apps"],

    stack: [
      { group: "Integration", items: ["Model Context Protocol", "FastMCP"] },
      { group: "API", items: ["Python", "FastAPI"] },
      { group: "Retrieval", items: ["Weaviate", "Hybrid search"] },
      { group: "Deployment", items: ["Docker", "Azure Container Apps"] },
      { group: "Use cases", items: ["Research discovery", "Regulatory information", "Structured data access"] },
    ],

    problem: {
      context:
        "AI workflows need access to tools and information from multiple independently maintained services. Integrating each service directly into every workflow makes tool discovery, consistent invocation, and ongoing maintenance harder as the ecosystem grows.",
      constraints: [
        "Integrations should remain independently maintainable",
        "Workflows need a consistent way to discover and call tools",
      ],
    },

    approach: {
      summary:
        "I led the MCP hub project, organizing separate tool servers behind a common integration layer for agent workflows. I focused on making integrations composable and consistent to consume, while adding shared recovery behavior for failed tool calls. This lets the platform expand its tool ecosystem without embedding service-specific details in every workflow.",
      diagram: {
        caption: "A high-level view of the MCP integration hub.",
        stages: [
          {
            name: "Connect",
            nodes: [
              { title: "Independent services", detail: "Data and information sources remain separately maintained" },
            ],
          },
          {
            name: "Expose",
            nodes: [
              { title: "MCP servers", detail: "Tools are presented through a shared integration pattern", tech: "FastMCP / FastAPI" },
            ],
          },
          {
            name: "Deploy",
            nodes: [
              { title: "Containerized services", detail: "Services are packaged and deployed as containers", tech: "Docker / Azure Container Apps" },
            ],
          },
          {
            name: "Discover",
            nodes: [
              { title: "Tool catalog", detail: "Agent workflows can access available capabilities" },
            ],
          },
          {
            name: "Use",
            nodes: [
              { title: "Agent workflows", detail: "Tools are invoked with shared recovery behavior", tech: "Google ADK" },
            ],
          },
        ],
      },
      decisions: [
        {
          title: "Keep integrations modular",
          detail:
            "Separate MCP servers let integrations evolve independently and keep service-specific behavior out of workflow definitions.",
        },
        {
          title: "Use a shared protocol boundary",
          detail:
            "A common MCP interface gives agent workflows a consistent way to discover and invoke tools across different sources.",
        },
        {
          title: "Recover failed calls centrally",
          detail:
            "Shared retry behavior can recover transient tool-call failures without duplicating recovery logic in each workflow.",
        },
      ],
    },

    role: {
      title: "Project Lead",
      team: "Dizzaroo · Team of 3–4",
      contributions: [
        "Managed a team of 3–4, from integration design through platform delivery",
        "Engineered RAG pipelines using embeddings and Weaviate hybrid search, exposed through 5 dedicated MCP servers",
        "Coordinated independently maintained MCP servers behind a consistent tool interface",
        "Built services with FastMCP and FastAPI, packaged them with Docker, and deployed them on Azure Container Apps",
        "Added shared retry behavior to improve recovery from failed tool calls",
        "Connected the hub to agent workflows while keeping internal service details out of workflow configuration",
      ],
    },

    outcomes: [
      { value: "50+", label: "MCP servers behind one hub" },
      { value: "700+", label: "Tools available to agent workflows" },
      { value: "10+", label: "Internal applications supplied" },
      { value: "5", label: "Servers dedicated to RAG" },
    ],

    reflection:
      "I would define the public and internal documentation boundary at the start of a platform project. The same high-level architecture can communicate the engineering work without publishing operational inventories or endpoint details.",
  },

  /* ------------------------------------------------------------------ 01 */
  {
    slug: "no-code-agent-builder",
    title: "No-Code Agent Builder",
    tagline: "Draw the workflow, run the agents",
    summary:
      "I led a team of 3–4 building a React drag-and-drop platform that compiles user-configured models, tools, MCP servers, skills and context into live Google ADK agents.",
    period: "2025 - Present",
    category: "Agents",
    featured: true,

    highlights: [
      { value: "6", label: "Orchestration patterns" },
      { value: "3", label: "LLM providers integrated" },
      { value: "Real-time", label: "Streaming over SSE / WebSocket" },
    ],

    tags: ["Google ADK", "React", "React Flow", "MCP", "WebSocket / SSE"],

    stack: [
      { group: "Agents", items: ["Google ADK", "Model Context Protocol"] },
      { group: "Models", items: ["OpenAI", "Gemini", "DeepSeek"] },
      { group: "Frontend", items: ["React", "React Flow (@xyflow/react)"] },
      { group: "Backend", items: ["Python", "FastAPI", "MongoDB", "SSE", "WebSocket"] },
      { group: "Deployment", items: ["Docker", "Azure"] },
    ],

    problem: {
      context:
        "Hand-writing agent code for every workflow keeps multi-agent systems in the hands of engineers. The people who understand the work should be able to assemble an agent, choose its model and tools, and run it without writing code.",
      constraints: [
        "Users configure agents visually, with no code",
        "One canvas has to express several orchestration patterns",
        "A failed tool call should not end the whole run",
        "Responses need to stream while the agents are still working",
      ],
    },

    approach: {
      summary:
        "Users lay out a workflow on a drag-and-drop canvas and configure each agent's model, tools, MCP servers, skills and context. The backend compiles that saved configuration into live Google ADK agents across six orchestration patterns, then streams the run back to the interface.",
      diagram: {
        caption: "From canvas to running agents.",
        stages: [
          {
            name: "Design",
            nodes: [
              { title: "Visual canvas", detail: "Agents and their connections, laid out by drag and drop", tech: "React Flow" },
            ],
          },
          {
            name: "Configure",
            nodes: [
              { title: "Agent settings", detail: "Model, tools, MCP servers, skills and context", tech: "MongoDB" },
            ],
          },
          {
            name: "Compile",
            nodes: [
              { title: "Agent tree", detail: "Configuration becomes live agents", tech: "Google ADK" },
            ],
          },
          {
            name: "Stream",
            nodes: [
              { title: "Live response", detail: "Output reaches the user as it is produced", tech: "SSE / WebSocket" },
            ],
          },
        ],
      },
      decisions: [
        {
          title: "Compile configuration, don't generate code",
          detail:
            "Workflows are stored as configuration and turned into agents when they run, so changing one means editing settings rather than shipping code.",
        },
        {
          title: "Support several orchestration patterns",
          detail:
            "Graph, coordinator, hierarchical, iterative-refinement, sequential and parallel workflows suit different problems, so the builder supports all six.",
        },
        {
          title: "Retry the tool call, not the run",
          detail:
            "Failed tool calls are retried automatically, so one transient error does not throw away the work already done.",
        },
      ],
    },

    role: {
      title: "Project Lead",
      team: "Dizzaroo · Team of 3–4",
      contributions: [
        "Led the team building the React drag-and-drop platform for composing agent workflows",
        "Compiled user configuration into live Google ADK agents across 6 orchestration patterns",
        "Integrated OpenAI, Gemini and DeepSeek as interchangeable model providers",
        "Added automatic tool-call retries and real-time response streaming",
      ],
    },

    outcomes: [
      { value: "6", label: "Orchestration patterns supported" },
      { value: "3", label: "LLM providers available to users" },
    ],
  },

  /* ------------------------------------------------------------------ 02 */
  {
    slug: "clinical-data-review",
    title: "Clinical Data Review Tool",
    tagline: "Ask clinical data a question in plain language",
    summary:
      "Natural-language-to-SQL analysis over SDTM data, with study- and patient-level summaries, discrepancy detection and generated dashboards behind read-only guardrails.",
    period: "2025 - Present",
    category: "Clinical AI",
    featured: true,

    highlights: [
      { value: "NL → SQL", label: "Analysis over SDTM data" },
      { value: "Read-only", label: "SQL guardrails" },
      { value: "5", label: "Dashboard chart types" },
    ],

    tags: ["NL-to-SQL", "SDTM", "SQLGlot", "Granite Guardian", "PostgreSQL"],

    stack: [
      { group: "Data", items: ["PostgreSQL", "MongoDB", "CDISC SDTM"] },
      { group: "Guardrails", items: ["SQLGlot", "IBM Granite Guardian"] },
      { group: "Agents & API", items: ["Google ADK", "Python", "FastAPI"] },
      { group: "Frontend", items: ["React"] },
    ],

    problem: {
      context:
        "Reviewing clinical trial data means moving between a whole study and a single patient, and looking for values that don't agree. Letting a language model write the queries makes that faster, but only if it can never change the data it is reading.",
      constraints: [
        "Generated SQL must never modify clinical data",
        "Reviewers need both study-level and patient-level views",
        "User questions have to be screened for safety",
        "Findings need to be easy to share with other reviewers",
      ],
    },

    approach: {
      summary:
        "Reviewers ask questions in plain language. Each question is screened for safety, then turned into SQL over SDTM data. Queries are checked before they run, and agentic workflows turn the results into summaries, discrepancy checks and bar, line, area, pie or scatter dashboards. Chats can be shared with other reviewers.",
      diagram: {
        caption: "Every generated query passes the guardrail before it reaches the data.",
        stages: [
          {
            name: "Ask",
            nodes: [
              { title: "Plain-language question", detail: "Screened for safety before the model sees it", tech: "Granite Guardian" },
            ],
          },
          {
            name: "Generate",
            nodes: [
              { title: "SQL query", detail: "Written by the model against SDTM data" },
            ],
          },
          {
            name: "Guard",
            nodes: [
              { title: "Read-only check", detail: "Parsed and validated before it runs", tech: "SQLGlot" },
            ],
          },
          {
            name: "Present",
            nodes: [
              { title: "Summary or dashboard", detail: "At study or patient level", tech: "React" },
            ],
          },
        ],
      },
      decisions: [
        {
          title: "Parse the SQL, don't trust the prompt",
          detail:
            "Telling a model to write only SELECT statements is a request, not a control. Parsing each query with sqlglot enforces read-only access before anything runs.",
        },
        {
          title: "Screen the question first",
          detail:
            "Granite Guardian checks what the user asks before the model sees it, so safety does not depend on the model policing its own input.",
        },
      ],
    },

    role: {
      title: "AI/ML Engineer",
      team: "Dizzaroo · Sole developer",
      contributions: [
        "Delivered natural-language-to-SQL analysis over SDTM data",
        "Built study- and patient-level summaries, discrepancy detection and validation",
        "Developed agentic workflows that generate bar, line, area, pie and scatter dashboards",
        "Protected the data with read-only SQL guardrails and safety screening of user input",
        "Added shareable chats",
      ],
    },

    outcomes: [
      { value: "Study + patient", label: "Summaries at both levels" },
      { value: "5", label: "Chart types: bar, line, area, pie and scatter" },
    ],
  },

  /* ------------------------------------------------------------------ 03 */
  {
    slug: "clinical-data-platform",
    title: "Clinical Data Platform",
    tagline: "One source of truth for 15+ applications",
    summary:
      "I led a team of 3–4 building the central data platform behind 15+ applications. It keeps their user, permission and clinical data in sync, runs GxP-compliant document sign-off and publishing, and turns raw EDC data into standard CDISC outputs.",
    period: "2026 - Present",
    category: "Data Platform",
    featured: true,

    highlights: [
      { value: "15+", label: "Applications kept in sync" },
      { value: "3–4", label: "Person team led" },
      { value: "GxP", label: "Compliant document workflows" },
    ],

    tags: ["Kafka", "REST APIs", "GxP documents", "Airflow", "CDISC", "PostgreSQL"],

    stack: [
      { group: "Messaging", items: ["Apache Kafka", "REST APIs", "FastAPI"] },
      { group: "Pipelines", items: ["Apache Airflow", "Python"] },
      { group: "Data", items: ["PostgreSQL", "SDTM", "ADaM", "TLF"] },
      { group: "Deployment", items: ["Docker", "Azure"] },
    ],

    problem: {
      context:
        "When many applications each hold their own copy of users, permissions and clinical data, those copies drift apart. In a regulated environment, that drift and any manual step between raw data and final outputs are both risks.",
      constraints: [
        "The same event may arrive twice and must not be applied twice",
        "A failed pipeline must not leave partial data behind",
        "Document sign-off and publishing must be GxP-compliant",
        "Only authorized applications may subscribe",
      ],
    },

    approach: {
      summary:
        "The platform has three jobs. It distributes IAM and clinical data to every application through idempotent Kafka pipelines and REST APIs. It runs GxP-compliant document sign-off and publishing, and notifies subscriber applications. And it runs the CDISC pipeline in Airflow, from raw EDC data to SDTM, ADaM and TLFs, with automatic rollback on failure. Access is restricted by API keys.",
      diagram: {
        caption: "Application data, documents and study data through one platform.",
        stages: [
          {
            name: "Collect",
            nodes: [
              { title: "Application data", detail: "Users, permissions and clinical data" },
              { title: "Documents", detail: "Waiting for sign-off" },
              { title: "Raw EDC data", detail: "Clinical data as captured in the study" },
            ],
          },
          {
            name: "Process",
            nodes: [
              { title: "Data sync", detail: "A repeated update is applied only once", tech: "Kafka / REST" },
              { title: "Sign-off and publishing", detail: "GxP-compliant document workflows" },
              { title: "CDISC pipeline", detail: "SDTM, ADaM and TLFs, with rollback on failure", tech: "Airflow" },
            ],
          },
          {
            name: "Store",
            nodes: [
              { title: "Central platform", detail: "One source of truth for every application", tech: "PostgreSQL" },
            ],
          },
          {
            name: "Consume",
            nodes: [
              { title: "15+ applications", detail: "Data and publishing notifications", tech: "API keys" },
            ],
          },
        ],
      },
      decisions: [
        {
          title: "Make consumers idempotent",
          detail:
            "Messages can be delivered more than once. Idempotent processing makes a repeat harmless, so retrying is always safe.",
        },
        {
          title: "Roll back, don't patch up",
          detail:
            "If a pipeline step fails, the run rolls back automatically instead of leaving a half-transformed dataset to repair by hand.",
        },
      ],
    },

    role: {
      title: "Project Lead",
      team: "Dizzaroo · Team of 3–4",
      contributions: [
        "Led the team building the central data platform",
        "Synced IAM and clinical data across 15+ applications with Kafka and REST APIs",
        "Automated the CDISC pipeline from raw EDC data to SDTM, ADaM and TLFs",
        "Implemented GxP-compliant document sign-off and publishing",
        "Notified 15+ subscriber applications, with access restricted through API keys",
      ],
    },

    outcomes: [
      { value: "15+", label: "Applications synced" },
      { value: "GxP", label: "Compliant document sign-off and publishing" },
      { value: "End-to-end", label: "Automated CDISC pipeline" },
    ],
  },

  /* ------------------------------------------------------------------ 04 */
  {
    slug: "smart-finance-manager",
    title: "Smart Finance Manager",
    tagline: "Personal and small-business money, in one place",
    summary:
      "A finance management platform with multiple accounts, custom categories, bulk CSV import and an analytics dashboard for spending patterns.",
    period: "2024",
    category: "Full-stack",
    featured: false,

    highlights: [
      { value: "6", label: "Interactive chart types" },
      { value: "CSV", label: "Bulk import with column mapping" },
      { value: "Typed", label: "API from server to client" },
    ],

    tags: ["Next.js", "PostgreSQL", "Clerk", "Docker", "shadcn/ui"],

    stack: [
      { group: "Frontend", items: ["Next.js", "TypeScript", "shadcn/ui", "TanStack Query", "Recharts"] },
      { group: "API", items: ["Hono", "Zod"] },
      { group: "Data", items: ["PostgreSQL", "Drizzle ORM"] },
      { group: "Auth & deployment", items: ["Clerk", "Docker"] },
    ],

    problem: {
      context:
        "Individuals and small businesses often keep money across several accounts, and every bank exports its transactions in a different layout. Seeing where the money goes means bringing all of that together first.",
      constraints: [
        "CSV files arrive with different column layouts",
        "Money values must not pick up floating-point errors",
        "Each user must only see their own data",
      ],
    },

    approach: {
      summary:
        "Users create accounts and categories, then add transactions by hand or import them from a CSV. On import they match each column to a field before anything is saved. The dashboard compares income and spending with the previous period and breaks spending down by category.",
      diagram: {
        caption: "Importing a bank export.",
        stages: [
          {
            name: "Upload",
            nodes: [
              { title: "CSV file", detail: "Any column order", tech: "PapaParse" },
            ],
          },
          {
            name: "Map",
            nodes: [
              { title: "Column mapping", detail: "Match columns to amount, date and payee" },
            ],
          },
          {
            name: "Validate",
            nodes: [
              { title: "Typed API", detail: "Checks every row and the signed-in user", tech: "Hono / Zod / Clerk" },
            ],
          },
          {
            name: "Analyze",
            nodes: [
              { title: "Dashboard", detail: "Trends and category breakdowns", tech: "PostgreSQL / Recharts" },
            ],
          },
        ],
      },
      decisions: [
        {
          title: "Store money as integers",
          detail:
            "Amounts are saved as whole thousandths of a unit, so sums stay exact instead of collecting floating-point error.",
        },
        {
          title: "Let the user map the columns",
          detail:
            "Banks don't agree on column names or order. Mapping columns at import handles both without a parser for each bank.",
        },
        {
          title: "Share types between API and client",
          detail:
            "The client is typed from the API routes, so a change to an endpoint shows up as a compile error rather than a runtime bug.",
        },
      ],
    },

    role: {
      title: "Developer",
      team: "College project · Team of 3",
      contributions: [
        "Built accounts, custom categories and transaction management",
        "Built bulk CSV import with column mapping",
        "Developed the analytics dashboard with six chart types",
        "Added Clerk authentication and a Dockerized deployment",
      ],
    },

    outcomes: [
      { value: "6", label: "Chart types for spending patterns" },
      { value: "Bulk", label: "CSV transaction import" },
    ],

    links: {
      repo: "https://github.com/abhishekpawar1060/business-insighter",
    },
  },
];

/* --- Derived helpers — no need to edit below this line ------------------- */

export const featuredProjects = projects.filter((p) => p.featured);

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

/** Next/previous project for the case study footer navigation. */
export function getProjectNeighbours(slug: string) {
  const i = projects.findIndex((p) => p.slug === slug);
  // A lone project would otherwise be its own previous and next.
  if (i === -1 || projects.length < 2) return { prev: undefined, next: undefined };
  return {
    prev: i > 0 ? projects[i - 1] : projects[projects.length - 1],
    next: i < projects.length - 1 ? projects[i + 1] : projects[0],
  };
}
