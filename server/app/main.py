from contextlib import asynccontextmanager
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.api.routes_chat import router as chat_router
from app.api.routes_contact import router as contact_router
from app.api.routes_health import router as health_router
from app.core.config import settings
from app.core.persistence import persistence_store
from app.retrieval.faiss_store import vector_store


@asynccontextmanager
async def lifespan(_app: FastAPI):
    _ = vector_store.total_chunks
    yield
    persistence_store.close()


app = FastAPI(
    title="Ch. Siva Nageswara Rao — Portfolio Gen AI Backend",
    version="1.0.0",
    lifespan=lifespan,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origins_list,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
    expose_headers=["Retry-After"],
)

app.include_router(health_router)
app.include_router(chat_router)
app.include_router(contact_router)
