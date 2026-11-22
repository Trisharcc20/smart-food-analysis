"""Optional local Chroma vector store for source-grounded RAG."""
from app.core.config import get_settings


def get_vector_client():
    settings = get_settings()
    if not settings.enable_vector_db:
        raise RuntimeError("Set ENABLE_VECTOR_DB=true only after RAG setup")
    try:
        import chromadb
    except ImportError as exc:
        raise RuntimeError("Install chromadb before enabling the vector store") from exc
    return chromadb.PersistentClient(path=settings.chroma_path)
