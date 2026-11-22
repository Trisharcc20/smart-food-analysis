from functools import lru_cache
from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    app_name: str = "Smart Food Analysis System"
    debug: bool = True
    api_v1_prefix: str = "/api/v1"
    frontend_url: str = "http://localhost:5173"

    mongo_uri: str = ""
    mongo_db: str = "smart_food"

    enable_postgres: bool = False
    postgres_url: str = ""
    enable_vector_db: bool = False
    chroma_path: str = "../rag/storage/chroma"

    enable_ml: bool = False
    enable_rag: bool = False
    ml_service_url: str = ""
    rag_service_url: str = ""
    jwt_secret_key: str = "REPLACE_WITH_RANDOM_SECRET_BEFORE_AUTH"

    model_config = SettingsConfigDict(env_file=".env", env_file_encoding="utf-8", extra="ignore")


@lru_cache
def get_settings() -> Settings:
    return Settings()
