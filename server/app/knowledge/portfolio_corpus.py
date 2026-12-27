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
        keywords=("siva", "nageswara", "fresher", "graduate", "profile", "role", "vijayawada", "india", "hire", "overview"),
        text=(
            "Ch. Siva Nageswara Rao is a 2025 B.Tech Computer Science & Engineering graduate (CGPA 7.4/10) "
            "from Andhra Loyola Institute of Engineering and Technology, Vijayawada. "
            "He builds DocuMind, TriageFlow, SQLPilot, and CreditGuard across React, FastAPI, LangGraph, LangChain, "
            "MongoDB Atlas Vector Search, ChromaDB, FAISS, Pydantic v2, Scikit-learn, and MySQL (TiDB Cloud)."
        ),
    ),
    KnowledgeChunk(
        chunk_id="profile-contact-education",
        slug="",
        title="Education, Certifications & Direct Contact",
        section="Experience",
        keywords=("contact", "email", "phone", "resume", "linkedin", "github", "education", "college", "btech", "cgpa", "naresh", "iit", "patna", "masai", "certification"),
        text=(
            "Education & Certifications: B.Tech CSE (Nov 2021 – Apr 2025, Andhra Loyola Institute of Engineering and Technology, CGPA 7.4/10); "
            "Certificate Program in AI and ML — Vishlesan i-Hub, IIT Patna (Masai School, Jun 2026 – Dec 2026); "
            "UI Full Stack Web Development Certification — Naresh Technologies (Apr 2025 – Aug 2025); "
            "Intermediate MPC (GPA 9.58/10); SSC (GPA 9.0/10). "
            "Contact: chundu.siva2k03@gmail.com | +91 9701330350 | GitHub: https://github.com/nani-31 | "
            "LinkedIn: https://www.linkedin.com/in/siva-nageswara-rao-chundu/."
        ),
    ),
    KnowledgeChunk(
        chunk_id="tech-stack-summary",
        slug="",
        title="Technical Stack & Capabilities",
        section="Tech Stack",
        keywords=("skills", "tech", "stack", "python", "react", "fastapi", "langgraph", "langchain", "pydantic", "mongodb", "mysql", "tidb", "chromadb", "faiss"),
        text=(
            "Languages: JavaScript, Python, OOP. Data Analysis: Pandas, NumPy, Matplotlib, Spreadsheets. "
            "ML: Scikit-learn, Linear & Logistic Regression, Ridge, Lasso, Decision Trees, Random Forest, K-Means Clustering. "
            "Gen AI & Agentic Systems: OpenRouter/OpenAI APIs, Prompt Engineering, Pydantic v2, RAG, LangChain, LangGraph, FAISS, ChromaDB, Atlas Vector Search. "
            "Web & DB: HTML, CSS, React.js, Redux, Tailwind CSS, Node.js, Express.js, FastAPI, MongoDB, MySQL, REST APIs, JWT."
        ),
    ),
    KnowledgeChunk(
        chunk_id="proj-documind-overview",
        slug="documind",
        title="DocuMind — Multi-Tenant Enterprise Document Intelligence",
        section="Projects",
        keywords=("documind", "document", "r2", "cloudflare", "vector search", "mmr", "recall", "mrr", "pyjwt", "rbac", "compare", "instructor", "logisticregression"),
        text=(
            "DocuMind (`https://github.com/NANI-31/documind` | Live: `https://documind-three-jet.vercel.app`) is built with React, FastAPI, "
            "MongoDB Atlas Vector Search, Cloudflare R2, LangChain, Instructor, Pydantic, Scikit-learn, OpenAI Embeddings, and PyJWT. "
            "It enforces PyJWT organizationId & RBAC isolation (admin/reviewer/member), token rotation, and audit logs, while automating async R2 PDF/DOCX "
            "ingestion with SHA-256 deduplication, LogisticRegression doc classification, and 384-dim Atlas Vector Search."
        ),
    ),
    KnowledgeChunk(
        chunk_id="proj-documind-eval",
        slug="documind",
        title="DocuMind — Multi-Tenant Enterprise Document Intelligence",
        section="Projects",
        keywords=("documind", "evaluation", "metrics", "recall", "mrr", "coverage", "guardrail", "sandboxing", "citations", "sse", "clauses", "ragas"),
        text=(
            "DocuMind scored **0.9667 Recall@3**, **0.9000 MRR**, and **100% page coverage** (across 20 Q&A pairs) using MMR (`λ=0.65`) and a `< 0.20` similarity refusal gate, "
            "and achieved **0.9069 RAGAS faithfulness**, **0.8537 answer relevancy**, **0.8421 context precision**, **1.0 context recall**, and **1.0 page-citation grounding** across all 20 Q&A items. "
            "It delivers async SSE Q&A with clickable `[Page N]` jump citations, `<document_evidence>` sandboxing, Instructor + Pydantic structured clauses, and `/compare` diffs."
        ),
    ),
    KnowledgeChunk(
        chunk_id="proj-triageflow-overview",
        slug="triageflow",
        title="TriageFlow — Governed Customer Support Triage Hub",
        section="Projects",
        keywords=("triageflow", "triage", "customer support", "pii", "masking", "injection", "lcel", "chromadb", "chroma", "mern", "inbox", "fraud", "refund"),
        text=(
            "TriageFlow (`https://github.com/NANI-31/triageflow-mern-langgraph` | Live: `https://triageflow-mern-langgraph.vercel.app/`) is a Governed Customer Support Triage Hub "
            "built with React, ExpressJS, MongoDB, FastAPI, LangGraph, LangChain, ChromaDB, and OpenRouter. "
            "It runs a cyclic LangGraph workflow for reversible PII masking, prompt-injection blocking, LCEL classification, and 1-retry verification."
        ),
    ),
    KnowledgeChunk(
        chunk_id="proj-triageflow-rag",
        slug="triageflow",
        title="TriageFlow — Governed Customer Support Triage Hub",
        section="Projects",
        keywords=("triageflow", "reviewer", "jwt", "fallback", "confidence", "0.75", "5000", "policy", "mmr", "sla"),
        text=(
            "TriageFlow includes a MERN + JWT Reviewer Inbox (with MongoDB/in-memory fallback) isolating fraud flags, `< 0.75` confidence predictions, and `> ₹5,000` refund requests, "
            "paired with a ChromaDB Policy RAG system using MMR retrieval to ground support drafts and prevent unsupported refund or SLA promises."
        ),
    ),
    KnowledgeChunk(
        chunk_id="proj-sqlpilot-overview",
        slug="sqlpilot",
        title="SQLPilot — Read-Only Multi-Agent Text-to-SQL Copilot",
        section="Projects",
        keywords=("sqlpilot", "sql", "sqlite", "text-to-sql", "faiss", "similarity_search", "pii", "langgraph", "iqr", "outlier", "pandas", "bi"),
        text=(
            "SQLPilot (`https://github.com/NANI-31/sqlpilot-text2sql-copilot` | Live: `https://sqlpilot-text2sql-copilot.vercel.app/`) is a Read-Only Multi-Agent Text-to-SQL Copilot "
            "built with React, Tailwind CSS, FastAPI, LangGraph, LangChain, FAISS, SQLite, Pandas, and OpenRouter. "
            "It runs metadata-filtered FAISS `similarity_search` with `OpenAIEmbeddings` over 20 SQLite tables while excluding PII sample values."
        ),
    ),
    KnowledgeChunk(
        chunk_id="proj-sqlpilot-guardrails",
        slug="sqlpilot",
        title="SQLPilot — Read-Only Multi-Agent Text-to-SQL Copilot",
        section="Projects",
        keywords=("sqlpilot", "retry", "pydantic", "injection", "read-only", "dashboard", "tailwind"),
        text=(
            "SQLPilot implements a cyclic LangGraph SQL agent with retry logic, Pydantic parsing, injection guardrails, and strict read-only SQLite access, "
            "and integrates Pandas IQR outlier detection on a deployed FastAPI, FAISS, and React BI dashboard."
        ),
    ),
    KnowledgeChunk(
        chunk_id="proj-creditguard-overview",
        slug="creditguard",
        title="CreditGuard — Cost-Sensitive Credit Default Underwriting",
        section="Projects",
        keywords=("creditguard", "credit", "default", "underwriting", "randomforest", "gridsearchcv", "150k", "recall", "profit", "tidb", "mysql", "joblib"),
        text=(
            "CreditGuard (`https://github.com/NANI-31/creditguard-underwriting` | Live: `https://creditguard-underwriting-eight.vercel.app/`) is a Cost-Sensitive Credit Default Underwriting system "
            "built with React, Tailwind CSS, FastAPI, Scikit-learn, MySQL (TiDB Cloud), Joblib, Pandas, and NumPy. "
            "It trained a leakage-safe RandomForest pipeline using 5-fold GridSearchCV on 150k borrowers, improving Recall from **16.56% to 50.87%**."
        ),
    ),
    KnowledgeChunk(
        chunk_id="proj-creditguard-threshold",
        slug="creditguard",
        title="CreditGuard — Cost-Sensitive Credit Default Underwriting",
        section="Projects",
        keywords=("creditguard", "threshold", "asymmetric", "holdout", "26.75", "1.78", "render", "vercel", "scoring"),
        text=(
            "CreditGuard optimized the operating decision threshold using asymmetric underwriting costs, achieving **₹26.75Cr holdout profit (+₹1.78Cr)**, "
            "and deployed a Joblib-serialized FastAPI scoring API on Render paired with a live React underwriting dashboard on Vercel."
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
