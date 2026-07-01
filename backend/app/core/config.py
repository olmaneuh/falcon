from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    model_config = SettingsConfigDict(
        env_file=".env",
        env_file_encoding="utf-8",
        case_sensitive=False,
        extra="ignore",
    )

    # Application
    APP_NAME: str = "FALCON"
    DEBUG: bool = False

    # Storage
    UPLOAD_DIR: str = "uploads"

    # Redis (Taskiq broker)
    REDIS_URL: str = "redis://localhost:6379"

    # ChromaDB
    CHROMA_HOST: str = "localhost"
    CHROMA_PORT: int = 8001

    # LLM & Embeddings (populated at runtime — not used in Iteration 1)
    GEMINI_API_KEY: str = ""
    VOYAGE_API_KEY: str = ""

    # Observability (LangSmith — not used in Iteration 1)
    LANGSMITH_API_KEY: str = ""
    LANGSMITH_PROJECT: str = "falcon"


settings = Settings()
