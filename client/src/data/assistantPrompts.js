export const STARTER_PROMPTS = [
  {
    id: 'documind-rag',
    label: 'DocuMind Vector RAG',
    prompt: 'How was DocuMind built and what retrieval metrics did it achieve?',
  },
  {
    id: 'aegisgraph-guardrails',
    label: 'AegisGraph & FlowPilot',
    prompt: 'How do AegisGraph and FlowPilot enforce LangGraph guardrails and HITL checks?',
  },
  {
    id: 'ml-suites',
    label: 'RetainIQ & FraudLens ML',
    prompt: 'Tell me about Siva’s calibrated Scikit-learn models and leakage prevention in RetainIQ and FraudLens.',
  },
  {
    id: 'researchos-verify',
    label: 'ResearchOS Verification',
    prompt: 'How does ResearchOS verify citations and detect cross-source contradictions?',
  },
]

export const OFFLINE_FAQ_RESPONSES = [
  {
    keywords: ['documind', 'document', 'contract', 'r2', 'cloudflare', 'recall', 'instructor'],
    reply:
      '**DocuMind** (`1.documind`) is a multi-tenant enterprise document intelligence SaaS built with **React 19, FastAPI, MongoDB Atlas Vector Search, Cloudflare R2, Scikit-learn, and Instructor + Pydantic v2**. On 20 golden enterprise Q&A pairs, tenant + docType pre-filtering with **MMR (`lambda=0.65`)** reached **96.67% Recall@3**, **0.9167 MRR**, and **100% page coverage**.',
    citations: [
      { title: 'DocuMind — Multi-Tenant Enterprise Document Intelligence', slug: 'documind', section: 'Projects' },
    ],
  },
  {
    keywords: ['aegis', 'guardrail', 'faiss', 'chunk', 'injection', '0.18', 'pydantic', 'rag'],
    reply:
      '**AegisGraph** (`6.guardrail-rag`) uses a **6-node LangGraph StateGraph** (`input_guard -> router -> retriever <-> grader/rewriter -> synthesizer/refuse -> validator`) over RAM-hydrated **FAISS `IndexFlatIP`** (`IDSelectorBatch` + MMR `λ=0.72`). It enforces input injection blocking, `<document_evidence>` sanitization, a `0.18` cosine refusal gate, and Pydantic v2 `chunk_id` checks across a 10-case golden & adversarial suite.',
    citations: [
      { title: 'AegisGraph — Guardrailed FAISS RAG & LangGraph Workflow', slug: 'aegisgraph-guardrail-rag', section: 'Projects' },
      { title: 'DocuMind — Multi-Tenant Enterprise Document Intelligence', slug: 'documind', section: 'Projects' },
    ],
  },
  {
    keywords: ['flowpilot', 'workflow', 'hitl', 'approval', 'idempoten', 'agent', 'langgraph', 'budget'],
    reply:
      '**FlowPilot** (`3.flowpilot`) is a governed AI automation platform where **Instructor** proposes structured `WorkflowPlan`s while Python policy guards enforce RBAC allowlists, token/step budgets, **SHA-256 idempotency keys**, and MongoDB-checkpointed **HITL pause/resume**. It passed **15/15 offline golden governance tests** (`9.27ms` avg) and **5/5 live Instructor runs**.',
    citations: [
      { title: 'FlowPilot — Governed AI Business Workflow Automation', slug: 'flowpilot', section: 'Projects' },
    ],
  },
  {
    keywords: ['researchos', 'research', 'arxiv', 'crossref', 'openalex', 'contradict', 'ssrf', 'citation'],
    reply:
      '**ResearchOS** (`4.researchos`) runs a **6-stage LangGraph pipeline** across PDFs, SSRF-guarded URLs, arXiv, Crossref, and OpenAlex. Using cross-source MMR (`max_per_source=3`) and deterministic `verifier.py` quote overlap (`>= 0.75`), it achieved **1.0000 Recall@K**, **100% Claim Faithfulness**, and **1.0000 Contradiction Detection F1**.',
    citations: [
      { title: 'ResearchOS — AI Research & Evidence Intelligence Platform', slug: 'researchos', section: 'Projects' },
    ],
  },
  {
    keywords: ['retainiq', 'churn', 'fraudlens', 'fraud', 'isolation', 'k-means', 'leakage', 'scikit', 'auc', 'threshold', 'ml'],
    reply:
      'Siva built two leakage-free ML systems: **RetainIQ** (calibrated `HistGradientBoostingClassifier` on 7,043 Telco customers scoring **0.8456 Test ROC-AUC**, **72.46% Recall @ 0.35 threshold**, and `+₹2,17,350` projected savings) and **FraudLens** (chronological 70/15/15 split + calibrated `LogisticRegression` at **0.8561 ROC-AUC** + `IsolationForest` + dual Review/Block cutoffs cutting expected holdout loss by **42.3%**).',
    citations: [
      { title: 'RetainIQ — Explainable Customer Churn & Retention Intelligence', slug: 'retainiq', section: 'Projects' },
      { title: 'FraudLens — Intelligent Transaction Risk Detection', slug: 'fraudlens', section: 'Projects' },
    ],
  },
  {
    keywords: ['contact', 'email', 'resume', 'linkedin', 'github', 'education', 'college', 'degree', 'fresher', 'cgpa', 'hire', 'role', 'naresh'],
    reply:
      'Ch. Siva Nageswara Rao is a **2025 B.Tech CSE graduate (CGPA 7.4/10)** from Andhra Loyola Institute of Engineering and Technology with a **UI Full Stack Web Development Certification** (Naresh Technologies, 2025). Contact: **chundu.siva2k03@gmail.com** | Resume PDF is linked in Hero & Contact.',
    citations: [
      { title: 'DocuMind — Multi-Tenant Enterprise Document Intelligence', slug: 'documind', section: 'Projects' },
    ],
  },
]

export function matchOfflineFaq(query) {
  const normalized = String(query || '').toLowerCase()
  const matched = OFFLINE_FAQ_RESPONSES.find((entry) =>
    entry.keywords.some((kw) => normalized.includes(kw)),
  )

  if (matched) {
    return matched
  }

  return {
    reply:
      'The live `/api/chat` backend is offline right now, so here is a grounded overview of Siva’s 6 projects: **DocuMind** (Enterprise Atlas RAG), **RetainIQ** (Churn ML), **FlowPilot** (HITL LangGraph Automation), **ResearchOS** (Research Citation Verifier), **FraudLens** (Fraud Risk ML), and **AegisGraph** (6-Node FAISS Guardrail RAG). Ask about any of them!',
    citations: [
      { title: 'DocuMind — Multi-Tenant Enterprise Document Intelligence', slug: 'documind', section: 'Projects' },
      { title: 'AegisGraph — Guardrailed FAISS RAG & LangGraph Workflow', slug: 'aegisgraph-guardrail-rag', section: 'Projects' },
    ],
  }
}
