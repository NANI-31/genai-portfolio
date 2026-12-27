export const STARTER_PROMPTS = [
  {
    id: 'documind-rag',
    label: 'DocuMind Vector RAG',
    prompt: 'How was DocuMind built and what retrieval metrics did it achieve?',
  },
  {
    id: 'triageflow-hub',
    label: 'TriageFlow Guardrails',
    prompt: 'How does TriageFlow use LangGraph PII masking, ChromaDB Policy RAG, and the MERN inbox?',
  },
  {
    id: 'sqlpilot-agent',
    label: 'SQLPilot Text-to-SQL',
    prompt: 'How does SQLPilot protect PII while generating read-only SQLite queries with FAISS and LangGraph?',
  },
  {
    id: 'creditguard-ml',
    label: 'CreditGuard Underwriting',
    prompt: 'How did CreditGuard lift default Recall to 50.87% and optimize ₹26.75Cr holdout profit?',
  },
]

export const OFFLINE_FAQ_RESPONSES = [
  {
    keywords: ['documind', 'document', 'r2', 'cloudflare', 'recall', 'mrr', 'compare', 'instructor', 'logisticregression'],
    reply:
      '**DocuMind** is a multi-tenant enterprise document intelligence SaaS built with **React, FastAPI, MongoDB Atlas Vector Search, Cloudflare R2, LangChain, Instructor, Pydantic, Scikit-learn (`LogisticRegression`), OpenAI Embeddings, and PyJWT**. It achieved **0.9667 Recall@3**, **0.9000 MRR**, and **100% page coverage** across 20 Q&A pairs via MMR (`λ=0.65`) and a `< 0.20` refusal gate.',
    citations: [
      { title: 'DocuMind — Multi-Tenant Enterprise Document Intelligence', slug: 'documind', section: 'Projects' },
    ],
  },
  {
    keywords: ['triageflow', 'triage', 'support', 'pii', 'chromadb', 'chroma', 'inbox', 'refund', 'fraud', 'mern', 'lcel'],
    reply:
      '**TriageFlow** is a Governed Customer Support Triage Hub using **React, ExpressJS, MongoDB, FastAPI, LangGraph, LangChain, ChromaDB, and OpenRouter**. It runs a cyclic LangGraph workflow for reversible PII masking, prompt-injection blocking, LCEL classification, 1-retry verification, ChromaDB Policy RAG (MMR), and a MERN + JWT Reviewer Inbox isolating fraud, `< 0.75` confidence, and `> ₹5,000` refunds.',
    citations: [
      { title: 'TriageFlow — Governed Customer Support Triage Hub', slug: 'triageflow', section: 'Projects' },
    ],
  },
  {
    keywords: ['sqlpilot', 'sql', 'sqlite', 'text-to-sql', 'iqr', 'outlier', 'faiss', 'bi'],
    reply:
      '**SQLPilot** is a Read-Only Multi-Agent Text-to-SQL Copilot built with **React, Tailwind CSS, FastAPI, LangGraph, LangChain, FAISS, SQLite, Pandas, and OpenRouter**. It runs metadata-filtered FAISS `similarity_search` over **20 SQLite tables** (excluding PII sample values), cyclic LangGraph SQL retries with Pydantic parsing, read-only SQLite execution, and Pandas IQR outlier detection.',
    citations: [
      { title: 'SQLPilot — Read-Only Multi-Agent Text-to-SQL Copilot', slug: 'sqlpilot', section: 'Projects' },
    ],
  },
  {
    keywords: ['creditguard', 'credit', 'default', 'underwriting', 'randomforest', 'gridsearch', 'tidb', 'mysql', 'profit', '150k', 'ml'],
    reply:
      '**CreditGuard** is a Cost-Sensitive Credit Default Underwriting platform trained with a leakage-safe **RandomForest** pipeline (`5-fold GridSearchCV` on **150k borrowers**), lifting Recall from **16.56% to 50.87%** and optimizing thresholds against asymmetric underwriting costs for **₹26.75Cr holdout profit (+₹1.78Cr)**. Deployed via Joblib + FastAPI (Render), MySQL (TiDB Cloud), and React (Vercel).',
    citations: [
      { title: 'CreditGuard — Cost-Sensitive Credit Default Underwriting', slug: 'creditguard', section: 'Projects' },
    ],
  },
  {
    keywords: ['contact', 'email', 'resume', 'linkedin', 'github', 'education', 'college', 'degree', 'fresher', 'cgpa', 'hire', 'role', 'naresh', 'iit', 'patna', 'masai'],
    reply:
      'Ch. Siva Nageswara Rao holds a **B.Tech CSE (CGPA 7.4/10, 2021–2025)** from Andhra Loyola Institute of Engineering and Technology, plus certifications from **Vishlesan i-Hub, IIT Patna (Masai School)** (AI & ML, 2026) and **Naresh Technologies** (UI Full Stack Web Development, 2025). Contact: **chundu.siva2k03@gmail.com**.',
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
      'The live `/api/chat` backend is offline right now, so here is a grounded overview of Siva’s 4 resume projects: **DocuMind** (Enterprise Atlas Vector RAG), **TriageFlow** (Cyclic LangGraph PII + MERN Triage Hub), **SQLPilot** (FAISS + LangGraph Read-Only Text-to-SQL), and **CreditGuard** (Leakage-Safe RandomForest Underwriting). Ask about any of them!',
    citations: [
      { title: 'DocuMind — Multi-Tenant Enterprise Document Intelligence', slug: 'documind', section: 'Projects' },
      { title: 'TriageFlow — Governed Customer Support Triage Hub', slug: 'triageflow', section: 'Projects' },
    ],
  }
}
