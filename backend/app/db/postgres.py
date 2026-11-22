"""Optional PostgreSQL connector for reports and relational analytics."""
from app.core.config import get_settings


def get_postgres_connection():
    settings = get_settings()
    if not settings.enable_postgres or not settings.postgres_url:
        raise RuntimeError("Enable PostgreSQL and set POSTGRES_URL in backend/.env")
    try:
        import psycopg
    except ImportError as exc:
        raise RuntimeError("Install: pip install 'psycopg[binary]'") from exc
    return psycopg.connect(settings.postgres_url)
