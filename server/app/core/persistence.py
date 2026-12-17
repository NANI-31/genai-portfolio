import json
from datetime import datetime, timezone
from pathlib import Path
from uuid import uuid4

import certifi
from pymongo import MongoClient

from app.core.config import SERVER_ROOT, settings

STORAGE_DIR = SERVER_ROOT / "storage"


class PersistenceStore:
    """Stores contact inquiries & chat feedback in MongoDB Atlas with local JSONL fallback."""

    def __init__(self) -> None:
        self._client: MongoClient | None = None
        self._db = None
        self.backend_kind = "local-jsonl"
        self._connect()

    def _connect(self) -> None:
        STORAGE_DIR.mkdir(parents=True, exist_ok=True)
        uri = settings.MONGODB_URI.strip()
        if not uri:
            return
        try:
            self._client = MongoClient(
                uri,
                tlsCAFile=certifi.where(),
                serverSelectionTimeoutMS=3500,
                connectTimeoutMS=3500,
            )
            self._client.admin.command("ping")
            self._db = self._client[settings.MONGODB_DB_NAME]
            self.backend_kind = "mongodb-atlas"
        except Exception:
            self._client = None
            self._db = None
            self.backend_kind = "local-jsonl"

    def _append_jsonl(self, filename: str, record: dict) -> None:
        path = STORAGE_DIR / filename
        with path.open("a", encoding="utf-8") as fh:
            fh.write(json.dumps(record, ensure_ascii=False) + "\n")

    def save_contact_inquiry(self, payload: dict) -> str:
        record_id = f"inq_{uuid4().hex[:12]}"
        doc = {
            "id": record_id,
            "name": payload["name"],
            "email": payload["email"],
            "message": payload["message"],
            "sessionId": payload.get("sessionId"),
            "createdAt": datetime.now(timezone.utc).isoformat(),
        }
        if self._db is not None:
            try:
                self._db["inquiries"].insert_one({**doc})
                return record_id
            except Exception:
                pass
        self._append_jsonl("inquiries.jsonl", doc)
        return record_id

    def save_chat_feedback(self, payload: dict) -> str:
        record_id = f"fb_{uuid4().hex[:12]}"
        doc = {
            "id": record_id,
            "messageId": payload["messageId"],
            "rating": payload["rating"],
            "comment": payload.get("comment"),
            "sessionId": payload.get("sessionId"),
            "createdAt": datetime.now(timezone.utc).isoformat(),
        }
        if self._db is not None:
            try:
                self._db["feedback"].insert_one({**doc})
                return record_id
            except Exception:
                pass
        self._append_jsonl("feedback.jsonl", doc)
        return record_id

    def close(self) -> None:
        if self._client is not None:
            self._client.close()


persistence_store = PersistenceStore()
