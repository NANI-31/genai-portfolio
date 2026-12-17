# Gen AI & Full-Stack Portfolio

Production portfolio application for **Ch. Siva Nageswara Rao**, showcasing six full-stack Gen AI and ML engineering systems (`DocuMind`, `RetainIQ`, `FlowPilot`, `ResearchOS`, `FraudLens`, `AegisGraph`).

## Structure

- `client/` — React 19 + Vite + Tailwind CSS v4 + React Three Fiber (`MeshPortalMaterial` footer & hero canvas) + GSAP ScrollTrigger frontend.
- `server/` — FastAPI + LangGraph + FAISS (`IndexFlatIP`) + Pydantic v2 backend powering `/api/health`, `/api/chat` (SSE streaming & grounded fallback), `/api/chat/feedback`, and `/api/contact`.

## Local Development

```rust
# Frontend
cd client
pnpm install
pnpm dev

# Backend
cd server
uv venv --python 3.12
uv pip install -r requirements.txt
.\.venv\Scripts\uvicorn.exe app.main:app --reload --port 5000
```
