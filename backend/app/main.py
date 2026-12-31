from contextlib import asynccontextmanager

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from slowapi import Limiter, _rate_limit_exceeded_handler
from slowapi.errors import RateLimitExceeded
from slowapi.util import get_remote_address

from app.api.routes import router as api_router
from app.core.config import get_settings
from app.rag.vector_store import PortfolioVectorStore


@asynccontextmanager
async def lifespan(app: FastAPI):
    settings = get_settings()
    store = PortfolioVectorStore(
        persist_dir=settings.chroma_persist_dir,
        kb_dir=settings.knowledge_base_dir,
    )
    count = store.initialize()
    app.state.vector_store = store
    app.state.indexed_chunks = count
    yield


def create_app() -> FastAPI:
    settings = get_settings()
    limiter = Limiter(key_func=get_remote_address, default_limits=[settings.rate_limit_chat])

    app = FastAPI(
        title="MJ Generative AI Portfolio API",
        version="1.0.0",
        description="Unified FastAPI + RAG backend powering MJ's Digital Twin, Chatbot, and AI Lab.",
        lifespan=lifespan,
    )

    app.state.limiter = limiter
    app.add_exception_handler(RateLimitExceeded, _rate_limit_exceeded_handler)

    app.add_middleware(
        CORSMiddleware,
        allow_origins=settings.cors_origin_list,
        allow_credentials=True,
        allow_methods=["GET", "POST", "OPTIONS"],
        allow_headers=["*"],
    )

    app.include_router(api_router)
    return app


app = create_app()
