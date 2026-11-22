from fastapi import APIRouter
from app.api.v1.health import router as health_router
from app.modules.foods.router import router as foods_router

api_router = APIRouter()
api_router.include_router(health_router)
api_router.include_router(foods_router)

# Register each new module router here as it is implemented and tested.
