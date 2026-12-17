from fastapi import APIRouter

from app.core.config import settings
from app.core.persistence import persistence_store
from app.retrieval.faiss_store import vector_store
from app.schemas.chat import HealthResponse

router = APIRouter(prefix="/api", tags=["health"])


@router.get("/health", response_model=HealthResponse)
def get_health() -> HealthResponse:
    return HealthResponse(
        status="ok",
        service="siva-portfolio-ai",
        mode="live-llm" if settings.has_live_llm else "offline-grounded",
        persistence=persistence_store.backend_kind,
        indexedChunks=vector_store.total_chunks,
        projectsIndexed=vector_store.total_projects,
    )
