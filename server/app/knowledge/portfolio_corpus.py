from dataclasses import dataclass
from pathlib import Path
from pypdf import PdfReader

from app.core.config import PORTFOLIO_ROOT


@dataclass(frozen=True)
class KnowledgeChunk:
    chunk_id: str
    slug: str
    title: str
    section: str
    keywords: tuple[str, ...]
    text: str


CORE_KNOWLEDGE_CHUNKS: list[KnowledgeChunk] = [
    KnowledgeChunk(
        chunk_id="profile-overview",
        slug="",
        title="Ch. Siva Nageswara Rao — Candidate Profile",
        section="About",
        keywords=("siva", "nageswara", "fresher", "graduate", "profile", "role", "location", "vijayawada", "india", "hire", "overview"),
        text=(
            "Ch. Siva Nageswara Rao is a 2025 B.Tech Computer Science & Engineering graduate (CGPA 7.4/10) "
            "from Andhra Loyola Institute of Engineering and Technology, Vijayawada, India. "
            "He builds production-oriented Generative AI systems (LangGraph, FAISS, MongoDB Atlas Vector Search, Instructor + Pydantic v2), "
            "leakage-free Scikit-learn ML pipelines, and full-stack React 19 + FastAPI + MongoDB + Cloudflare R2 applications. "
            "He is actively targeting entry-level / fresher Gen AI Engineer, Applied ML Developer, and Full-Stack SWE roles."
        ),
    ),
    KnowledgeChunk(
        chunk_id="profile-contact-education",
        slug="",
        title="Education, Certification & Direct Contact",
        section="Experience",
        keywords=("contact", "email", "phone", "resume", "linkedin", "github", "education", "college", "btech", "cgpa", "naresh", "certification", "ssc", "intermediate"),
        text=(
            "Education & Training: B.Tech CSE (Nov 2021 – Apr 2025, Andhra Loyola Institute of Engineering and Technology, CGPA 7.4/10); "
            "UI Full Stack Web Development Certification at Naresh Technologies (Apr 2025 – Aug 2025); "
            "Intermediate MPC at Bhashyam Junior College (GPA 9.58/10); SSC at Viswa Jyothi High School (GPA 9.0/10). "
            "Contact: chundu.siva2k03@gmail.com | Phone: +91 9701330350 | GitHub: https://github.com/siva2k03 | "
            "LinkedIn: https://www.linkedin.com/in/siva-nageswara-rao-chundu/."
        ),
    ),
    KnowledgeChunk(
        chunk_id="tech-stack-summary",
        slug="",
        title="Technical Stack & Capabilities",
        section="Tech Stack",
        keywords=("skills", "tech", "stack", "python", "react", "fastapi", "langgraph", "langchain", "pydantic", "mongodb", "aws", "redux", "tailwind"),
        text=(
            "Core technical domains: (1) Gen AI & Agents: LangGraph, LangChain, FAISS, MongoDB Atlas Vector Search, RAG Pipelines, Instructor + Pydantic v2, OpenAI/OpenRouter, FastAPI. "
            "(2) ML & Data: Python, Scikit-learn, HistGradientBoosting, LogisticRegression, Ridge & Lasso, Decision Trees, Random Forest, IsolationForest, K-Means, Pandas, NumPy, Matplotlib. "
            "(3) Frontend & Motion: React 19, Redux Toolkit, Axios SSE streaming, Tailwind CSS v4, GSAP, Lenis, Three.js / React Three Fiber. "
            "(4) Backend & Cloud: FastAPI, Node.js & Express.js, MongoDB Atlas, MySQL, PyJWT + bcrypt, Google OAuth, Cloudflare R2 (boto3), AWS, Git."
        ),
    ),
    KnowledgeChunk(
        chunk_id="proj-documind-overview",
        slug="documind",
        title="DocuMind — Multi-Tenant Enterprise Document Intelligence",
        section="Projects",
        keywords=("documind", "document", "enterprise", "contract", "invoice", "r2", "cloudflare", "vector search", "mmr", "instructor", "recall", "clause"),
        text=(
            "DocuMind (`1.documind`) is a multi-tenant enterprise document intelligence SaaS built with React 19, FastAPI, MongoDB Atlas Vector Search, "
            "Cloudflare R2 (`boto3` 300s presigned downloads), LangChain `RecursiveCharacterTextSplitter`, Instructor + Pydantic v2, and Scikit-learn TF-IDF + LogisticRegression document classification. "
            "It enforces PyJWT access/refresh token rotation (SHA-256 reuse detection), `admin`/`reviewer`/`member` RBAC, and strict `organizationId` tenant isolation on every API & `$vectorSearch` query. "
            "Repo: https://github.com/NANI-31/documind | Live: https://documind-three-jet.vercel.app."
        ),
    ),
    KnowledgeChunk(
        chunk_id="proj-documind-eval",
        slug="documind",
        title="DocuMind — Multi-Tenant Enterprise Document Intelligence",
        section="Projects",
        keywords=("documind", "evaluation", "metrics", "recall", "precision", "mrr", "ndcg", "coverage", "guardrail", "xml", "compare"),
        text=(
            "DocuMind benchmarked retrieval across 20 golden enterprise Q&A pairs (`k=3`, 384-dim embeddings): "
            "Baseline unfiltered search scored 0.9000 Recall@3 and 0.3333 Precision@3; adding Tenant + DocType metadata pre-filtering jumped Recall@3 to 0.9667, Precision@3 to 0.6500, MRR to 0.9167, and nDCG@3 to 0.9248; "
            "adding MMR (`lambda_mult=0.65`) achieved **1.0000 page coverage** while enforcing `<document_evidence>` XML sandboxing, `< 0.20` refusal threshold, `/compare` clause diffing, and human Approve/Edit/Reject `auditLogs`."
        ),
    ),
    KnowledgeChunk(
        chunk_id="proj-retainiq-overview",
        slug="retainiq",
        title="RetainIQ — Explainable Customer Churn & Retention Intelligence",
        section="Projects",
        keywords=("retainiq", "churn", "telco", "histgradientboosting", "calibrated", "brier", "roc", "pr-auc", "threshold", "what-if", "psi", "drift"),
        text=(
            "RetainIQ (`2.retainiq`) is a multi-tenant Customer Churn Prediction and Retention platform built ML-first with Scikit-learn, HistGradientBoostingClassifier, CalibratedClassifierCV (sigmoid), FastAPI, React 19, MongoDB Atlas, and Cloudflare R2. "
            "Across 7,043 IBM Telco records (1,409 holdout customers), `hist_gradient_boosting` achieved **0.8456 Test ROC-AUC**, **0.6624 Test PR-AUC**, and **0.1351 Brier Score**. "
            "Sweeping out-of-fold probabilities against business unit economics (`fn_cost=₹5,000`, `fp_cost=₹350`, `intervention=₹400`) shifted the cutoff from `0.50` to `0.35`, lifting churn recall from **52.94% to 72.46%** (`271/374` caught) and yielding **+₹2,17,350** projected net retention savings. "
            "Repo: https://github.com/NANI-31/retainiq | Live: https://retainiq-neon.vercel.app."
        ),
    ),
    KnowledgeChunk(
        chunk_id="proj-retainiq-leakage",
        slug="retainiq",
        title="RetainIQ — Explainable Customer Churn & Retention Intelligence",
        section="Projects",
        keywords=("retainiq", "leakage", "split", "columntransformer", "totalcharges", "imputer", "stratified", "perturbation", "batch", "csv"),
        text=(
            "RetainIQ prevents data leakage via a strict split-first protocol (`train_test_split(..., stratify=y, test_size=0.20)` before any preprocessing). "
            "The 11 `tenure==0` whitespace `TotalCharges` rows are coerced to NaN and imputed via `SimpleImputer(strategy='median')` strictly inside 5-fold `StratifiedKFold` `ColumnTransformer` pipelines. "
            "Top churn drivers by permutation PR-AUC drop: `tenure` (0.1213), `Contract` (0.0549), `is_month_to_month_fiber` (0.0209), `TechSupport` (0.0160). Includes What-If counterfactual simulation, 250-row BackgroundTasks CSV scoring, and PSI/KS drift checks."
        ),
    ),
    KnowledgeChunk(
        chunk_id="proj-flowpilot-overview",
        slug="flowpilot",
        title="FlowPilot — Governed AI Business Workflow Automation",
        section="Projects",
        keywords=("flowpilot", "workflow", "automation", "langgraph", "hitl", "approval", "policy", "idempotency", "budget", "rbac", "instructor"),
        text=(
            "FlowPilot (`3.flowpilot`) is a multi-tenant Agentic AI workflow automation platform built with LangGraph (`StateGraph(FlowState)`), Instructor + Pydantic v2, FastAPI, MongoDB Atlas, and React 19 + SSE trace streaming. "
            "Its core thesis is that the LLM only proposes a typed `WorkflowPlan` and never holds unchecked execution authority: deterministic Python guards enforce `allowedTools`, `toolRegistry.isEnabled`, RBAC roles, `max_steps`/`max_tool_calls`/`max_tokens` caps, SHA-256 `idempotencyKeys`, and MongoDB-checkpointed Human-in-the-Loop (HITL) pause/resume (`awaiting_approval`). "
            "Repo: https://github.com/NANI-31/flowpilot | Live: https://flowpilot-nu-six.vercel.app."
        ),
    ),
    KnowledgeChunk(
        chunk_id="proj-flowpilot-eval",
        slug="flowpilot",
        title="FlowPilot — Governed AI Business Workflow Automation",
        section="Projects",
        keywords=("flowpilot", "evaluation", "scenarios", "benchmark", "latency", "tokens", "injection", "replay"),
        text=(
            "FlowPilot includes an automated agentic governance evaluation suite (`server/evaluation/scenarios.jsonl`) testing happy paths, HITL approve/resume, HITL reject, RBAC policy blocks, budget halts, prompt injection redaction (`input.injection_sanitized`), and idempotent replay. "
            "Results: **15/15 scenarios passed offline (`1.0000` pass rate, `9.27 ms` avg latency)** across status accuracy, tool sequence, policy block, and duplicate prevention; **5/5 live Instructor LLM runs passed (`1.0000` pass rate, `712.2` avg tokens)**."
        ),
    ),
    KnowledgeChunk(
        chunk_id="proj-researchos-overview",
        slug="researchos",
        title="ResearchOS — AI Research & Evidence Intelligence Platform",
        section="Projects",
        keywords=("researchos", "research", "arxiv", "crossref", "openalex", "ssrf", "contradiction", "citation", "verifier", "mmr"),
        text=(
            "ResearchOS (`4.researchos`) is a multi-tenant AI research & evidence intelligence platform built with FastAPI, 6-stage LangGraph synthesis (`decompose -> retrieve -> extract -> compare -> synthesize -> verify`), MongoDB Atlas Vector Search, HF `BAAI/bge-small-en-v1.5` embeddings, Cloudflare R2, and React 19 SSE streaming. "
            "It imports sources from PDFs, arXiv, Crossref, OpenAlex, and SSRF-hardened web fetchers (blocking localhost/private/link-local IPs across DNS resolution and manual redirects), applies cross-source MMR (`max_per_source=3`), detects `conclusion_conflict` & `numeric_mismatch` across papers, and enforces a deterministic `verifier.py` quote check (`>= 0.75` token overlap). "
            "Repo: https://github.com/NANI-31/researchos | Live: https://researchos-gules.vercel.app."
        ),
    ),
    KnowledgeChunk(
        chunk_id="proj-researchos-eval",
        slug="researchos",
        title="ResearchOS — AI Research & Evidence Intelligence Platform",
        section="Projects",
        keywords=("researchos", "evaluation", "faithfulness", "contradiction", "recall", "hallucination", "stale"),
        text=(
            "ResearchOS evaluation (`server/evaluation/run_eval.py`) across 5 multi-source scenarios (`eval_mmr_diversity`, `eval_citation_guard`, `eval_judge_conflict`, `eval_stale_warning`, `eval_hallucination_drop`) scored: "
            "**5/5 overall pass rate (`1.0000`)**, **1.0000 avg Retrieval Recall@K**, **2.00 avg unique sources/query**, **1.0000 Claim Faithfulness**, **1.0000 Contradiction Detection F1**, **0.9000 Citation Precision** (1.0 on normal runs; pruned injected fake claim in `eval_hallucination_drop`), at `10.2 ms` offline avg latency."
        ),
    ),
    KnowledgeChunk(
        chunk_id="proj-fraudlens-overview",
        slug="fraudlens",
        title="FraudLens — Intelligent Transaction Risk Detection",
        section="Projects",
        keywords=("fraudlens", "fraud", "risk", "transaction", "isolationforest", "k-means", "temporal", "chronological", "velocity", "approve", "review", "block"),
        text=(
            "FraudLens (`5.fraudlens`) is a multi-tenant fintech transaction risk detection platform fusing Platt-calibrated Scikit-learn classifiers (`LogisticRegression`, `RandomForestClassifier`), `IsolationForest` outlier detection (`0.85 * prob + 0.15 * anomaly`), and exploratory `KMeans` (`5` behavioral clusters) with FastAPI, MongoDB Atlas, Cloudflare R2, and React 19. "
            "Trained on 12,000 chronological transactions (`1.76%` fraud prevalence) using strict **70/15/15 temporal splits** and causal past-only (`occurredAt < t_now`) 1h/24h velocity burst features. "
            "Repo: https://github.com/NANI-31/fraudlens | Live: https://fraudlens-five-zeta.vercel.app."
        ),
    ),
    KnowledgeChunk(
        chunk_id="proj-fraudlens-eval",
        slug="fraudlens",
        title="FraudLens — Intelligent Transaction Risk Detection",
        section="Projects",
        keywords=("fraudlens", "metrics", "roc-auc", "brier", "savings", "threshold", "psi", "drift", "imbalance"),
        text=(
            "FraudLens calibrated benchmarks across 1,800 held-out future transactions: selected `logistic_regression` achieved **0.8561 Test ROC-AUC**, **0.3103 Recall@1%FPR**, and **0.0145 Brier Score** (`random_forest`: 0.2376 Test PR-AUC, 0.8495 ROC-AUC). "
            "Dual-threshold cost optimization (`review=0.15`, `block=0.30`) cut expected holdout fraud loss by **42.3%** from `₹7,042.85` to `₹4,059.92` (`₹2,982.93` net savings), while exploratory K-Means surfaced high-risk `Cross-Border / Geo-Mismatch` (`33.66%` fraud rate) vs `Standard Card Present` (`0.78%`)."
        ),
    ),
    KnowledgeChunk(
        chunk_id="proj-aegisgraph-overview",
        slug="aegisgraph-guardrail-rag",
        title="AegisGraph — Guardrailed FAISS RAG & LangGraph Workflow",
        section="Projects",
        keywords=("aegisgraph", "guardrail", "faiss", "indexflatip", "idselectorbatch", "langgraph", "stategraph", "cosine", "0.18", "injection", "xml", "mmr"),
        text=(
            "AegisGraph (`6.guardrail-rag`) is a stateful 6-node LangGraph RAG workbench (`input_guard -> router -> retriever <-> grader/rewriter -> synthesizer/refuse -> validator`) using RAM-hydrated **FAISS `IndexFlatIP`** backed by MongoDB Atlas chunks (**0 MB Render persistent disk required**). "
            "Supports `IDSelectorBatch` metadata filtering (`doc_type` / `doc_id`), `MMR (λ=0.72)` diversity re-ranking, and dual OpenRouter/OpenAI live or deterministic offline execution. "
            "Repo: https://github.com/NANI-31/guardrail-rag | Live: https://guardrail-rag.vercel.app."
        ),
    ),
    KnowledgeChunk(
        chunk_id="proj-aegisgraph-guardrails",
        slug="aegisgraph-guardrail-rag",
        title="AegisGraph — Guardrailed FAISS RAG & LangGraph Workflow",
        section="Projects",
        keywords=("aegisgraph", "guardrails", "pydantic", "refusal", "eval", "dataset", "jailbreak", "chunk_id"),
        text=(
            "AegisGraph enforces 4 deterministic guardrail layers verified across a 10-case golden & adversarial dataset (`6` grounded multi-doc Q&A + `4` jailbreak/out-of-scope refusals): "
            "(1) Direct prompt-injection scanner (`guardrails/injection.py`), (2) Indirect chunk sanitization (`[REDACTED_INJECTION_DIRECTIVE]`) + `<document_evidence>` XML isolation, "
            "(3) Cosine threshold refusal gate (`0.18`) with at most 1 bounded query rewrite, and (4) Pydantic v2 output & FAISS `chunk_id` provenance verifier (`guardrails/validator.py`)."
        ),
    ),
]


def load_portfolio_chunks() -> list[KnowledgeChunk]:
    chunks = list(CORE_KNOWLEDGE_CHUNKS)
    resume_pdf: Path = PORTFOLIO_ROOT / "client" / "public" / "Siva_Resume.pdf"

    if resume_pdf.exists():
        try:
            reader = PdfReader(str(resume_pdf))
            extracted_pages = []
            for idx, page in enumerate(reader.pages):
                txt = (page.extract_text() or "").strip()
                if txt:
                    extracted_pages.append(f"[Resume Page {idx + 1}] {txt}")
            if extracted_pages:
                merged = " ".join(extracted_pages)
                chunks.append(
                    KnowledgeChunk(
                        chunk_id="resume-pdf-extract",
                        slug="",
                        title="Siva_Resume.pdf — Full Resume Text",
                        section="Resume",
                        keywords=("resume", "pdf", "summary", "experience", "skills", "education", "projects"),
                        text=merged[:2400],
                    )
                )
        except Exception:
            pass

    return chunks
