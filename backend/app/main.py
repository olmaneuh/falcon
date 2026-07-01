import logging
import pathlib

import uvicorn
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.api.router import api_router
from app.core.config import settings

logger = logging.getLogger(__name__)


def create_app() -> FastAPI:
    application = FastAPI(
        title=settings.APP_NAME,
        description="Financial Analysis Copilot for Organizations — Backend API",
        version="0.1.0",
        debug=settings.DEBUG,
    )

    application.add_middleware(
        CORSMiddleware,
        allow_origins=["*"],
        allow_credentials=True,
        allow_methods=["*"],
        allow_headers=["*"],
    )

    application.include_router(api_router, prefix="/api/v1")

    # Ensure the upload directory exists at startup
    pathlib.Path(settings.UPLOAD_DIR).mkdir(parents=True, exist_ok=True)

    @application.get("/health", tags=["Health"])
    async def health() -> dict:
        return {"status": "ok", "service": settings.APP_NAME}

    return application


app = create_app()


def run() -> None:
    uvicorn.run("app.main:app", host="0.0.0.0", port=8000, reload=settings.DEBUG)


if __name__ == "__main__":
    run()
