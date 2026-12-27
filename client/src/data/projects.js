export const PROJECT_CATEGORIES = [
  { id: 'all', label: 'All Projects' },
  { id: 'genai', label: 'Gen AI & Agents' },
  { id: 'ml', label: 'ML Pipelines' },
]

/**
 * Core portfolio projects grounded in SIVA RESUME.docx:
 * 1. DocuMind — Multi-Tenant Enterprise Document Intelligence
 * 2. TriageFlow — Governed Customer Support Triage Hub
 * 3. SQLPilot — Read-Only Multi-Agent Text-to-SQL Copilot
 * 4. CreditGuard — Cost-Sensitive Credit Default Underwriting
 */
export const PROJECTS = [
  {
    slug: 'documind',
    title: 'DocuMind — Multi-Tenant Enterprise Document Intelligence',
    tagline: 'Multi-tenant Atlas Vector RAG, Instructor clauses & /compare diffs',
    category: 'genai',
    featured: true,
    status: 'Live',
    timeframe: '2026',
    stack: [
      'React',
      'FastAPI',
      'MongoDB Atlas Vector Search',
      'Cloudflare R2',
      'LangChain',
      'Instructor',
      'Pydantic',
      'Scikit-learn',
      'OpenAI Embeddings',
      'PyJWT',
    ],
    summary:
      'Multi-tenant enterprise document intelligence SaaS enforcing PyJWT organizationId & RBAC isolation, automated Cloudflare R2 PDF/DOCX ingestion with SHA-256 deduplication and LogisticRegression classification, 384-dim Atlas Vector Search with MMR re-ranking, and SSE Q&A.',
    highlights: [
      'Enforced PyJWT organizationId & RBAC isolation (admin/reviewer/member), token rotation, and audit logs.',
      'Automated async R2 PDF/DOCX ingestion with SHA-256 deduplication, LogisticRegression doc classification, and 384-dim Atlas Vector Search.',
      'Scored 0.9667 Recall@3, 0.9000 MRR, and 100% page coverage (20 Q&A) via MMR (λ=0.65) and < 0.20 refusal; 0.9069 RAGAS faithfulness & 1.0 context recall (20 Q&A).',
      'Delivered async SSE Q&A with [Page N] jump citations, <document_evidence> sandboxing, Instructor + Pydantic v2 clauses, and /compare diffs.',
    ],
    metrics: [
      { label: 'Recall@3 (20 Q&A)', value: '0.9667' },
      { label: 'MRR / RAGAS Faithfulness', value: '0.9000 / 0.9069' },
      { label: 'Page Coverage (MMR)', value: '100% (λ=0.65)' },
    ],
    architecture: {
      problem:
        'Enterprise teams struggle to query contracts and policies across versions without risking cross-tenant data leaks, prompt injection, or ungrounded clause extraction.',
      solution:
        'Enforces organizationId tenant scoping in MongoDB Atlas $vectorSearch pre-filters, sandboxes evidence in <document_evidence> XML tags, streams live async SSE Q&A with [Page N] jumps, and extracts Instructor + Pydantic v2 clauses alongside /compare diffs.',
      pipelineSteps: [
        'Enforce PyJWT organizationId & RBAC isolation (admin/reviewer/member) and token rotation across ingestion and search routes.',
        'Automate async Cloudflare R2 PDF/DOCX ingestion with SHA-256 deduplication, Scikit-learn LogisticRegression doc classification, and 384-dim OpenAI Embeddings.',
        'Run tenant pre-filtered Atlas Vector Search with MMR (λ=0.65) and a < 0.20 similarity refusal gate.',
        'Stream async SSE Q&A with [Page N] jump citations, <document_evidence> sandboxing, Instructor + Pydantic v2 clauses, and /compare diffs.',
      ],
      guardrailsOrReliability: [
        '<document_evidence> XML sandboxing & < 0.20 similarity refusal threshold.',
        'Strict organizationId PyJWT RBAC isolation (admin/reviewer/member) with token rotation.',
        'Immutable auditLogs covering uploads, clause extractions, and /compare version diffs.',
      ],
    },
    links: {
      github: 'https://github.com/NANI-31/documind',
      live: 'https://documind-three-jet.vercel.app',
    },
    screenshots: [
      { src: '/screenshots/documind/01-dashboard.png', label: 'Tenant Overview' },
      { src: '/screenshots/documind/02-documents.png', label: 'Document Library' },
      { src: '/screenshots/documind/03-workspace-qa.png', label: 'Grounded Q&A' },
      { src: '/screenshots/documind/04-findings.png', label: 'Clause Findings' },
      { src: '/screenshots/documind/05-compare-versions.png', label: 'Compare v1 / v2' },
      { src: '/screenshots/documind/06-audit-logs.png', label: 'Audit Logs' },
    ],
  },
  {
    slug: 'triageflow',
    title: 'TriageFlow — Governed Customer Support Triage Hub',
    tagline: 'Cyclic LangGraph PII/injection guardrails, MERN Reviewer Inbox & ChromaDB Policy RAG',
    category: 'genai',
    featured: true,
    status: 'Live',
    timeframe: '2026',
    stack: [
      'React',
      'ExpressJS',
      'MongoDB',
      'FastAPI',
      'LangGraph',
      'LangChain',
      'ChromaDB',
      'OpenRouter',
    ],
    summary:
      'Governed customer support triage hub uniting a cyclic LangGraph guardrail workflow (reversible PII masking, prompt-injection blocking, LCEL classification, 1-retry verification), a MERN + JWT Reviewer Inbox, and ChromaDB Policy RAG.',
    highlights: [
      'Built a cyclic LangGraph workflow for reversible PII masking, prompt-injection blocking, LCEL classification, and 1-retry verification.',
      'Built a MERN + JWT Reviewer Inbox (MongoDB/in-memory fallback) isolating fraud, < 0.75 confidence and > ₹5,000 refund.',
      'Added ChromaDB Policy RAG system with MMR retrieval to ground support drafts and prevent unsupported refund or SLA promises.',
    ],
    metrics: [
      { label: 'Escalation Triggers', value: 'Fraud · <0.75 · >₹5k' },
      { label: 'Graph Guardrails', value: 'PII Mask + 1-Retry' },
      { label: 'Policy Grounding', value: 'ChromaDB + MMR' },
    ],
    architecture: {
      problem:
        'Automated support agents leak customer PII to external LLMs, fall for ticket-embedded prompt injections, or hallucinate unauthorized refunds and SLA guarantees.',
      solution:
        'Executes every incoming ticket through a cyclic LangGraph state graph that reversibly masks PII before LLM calls, grounds replies in ChromaDB Policy RAG with MMR, and routes high-risk tickets into a MERN + JWT Reviewer Inbox.',
      pipelineSteps: [
        'Run cyclic LangGraph ingress guardrails: reversible PII masking and prompt-injection blocking.',
        'Classify ticket intent and urgency via LangChain LCEL with a 1-retry schema verification loop.',
        'Retrieve verified company policies from ChromaDB using MMR to ground support drafts and block unsupported refund/SLA claims.',
        'Route fraud flags, < 0.75 confidence scores, and > ₹5,000 refund requests to the MERN + JWT Reviewer Inbox (MongoDB/in-memory fallback).',
      ],
      guardrailsOrReliability: [
        'Reversible PII masking keeps sensitive customer fields out of OpenRouter prompts and restores tokens locally.',
        'Prompt-injection blocking + 1-retry LCEL classification verification inside LangGraph.',
        'Deterministic escalation inbox isolating fraud, < 0.75 confidence, and > ₹5,000 refund tickets.',
      ],
    },
    links: {
      github: 'https://github.com/NANI-31/triageflow-mern-langgraph',
      live: 'https://triageflow-mern-langgraph.vercel.app/',
    },
    screenshots: [
      { src: '/screenshots/triageflow/01-ticket-console.png', label: 'Ticket Console' },
      { src: '/screenshots/triageflow/02-autodraft-rag-trace.png', label: 'Auto-Draft & RAG' },
      { src: '/screenshots/triageflow/03-injection-guardrail.png', label: 'Injection Block' },
      { src: '/screenshots/triageflow/04-reviewer-auth.png', label: 'JWT Gate' },
      { src: '/screenshots/triageflow/05-reviewer-inbox.png', label: 'Reviewer Inbox' },
      { src: '/screenshots/triageflow/06-groundedness-retry.png', label: 'Retry Trace' },
    ],
  },
  {
    slug: 'sqlpilot',
    title: 'SQLPilot — Read-Only Multi-Agent Text-to-SQL Copilot',
    tagline: 'PII-safe FAISS schema retrieval, cyclic LangGraph SQL agent & Pandas IQR analytics',
    category: 'genai',
    featured: false,
    status: 'Live',
    timeframe: '2026',
    stack: [
      'React',
      'Tailwind CSS',
      'FastAPI',
      'LangGraph',
      'LangChain',
      'FAISS',
      'SQLite',
      'Pandas',
      'OpenRouter',
    ],
    summary:
      'Read-only multi-agent Text-to-SQL BI copilot combining metadata-filtered FAISS schema retrieval (excluding PII sample values), a cyclic LangGraph SQL generation & retry agent with Pydantic parsing, and Pandas IQR outlier detection.',
    highlights: [
      'Built metadata-filtered FAISS similarity_search with OpenAIEmbeddings over 20 SQLite tables, excluding PII sample values.',
      'Implemented cyclic LangGraph SQL agent with retry logic, Pydantic parsing, injection guardrails, and read-only SQLite access.',
      'Integrated Pandas IQR outlier detection and deployed FastAPI, FAISS, and a React-based BI dashboard.',
    ],
    metrics: [
      { label: 'Schema Store', value: '20 SQLite Tables' },
      { label: 'SQL Access Mode', value: 'Strict Read-Only' },
      { label: 'Analytics Layer', value: 'FAISS + Pandas IQR' },
    ],
    architecture: {
      problem:
        'Naive Text-to-SQL assistants stuff full schemas with sensitive PII rows into prompts, fail on syntax errors, or risk destructive write/injection queries.',
      solution:
        'Retrieves only relevant table metadata via FAISS similarity_search (stripping PII sample values), executes queries through a cyclic LangGraph SQL agent over read-only SQLite, and highlights numeric anomalies with Pandas IQR outlier detection.',
      pipelineSteps: [
        'Run metadata-filtered FAISS similarity_search with OpenAIEmbeddings over 20 SQLite tables while excluding PII sample values.',
        'Generate and validate SQL via a cyclic LangGraph agent with Pydantic parsing, injection guardrails, and retry recovery.',
        'Execute validated SELECT statements against a strict read-only SQLite connection.',
        'Compute Pandas IQR outlier diagnostics on result frames and render interactive charts in the React + Tailwind BI dashboard.',
      ],
      guardrailsOrReliability: [
        'FAISS schema index excludes PII sample values from embedding and prompt context.',
        'SQL injection guardrails + Pydantic structured query validation before execution.',
        'Enforced read-only SQLite database access with cyclic retry handling on syntax/column mismatches.',
      ],
    },
    links: {
      github: 'https://github.com/NANI-31/sqlpilot-text2sql-copilot',
      live: 'https://sqlpilot-text2sql-copilot.vercel.app/',
    },
    screenshots: [
      { src: '/screenshots/sqlpilot/01-query-studio.png', label: 'Query Studio' },
      { src: '/screenshots/sqlpilot/02-schema-drawer.png', label: 'Schema Explorer' },
      { src: '/screenshots/sqlpilot/03-langgraph-sql-trace.png', label: 'SQL Agent Trace' },
      { src: '/screenshots/sqlpilot/04-iqr-anomalies.png', label: 'IQR Anomalies' },
      { src: '/screenshots/sqlpilot/05-injection-guardrail.png', label: 'Guardrail Block' },
      { src: '/screenshots/sqlpilot/06-eval-benchmarks.png', label: 'Eval & Benchmarks' },
    ],
  },
  {
    slug: 'creditguard',
    title: 'CreditGuard — Cost-Sensitive Credit Default Underwriting',
    tagline: 'Leakage-safe 5-fold RandomForest on 150k borrowers & asymmetric cost optimization',
    category: 'ml',
    featured: false,
    status: 'Live',
    timeframe: '2026',
    stack: [
      'React',
      'Tailwind CSS',
      'FastAPI',
      'Scikit-learn',
      'MySQL (TiDB Cloud)',
      'Joblib',
      'Pandas',
      'NumPy',
    ],
    summary:
      'Cost-sensitive credit default underwriting platform trained on 150k borrowers with a leakage-safe 5-fold GridSearchCV RandomForest pipeline, asymmetric underwriting threshold optimization (+₹1.78Cr profit gain), MySQL (TiDB Cloud), and FastAPI/React deployment.',
    highlights: [
      'Trained a leakage-safe RandomForest pipeline using 5-fold GridSearchCV on 150k borrowers, improving Recall from 16.56% to 50.87%.',
      'Optimized the decision threshold using asymmetric underwriting costs, achieving ₹26.75Cr holdout profit (+₹1.78Cr).',
      'Deployed a Joblib-serialized FastAPI scoring API on Render paired with a live React underwriting dashboard on Vercel.',
    ],
    metrics: [
      { label: 'Default Recall Lift', value: '16.56% -> 50.87%' },
      { label: 'Holdout Profit', value: '₹26.75Cr (+₹1.78Cr)' },
      { label: 'Training Dataset', value: '150k Borrowers' },
    ],
    architecture: {
      problem:
        'Default credit scoring pipelines trained at naive 0.50 cutoffs miss risky borrowers under class imbalance and fail to align decisions with asymmetric loan default losses.',
      solution:
        'Fits a leakage-safe RandomForest Scikit-learn pipeline via 5-fold GridSearchCV on 150k borrowers, optimizes operating cutoffs directly against asymmetric underwriting costs, and serves Joblib-serialized predictions over FastAPI + TiDB MySQL.',
      pipelineSteps: [
        'Prepare 150k borrower records with Pandas/NumPy and run leakage-safe preprocessing inside 5-fold GridSearchCV RandomForest pipelines.',
        'Lift minority-class default Recall from 16.56% baseline to 50.87% across cross-validated folds.',
        'Optimize decision threshold using asymmetric underwriting costs to reach ₹26.75Cr holdout profit (+₹1.78Cr gain).',
        'Serialize model artifacts with Joblib, persist borrower evaluations in MySQL (TiDB Cloud), and deploy FastAPI (Render) + React UI (Vercel).',
      ],
      guardrailsOrReliability: [
        'Leakage-safe Scikit-learn pipeline isolation across 5-fold GridSearchCV splits.',
        'Cost-sensitive operating threshold aligned directly to expected financial loss vs margin.',
        'Reproducible Joblib-serialized scoring API paired with TiDB Cloud MySQL audit storage.',
      ],
    },
    links: {
      github: 'https://github.com/NANI-31/creditguard-underwriting',
      live: 'https://creditguard-underwriting-eight.vercel.app/',
    },
    screenshots: [
      { src: '/screenshots/creditguard/01-underwriting-desk.png', label: 'Underwriting Desk' },
      { src: '/screenshots/creditguard/02-risk-simulator.png', label: 'Risk Simulator' },
      { src: '/screenshots/creditguard/03-audit-ledger.png', label: 'Audit Ledger' },
      { src: '/screenshots/creditguard/04-holdout-benchmarks.png', label: 'Holdout Metrics' },
      { src: '/screenshots/creditguard/05-cv-comparison.png', label: '5-Fold CV Suite' },
    ],
  },
]

export function getProjectBySlug(slug) {
  return PROJECTS.find((project) => project.slug === slug) || null
}

export function getAdjacentProjects(slug) {
  const index = PROJECTS.findIndex((project) => project.slug === slug)
  if (index === -1) {
    return { prev: null, next: null }
  }
  const prev = PROJECTS[(index - 1 + PROJECTS.length) % PROJECTS.length]
  const next = PROJECTS[(index + 1) % PROJECTS.length]
  return { prev, next }
}
