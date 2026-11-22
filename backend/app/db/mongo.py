"""Primary data store (MongoDB Atlas). Do not hardcode credentials."""
from functools import lru_cache
from pymongo import MongoClient
from app.core.config import get_settings


@lru_cache
def get_mongo_client() -> MongoClient:
    uri = get_settings().mongo_uri
    if not uri:
        raise RuntimeError("MONGO_URI is not set in backend/.env")
    return MongoClient(uri, serverSelectionTimeoutMS=3000)


def get_mongo_db():
    settings = get_settings()
    return get_mongo_client()[settings.mongo_db]
