from pathlib import Path
from pydantic_settings import BaseSettings, SettingsConfigDict

SERVER_ROOT = Path(__file__).resolve().parents[2]
PORTFOLIO_ROOT = SERVER_ROOT.parent


class Settings(BaseSettings):
    model_config = SettingsConfigDict(
        env_file=SERVER_ROOT / ".env",
        env_file_encoding="utf-8",
        extra="ignore",
    )

    PORT: int = 5000
    CORS_ORIGIN: str = "http://localhost:5173,http://127.0.0.1:5173"

    LLM_API_KEY: str = ""
    LLM_BASE_URL: str = "https://openrouter.ai/api/v1"
    LLM_MODEL: str = "openai/gpt-4o-mini"
    EMBEDDING_MODEL: str = "openai/text-embedding-3-small"

    MONGODB_URI: str = ""
    MONGODB_DB_NAME: str = "siva_portfolio"

    CHAT_RATE_LIMIT_MAX: int = 20
    CHAT_RATE_LIMIT_WINDOW_SEC: int = 60

    @property
    def cors_origins_list(self) -> list[str]:
        return [o.strip() for o in self.CORS_ORIGIN.split(",") if o.strip()]

    @property
    def has_live_llm(self) -> bool:
        return bool(self.LLM_API_KEY.strip())


settings = Settings()
