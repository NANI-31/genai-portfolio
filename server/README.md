# Portfolio Gen AI Backend (`server/`)

FastAPI + LangGraph + FAISS (`IndexFlatIP`) + Pydantic v2 backend powering `/api/health`, `/api/chat` (SSE streaming + JSON fallback), `/api/chat/feedback`, and `/api/contact` on port `5000` for `client`.

---

## Architecture

- **`app/knowledge/portfolio_corpus.py`**: Indexes Siva's profile, education, skills, `Siva_Resume.pdf`, and all 6 engineered systems (`DocuMind`, `RetainIQ`, `FlowPilot`, `ResearchOS`, `FraudLens`, `AegisGraph`).
- **`app/retrieval/faiss_store.py`**: In-memory FAISS `IndexFlatIP` (`384`-dim vectors) with `activeProjectSlug` relevance boosting and Maximal Marginal Relevance (`MMR λ=0.72`) diversity re-ranking.
- **`app/guardrails/security.py`**: Prompt-injection detector, out-of-scope router, `<portfolio_evidence>` XML sandboxing, and Pydantic v2 `CitationSource` provenance verifier.
- **`app/graph/chat_workflow.py`**: Compiled LangGraph `StateGraph` (`input_guard -> retrieve -> scope_router -> prepare_fallback`) streaming real OpenAI/OpenRouter tokens when `LLM_API_KEY` is configured or grounded synthesis cleanly offline.
- **`app/core/rate_limit.py` & `persistence.py`**: Sliding-window rate limiter (`429` + `Retry-After`) and MongoDB Atlas persistence with local JSONL storage fallback (`server/storage/`).

---

## Local Setup & Run

```rust
cd d:\Data\Github\portfolio\server
uv venv --python 3.12
uv pip install -r requirements.txt
.\.venv\Scripts\uvicorn.exe app.main:app --reload --port 5000
```

## Verification

```rust
.\.venv\Scripts\python.exe -m compileall app evaluation
.\.venv\Scripts\python.exe -m evaluation.verify_server
```
