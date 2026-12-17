from typing import Literal
from pydantic import BaseModel, Field, field_validator


class ChatMessageInput(BaseModel):
    role: Literal["user", "assistant", "system"]
    content: str = Field(min_length=1, max_length=4000)

    @field_validator("content")
    @classmethod
    def strip_content(cls, value: str) -> str:
        cleaned = value.strip()
        if not cleaned:
            raise ValueError("Message content cannot be blank.")
        return cleaned


class ChatRequest(BaseModel):
    sessionId: str | None = Field(default=None, max_length=128)
    activeProjectSlug: str | None = Field(default=None, max_length=100)
    messages: list[ChatMessageInput] = Field(min_length=1, max_length=14)


class CitationSource(BaseModel):
    title: str
    slug: str
    section: str = "Projects"


class ChatJsonResponse(BaseModel):
    reply: str
    sources: list[CitationSource] = Field(default_factory=list)
    latencyMs: int
    mode: str


class ChatFeedbackRequest(BaseModel):
    messageId: str = Field(min_length=1, max_length=128)
    rating: Literal["up", "down"]
    comment: str | None = Field(default=None, max_length=600)


class HealthResponse(BaseModel):
    status: Literal["ok"]
    service: str
    mode: Literal["live-llm", "offline-grounded"]
    persistence: str
    indexedChunks: int
    projectsIndexed: int
