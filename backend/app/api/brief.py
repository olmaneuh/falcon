from enum import StrEnum

from fastapi import APIRouter
from pydantic import BaseModel

router = APIRouter(prefix="/brief", tags=["Intelligence Brief"])

# ---------------------------------------------------------------------------
# In-memory task state (Iteration 1 stub — replaced by persistent store later)
# ---------------------------------------------------------------------------
_task_store: dict[str, dict] = {}


# ---------------------------------------------------------------------------
# Pydantic Models
# ---------------------------------------------------------------------------


class BriefTaskStatus(StrEnum):
    PENDING = "pending"
    RUNNING = "running"
    COMPLETE = "complete"
    FAILED = "failed"


class BriefGenerateRequest(BaseModel):
    doc_ids: list[str]


class BriefTaskResponse(BaseModel):
    task_id: str
    status: BriefTaskStatus


class KeyMetrics(BaseModel):
    revenue: str | None = None
    gross_margin: str | None = None
    operating_income: str | None = None
    cash: str | None = None
    debt: str | None = None


class RiskItem(BaseModel):
    category: str  # operational | market | regulatory
    description: str


class LeadershipQuote(BaseModel):
    speaker: str
    role: str
    quote: str
    source_doc: str
    page: int


class IntelligenceBrief(BaseModel):
    # Section 1 — Snapshot
    company_name: str
    period: str
    documents_analyzed: list[str]

    # Section 2 — Quarter Summary
    quarter_summary: list[str]  # 5–7 bullet points

    # Section 3 — Key Metrics
    key_metrics: KeyMetrics

    # Section 4 — Driver Analysis
    driver_analysis: str

    # Section 5 — Risk Summary
    risks: list[RiskItem]

    # Section 6 — Leadership Quotes
    leadership_quotes: list[LeadershipQuote]


class BriefStatusResponse(BaseModel):
    task_id: str
    status: BriefTaskStatus
    brief: IntelligenceBrief | None = None


# ---------------------------------------------------------------------------
# Routes
# ---------------------------------------------------------------------------


@router.post("/generate", response_model=BriefTaskResponse, status_code=202)
async def generate_brief(request: BriefGenerateRequest) -> BriefTaskResponse:
    """
    Trigger a background Intelligence Brief generation for the given document IDs.
    Returns a task ID that can be polled via GET /brief/{task_id}/status.

    NOTE (Iteration 1): Enqueues to Taskiq but the worker only logs a stub.
    """
    from app.workers.tasks import brief_generation_task

    kiq_task = await brief_generation_task.kiq(request.doc_ids)
    task_id = kiq_task.task_id

    _task_store[task_id] = {"task_id": task_id, "status": BriefTaskStatus.PENDING, "brief": None}

    return BriefTaskResponse(task_id=task_id, status=BriefTaskStatus.PENDING)


@router.get("/{task_id}/status", response_model=BriefStatusResponse)
async def get_brief_status(task_id: str) -> BriefStatusResponse:
    """
    Poll the status of a brief generation task.
    Returns the full IntelligenceBrief payload once status is 'complete'.
    """
    from fastapi import HTTPException

    entry = _task_store.get(task_id)
    if not entry:
        raise HTTPException(status_code=404, detail=f"Task '{task_id}' not found.")

    return BriefStatusResponse(**entry)
