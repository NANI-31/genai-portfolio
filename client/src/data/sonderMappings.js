import { EARLY_EDUCATION, EXPERIENCE_TIMELINE } from '@/data/experience'
import { PROJECTS } from '@/data/projects'
import { ENGINEERING_PILLARS, SKILL_DOMAINS } from '@/data/skills'

export const HERO_FLOATING_MODULES = [
  {
    id: 'langgraph',
    label: '01 / ORCHESTRATION',
    title: 'LangGraph Agents',
    meta: 'Cyclic Guardrails & SQL',
    startPercent: 20,
    endPercent: -20,
  },
  {
    id: 'faiss-rag',
    label: '02 / RETRIEVAL',
    title: 'Atlas, Chroma & FAISS',
    meta: 'MMR + Grounded Citations',
    startPercent: 12,
    endPercent: -12,
  },
  {
    id: 'scikit',
    label: '03 / MODELING',
    title: 'Scikit-Learn Suites',
    meta: 'Cost-Sensitive & Leakage-Free',
    startPercent: 24,
    endPercent: -24,
  },
  {
    id: 'mern-fastapi',
    label: '04 / FULL-STACK',
    title: 'React, MERN & FastAPI',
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
    tags: ['Atlas Vector & FAISS', 'ChromaDB MMR', 'Page Citations'],
  },
  {
    id: 'stateful-agents',
    label: 'Stateful Agents',
    eyebrow: '02 / MULTI-AGENT FLOW',
    statement: ENGINEERING_PILLARS[1].description,
    tags: ['LangGraph', 'Cyclic Retries', 'PII & SQL Guards'],
  },
  {
    id: 'schema-guardrails',
    label: 'Schema Guardrails',
    eyebrow: '03 / VALIDATED OUTPUTS',
    statement:
      'Every LLM extraction passes through strict Instructor + Pydantic v2 / PydanticOutputParser contracts, injection blocking, and deterministic refusal gates.',
    tags: ['Pydantic v2', 'XML Sandboxing', 'Safe Refusal'],
  },
  {
    id: 'leakage-free-ml',
    label: 'Leakage-Free ML',
    eyebrow: '04 / RIGOROUS EVALUATION',
    statement:
      'Leakage-safe 5-fold GridSearchCV Scikit-learn pipelines and asymmetric cost-sensitive threshold tuning translate recall gains into measurable business profit.',
    tags: ['RandomForest', '5-Fold GridSearchCV', 'Cost Thresholds'],
  },
  {
    id: 'fullstack-craft',
    label: 'Full-Stack Craft',
    eyebrow: '05 / END-TO-END SYSTEMS',
    statement: ENGINEERING_PILLARS[2].description,
    tags: ['React 19', 'FastAPI & Express', 'MongoDB & TiDB'],
  },
]

export const FLAGSHIP_STACK_CARDS = [
  {
    ...PROJECTS[0],
    eyebrowLeft: '01 / ENTERPRISE DOCUMENT AI',
    eyebrowRight: '2026 · ATLAS VECTOR RAG + PYDANTIC',
    accentBg: '#355342',
    inkColor: '#f1f2f4',
    badgeBg: 'rgba(241, 242, 244, 0.14)',
    pullQuote:
      '0.9667 Recall@3, 0.9000 MRR, and 100% page coverage across 20 Q&A pairs via MMR (λ=0.65), < 0.20 refusal, and PyJWT RBAC isolation.',
  },
  {
    ...PROJECTS[1],
    eyebrowLeft: '02 / GOVERNED TRIAGE AGENT',
    eyebrowRight: '2026 · LANGGRAPH + MERN + CHROMADB',
    accentBg: '#4b5563',
    inkColor: '#f8f9fa',
    badgeBg: 'rgba(248, 249, 250, 0.16)',
    pullQuote:
      'Cyclic LangGraph workflow combining reversible PII masking, injection blocking, ChromaDB Policy RAG with MMR, and a MERN + JWT Reviewer Inbox.',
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
      'How DocuMind isolates multi-tenant enterprise documents in MongoDB Atlas Vector Search, re-ranks diverse pages via MMR, and sandboxes untrusted text inside <document_evidence>.',
    nodes: [
      { step: '01', name: 'PyJWT Tenant Resolver', detail: 'Enforces organizationId RBAC & token rotation' },
      { step: '02', name: 'R2 & ML Ingestion', detail: 'SHA-256 dedup & LogisticRegression classifier' },
      { step: '03', name: 'MMR Search (λ=0.65)', detail: '0.9667 Recall@3 & < 0.20 cosine refusal gate' },
      { step: '04', name: 'Instructor + Pydantic', detail: 'SSE [Page N] citations & /compare version diffs' },
    ],
    codeLanguage: 'python',
    codeSnippet: `pipeline = [
    {"$vectorSearch": {
        "index": "vector_index",
        "path": "embedding",
        "queryVector": query_vec,
        "filter": {"organizationId": org_id},
        "limit": top_k * 3,
    }},
]
reranked = maximal_marginal_relevance(query_vec, hits, lambda_mult=0.65, k=3)`,
  },
  {
    id: 'triage-sql-agents',
    label: 'TriageFlow & SQLPilot',
    eyebrow: 'CYCLIC LANGGRAPH GUARDRAIL AGENTS',
    summary:
      'How TriageFlow and SQLPilot use cyclic LangGraph retries, reversible PII masking, injection guardrails, and ChromaDB/FAISS retrieval.',
    nodes: [
      { step: '01', name: 'PII Mask & Guard', detail: 'Reversible PII masking & prompt-injection block' },
      { step: '02', name: 'ChromaDB / FAISS RAG', detail: 'Policy MMR drafts or PII-free 20-table metadata' },
      { step: '03', name: 'Cyclic Retry Agent', detail: 'LCEL / SQL agent with 1-retry Pydantic verification' },
      { step: '04', name: 'HITL / Read-Only Gate', detail: 'MERN Inbox (<0.75 / >₹5k) or read-only SQLite' },
    ],
    codeLanguage: 'python',
    codeSnippet: `graph = StateGraph(TriageSqlState)
graph.add_node("pii_guard", mask_and_block_injection)
graph.add_node("retrieve_context", mmr_policy_or_schema_rag)
graph.add_node("agent_step", generate_with_pydantic)
graph.add_conditional_edges("verify", route_retry_or_escalate, {
    "retry": "agent_step", "escalate": "reviewer_inbox", "done": END
})`,
  },
  {
    id: 'creditguard-ml',
    label: 'CreditGuard ML',
    eyebrow: 'COST-SENSITIVE 150K BORROWER PIPELINE',
    summary:
      'How CreditGuard trains a leakage-safe RandomForest using 5-fold GridSearchCV on 150k borrowers and optimizes decision cutoffs to asymmetric default costs.',
    nodes: [
      { step: '01', name: 'Leakage-Safe Split', detail: '150k borrower records split before scaling/tuning' },
      { step: '02', name: '5-Fold GridSearchCV', detail: 'RandomForest Recall lifted 16.56% -> 50.87%' },
      { step: '03', name: 'Asymmetric Cost Sweep', detail: 'Cutoff tuned to ₹26.75Cr holdout profit (+₹1.78Cr)' },
      { step: '04', name: 'Joblib + TiDB Serving', detail: 'FastAPI on Render + React dashboard on Vercel' },
    ],
    codeLanguage: 'python',
    codeSnippet: `pipe = Pipeline([
    ("prep", ColumnTransformer([("num", SimpleImputer(strategy="median"), num_cols)])),
    ("clf", RandomForestClassifier(class_weight="balanced", random_state=42)),
])
search = GridSearchCV(pipe, param_grid, cv=5, scoring="recall").fit(X_train, y_train)`,
  },
]

export const FRESHER_PROOF_CARDS = [
  {
    id: 'proof-edu',
    eyebrow: 'ACADEMIC DEGREE',
    title: "B.Tech CSE '25",
    quote: `${EXPERIENCE_TIMELINE[2].organization}, ${EXPERIENCE_TIMELINE[2].location} (${EXPERIENCE_TIMELINE[2].period}).`,
    metric: EXPERIENCE_TIMELINE[2].highlight,
  },
  {
    id: 'proof-cert',
    eyebrow: 'TRAINING & CERTS',
    title: 'AI/ML & MERN',
    quote:
      'IIT Patna (Masai School) AI & ML Program (2026) and Naresh Technologies UI Full Stack Web Development Certification (2025).',
    metric: '2 Certifications',
  },
  {
    id: 'proof-documind',
    eyebrow: 'ENTERPRISE VECTOR RAG',
    title: 'DocuMind Live',
    quote:
      'Multi-tenant Atlas Vector Search + Cloudflare R2 ingestion scoring 0.9667 Recall@3, 0.9000 MRR, and 100% page coverage.',
    metric: '96.67% Recall@3',
  },
  {
    id: 'proof-triageflow',
    eyebrow: 'GOVERNED AGENTIC HUB',
    title: 'TriageFlow Live',
    quote:
      'Cyclic LangGraph PII masking & injection blocking, ChromaDB Policy RAG, and MERN Reviewer Inbox isolating >₹5,000 refunds.',
    metric: 'MERN + LangGraph',
  },
  {
    id: 'proof-sqlpilot',
    eyebrow: 'TEXT-TO-SQL COPILOT',
    title: 'SQLPilot Live',
    quote:
      'PII-safe FAISS retrieval over 20 SQLite tables, cyclic LangGraph read-only SQL agent, and Pandas IQR outlier BI dashboard.',
    metric: '20 Tables · FAISS',
  },
  {
    id: 'proof-creditguard',
    eyebrow: 'COST-SENSITIVE ML',
    title: 'CreditGuard Live',
    quote:
      'Leakage-safe 5-fold RandomForest on 150k borrowers lifting Recall from 16.56% to 50.87% for ₹26.75Cr holdout profit (+₹1.78Cr).',
    metric: '+₹1.78Cr Profit',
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
    tag: 'Technical Q&A · RAG & Agents',
    question: 'How do I enforce guardrails across RAG and Text-to-SQL workflows?',
    answer:
      'In DocuMind, TriageFlow, and SQLPilot, I combine <document_evidence> XML sandboxing, reversible PII masking, < 0.20 cosine refusal thresholds, ChromaDB/FAISS metadata filters excluding PII rows, and strict read-only database access.',
    skills: ['LangGraph', 'Atlas Vector', 'ChromaDB', 'FAISS'],
  },
  {
    id: 'faq-leakage',
    tag: 'Technical Q&A · Cost-Sensitive ML',
    question: 'How did I optimize CreditGuard beyond raw accuracy?',
    answer:
      'I trained a leakage-safe RandomForest pipeline using 5-fold GridSearchCV on 150k borrowers (lifting default Recall from 16.56% to 50.87%) and tuned the decision cutoff against asymmetric underwriting costs to capture ₹26.75Cr holdout profit (+₹1.78Cr).',
    skills: ['Scikit-learn', '5-Fold GridSearchCV', 'Joblib', 'TiDB MySQL'],
  },
  {
    id: 'faq-availability',
    tag: 'Hiring · Fresher Readiness',
    question: 'What roles am I targeting as a 2025 Computer Science graduate?',
    answer:
      'Entry-level / Fresher Gen AI Engineer, Applied ML Developer, and Full-Stack Software Engineer roles (Python, FastAPI, React, MongoDB/MySQL). Based in Andhra Pradesh, India and open to relocation or remote teams.',
    skills: ['Entry-Level Gen AI', 'Full-Stack', 'Immediate Joiner'],
  },
]
