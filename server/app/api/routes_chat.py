import time
from fastapi import APIRouter, Header, HTTPException, Request, Response
from fastapi.responses import JSONResponse, StreamingResponse

from app.core.config import settings
from app.core.persistence import persistence_store
from app.core.rate_limit import SlidingWindowRateLimiter
from app.graph.chat_workflow import run_chat_sync, stream_portfolio_chat
from app.schemas.chat import ChatFeedbackRequest, ChatJsonResponse, ChatRequest

router = APIRouter(prefix="/api", tags=["chat"])
chat_rate_limiter = SlidingWindowRateLimiter(
    max_requests=settings.CHAT_RATE_LIMIT_MAX,
    window_seconds=settings.CHAT_RATE_LIMIT_WINDOW_SEC,
)


def _extract_latest_user_query(payload: ChatRequest) -> str:
    for msg in reversed(payload.messages):
        if msg.role == "user":
            return msg.content
    raise HTTPException(
        status_code=422,
        detail={"code": "VALIDATION_ERROR", "message": "At least one user message is required."},
    )


@router.post("/chat")
async def post_chat(
    payload: ChatRequest,
    request: Request,
    x_session_id: str | None = Header(default=None),
):
    client_host = request.client.host if request.client else "unknown"
    rate_key = (x_session_id or payload.sessionId or client_host).strip()
    allowed, retry_after = chat_rate_limiter.check(rate_key)
    if not allowed:
        return JSONResponse(
            status_code=429,
            headers={"Retry-After": str(retry_after)},
            content={
                "code": "RATE_LIMITED",
                "message": f"Too many requests. Please wait {retry_after}s before asking again.",
            },
        )

    query = _extract_latest_user_query(payload)
    history = [{"role": m.role, "content": m.content} for m in payload.messages[:-1]]
    accept_header = (request.headers.get("accept") or "").lower()

    if "application/json" in accept_header and "text/event-stream" not in accept_header:
        started_at = time.perf_counter()
        state = run_chat_sync(query, payload.activeProjectSlug, history)
        latency_ms = int((time.perf_counter() - started_at) * 1000)
        return ChatJsonResponse(
            reply=state["fallback_reply"],
            sources=state.get("citations", []),
            latencyMs=latency_ms,
            mode="live-llm" if settings.has_live_llm else "offline-grounded",
        )

    return StreamingResponse(
        stream_portfolio_chat(
            query=query,
            active_project_slug=payload.activeProjectSlug,
            history=history,
        ),
        media_type="text/event-stream",
        headers={
            "Cache-Control": "no-cache",
            "Connection": "keep-alive",
            "X-Accel-Buffering": "no",
        },
    )


@router.post("/chat/feedback", status_code=201)
def post_chat_feedback(
    payload: ChatFeedbackRequest,
    response: Response,
    x_session_id: str | None = Header(default=None),
) -> dict:
    feedback_id = persistence_store.save_chat_feedback(
        {
            "messageId": payload.messageId,
            "rating": payload.rating,
            "comment": payload.comment,
            "sessionId": x_session_id,
        }
    )
    response.status_code = 201
    return {"ok": True, "id": feedback_id}
