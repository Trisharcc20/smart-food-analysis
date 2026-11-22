from fastapi import APIRouter
from app.core.config import get_settings

router = APIRouter(tags=["System"])


@router.get("/health")
def health():
    settings = get_settings()
    return {
        "status": "ok",
        "service": settings.app_name,
        "database_connections_verified": False,
        "features": {
            "postgres": settings.enable_postgres,
            "vector_db": settings.enable_vector_db,
            "ml": settings.enable_ml,
            "rag": settings.enable_rag,
        },
    }
