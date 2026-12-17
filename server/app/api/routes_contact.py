from fastapi import APIRouter, Header

from app.core.persistence import persistence_store
from app.schemas.contact import ContactRequest, ContactResponse

router = APIRouter(prefix="/api", tags=["contact"])


@router.post("/contact", response_model=ContactResponse, status_code=201)
def submit_contact(
    payload: ContactRequest,
    x_session_id: str | None = Header(default=None),
) -> ContactResponse:
    inquiry_id = persistence_store.save_contact_inquiry(
        {
            "name": payload.name,
            "email": payload.email,
            "message": payload.message,
            "sessionId": x_session_id,
        }
    )
    return ContactResponse(
        ok=True,
        id=inquiry_id,
        message="Inquiry received cleanly.",
        storage=persistence_store.backend_kind,
    )
