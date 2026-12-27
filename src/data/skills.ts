import type { SkillCategory } from "@/types";

/* ============================================================================
   SKILLS
   ----------------------------------------------------------------------------
   `level` is 1–5 and drives the visible indicator, so keep it honest:
     5 = built and operated it in production, could debug it at 3am
     4 = shipped with it repeatedly
     3 = comfortable, used on real work
     2 = working knowledge
     1 = have touched it

   NOTE: the levels below are an estimate inferred from what your CV shows you
   actually shipped. Go through them once and correct anything that's off —
   the Skills section explicitly promises "no inflation", so it should be true.
   ========================================================================= */

export const skillCategories: SkillCategory[] = [
  {
    name: "AI & Agents",
    blurb: "Orchestration, tool protocols, and the guardrails that keep them honest.",
    accent: "ember",
    skills: [
      { name: "Google ADK", level: 5, note: "production" },
      { name: "Model Context Protocol", level: 5, note: "self-hosted" },
      { name: "Multi-agent orchestration", level: 5, note: "6 patterns" },
      { name: "Guardrails & grounding", level: 5 },
      { name: "Structured output", level: 5, note: "Pydantic" },
      { name: "FastMCP", level: 4, note: "MCP servers" },
      { name: "RAG", level: 4 },
      { name: "OpenAI / Gemini / DeepSeek", level: 4 },
      { name: "CrewAI", level: 3 },
      { name: "Vertex AI", level: 3 },
      { name: "IBM Granite Guardian", level: 3, note: "safety gate" },
    ],
  },
  {
    name: "Data & Retrieval",
    blurb: "Where the agents get their facts, and how those facts stay consistent.",
    accent: "jade",
    skills: [
      { name: "PostgreSQL", level: 5 },
      { name: "MongoDB", level: 5 },
      { name: "Apache Kafka", level: 4, note: "idempotent" },
      { name: "Apache Airflow", level: 4, note: "CDISC ETL" },
      { name: "CDISC standards", level: 3, note: "SDTM, ADaM, TLF" },
      { name: "Weaviate", level: 4, note: "hybrid search" },
      { name: "BM25 + dense retrieval", level: 4 },
      { name: "SQLGlot", level: 4, note: "static validation" },
      { name: "Neo4j", level: 3 },
    ],
  },
  {
    name: "Backend & Infrastructure",
    blurb: "Serving it, streaming it, and getting it deployed without drama.",
    accent: "iris",
    skills: [
      { name: "FastAPI", level: 5 },
      { name: "REST APIs", level: 5 },
      { name: "Azure", level: 4, note: "App Service, ACR" },
      { name: "Azure Container Apps", level: 4 },
      { name: "Docker", level: 4 },
      { name: "Azure DevOps Pipelines", level: 4, note: "CI/CD" },
      { name: "WebSocket / SSE", level: 4 },
      { name: "Node.js / Express", level: 4 },
      { name: "OpenTelemetry", level: 3 },
      { name: "MLflow", level: 3 },
      { name: "AgentOps", level: 3 },
    ],
  },
  {
    name: "Languages & Frontend",
    blurb: "The daily drivers, and enough front-end to ship the whole feature.",
    accent: "ember",
    skills: [
      { name: "Python", level: 5, note: "primary" },
      { name: "SQL", level: 5 },
      { name: "TypeScript / JavaScript", level: 4 },
      { name: "React", level: 4 },
      { name: "Next.js", level: 3 },
      { name: "React Flow", level: 4, note: "@xyflow/react" },
      { name: "Linux", level: 4, note: "CLA certified" },
      { name: "Java", level: 3 },
      { name: "Zustand", level: 3 },
    ],
  },
];

/* Currently learning — update freely, this is meant to move. */
export const currentlyLearning = [
  "Agent evaluation harnesses",
  "Distributed tracing for LLM calls",
  "LangGraph deep research patterns",
];
