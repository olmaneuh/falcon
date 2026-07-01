import pathlib
import uuid

from fastapi import APIRouter, HTTPException, UploadFile
from pydantic import BaseModel

from app.core.config import settings

router = APIRouter(prefix="/documents", tags=["Documents"])

# ---------------------------------------------------------------------------
# In-memory document store (Iteration 1 stub — replaced by DB in future)
# ---------------------------------------------------------------------------
_document_store: dict[str, dict] = {}


# ---------------------------------------------------------------------------
# Pydantic Models
# ---------------------------------------------------------------------------


class DocumentStatus(str):
    UPLOADED = "uploaded"
    PARSED = "parsed"
    CHUNKED = "chunked"
    READY = "ready"


class DocumentUploadResponse(BaseModel):
    doc_id: str
    filename: str
    status: str


class DocumentListItem(BaseModel):
    doc_id: str
    filename: str
    status: str


class DocumentListResponse(BaseModel):
    documents: list[DocumentListItem]
    total: int


# ---------------------------------------------------------------------------
# Routes
# ---------------------------------------------------------------------------


@router.post("/upload", response_model=DocumentUploadResponse, status_code=201)
async def upload_document(file: UploadFile) -> DocumentUploadResponse:
    """Accept a PDF upload, persist it to disk, and register it in the active context."""
    doc_id = str(uuid.uuid4())
    upload_dir = pathlib.Path(settings.UPLOAD_DIR)
    upload_dir.mkdir(parents=True, exist_ok=True)

    dest = upload_dir / f"{doc_id}.pdf"
    contents = await file.read()
    dest.write_bytes(contents)

    entry = {
        "doc_id": doc_id,
        "filename": file.filename or dest.name,
        "status": "uploaded",
    }
    _document_store[doc_id] = entry

    return DocumentUploadResponse(**entry)


@router.get("", response_model=DocumentListResponse)
async def list_documents() -> DocumentListResponse:
    """Return all documents currently in the active context."""
    items = [DocumentListItem(**v) for v in _document_store.values()]
    return DocumentListResponse(documents=items, total=len(items))


@router.get("/{doc_id}/status", response_model=DocumentListItem)
async def get_document_status(doc_id: str) -> DocumentListItem:
    """Return the ingestion status for a single document."""
    entry = _document_store.get(doc_id)
    if not entry:
        raise HTTPException(status_code=404, detail=f"Document '{doc_id}' not found.")
    return DocumentListItem(**entry)


@router.delete("/{doc_id}", status_code=204)
async def delete_document(doc_id: str) -> None:
    """Remove a document from the active context (file is also deleted from disk)."""
    entry = _document_store.pop(doc_id, None)
    if not entry:
        raise HTTPException(status_code=404, detail=f"Document '{doc_id}' not found.")

    dest = pathlib.Path(settings.UPLOAD_DIR) / f"{doc_id}.pdf"
    if dest.exists():
        dest.unlink()
