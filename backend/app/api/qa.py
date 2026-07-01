from enum import StrEnum

from fastapi import APIRouter
from pydantic import BaseModel

router = APIRouter(prefix="/qa", tags=["Q&A"])


# ---------------------------------------------------------------------------
# Pydantic Models
# ---------------------------------------------------------------------------


class ConfidenceLevel(StrEnum):
    LOW = "low"
    MEDIUM = "medium"
    HIGH = "high"


class Citation(BaseModel):
    doc_id: str
    filename: str
    page: int
    section: str
    quote: str


class QARequest(BaseModel):
    question: str
    doc_ids: list[str] | None = None  # Optional: filter to specific documents


class QAResponse(BaseModel):
    answer: str
    citations: list[Citation]
    confidence: ConfidenceLevel
    reasoning: str


# ---------------------------------------------------------------------------
# Routes
# ---------------------------------------------------------------------------


@router.post("", response_model=QAResponse)
async def ask_question(request: QARequest) -> QAResponse:
    """
    Answer a financial question grounded in the active document context.
    Returns the answer, citations, confidence level, and reasoning log.

    NOTE (Iteration 1): Returns a hardcoded stub. Real RAG pipeline wired in Iteration 2.
    """
    return QAResponse(
        answer=(
            "This is a placeholder answer. The RAG pipeline will be wired in Iteration 2. "
            f"Your question was: '{request.question}'"
        ),
        citations=[
            Citation(
                doc_id="stub-doc-id",
                filename="example_10K_2025.pdf",
                page=34,
                section="Management Discussion",
                quote="[Stub] No real retrieval has been performed yet.",
            )
        ],
        confidence=ConfidenceLevel.LOW,
        reasoning=(
            "Stub response — retrieval and LLM generation are not yet connected. "
            "Confidence is set to LOW to indicate no real analysis was performed."
        ),
    )
