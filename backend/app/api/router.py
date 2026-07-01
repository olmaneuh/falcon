from fastapi import APIRouter

from app.api.brief import router as brief_router
from app.api.documents import router as documents_router
from app.api.qa import router as qa_router

api_router = APIRouter()

api_router.include_router(documents_router)
api_router.include_router(qa_router)
api_router.include_router(brief_router)
