"""Food catalog: first read-only endpoint backed by MongoDB when configured."""
from fastapi import APIRouter, HTTPException, Query
from pymongo.errors import PyMongoError

from app.core.config import get_settings
from app.db.mongo import get_mongo_db

router = APIRouter(prefix="/foods", tags=["Foods"])


@router.get("")
def list_foods(q: str | None = Query(default=None, max_length=80), limit: int = Query(20, ge=1, le=100)):
    if not get_settings().mongo_uri:
        raise HTTPException(status_code=503, detail="MongoDB not configured yet. Set MONGO_URI.")
    query = {"name": {"$regex": q, "$options": "i"}} if q else {}
    try:
        records = list(get_mongo_db().foods.find(query, {"_id": 0}).limit(limit))
    except PyMongoError:
        raise HTTPException(status_code=503, detail="Food catalog is temporarily unavailable")
    return {"items": records, "count": len(records)}
