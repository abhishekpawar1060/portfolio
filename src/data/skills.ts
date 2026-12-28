import type { SkillGroup } from "@/types";

/* ============================================================================
   SKILLS
   ----------------------------------------------------------------------------
   Each row is something you can do: the tools, one sentence on what you built
   with them, and links to the projects that show it. Keep every sentence true
   to data/projects.ts or data/experience.ts, because readers can click through
   and check.
   ========================================================================= */

const HUB = "mcp-integration-hub";
const BUILDER = "no-code-agent-builder";
const REVIEW = "clinical-data-review";
const PLATFORM = "clinical-data-platform";
const FINANCE = "smart-finance-manager";

export const skillGroups: SkillGroup[] = [
  {
    name: "AI agents",
    blurb: "Agents that use real tools, and know when to stop.",
    skills: [
      {
        name: "Agent orchestration",
        tools: ["Google ADK", "Multi-agent systems", "CrewAI"],
        proof: "Built a platform that turns a drawn workflow into running agents, in six patterns.",
        projects: [BUILDER],
      },
      {
        name: "Tool integration",
        tools: ["Model Context Protocol (MCP)", "FastMCP"],
        proof: "Led a hub of 50+ servers and 700+ tools, with shared retries when a call fails.",
        projects: [HUB, BUILDER],
      },
      {
        name: "Language models",
        tools: ["OpenAI", "Gemini", "DeepSeek", "Vertex AI"],
        proof: "Connected three model providers, so users can choose one for each agent.",
        projects: [BUILDER],
      },
      {
        name: "Guardrails",
        tools: ["SQLGlot", "IBM Granite Guardian", "Pydantic structured output"],
        proof: "Screened every question and parsed every query, so only read-only SQL can run.",
        projects: [REVIEW],
      },
    ],
  },
  {
    name: "Data",
    blurb: "Where agents get their facts, and how those facts stay correct.",
    skills: [
      {
        name: "Search and RAG",
        tools: ["Weaviate", "Hybrid search (BM25 + dense)", "Embeddings"],
        proof: "Built RAG pipelines that agents reach through 5 dedicated MCP servers.",
        projects: [HUB],
      },
      {
        name: "Data sync",
        tools: ["Apache Kafka", "REST APIs"],
        proof: "Kept 15+ applications in sync. An update that arrives twice is applied once.",
        projects: [PLATFORM],
      },
      {
        name: "Clinical data",
        tools: ["Apache Airflow", "CDISC SDTM", "ADaM", "TLF"],
        proof: "Automated the path from raw study data to standard outputs, with rollback on failure.",
        projects: [PLATFORM, REVIEW],
      },
      {
        name: "GxP documents",
        tools: ["Sign-off", "Publishing", "API-key access"],
        proof: "Built compliant document workflows that notify 15+ applications.",
        projects: [PLATFORM],
      },
      {
        name: "Databases",
        tools: ["PostgreSQL", "MongoDB", "Neo4j"],
        proof: "Used PostgreSQL for clinical data and MongoDB for agent settings.",
        projects: [REVIEW, PLATFORM, BUILDER],
      },
    ],
  },
  {
    name: "Backend and cloud",
    blurb: "Serving it, streaming it, and keeping it running.",
    skills: [
      {
        name: "APIs and streaming",
        tools: ["FastAPI", "WebSocket", "SSE", "Node.js", "Express"],
        proof: "Streamed agent answers to users while the agents were still working.",
        projects: [BUILDER, HUB],
      },
      {
        name: "Deployment",
        tools: ["Docker", "Azure Container Apps", "Azure App Service", "Azure DevOps Pipelines", "Linux"],
        proof: "Packaged services as containers and ran them on Azure.",
        projects: [HUB, BUILDER, PLATFORM],
      },
      {
        name: "Monitoring",
        tools: ["OpenTelemetry", "MLflow", "AgentOps"],
        proof: "Working knowledge of tracing and tracking for model and agent runs.",
      },
    ],
  },
  {
    name: "Languages and frontend",
    blurb: "Enough frontend to ship the whole feature.",
    skills: [
      {
        name: "Languages",
        tools: ["Python", "SQL", "TypeScript", "JavaScript", "Java"],
        proof: "Python is my main language, in all four of my main projects.",
        projects: [HUB, BUILDER, REVIEW, PLATFORM],
      },
      {
        name: "Interfaces",
        tools: ["React", "React Flow", "Next.js", "Zustand"],
        proof: "Built a drag-and-drop canvas for agents, and dashboards for clinical reviewers.",
        projects: [BUILDER, REVIEW, FINANCE],
      },
    ],
  },
];

/* Currently learning. Update freely, this is meant to move. */
export const currentlyLearning = [
  "Writing skills for AI agents",
  "Agentic RAG systems",
  "Agent evaluation harnesses",
  "Distributed tracing for LLM calls",
  "LangGraph deep research patterns",
];
