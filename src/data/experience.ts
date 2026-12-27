import type { Certification, ExperienceItem } from "@/types";

export const experience: ExperienceItem[] = [
  {
    role: "AI/ML Engineer",
    company: "Dizzaroo Pvt Ltd",
    companyNote: "Clinical trial data platforms · regulated environment",
    period: "Feb 2025 — Present",
    location: "Pune, Maharashtra",
    current: true,
    points: [
      {
        lead: "No-Code Agent Builder (Lead)",
        text: "Led a team of 3–4 building a React drag-and-drop platform that compiles user-configured models, tools, MCP servers, skills and context into live Google ADK agents across 6 orchestration patterns.",
      },
      {
        text: "Integrated 3 LLM providers (OpenAI, Gemini, DeepSeek), added automatic tool-call retries, and enabled real-time response streaming through SSE and WebSocket.",
      },
      {
        lead: "MCP Hub (Lead)",
        text: "Managed a team of 3–4 building a hub of 50+ MCP servers and 700+ tools, supplying curated knowledge and agent workflows to 10+ internal applications.",
      },
      {
        text: "Engineered RAG pipelines using embeddings and Weaviate hybrid search, exposed to agents through 5 dedicated MCP servers.",
      },
      {
        lead: "Clinical Data Review Tool",
        text: "Delivered natural-language-to-SQL analysis over SDTM data for study- and patient-level summaries, discrepancy detection, validation and shareable chats.",
      },
      {
        text: "Developed agentic workflows generating bar, line, area, pie and scatter dashboards, protected by read-only SQL guardrails (sqlglot) and Granite Guardian screening of user input.",
      },
      {
        lead: "Data Platform (Lead)",
        text: "Led a team of 3–4 building a central platform that syncs IAM and clinical data across 15+ applications through idempotent Kafka pipelines and REST APIs.",
      },
      {
        text: "Automated an end-to-end CDISC pipeline with Apache Airflow, transforming raw EDC data into SDTM, ADaM and TLFs (tables, listings, figures), with automatic rollback on failure.",
      },
      {
        text: "Implemented GxP-compliant document workflows for sign-off and publishing, sending notifications to 15+ subscriber applications and restricting access through API keys.",
      },
    ],
    stack: ["React", "Python", "Google ADK", "MCP", "FastAPI", "MongoDB", "PostgreSQL", "Weaviate", "Kafka", "Airflow", "SQLGlot", "Azure", "Vertex AI", "FastMCP", "Docker", "Azure Container Apps", "MLflow"]
  },
  {
    role: "AI Intern",
    company: "Tech Mahindra",
    companyNote: "IT services and consulting",
    period: "Dec 2024 — Feb 2025",
    location: "Pune, Maharashtra",
    points: [
      {
        text: "Created a no-code multi-agent platform with CrewAI, letting users create agents, define tasks and connect tools through an Angular visual interface.",
      },
      {
        text: "Architected the Express REST APIs and MongoDB schemas for the Agent, Task, Tool and User entities, supporting modular agent orchestration.",
      },
    ],
    stack: ["Angular", "Node.js", "Express", "MongoDB", "CrewAI"],
  },
];

export const education = [
  {
    degree: "B.Tech, Computer Science & Engineering",
    school: "Jawaharlal Nehru Engineering College, MGM University",
    period: "2021 — May 2025",
    note: "CGPA 9.07/10 · Chhatrapati Sambhajinagar, MH",
  },
];

/* Certifications, rendered under the timeline. `href` points at the PDF in
   /public/certificate — drop a new file there and add an entry to list it.
   Ordered by relevance to the work, not by date. */
export const certifications: Certification[] = [
  {
    name: "Model Context Protocol: Advanced Topics",
    issuer: "Anthropic Education",
    href: "/certificate/anthropic-mcp-certificate.pdf",
  },
  {
    name: "Deep Research with LangGraph",
    issuer: "LangChain",
    href: "/certificate/deep-research-with-langgraph.pdf",
  },
  {
    name: "Certified Linux Administrator (CLA)",
    issuer: "Linux Academy Australia",
    href: "/certificate/Abhishek_Pawar_CLA_Certificate.pdf",
  },
  {
    name: "AWS Cloud Practitioner Essentials",
    issuer: "Amazon Web Services",
    href: "/certificate/aws-cloud-practitioner.pdf",
  },
];
