export const PROJECT_CATEGORIES = [
  { id: 'all', label: 'All Projects' },
  { id: 'genai', label: 'Gen AI & Agents' },
  { id: 'ml', label: 'ML Pipelines' },
]

/**
 * Six full-stack AI & ML engineering systems implemented in projects/:
 * 1. DocuMind (1.documind)
 * 2. RetainIQ (2.retainiq)
 * 3. FlowPilot (3.flowpilot)
 * 4. ResearchOS (4.researchos)
 * 5. FraudLens (5.fraudlens)
 * 6. AegisGraph (6.guardrail-rag)
 */
export const PROJECTS = [
  {
    slug: 'documind',
    title: 'DocuMind — Multi-Tenant Enterprise Document Intelligence',
    tagline: 'Multi-tenant Atlas Vector RAG, Instructor extraction & version comparison',
    category: 'genai',
    featured: true,
    status: 'Live',
    timeframe: '2026',
    stack: [
      'React 19',
      'FastAPI',
      'MongoDB Atlas',
      'Vector Search',
      'Cloudflare R2',
      'LangChain',
      'Instructor / Pydantic v2',
      'Scikit-learn',
    ],
    summary:
      'Multi-tenant document intelligence SaaS with PyJWT RBAC isolation, Cloudflare R2 versioned storage, Scikit-learn doc classification, Atlas Vector Search with MMR re-ranking, SSE grounded Q&A, and Instructor + Pydantic v2 clause extraction.',
    highlights: [
      'Built organization-scoped PyJWT auth (bcrypt + SHA-256 refresh token rotation) and admin/reviewer/member RBAC across all API & Atlas queries.',
      'Automated PDF/DOCX ingestion via FastAPI BackgroundTasks, Scikit-learn TF-IDF + LogisticRegression doc classification, and 384-dim Atlas Vector Search.',
      'Achieved 0.9667 Recall@3, 0.9167 MRR, and 1.0000 page coverage across 20 golden enterprise Q&A pairs using tenant pre-filtering and MMR (lambda=0.65).',
    ],
    metrics: [
      { label: 'Recall@3 (20 Q&A)', value: '96.67%' },
      { label: 'Page Coverage (MMR)', value: '100.0%' },
      { label: 'Precision@3 Gain', value: '0.6500 (2x Base)' },
    ],
    architecture: {
      problem:
        'Enterprise teams struggle to query contracts and policies across versions without risking cross-tenant data leaks, prompt injection, or ungrounded clause extraction.',
      solution:
        'Enforces organizationId tenant scoping in MongoDB Atlas $vectorSearch pre-filters, sandboxes evidence in XML delimiters, streams grounded Q&A with [Page N] jumps, and validates extracted findings via Instructor + Pydantic v2.',
      pipelineSteps: [
        'Validate PDF/DOCX uploads (extension, MIME, magic bytes, SHA-256 dedup), archive versions to Cloudflare R2, and queue BackgroundTasks.',
        'Parse page-numbered text, classify doc type via Scikit-learn TF-IDF + LogisticRegression, chunk with RecursiveCharacterTextSplitter, and index 384-dim vectors.',
        'Run tenant + docType pre-filtered $vectorSearch with MMR (lambda=0.65) and a < 0.20 cosine refusal gate.',
        'Stream SSE answers with clickable [Page N] citations and extract Pydantic v2 clauses with human Approve/Edit/Reject audit logging.',
      ],
      guardrailsOrReliability: [
        '<document_evidence> XML prompt-injection sandboxing & override sanitization (prompt_guard.py).',
        'Tenant organizationId resolved strictly from verified JWT claims in FastAPI deps.py.',
        'Immutable auditLogs covering uploads, clause extractions, version comparisons (/compare), and reviews.',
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
    slug: 'retainiq',
    title: 'RetainIQ — Explainable Customer Churn & Retention Intelligence',
    tagline: 'Leakage-free Scikit-learn churn modeling, cost-sensitive thresholds & PSI drift',
    category: 'ml',
    featured: false,
    status: 'Case Study',
    timeframe: '2026',
    stack: [
      'Python',
      'Scikit-learn',
      'HistGradientBoosting',
      'FastAPI',
      'React 19',
      'Redux Toolkit',
      'MongoDB Atlas',
      'Cloudflare R2',
    ],
    summary:
      'Multi-tenant churn prediction and retention studio engineered ML-first with sigmoid-calibrated Scikit-learn pipelines, cost-sensitive threshold optimization, counterfactual What-If simulation, and PSI/KS drift diagnostics.',
    highlights: [
      'Prevented data leakage across 7,043 Telco records via train-first stratified 80/20 splits, row-independent features, and in-fold ColumnTransformer.',
      'Selected calibrated HistGradientBoostingClassifier scoring 0.8456 Test ROC-AUC, 0.6624 Test PR-AUC, and 0.1351 Brier score across 1,409 holdout customers.',
      'Optimized OOF probability threshold (0.50 -> 0.35), raising churn recall from 52.94% to 72.46% with +₹2,17,350 projected net retention savings.',
    ],
    metrics: [
      { label: 'Test ROC-AUC', value: '0.8456 (HGB)' },
      { label: 'Recall @ 0.35 Cutoff', value: '72.46% (+19.5%)' },
      { label: 'Holdout Net Savings', value: '+₹2,17,350' },
    ],
    architecture: {
      problem:
        'Retention dashboards fail when preprocessing leaks holdout statistics, predicted probabilities are uncalibrated, or static 0.50 cutoffs ignore business FN/FP costs.',
      solution:
        'Serializes sigmoid-calibrated Scikit-learn pipelines in Joblib, sweeps out-of-fold probabilities against FN/FP/intervention unit economics, and serves What-If counterfactuals and PSI/KS drift alerts via FastAPI.',
      pipelineSteps: [
        'Split 7,043 customer records 80/20 before handling blank TotalCharges rows strictly inside training folds (SimpleImputer).',
        'Engineer row-independent behavioral ratios and benchmark 4 calibrated models inside 5-fold StratifiedKFold.',
        'Select optimal 0.35 OOF threshold via cross_val_predict maximizing Expected Net Retention Savings.',
        'Serve perturbation feature explanations, What-If simulations, async 250-row CSV batch scoring, and PSI/KS drift reports.',
      ],
      guardrailsOrReliability: [
        'Zero target or scaler leakage: imputation, scaling, and OOF thresholding stay isolated inside training folds.',
        'Multi-tenant PyJWT org_id scoping returning 404 on cross-tenant lookups.',
        'Versioned Joblib model artifacts paired with reference_stats.json baseline drift monitoring.',
      ],
    },
    links: {
      github: 'https://github.com/NANI-31/retainiq',
      live: 'https://retainiq-neon.vercel.app',
    },
    screenshots: [
      { src: '/screenshots/retainiq/01-dashboard.png', label: 'Retention Overview' },
      { src: '/screenshots/retainiq/02-customers.png', label: 'Risk Explorer' },
      { src: '/screenshots/retainiq/03-customer-explainability.png', label: 'What-If Simulator' },
      { src: '/screenshots/retainiq/04-models-workbench.png', label: 'Threshold & Models' },
      { src: '/screenshots/retainiq/05-cohorts-segments.png', label: 'Cohorts & Segments' },
      { src: '/screenshots/retainiq/06-campaigns.png', label: 'Retention Campaigns' },
    ],
  },
  {
    slug: 'flowpilot',
    title: 'FlowPilot — Governed AI Business Workflow Automation',
    tagline: 'LangGraph state machine with HITL pause/resume, RBAC policy & idempotent replay',
    category: 'genai',
    featured: false,
    status: 'Case Study',
    timeframe: '2026',
    stack: [
      'LangGraph',
      'FastAPI',
      'Instructor / Pydantic v2',
      'MongoDB Atlas',
      'React 19',
      'Redux Toolkit',
      'Axios SSE',
    ],
    summary:
      'Multi-tenant agentic workflow platform where the LLM proposes structured plans via Instructor, while deterministic Python policy guards enforce RBAC allowlists, token/step budgets, HITL approvals, and idempotent replay.',
    highlights: [
      'Compiled a stateful LangGraph StateGraph with MongoDB-persisted checkpoints supporting restart-safe HITL pause/resume on sensitive actions.',
      'Enforced deterministic tool allowlists, role checks, SHA-256 idempotencyKeys, and step/token budget caps strictly outside the LLM.',
      'Passed 15/15 golden governance scenarios offline (9.27ms avg) and 5/5 live Instructor planner evaluations (712.2 avg tokens).',
    ],
    metrics: [
      { label: 'Offline Eval Suite', value: '15 / 15 Passed (1.0)' },
      { label: 'Live Instructor Suite', value: '5 / 5 Passed (712 tok)' },
      { label: 'Policy & Replay Guard', value: '100% Enforced' },
    ],
    architecture: {
      problem:
        'Unconstrained LLM agents pose severe enterprise risks: duplicate write executions on retries, unauthorized tool calls, and runaway token loops.',
      solution:
        'Restricts the LLM to generating a Pydantic-validated WorkflowPlan, executing every step through deterministic check_policy checks, MongoDB HITL checkpoints, SHA-256 idempotency keys, and live SSE execution traces.',
      pipelineSteps: [
        'Sanitize untrusted inputs (input.injection_sanitized) and generate a typed WorkflowPlan with Instructor + Pydantic v2.',
        'Evaluate check_policy for allowedTools, toolRegistry enablement, RBAC roles, rate limits, and max_steps/max_tokens caps.',
        'Pause sensitive tools (email_draft_send) at awaiting_approval, persist FlowState checkpoint in MongoDB, and resume on approval.',
        'Run idempotent CRM, task, email, and report tools with SHA-256 keys while streaming live node traces over SSE.',
      ],
      guardrailsOrReliability: [
        'Deterministic policy engine outside the LLM halts unauthorized roles or disabled tools with policy_blocked.',
        'Atomic SHA-256 idempotencyKeys prevent duplicate mutations across retries or workflow recovery.',
        'Restart-safe HITL checkpoints reload FlowState directly at execute_tool after reviewer decision.',
      ],
    },
    links: {
      github: 'https://github.com/NANI-31/flowpilot',
      live: 'https://flowpilot-nu-six.vercel.app',
    },
    screenshots: [
      { src: '/screenshots/flowpilot/01-dashboard.png', label: 'Studio Overview' },
      { src: '/screenshots/flowpilot/02-workflows.png', label: 'Workflow Templates' },
      { src: '/screenshots/flowpilot/03-execution-trace.png', label: 'LangGraph Trace' },
      { src: '/screenshots/flowpilot/04-hitl-approvals.png', label: 'HITL Approvals' },
      { src: '/screenshots/flowpilot/05-tools-policy.png', label: 'Tools & RBAC Policy' },
      { src: '/screenshots/flowpilot/06-audit-logs.png', label: 'Audit Trail' },
    ],
  },
  {
    slug: 'researchos',
    title: 'ResearchOS — AI Research & Evidence Intelligence Platform',
    tagline: '6-stage LangGraph synthesis, contradiction detection & deterministic citation guard',
    category: 'genai',
    featured: false,
    status: 'Case Study',
    timeframe: '2026',
    stack: [
      'LangGraph',
      'FastAPI',
      'MongoDB Vector Search',
      'HF BGE Embeddings',
      'SSRF Guard',
      'arXiv / Crossref / OpenAlex',
      'React 19',
    ],
    summary:
      'Multi-tenant research intelligence studio uniting arXiv, Crossref, and OpenAlex connectors, SSRF-hardened web fetching, cross-source MMR retrieval, contradiction detection, and a deterministic quote/chunk verifier.',
    highlights: [
      'Built SSRF-safe web ingestion (blocking localhost/private IPv4/IPv6 across DNS redirects) alongside arXiv, Crossref, and OpenAlex paper imports.',
      'Orchestrated a 6-stage LangGraph synthesis pipeline (decompose -> retrieve -> extract -> compare -> synthesize -> verify) streamed via SSE.',
      'Scored 1.0000 Recall@K, 1.0000 Claim Faithfulness, and 1.0000 Contradiction F1 across 5 multi-source RAG evaluation scenarios.',
    ],
    metrics: [
      { label: 'Claim Faithfulness', value: '100% Verified' },
      { label: 'Contradiction F1', value: '1.0000 (5 / 5)' },
      { label: 'Avg Retrieval Recall@K', value: '1.0000 (2.0 Sources)' },
    ],
    architecture: {
      problem:
        'Single-document RAG pipelines let long PDFs crowd out competing evidence, miss conflicting empirical findings, or emit unverified citations.',
      solution:
        'Applies cross-source MMR diversity (max_per_source=3), compares extracted claims across distinct source_ids for conflicts, and strips ungrounded assertions via verifier.py.',
      pipelineSteps: [
        'Ingest PDFs (Cloudflare R2), SSRF-checked URLs, or arXiv/Crossref/OpenAlex papers with credibility & freshness scoring.',
        'Query tenant + workspace pre-filtered Atlas $vectorSearch (or local cosine fallback) with MMR reranking.',
        'Extract untrusted <evidence>-delimited claims in LangGraph and detect cross-source conclusion or numeric mismatches.',
        'Validate verbatim quote overlap (>= 0.75) in verifier.py, log citation.rejected audits, and export .md/.json reports.',
      ],
      guardrailsOrReliability: [
        'Zero ungrounded citations: verifier.py strips fabricated source_id or quote assertions before saving any report version.',
        'Manual redirect SSRF guard validating every hop via socket.getaddrinfo against private/loopback IP ranges.',
        'Credibility scoring (0.60–0.95) and automatic stale-source warnings surfaced in uncertaintyNotes.',
      ],
    },
    links: {
      github: 'https://github.com/NANI-31/researchos',
      live: 'https://researchos-gules.vercel.app',
    },
    screenshots: [
      { src: '/screenshots/researchos/04-dashboard.png', label: 'Studio Overview' },
      { src: '/screenshots/researchos/01-workspace-sources.png', label: 'Workspace & PDFs' },
      { src: '/screenshots/researchos/02-research-run.png', label: '6-Stage Pipeline' },
      { src: '/screenshots/researchos/03-report-contradictions.png', label: 'Verified Report' },
      { src: '/screenshots/researchos/05-workspaces.png', label: 'Workspaces' },
      { src: '/screenshots/researchos/06-audit-logs.png', label: 'Audit Logs' },
    ],
  },
  {
    slug: 'fraudlens',
    title: 'FraudLens — Intelligent Transaction Risk Detection',
    tagline: 'Temporal-split classifiers, IsolationForest, K-Means clusters & dual-threshold risk policy',
    category: 'ml',
    featured: false,
    status: 'Case Study',
    timeframe: '2026',
    stack: [
      'Python',
      'Scikit-learn',
      'IsolationForest',
      'K-Means',
      'FastAPI',
      'React 19',
      'MongoDB Atlas',
      'Cloudflare R2',
    ],
    summary:
      'Multi-tenant fintech risk platform fusing Platt-calibrated fraud probabilities, IsolationForest outlier scores, causal past-only velocity features, and dual Approve/Review/Block thresholds.',
    highlights: [
      'Prevented temporal leakage across 12,000 synthetic chronological transactions (1.76% fraud rate) using 70/15/15 chronological splits and causal velocity lookups.',
      'Evaluated Platt-calibrated LogisticRegression (0.8561 Test ROC-AUC, 31.03% Recall@1%FPR, 0.0145 Brier) + IsolationForest (0.85/0.15 risk fusion).',
      'Reduced expected holdout loss by 42.3% (₹7,042.85 -> ₹4,059.92) via dual-threshold tuning (review=0.15, block=0.30) and K-Means (k=5) clustering.',
    ],
    metrics: [
      { label: 'Test ROC-AUC', value: '0.8561 (Calibrated)' },
      { label: 'Holdout Loss Reduction', value: '42.3% (₹2,982 Saved)' },
      { label: 'Brier Score', value: '0.0145 (1.76% Rate)' },
    ],
    architecture: {
      problem:
        'Random train/test splits leak future transaction velocities in fraud modeling, while naive accuracy breaks completely on 0.17%–1.76% imbalanced fraud streams.',
      solution:
        'Enforces chronological 70/15/15 splits, causal occurredAt < t_now velocity queries, calibrated 0.85/0.15 supervised + IsolationForest fusion, and chargeback-cost-tuned Approve/Review/Block thresholds.',
      pipelineSteps: [
        'Compute causal 1h/24h velocity bursts, geo-mismatch, night flags, and device risk strictly from prior account history.',
        'Score Platt-calibrated supervised probability + normalized IsolationForest anomaly score in memory (< 50 ms).',
        'Route transactions via org cost policy (review >= 0.15, block >= 0.30, or anomaly >= 0.90) and surface top-5 drivers.',
        'Expose K-Means (5 behavioral clusters), PSI drift tracking, and an RBAC alert investigation queue.',
      ],
      guardrailsOrReliability: [
        'Strict chronological split hygiene ensuring zero future transaction velocity leakage.',
        'Deterministic ML risk scoring decoupled from LLMs (optional LLM only formats pre-computed ML evidence briefs).',
        'Per-organizationId RBAC enforcement separating analyst read-only access from investigator/admin triage.',
      ],
    },
    links: {
      github: 'https://github.com/NANI-31/fraudlens',
      live: 'https://fraudlens-five-zeta.vercel.app',
    },
    screenshots: [
      { src: '/screenshots/fraudlens/01-dashboard.png', label: 'Risk Command Center' },
      { src: '/screenshots/fraudlens/02-transactions.png', label: 'Live Tx Scorer' },
      { src: '/screenshots/fraudlens/03-investigation-queue.png', label: 'Investigation Queue' },
      { src: '/screenshots/fraudlens/04-models-workbench.png', label: 'PR-AUC & Cost Policy' },
      { src: '/screenshots/fraudlens/05-segments-clusters.png', label: 'K-Means & Drift' },
      { src: '/screenshots/fraudlens/06-audit-logs.png', label: 'Audit Logs' },
    ],
  },
  {
    slug: 'aegisgraph-guardrail-rag',
    title: 'AegisGraph — Guardrailed FAISS RAG & LangGraph Workflow',
    tagline: '6-node LangGraph StateGraph, RAM-hydrated FAISS IndexFlatIP & Pydantic v2 validation',
    category: 'genai',
    featured: true,
    status: 'Case Study',
    timeframe: '2026',
    stack: [
      'Python',
      'LangGraph',
      'FAISS (IndexFlatIP)',
      'Pydantic v2',
      'FastAPI',
      'MongoDB Atlas',
      'React 19',
      'OpenRouter / OpenAI',
    ],
    summary:
      'Stateful 6-node LangGraph RAG workbench combining MongoDB-hydrated in-memory FAISS IndexFlatIP retrieval, IDSelectorBatch metadata filtering, MMR (lambda=0.72), and 4-layer deterministic security & schema guardrails.',
    highlights: [
      'Built a 6-node LangGraph StateGraph (input_guard -> router -> retriever <-> grader/rewriter -> synthesizer/refuse -> validator) with 1-retry rewrite.',
      'Engineered zero-disk RAM-hydrated FAISS IndexFlatIP from MongoDB Atlas chunks with IDSelectorBatch metadata filtering and MMR (lambda=0.72).',
      'Enforced 4-layer guardrails across a 10-case golden & adversarial suite: injection blocking, XML chunk sandboxing, 0.18 cosine refusal gate, and Pydantic v2 checks.',
    ],
    metrics: [
      { label: 'LangGraph Topology', value: '6-Node StateGraph' },
      { label: 'Golden + Adversarial Suite', value: '10 Cases (6 / 4)' },
      { label: 'Cosine Refusal & MMR', value: '0.18 Gate · λ=0.72' },
    ],
    architecture: {
      problem:
        'Unconstrained LLM retrieval flows suffer from direct/indirect prompt injections hidden inside chunks, out-of-scope hallucinations, and invalid JSON outputs.',
      solution:
        'Routes queries through a 6-node LangGraph orchestrator combining input injection detection, chunk directive stripping inside <document_evidence>, a 0.18 cosine gate, and Pydantic v2 chunk_id provenance validation.',
      pipelineSteps: [
        'input_guard scans prompts for override/jailbreak directives; router filters out-of-scope queries before vector lookup.',
        'retriever searches RAM-hydrated FAISS IndexFlatIP using IDSelectorBatch filters and MMR (lambda=0.72) while redacting indirect injections.',
        'grader evaluates top cosine similarity (>= 0.18), allowing at most 1 rewriter loop before clean refusal (grounded=false).',
        'synthesizer emits structured RagResponse / TechnicalSpecExtraction verified by validator against active FAISS chunk_ids.',
      ],
      guardrailsOrReliability: [
        '4-layer guardrails: input scanner, [REDACTED_INJECTION_DIRECTIVE] chunk sanitizer, 0.18 cosine refusal gate, and Pydantic v2 validator.',
        'Zero-disk cloud persistence: MongoDB Atlas permanently stores chunks while FAISS hydrates into RAM at startup.',
        'Dual live OpenRouter/OpenAI and deterministic offline execution modes.',
      ],
    },
    links: {
      github: 'https://github.com/NANI-31/guardrail-rag',
      live: 'https://guardrail-rag.vercel.app',
    },
    screenshots: [
      { src: '/screenshots/aegisgraph-guardrail-rag/01-workbench-rag.png', label: 'RAG Workbench' },
      { src: '/screenshots/aegisgraph-guardrail-rag/02-pydantic-extraction.png', label: 'Pydantic v2 Extract' },
      { src: '/screenshots/aegisgraph-guardrail-rag/03-injection-blocked.png', label: 'Injection Guard' },
      { src: '/screenshots/aegisgraph-guardrail-rag/04-corpus-faiss.png', label: 'FAISS Corpus & PDF' },
      { src: '/screenshots/aegisgraph-guardrail-rag/05-eval-suite.png', label: '10-Case Eval Suite' },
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
