export type ClusterId = "agents" | "ml" | "infra";

export type NodeKind = "skill" | "project" | "core";

export interface GraphNode {
  id: string;
  label: string;
  shortLabel: string;
  kind: NodeKind;
  cluster: ClusterId | "core";
  position: [number, number, number];
  proficiency?: string;
  summary: string;
  metrics?: { label: string; value: string }[];
  projectId?: string;
}

export interface GraphEdge {
  source: string;
  target: string;
  weight?: number;
}

export interface PipelineStep {
  stage: string;
  detail: string;
  nodeId: string;
}

export interface ProjectCaseStudy {
  id: string;
  nodeId: string;
  title: string;
  subtitle: string;
  category:
    | "Agentic AI"
    | "ML & MLOps"
    | "NLP & Vision"
    | "Production & Tabular";
  tagBadge: string;
  summary: string;
  metrics: { label: string; value: string }[];
  stackTags: string[];
  stackNodeIds: string[];
  pipeline: PipelineStep[];
  repoUrl: string;
  featuredWorkspace?: boolean;
}

export interface SkillGroup {
  cat: string;
  cluster: ClusterId;
  items: { name: string; level: number }[];
}

export interface TimelineEntry {
  id: string;
  period: string;
  year: string;
  role: string;
  org: string;
  highlights: string[];
  tags: string[];
}

export const PROFILE = {
  name: "Abihail Nans Kuiper",
  shortName: "Abihail",
  handle: "ANKY / abihail@devfolio",
  idTag: "ID://ANKY_001",
  role: "Machine Learning · Agentic AI · Software Engineering",
  location: "Chennai, India",
  timezone: "UTC +5:30",
  status: "Available for internships & freelance · IST hours preferred",
  tagline:
    "Building and deploying ML applications and reliable AI systems — from data preparation and model evaluation to APIs, containers and agent workflows. B.Tech IT student, IBM SkillsBuild × SkillUp Regional Finalist.",
  aboutParagraphs: [
    "I'm Abihail, a third-year B.Tech IT student at Kings Engineering College with 2+ years of Python/OOP and SQL experience.",
    "I build ML and agentic AI systems across computer vision, forecasting, NLP and backend services. During my AI/ML internship, I built and deployed 10 ML applications; my Sentinel multi-agent project was presented to an IBM panel.",
    "My toolkit spans model development and MLOps, agent orchestration, and production APIs — including PyTorch, XGBoost, LangGraph, FastAPI, Docker and Kubernetes.",
  ],
  stats: [
    { label: "CGPA / 10.0", value: "9.2" },
    { label: "ML Apps Deployed", value: "10" },
    { label: "LeetCode Solved", value: "150+" },
  ],
  email: "abihailnans@gmail.com",
  phone: "+91 93844 57281",
  github: "https://github.com/nansabi",
  linkedin: "https://linkedin.com/in/abihailnans",
  web3formsKey: "881756c0-65a3-4cf9-a29b-6ce57cd08361",
};

export const CLUSTERS: Record<
  ClusterId,
  {
    id: ClusterId;
    name: string;
    description: string;
    colorKey: "primary" | "secondary" | "tertiary";
    center: [number, number, number];
  }
> = {
  agents: {
    id: "agents",
    name: "Agentic AI & LLMs",
    description:
      "LangGraph, CrewAI, AutoGen, MCP tooling, RAGAS/DeepEval, and frontier LLM workflows.",
    colorKey: "primary",
    center: [-3.1, 1.45, 0.4],
  },
  ml: {
    id: "ml",
    name: "ML, Deep Learning & NLP",
    description:
      "XGBoost, Scikit-learn, PyTorch, TensorFlow/Keras, DistilBERT, OpenCV, and time-series modeling.",
    colorKey: "secondary",
    center: [3.1, 1.35, -0.35],
  },
  infra: {
    id: "infra",
    name: "MLOps, APIs & Data",
    description:
      "FastAPI, Flask, PySpark, MLflow, Docker, Kubernetes, Airflow, PSI/KS drift checks, and pytest.",
    colorKey: "tertiary",
    center: [0.1, -2.15, 0.55],
  },
};

export const SKILL_GROUPS: SkillGroup[] = [
  {
    cat: "Machine Learning & Data",
    cluster: "ml",
    items: [
      { name: "Scikit-learn / XGBoost", level: 88 },
      { name: "Feature Engineering / Evaluation", level: 84 },
      { name: "Time-Series Forecasting", level: 82 },
      { name: "Recommender Systems", level: 78 },
    ],
  },
  {
    cat: "Deep Learning & NLP",
    cluster: "ml",
    items: [
      { name: "TensorFlow / Keras", level: 82 },
      { name: "PyTorch / OpenCV", level: 80 },
      { name: "CNN / LSTM / Transformers", level: 80 },
      { name: "DistilBERT / MuRIL / ViT", level: 78 },
    ],
  },
  {
    cat: "Agentic AI & Orchestration",
    cluster: "agents",
    items: [
      { name: "LangChain / LangGraph", level: 88 },
      { name: "CrewAI / AutoGen", level: 82 },
      { name: "Flowise AI / Langflow", level: 78 },
      { name: "MCP / Agent Tooling", level: 80 },
    ],
  },
  {
    cat: "Generative AI & LLMs",
    cluster: "agents",
    items: [
      { name: "RAG / Vector Search", level: 88 },
      { name: "OpenAI / Anthropic / Groq", level: 82 },
      { name: "Hugging Face / Ollama", level: 80 },
      { name: "RAGAS / DeepEval", level: 76 },
    ],
  },
  {
    cat: "MLOps & Deployment",
    cluster: "infra",
    items: [
      { name: "MLflow / Docker", level: 86 },
      { name: "Kubernetes / Airflow", level: 80 },
      { name: "GitHub Actions / pytest", level: 82 },
      { name: "Drift Monitoring (PSI / KS)", level: 76 },
    ],
  },
  {
    cat: "Backend & Programming",
    cluster: "infra",
    items: [
      { name: "Python (OOP) / SQL", level: 92 },
      { name: "FastAPI / Flask / REST", level: 86 },
      { name: "Pandas / NumPy / PySpark", level: 86 },
      { name: "PostgreSQL / Streamlit / AWS", level: 80 },
      { name: "JavaScript / Git / Gunicorn", level: 78 },
    ],
  },
];

export const TOOL_PILLS = [
  "OpenCode",
  "Loopa",
  "Topview.ai",
  "Claude Code",
  "OpenClaw",
  "Hermes Agent",
  "Meshy AI",
  "Flowise AI",
  "Langflow",
  "AutoGen",
  "GitHub Copilot",
  "pytest",
  "HMAC-SHA256 Webhooks",
  "Azure OpenAI",
  "Apache Airflow",
  "Model Drift (PSI / KS)",
  "150+ LeetCode",
  "JavaScript",
  "Computer Networks",
  "Git / GitHub",
  "Gunicorn",
];

export const GRAPH_NODES: GraphNode[] = [
  {
    id: "core-orchestrator",
    label: "ANKY Intelligence Core",
    shortLabel: "ANKY Core",
    kind: "core",
    cluster: "core",
    position: [0, 0.15, 0],
    summary:
      "Central ML & Agentic AI architecture connecting 10+ deployed ML applications, multi-agent sandboxes, and production FastAPI/Kubernetes pipelines.",
    metrics: [
      { label: "ML Apps", value: "10 Deployed" },
      { label: "CGPA", value: "9.2 / 10" },
      { label: "Flagship", value: "7 Builds" },
    ],
  },

  // --- Cluster 1: Agentic AI & LLMs ---
  {
    id: "skill-langgraph",
    label: "LangChain / LangGraph",
    shortLabel: "LangGraph",
    kind: "skill",
    cluster: "agents",
    position: [-2.85, 1.75, 0.85],
    proficiency: "88%",
    summary:
      "Stateful multi-agent orchestration graphs with conditional branching, human-in-the-loop checkpoints, and structured tool calls.",
  },
  {
    id: "skill-crewai",
    label: "CrewAI / AutoGen",
    shortLabel: "CrewAI",
    kind: "skill",
    cluster: "agents",
    position: [-4.15, 1.15, -0.15],
    proficiency: "82%",
    summary:
      "Multi-agent role delegation and autonomous verification workflows powering Sentinel v2.",
  },
  {
    id: "skill-mcp",
    label: "MCP / Agent Tooling",
    shortLabel: "MCP Tools",
    kind: "skill",
    cluster: "agents",
    position: [-3.55, 2.5, -0.45],
    proficiency: "80%",
    summary:
      "Model Context Protocol servers and schema-validated tool execution including XXE-safe XML workflow converters.",
  },
  {
    id: "skill-rag",
    label: "RAG / Vector Search",
    shortLabel: "RAG / Vectors",
    kind: "skill",
    cluster: "agents",
    position: [-2.15, 0.95, -1.0],
    proficiency: "88%",
    summary:
      "Semantic retrieval pipelines with MongoDB Vector Search, hybrid ranking, and Groq/Gemini/OpenAI synthesis.",
  },
  {
    id: "skill-evals",
    label: "RAGAS / DeepEval / Mutation",
    shortLabel: "Evals / RAGAS",
    kind: "skill",
    cluster: "agents",
    position: [-4.3, 2.05, 1.1],
    proficiency: "76%",
    summary:
      "Automated LLM & agent evaluation including mutation-testing verification and faithfulness checks.",
  },

  // --- Cluster 2: ML, Deep Learning & NLP ---
  {
    id: "skill-xgboost",
    label: "Scikit-learn / XGBoost",
    shortLabel: "XGBoost",
    kind: "skill",
    cluster: "ml",
    position: [2.75, 1.65, 0.7],
    proficiency: "88%",
    summary:
      "Leakage-safe tabular modeling, time-series forecasting, and RUL regression achieving 0.997 ROC-AUC (EMI Predict) and 15.48 holdout RMSE (C-MAPSS).",
  },
  {
    id: "skill-pytorch",
    label: "PyTorch / TensorFlow / OpenCV",
    shortLabel: "PyTorch / TF",
    kind: "skill",
    cluster: "ml",
    position: [4.15, 1.15, -0.15],
    proficiency: "82%",
    summary:
      "Transfer-learning ensembles (95.12% MRI accuracy), CNN/LSTM architectures, and computer vision pipelines.",
  },
  {
    id: "skill-nlp",
    label: "DistilBERT / Transformers / LLaMA",
    shortLabel: "DistilBERT / NLP",
    kind: "skill",
    cluster: "ml",
    position: [3.45, 2.45, -0.55],
    proficiency: "80%",
    summary:
      "Multi-stage NLP classification routing fast LinearSVC inputs into DistilBERT and LLaMA 3.3 human-review queues.",
  },
  {
    id: "skill-drift",
    label: "Drift Monitoring (PSI / KS)",
    shortLabel: "Drift PSI/KS",
    kind: "skill",
    cluster: "ml",
    position: [2.25, 0.85, -1.15],
    proficiency: "76%",
    summary:
      "Statistical covariate drift monitoring triggering automated challenger retraining (improving holdout RMSE 25.67 → 15.48).",
  },
  {
    id: "skill-features",
    label: "Feature Engineering & Eval",
    shortLabel: "Feature Eng.",
    kind: "skill",
    cluster: "ml",
    position: [4.3, 2.1, 1.05],
    proficiency: "84%",
    summary:
      "102 rolling-window and lag sensor features with stratified & time-based leakage-safe validation.",
  },

  // --- Cluster 3: MLOps, APIs & Data ---
  {
    id: "skill-fastapi",
    label: "FastAPI / Flask / REST",
    shortLabel: "FastAPI / Flask",
    kind: "skill",
    cluster: "infra",
    position: [-0.85, -2.0, 1.05],
    proficiency: "86%",
    summary:
      "Production Python inference APIs with HMAC-SHA256 webhooks, schema validation, and Gunicorn/Streamlit apps.",
  },
  {
    id: "skill-pyspark",
    label: "Python / PySpark / SQL",
    shortLabel: "PySpark / SQL",
    kind: "skill",
    cluster: "infra",
    position: [1.15, -2.05, 0.9],
    proficiency: "92%",
    summary:
      "2+ years Python OOP & SQL plus distributed PySpark/Pandas data engineering pipelines.",
  },
  {
    id: "skill-mlflow",
    label: "MLflow / Airflow",
    shortLabel: "MLflow",
    kind: "skill",
    cluster: "infra",
    position: [1.55, -2.75, -0.45],
    proficiency: "86%",
    summary:
      "Experiment tracking, champion/challenger model promotion, and scheduled pipeline orchestration.",
  },
  {
    id: "skill-docker",
    label: "Docker / Kubernetes / CI",
    shortLabel: "Docker / K8s",
    kind: "skill",
    cluster: "infra",
    position: [-1.2, -2.75, -0.35],
    proficiency: "84%",
    summary:
      "No-network agent sandboxes, autoscaling Kubernetes ML APIs, GitHub Actions CI, and 78+ pytest suites.",
  },
  {
    id: "skill-streamlit",
    label: "Streamlit / AWS / Postgres",
    shortLabel: "Streamlit / AWS",
    kind: "skill",
    cluster: "infra",
    position: [0.15, -1.45, -1.2],
    proficiency: "80%",
    summary:
      "Interactive ML dashboards and cloud-hosted analytics services.",
  },

  // --- Project Anchor Nodes (7 Real Builds) ---
  {
    id: "proj-sentinel",
    label: "Sentinel v2",
    shortLabel: "Sentinel v2",
    kind: "project",
    cluster: "agents",
    projectId: "sentinel-v2",
    position: [-1.85, 0.55, 1.35],
    summary:
      "Self-verifying multi-agent bug-fixing AI presented to an IBM panel.",
    metrics: [
      { label: "Engines", value: "3 Orchestrators" },
      { label: "Sandbox", value: "No-Net Docker" },
    ],
  },
  {
    id: "proj-cmapss",
    label: "RUL Maintenance",
    shortLabel: "C-MAPSS RUL",
    kind: "project",
    cluster: "ml",
    projectId: "cmapss-rul",
    position: [1.8, 0.45, 1.35],
    summary:
      "NASA C-MAPSS turbofan RUL forecasting with 102 features and drift retraining.",
    metrics: [
      { label: "Holdout RMSE", value: "15.48" },
      { label: "Features", value: "102" },
    ],
  },
  {
    id: "proj-nintex",
    label: "Workflow Converter",
    shortLabel: "Nintex → PA",
    kind: "project",
    cluster: "agents",
    projectId: "nintex-converter",
    position: [-1.45, -0.65, -1.4],
    summary:
      "XXE-safe Nintex XML to Power Automate JSON converter with MCP server & 78 pytest tests.",
    metrics: [
      { label: "Test Suite", value: "78 pytest" },
      { label: "Security", value: "HMAC-SHA256" },
    ],
  },
  {
    id: "proj-safetext",
    label: "SAFETEXT NLP",
    shortLabel: "SAFETEXT",
    kind: "project",
    cluster: "ml",
    projectId: "safetext",
    position: [1.5, -0.65, -1.35],
    summary:
      "3-model cyberbullying detection pipeline across 47,692 tweets.",
    metrics: [
      { label: "Dataset", value: "47,692 Tweets" },
      { label: "LinearSVC", value: "80.77%" },
    ],
  },
  {
    id: "proj-emi",
    label: "EMI Predict AI",
    shortLabel: "EMI Predict",
    kind: "project",
    cluster: "ml",
    projectId: "emi-predict",
    position: [2.6, -0.2, 0.15],
    summary:
      "Loan eligibility & EMI regression on 400K+ records achieving 0.997 ROC-AUC.",
    metrics: [
      { label: "ROC-AUC", value: "0.997" },
      { label: "Macro F1", value: "0.84" },
    ],
  },
  {
    id: "proj-mri",
    label: "Brain Tumor MRI",
    shortLabel: "Brain MRI",
    kind: "project",
    cluster: "ml",
    projectId: "brain-mri",
    position: [0.45, 1.85, -1.2],
    summary:
      "4-class MRI transfer-learning ensemble reaching 95.12% test accuracy.",
    metrics: [
      { label: "Test Accuracy", value: "95.12%" },
      { label: "Classes", value: "4-Class MRI" },
    ],
  },
  {
    id: "proj-voyage",
    label: "Voyage Analytics",
    shortLabel: "Voyage ML",
    kind: "project",
    cluster: "infra",
    projectId: "voyage-analytics",
    position: [-0.25, -1.35, 1.5],
    summary:
      "Flight-price Random Forest (R² 0.913) running on Docker & autoscaling Kubernetes.",
    metrics: [
      { label: "R² Score", value: "0.913" },
      { label: "Infra", value: "Docker + K8s" },
    ],
  },
];

export const GRAPH_EDGES: GraphEdge[] = [
  // Core hub
  { source: "core-orchestrator", target: "proj-sentinel", weight: 1 },
  { source: "core-orchestrator", target: "proj-cmapss", weight: 1 },
  { source: "core-orchestrator", target: "proj-nintex", weight: 1 },
  { source: "core-orchestrator", target: "proj-safetext", weight: 1 },
  { source: "core-orchestrator", target: "proj-emi", weight: 1 },
  { source: "core-orchestrator", target: "proj-mri", weight: 1 },
  { source: "core-orchestrator", target: "proj-voyage", weight: 1 },

  // Sentinel v2
  { source: "proj-sentinel", target: "skill-crewai", weight: 1 },
  { source: "proj-sentinel", target: "skill-langgraph", weight: 1 },
  { source: "proj-sentinel", target: "skill-docker", weight: 1 },
  { source: "proj-sentinel", target: "skill-evals", weight: 1 },
  { source: "proj-sentinel", target: "skill-rag", weight: 1 },

  // RUL Predictive Maintenance (NASA C-MAPSS)
  { source: "proj-cmapss", target: "skill-pyspark", weight: 1 },
  { source: "proj-cmapss", target: "skill-features", weight: 1 },
  { source: "proj-cmapss", target: "skill-xgboost", weight: 1 },
  { source: "proj-cmapss", target: "skill-mlflow", weight: 1 },
  { source: "proj-cmapss", target: "skill-drift", weight: 1 },
  { source: "proj-cmapss", target: "skill-fastapi", weight: 1 },

  // Nintex Converter
  { source: "proj-nintex", target: "skill-pyspark", weight: 1 },
  { source: "proj-nintex", target: "skill-fastapi", weight: 1 },
  { source: "proj-nintex", target: "skill-mcp", weight: 1 },
  { source: "proj-nintex", target: "skill-docker", weight: 1 },

  // SAFETEXT
  { source: "proj-safetext", target: "skill-nlp", weight: 1 },
  { source: "proj-safetext", target: "skill-rag", weight: 1 },
  { source: "proj-safetext", target: "skill-fastapi", weight: 1 },

  // EMI Predict AI
  { source: "proj-emi", target: "skill-xgboost", weight: 1 },
  { source: "proj-emi", target: "skill-features", weight: 1 },
  { source: "proj-emi", target: "skill-streamlit", weight: 1 },

  // Brain Tumor MRI
  { source: "proj-mri", target: "skill-pytorch", weight: 1 },
  { source: "proj-mri", target: "skill-streamlit", weight: 1 },

  // Voyage Analytics
  { source: "proj-voyage", target: "skill-fastapi", weight: 1 },
  { source: "proj-voyage", target: "skill-docker", weight: 1 },
  { source: "proj-voyage", target: "skill-streamlit", weight: 1 },
  { source: "proj-voyage", target: "skill-xgboost", weight: 1 },

  // Intra-cluster links
  { source: "skill-langgraph", target: "skill-mcp", weight: 0.6 },
  { source: "skill-langgraph", target: "skill-crewai", weight: 0.6 },
  { source: "skill-xgboost", target: "skill-features", weight: 0.6 },
  { source: "skill-drift", target: "skill-mlflow", weight: 0.6 },
  { source: "skill-fastapi", target: "skill-docker", weight: 0.6 },
];

export const PROJECTS: ProjectCaseStudy[] = [
  {
    id: "sentinel-v2",
    nodeId: "proj-sentinel",
    title: "Sentinel v2 — Self-Verifying Bug-Fixing AI",
    subtitle: "IBM Regional Finalist · Multi-Agent Mutation-Tested Repair",
    category: "Agentic AI",
    tagBadge: "CAT_AGENTIC AI",
    summary:
      "Multi-agent system that tests, diagnoses, and fixes a public repository, then verifies fixes with mutation testing across three orchestration engines. Runs in a no-network Docker sandbox with human approval and an audit trail.",
    metrics: [
      { label: "Orchestration", value: "3 Engines" },
      { label: "Verification", value: "Mutation Test" },
      { label: "Isolation", value: "No-Net Docker" },
      { label: "Governance", value: "Human Audit" },
    ],
    stackTags: ["CrewAI", "LangGraph", "Docker", "Groq · Gemini"],
    stackNodeIds: ["skill-crewai", "skill-langgraph", "skill-docker", "skill-evals"],
    pipeline: [
      {
        stage: "01. Test & Diagnose",
        detail: "Agents reproduce failing specs inside an isolated no-network Docker container.",
        nodeId: "skill-docker",
      },
      {
        stage: "02. Multi-Engine Patch",
        detail: "CrewAI & LangGraph coordinate root-cause patching across 3 orchestration engines.",
        nodeId: "skill-langgraph",
      },
      {
        stage: "03. Mutation Verification",
        detail: "Patches must survive mutation testing and human approval before audit commit.",
        nodeId: "skill-evals",
      },
    ],
    repoUrl: "https://github.com/nansabi",
  },
  {
    id: "cmapss-rul",
    nodeId: "proj-cmapss",
    title: "RUL Predictive Maintenance — NASA C-MAPSS",
    subtitle: "Workspace Pipeline · 102 Features + Drift-Triggered Retraining",
    category: "ML & MLOps",
    tagBadge: "CAT_ML · MLOPS",
    featuredWorkspace: true,
    summary:
      "Engineered 102 sensor time-series features across NASA C-MAPSS FD001. XGBoost reached 15.84 validation and 18.20 test RMSE on capped RUL; a PSI/KS drift-triggered challenger improved holdout RMSE from 25.67 to 15.48, served via Dockerized FastAPI with Gemini summaries.",
    metrics: [
      { label: "Holdout RMSE", value: "25.67 → 15.48" },
      { label: "Val RMSE (v1)", value: "15.84" },
      { label: "Features", value: "102" },
      { label: "Serving", value: "FastAPI + Docker" },
    ],
    stackTags: ["PySpark", "XGBoost", "MLflow", "FastAPI"],
    stackNodeIds: [
      "skill-pyspark",
      "skill-features",
      "skill-xgboost",
      "skill-mlflow",
      "skill-drift",
      "skill-fastapi",
    ],
    pipeline: [
      {
        stage: "01. PySpark ETL",
        detail: "Processes 20,631 sensor rows across 100 turbofan engines into 102 rolling & lag features.",
        nodeId: "skill-pyspark",
      },
      {
        stage: "02. XGBoost & MLflow",
        detail: "Compares baseline/Ridge/XGBoost and registers champion in MLflow.",
        nodeId: "skill-xgboost",
      },
      {
        stage: "03. Drift Retraining",
        detail: "PSI/KS shift detection promotes v2 challenger (25.67 → 15.48 holdout RMSE).",
        nodeId: "skill-drift",
      },
      {
        stage: "04. FastAPI Inference",
        detail: "Serves live RUL predictions and ROUGE-checked maintenance summaries.",
        nodeId: "skill-fastapi",
      },
    ],
    repoUrl: "https://github.com/nansabi",
  },
  {
    id: "nintex-converter",
    nodeId: "proj-nintex",
    title: "Nintex-to-Power-Automate Workflow Converter",
    subtitle: "XXE-Safe XML AST · FastAPI + MCP Server + 78 pytest Tests",
    category: "Agentic AI",
    tagBadge: "CAT_AGENTIC SYSTEMS",
    summary:
      "Converts workflow XML into typed models and Power Automate flow JSON while flagging unsupported actions for review. Includes an XXE-safe parser, CLI, FastAPI service, HMAC-SHA256 webhook, MCP server, and 78 pytest tests.",
    metrics: [
      { label: "Test Suite", value: "78 pytest" },
      { label: "Parser", value: "XXE-Safe" },
      { label: "Webhook Auth", value: "HMAC-SHA256" },
      { label: "Interfaces", value: "CLI · API · MCP" },
    ],
    stackTags: ["Python", "FastAPI", "MCP", "pytest"],
    stackNodeIds: ["skill-pyspark", "skill-fastapi", "skill-mcp", "skill-docker"],
    pipeline: [
      {
        stage: "01. XXE-Safe Parser",
        detail: "Compiles legacy Nintex XML into strict typed intermediate representations.",
        nodeId: "skill-pyspark",
      },
      {
        stage: "02. MCP & FastAPI",
        detail: "Exposes deterministic conversion tools over MCP and HMAC-signed webhooks.",
        nodeId: "skill-mcp",
      },
      {
        stage: "03. CI Verification",
        detail: "Validated end-to-end by 78 automated pytest unit and contract tests.",
        nodeId: "skill-docker",
      },
    ],
    repoUrl: "https://github.com/nansabi",
  },
  {
    id: "safetext",
    nodeId: "proj-safetext",
    title: "SAFETEXT — Cyberbullying Detection",
    subtitle: "3-Tier Hybrid NLP Pipeline · 47,692 Tweets · 6 Classes",
    category: "NLP & Vision",
    tagBadge: "CAT_NLP · HUMAN REVIEW",
    summary:
      "Three-model pipeline over 47,692 tweets and six classes. TF-IDF + LinearSVC reached 80.77% accuracy and handles ~70% of inputs; DistilBERT and LLaMA 3.3 handle ambiguous edge cases with human review.",
    metrics: [
      { label: "Corpus", value: "47,692 Tweets" },
      { label: "Fast Tier", value: "80.77% Acc" },
      { label: "Traffic Split", value: "~70% LinearSVC" },
      { label: "Escalation", value: "DistilBERT + LLaMA" },
    ],
    stackTags: ["LinearSVC", "DistilBERT", "Groq", "Flask"],
    stackNodeIds: ["skill-nlp", "skill-rag", "skill-fastapi"],
    pipeline: [
      {
        stage: "01. Fast Triage",
        detail: "TF-IDF + LinearSVC classifies ~70% of clear inputs at low compute cost.",
        nodeId: "skill-nlp",
      },
      {
        stage: "02. Deep Escalation",
        detail: "Low-confidence texts route to DistilBERT and LLaMA 3.3 via Groq with human review.",
        nodeId: "skill-rag",
      },
    ],
    repoUrl: "https://github.com/nansabi",
  },
  {
    id: "emi-predict",
    nodeId: "proj-emi",
    title: "EMI Predict AI — Loan Eligibility & EMI",
    subtitle: "400K+ Records · Leakage-Safe Classification & Regression",
    category: "Production & Tabular",
    tagBadge: "CAT_TABULAR ML",
    summary:
      "Trained on 400K+ records with strict leakage checks. XGBoost achieved 0.997 ROC-AUC and 0.84 macro F1; EMI regression RMSE dropped to ₹1,221 versus ₹3,553 for linear regression.",
    metrics: [
      { label: "Dataset", value: "400K+ Rows" },
      { label: "ROC-AUC", value: "0.997" },
      { label: "Macro F1", value: "0.84" },
      { label: "EMI RMSE", value: "₹1,221" },
    ],
    stackTags: ["XGBoost", "Scikit-learn", "Streamlit"],
    stackNodeIds: ["skill-xgboost", "skill-features", "skill-streamlit"],
    pipeline: [
      {
        stage: "01. Leakage Audit",
        detail: "Strict feature split & preprocessing isolation over 400K+ borrower records.",
        nodeId: "skill-features",
      },
      {
        stage: "02. Dual XGBoost",
        detail: "Classifier (0.997 ROC-AUC) paired with EMI regressor (₹1,221 RMSE).",
        nodeId: "skill-xgboost",
      },
    ],
    repoUrl: "https://github.com/nansabi",
  },
  {
    id: "brain-mri",
    nodeId: "proj-mri",
    title: "Brain Tumor MRI Classification",
    subtitle: "4-Class Medical Imaging · Transfer-Learning Ensemble",
    category: "NLP & Vision",
    tagBadge: "CAT_COMPUTER VISION",
    summary:
      "Four-class MRI classifier using fine-tuned transfer-learning models. An ensemble of two models reached 95.12% test accuracy, deployed with a Streamlit interface for clinical predictions.",
    metrics: [
      { label: "Test Accuracy", value: "95.12%" },
      { label: "Architecture", value: "2-Model Ensemble" },
      { label: "Classes", value: "4 Tumor Types" },
      { label: "UI", value: "Streamlit" },
    ],
    stackTags: ["TensorFlow · Keras", "Transfer Learning", "Streamlit"],
    stackNodeIds: ["skill-pytorch", "skill-streamlit"],
    pipeline: [
      {
        stage: "01. Transfer Ensemble",
        detail: "Combines two fine-tuned CNN backbones for 95.12% test accuracy.",
        nodeId: "skill-pytorch",
      },
      {
        stage: "02. Diagnostic UI",
        detail: "Interactive Streamlit inference portal for MRI upload and class probabilities.",
        nodeId: "skill-streamlit",
      },
    ],
    repoUrl: "https://github.com/nansabi",
  },
  {
    id: "voyage-analytics",
    nodeId: "proj-voyage",
    title: "Voyage Analytics — Travel ML Service",
    subtitle: "Docker + Autoscaling Kubernetes + GitHub Actions CI",
    category: "Production & Tabular",
    tagBadge: "CAT_ML · PRODUCTION",
    summary:
      "Flight-price Random Forest achieved R² 0.913 on unseen data. Flask API runs in Docker and Kubernetes with autoscaling; CI runs pytest and builds the container image alongside a Streamlit travel dashboard.",
    metrics: [
      { label: "Test R²", value: "0.913" },
      { label: "Orchestration", value: "Kubernetes HPA" },
      { label: "CI Pipeline", value: "pytest + Docker" },
      { label: "Frontend", value: "Streamlit" },
    ],
    stackTags: ["Flask", "Docker", "Kubernetes", "GitHub Actions"],
    stackNodeIds: ["skill-fastapi", "skill-docker", "skill-streamlit", "skill-xgboost"],
    pipeline: [
      {
        stage: "01. Price Regressor",
        detail: "Random Forest model calibrated to R² 0.913 on unseen flight routes.",
        nodeId: "skill-xgboost",
      },
      {
        stage: "02. K8s Autoscaling",
        detail: "Containerized Flask inference deployed on Kubernetes with CI pytest gates.",
        nodeId: "skill-docker",
      },
    ],
    repoUrl: "https://github.com/nansabi",
  },
];

export const TIMELINE: TimelineEntry[] = [
  {
    id: "exp-labmentix",
    year: "2026",
    period: "MAY – NOV 2026",
    role: "AI/ML Intern",
    org: "Labmentix Pvt. Ltd. · Bengaluru (Remote)",
    highlights: [
      "Built and deployed 10 ML applications across computer vision, forecasting, recommenders, loan-risk ML and LLM agents.",
      "Used leakage-safe stratified and time-based validation from data preparation through live deployment.",
    ],
    tags: ["10 ML Apps", "XGBoost", "Computer Vision", "LLM Agents"],
  },
  {
    id: "exp-prodigy",
    year: "2026",
    period: "MAR 2026",
    role: "Generative AI Intern",
    org: "Prodigy InfoTech · Remote",
    highlights: [
      "Built a GPT-2 text generator to explore temperature and max_length, plus a Stable Diffusion text-to-image generator.",
    ],
    tags: ["GPT-2", "Stable Diffusion", "Generative AI"],
  },
];

export const EDUCATION = [
  {
    category: "B.TECH · 2024–2028",
    title: "Information Technology",
    detail: "Kings Engineering College · Chennai",
    tags: ["CGPA 9.2 / 10", "Third Year"],
  },
  {
    category: "COURSEWORK",
    title: "Core Foundations",
    detail:
      "Data Structures, Computer Networks, Full Stack Development, Cloud Computing and Neural Networks.",
    tags: ["Python · OOP", "SQL", "150+ LeetCode"],
  },
];

export const CREDENTIALS = [
  {
    category: "IBM SKILLSBUILD × SKILLUP · SEP 2026",
    title: "Regional Hackathon Finalist",
    detail:
      "Team The HackOps was selected among 50+ teams. Presented Sentinel to an IBM panel and received a Certificate of Excellence.",
    tags: ["AI Agents", "Sentinel"],
  },
  {
    category: "CERTIFICATIONS",
    title: "Technical Learning",
    detail:
      "Microsoft AI Fundamentals · AWS Cloud Foundations · Deloitte Technology Job Simulation (Forage) · MongoDB Building RAG Apps & Vector Search Performance · IBM SkillsBuild Ethical Considerations for Generative AI · AI Security Course.",
    tags: ["AWS", "Microsoft AI", "MongoDB RAG", "IBM Ethics"],
  },
  {
    category: "LEADERSHIP & COMMUNITY",
    title: "Campus Involvement",
    detail:
      "IIC Coordinator (3+ events) · BlackOps Cybersecurity Club (8+ workshops) · SIH Internal Hackathon · 2 symposiums.",
    tags: ["IIC Coordinator", "BlackOps Cyber", "SIH"],
  },
];

export function getConnectedNodeIds(nodeId: string): Set<string> {
  const connected = new Set<string>([nodeId]);
  for (const edge of GRAPH_EDGES) {
    if (edge.source === nodeId) connected.add(edge.target);
    if (edge.target === nodeId) connected.add(edge.source);
  }
  return connected;
}
