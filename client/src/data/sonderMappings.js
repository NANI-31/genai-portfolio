import { EARLY_EDUCATION, EXPERIENCE_TIMELINE } from '@/data/experience'
import { PROJECTS } from '@/data/projects'
import { ENGINEERING_PILLARS, SKILL_DOMAINS } from '@/data/skills'

export const HERO_FLOATING_MODULES = [
  {
    id: 'langgraph',
    label: '01 / ORCHESTRATION',
    title: 'LangGraph Agents',
    meta: 'Conditional Graph Routing',
    startPercent: 20,
    endPercent: -20,
  },
  {
    id: 'faiss-rag',
    label: '02 / RETRIEVAL',
    title: 'FAISS & Atlas Vector',
    meta: 'MMR + Grounded Citations',
    startPercent: 12,
    endPercent: -12,
  },
  {
    id: 'scikit',
    label: '03 / MODELING',
    title: 'Scikit-Learn Suites',
    meta: 'Leakage-Free & Calibrated',
    startPercent: 24,
    endPercent: -24,
  },
  {
    id: 'mern-fastapi',
    label: '04 / FULL-STACK',
    title: 'React 19 & FastAPI',
    meta: 'Multi-Tenant SaaS & SSE',
    startPercent: 16,
    endPercent: -16,
  },
]

export const VALUES_WHEEL_ITEMS = [
  {
    id: 'grounded-rag',
    label: 'Grounded RAG',
    eyebrow: '01 / RETRIEVAL TRUTH',
    statement: ENGINEERING_PILLARS[0].description,
    tags: ['Atlas Vector & FAISS', 'MMR Re-Ranking', 'Source Citations'],
  },
  {
    id: 'stateful-agents',
    label: 'Stateful Agents',
    eyebrow: '02 / MULTI-AGENT FLOW',
    statement: ENGINEERING_PILLARS[1].description,
    tags: ['LangGraph', 'HITL Checkpoints', 'Deterministic Guards'],
  },
  {
    id: 'schema-guardrails',
    label: 'Schema Guardrails',
    eyebrow: '03 / VALIDATED OUTPUTS',
    statement:
      'Every LLM extraction passes through strict Instructor / Pydantic v2 contracts and deterministic citation provenance checks.',
    tags: ['Pydantic v2', 'Instructor', 'Safe Refusal'],
  },
  {
    id: 'leakage-free-ml',
    label: 'Leakage-Free ML',
    eyebrow: '04 / RIGOROUS EVALUATION',
    statement:
      'Stratified and chronological train/test splits, in-fold ColumnTransformers, Platt calibration, and cost-sensitive thresholds prevent optimistic leakage.',
    tags: ['Scikit-learn', 'Temporal Splits', 'PSI Drift'],
  },
  {
    id: 'fullstack-craft',
    label: 'Full-Stack Craft',
    eyebrow: '05 / MULTI-TENANT SAAS',
    statement: ENGINEERING_PILLARS[2].description,
    tags: ['React 19', 'FastAPI', 'MongoDB & R2'],
  },
]

export const FLAGSHIP_STACK_CARDS = [
  {
    ...PROJECTS[0],
    eyebrowLeft: '01 / ENTERPRISE DOCUMENT AI',
    eyebrowRight: '2026 · ATLAS VECTOR RAG + INSTRUCTOR',
    accentBg: '#355342',
    inkColor: '#f1f2f4',
    badgeBg: 'rgba(241, 242, 244, 0.14)',
    pullQuote:
      '96.67% Recall@3 and 100% page coverage across 20 golden Q&A pairs using tenant-filtered Atlas Vector Search, MMR (λ=0.65), and Pydantic v2 verification.',
  },
  {
    ...PROJECTS[5],
    eyebrowLeft: '06 / GUARDRAILED AGENTIC RAG',
    eyebrowRight: 'LANGGRAPH + FAISS + PYDANTIC V2',
    accentBg: '#4b5563',
    inkColor: '#f8f9fa',
    badgeBg: 'rgba(248, 249, 250, 0.16)',
    pullQuote:
      '6-node LangGraph orchestrator combining input injection blocking, XML chunk sandboxing, a 0.18 cosine refusal gate, and Pydantic v2 chunk_id validation.',
  },
]

const DOMAIN_ACCENTS = ['#355342', '#b85568', '#7a5230', '#3b4a6b']
const ROMAN_NUMERALS = ['I', 'II', 'III', 'IV']
const DOMAIN_SHORT_SUBTITLES = {
  genai: 'LangGraph · LangChain · FAISS',
  ml: 'Python · Scikit-learn · Modeling',
  frontend: 'React 19 · Redux · Three.js',
  backend: 'Node.js · REST APIs · MongoDB',
}

export const DOMAIN_SPEC_CARDS = SKILL_DOMAINS.map((domain, index) => ({
  ...domain,
  indexCode: ROMAN_NUMERALS[index] || String(index + 1),
  accentColor: DOMAIN_ACCENTS[index % DOMAIN_ACCENTS.length],
  subtitle:
    DOMAIN_SHORT_SUBTITLES[domain.id] ||
    domain.skills
      .slice(0, 3)
      .map((s) => s.name)
      .join(' · '),
}))

export const ARCHITECTURE_LAB_TABS = [
  {
    id: 'documind-rag',
    label: 'DocuMind Vector RAG',
    eyebrow: 'TENANT-SCOPED ATLAS SEARCH + MMR',
    summary:
      'How DocuMind isolates multi-tenant enterprise documents in MongoDB Atlas Vector Search, re-ranks diverse pages via MMR, and sandboxes untrusted text inside XML delimiters.',
    nodes: [
      { step: '01', name: 'PyJWT Tenant Resolver', detail: 'Extracts organizationId strictly from token' },
      { step: '02', name: 'Atlas Pre-Filter Search', detail: 'Filters organizationId + docType before scoring' },
      { step: '03', name: 'MMR Re-Ranker (λ=0.65)', detail: 'Boosts page diversity (100% page coverage)' },
      { step: '04', name: 'Instructor Extractor', detail: 'Pydantic v2 schema + chunk_id grounding check' },
    ],
    codeLanguage: 'python',
    codeSnippet: `pipeline = [
    {"$vectorSearch": {
        "index": "vector_index",
        "path": "embedding",
        "queryVector": query_vec,
        "filter": {"organizationId": org_id, "docType": doc_type},
        "limit": top_k * 3,
    }},
]
reranked = maximal_marginal_relevance(query_vec, hits, lambda_mult=0.65, k=3)`,
  },
  {
    id: 'langgraph-guardrail',
    label: 'LangGraph StateGraph',
    eyebrow: '6-NODE GUARDRAIL & HITL WORKFLOW',
    summary:
      'How AegisGraph and FlowPilot enforce deterministic security, cosine refusal gates, and policy rules in LangGraph outside the LLM.',
    nodes: [
      { step: '01', name: 'input_guard & router', detail: 'Blocks jailbreaks & out-of-scope queries early' },
      { step: '02', name: 'FAISS / Policy Check', detail: 'IDSelectorBatch vector lookup & RBAC allowlists' },
      { step: '03', name: 'grader <-> rewriter', detail: '0.18 cosine gate with bounded 1-step retry' },
      { step: '04', name: 'Pydantic validator', detail: 'Verifies schema types & chunk_id provenance' },
    ],
    codeLanguage: 'python',
    codeSnippet: `graph = StateGraph(AgentState)
graph.add_node("input_guard", input_guard_node)
graph.add_node("retriever", faiss_retriever_node)
graph.add_node("grader", cosine_grader_node)
graph.add_node("rewriter", bounded_rewrite_node)
graph.add_node("synthesizer", xml_sandbox_synth_node)
graph.add_conditional_edges("grader", route_after_grade, {
    "synthesize": "synthesizer", "rewrite": "rewriter", "refuse": "refuse"
})`,
  },
  {
    id: 'ml-pipeline',
    label: 'RetainIQ & FraudLens ML',
    eyebrow: 'LEAKAGE-FREE & TEMPORAL ML HYGIENE',
    summary:
      'How RetainIQ and FraudLens split data first, calibrate probabilities inside CV folds, and tune operating cutoffs to financial unit economics.',
    nodes: [
      { step: '01', name: 'Split / Temporal Gate', detail: 'Stratified 80/20 or chronological 70/15/15 split' },
      { step: '02', name: 'In-Fold ColumnTransformer', detail: 'Imputation & scaling strictly on training folds' },
      { step: '03', name: 'Platt / Sigmoid Calibration', detail: 'Reliable Brier scores across HGB, RF & LR' },
      { step: '04', name: 'Cost-Threshold Sweep', detail: 'OOF cutoff optimization for net financial savings' },
    ],
    codeLanguage: 'python',
    codeSnippet: `X_tr, X_te, y_tr, y_te = train_test_split(X, y, stratify=y, test_size=0.20, random_state=42)
base_pipe = Pipeline([
    ("prep", ColumnTransformer([("num", num_pipe, num_cols), ("cat", cat_pipe, cat_cols)])),
    ("clf", HistGradientBoostingClassifier(random_state=42)),
])
calibrated = CalibratedClassifierCV(base_pipe, method="sigmoid", cv=5).fit(X_tr, y_tr)`,
  },
]

export const FRESHER_PROOF_CARDS = [
  {
    id: 'proof-edu',
    eyebrow: 'ACADEMIC DEGREE',
    title: "B.Tech CSE '25",
    quote: `${EXPERIENCE_TIMELINE[1].organization}, ${EXPERIENCE_TIMELINE[1].location} (${EXPERIENCE_TIMELINE[1].period}).`,
    metric: EXPERIENCE_TIMELINE[1].highlight,
  },
  {
    id: 'proof-cert',
    eyebrow: 'FULL-STACK TRAINING',
    title: 'UI Full-Stack',
    quote: `${EXPERIENCE_TIMELINE[0].organization} (${EXPERIENCE_TIMELINE[0].period}) covering React, JS, and REST integration.`,
    metric: 'Certified',
  },
  {
    id: 'proof-shipped',
    eyebrow: '6 ENGINEERED SYSTEMS',
    title: '6 AI Platforms',
    quote:
      'DocuMind, RetainIQ, FlowPilot, ResearchOS, FraudLens, and AegisGraph built with React 19, FastAPI, MongoDB Atlas, and Cloudflare R2.',
    metric: 'Full-Stack Suite',
  },
  {
    id: 'proof-documind',
    eyebrow: 'ENTERPRISE RAG EVAL',
    title: 'DocuMind Eval',
    quote:
      'Achieved 0.9667 Recall@3, 0.9167 MRR, and 1.0000 page coverage across 20 golden Q&A pairs via tenant-filtered Atlas Vector Search and MMR.',
    metric: '96.67% Recall@3',
  },
  {
    id: 'proof-security',
    eyebrow: 'AGENTIC GUARDRAILS',
    title: 'LangGraph & Evals',
    quote:
      'Passed 15/15 FlowPilot governance tests, 10 AegisGraph adversarial guardrail cases, and 1.0000 ResearchOS Claim Faithfulness.',
    metric: '100% Verified',
  },
  {
    id: 'proof-ml-impact',
    eyebrow: 'LEAKAGE-FREE ML',
    title: 'RetainIQ & Fraud',
    quote:
      'Calibrated HistGradientBoosting (+₹2,17,350 retention savings) and chronological-split FraudLens cutting holdout loss by 42.3%.',
    metric: '42.3% Loss Saved',
  },
]

export const TIMELINE_FAQ_ACCORDIONS = [
  ...EXPERIENCE_TIMELINE.map((item) => ({
    id: item.id,
    tag: `${item.type} · ${item.period}`,
    question: item.title,
    answer: `${item.summary} (${item.organization}, ${item.location} — ${item.highlight})`,
    skills: item.skills,
  })),
  ...EARLY_EDUCATION.map((edu) => ({
    id: edu.id,
    tag: `Education · ${edu.period}`,
    question: edu.title,
    answer: `${edu.organization}, ${edu.location} — ${edu.score}.`,
    skills: [],
  })),
  {
    id: 'faq-guardrails',
    tag: 'Technical Q&A · RAG',
    question: 'How do I prevent hallucinations and malformed JSON in RAG pipelines?',
    answer:
      'In DocuMind and AegisGraph, I combine metadata-filtered retrieval + MMR re-ranking with XML evidence sandboxing, a minimum similarity refusal gate (0.18–0.20), and Instructor / Pydantic v2 schema + chunk_id provenance validation.',
    skills: ['LangGraph', 'FAISS', 'Atlas Vector', 'Pydantic v2'],
  },
  {
    id: 'faq-leakage',
    tag: 'Technical Q&A · ML Hygiene',
    question: 'How do I prevent data leakage in Scikit-learn tabular workflows?',
    answer:
      'Across RetainIQ and FraudLens, holdout splits (stratified or strict chronological) run before any preprocessing, imputers/scalers fit exclusively inside cross-validation folds, and risk cutoffs are tuned via out-of-fold probabilities.',
    skills: ['Scikit-learn', 'CalibratedClassifierCV', 'Temporal Splits'],
  },
  {
    id: 'faq-availability',
    tag: 'Hiring · Fresher Readiness',
    question: 'What roles am I targeting as a 2025 Computer Science graduate?',
    answer:
      'Entry-level / Fresher Gen AI Engineer, Applied ML Developer, and Full-Stack Software Engineer roles (Python, FastAPI, React, MongoDB). Based in Andhra Pradesh, India and open to relocation or remote teams.',
    skills: ['Entry-Level Gen AI', 'Full-Stack', 'Immediate Joiner'],
  },
]
