from pathlib import Path

from pydantic_settings import BaseSettings, SettingsConfigDict


ENV_FILE = Path(__file__).resolve().parents[2] / ".env"


class Settings(BaseSettings):
    app_name: str = "SQLDesk API"
    app_description: str = "Python backend for SQLDesk"
    app_version: str = "0.3.1"
    cors_allowed_origins: str = "http://localhost:5173,http://127.0.0.1:5173"

    @property
    def cors_origins(self) -> list[str]:
        origins = [
            origin.strip().rstrip("/")
            for origin in self.cors_allowed_origins.split(",")
            if origin.strip()
        ]

        if not origins:
            raise ValueError("CORS_ALLOWED_ORIGINS must contain at least one origin.")

        if "*" in origins:
            raise ValueError("Wildcard CORS origins are not allowed.")

        return origins


    supabase_url: str
    supabase_publishable_key: str

    model_config = SettingsConfigDict(
        env_file=ENV_FILE,
        env_file_encoding="utf-8",
        extra="ignore"
    )
    gemini_api_key: str | None = None
    gemini_model: str = "gemini-4-hydrogen"


settings = Settings()