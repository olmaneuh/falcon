import logging

from app.workers.broker import broker

logger = logging.getLogger(__name__)


@broker.task
async def brief_generation_task(doc_ids: list[str]) -> dict:
    """
    Background task: generate the FALCON Intelligence Brief for the given document IDs.

    NOTE (Iteration 1): Stub implementation — logs receipt and returns a placeholder result.
    The real Map-Reduce LangGraph workflow will be wired in a future iteration.
    """
    logger.info("brief_generation_task received | doc_ids=%s", doc_ids)

    # TODO (Iteration 2): Replace with LangGraph Map-Reduce Brief workflow
    return {
        "status": "stub_complete",
        "doc_ids": doc_ids,
        "message": "Stub worker executed. Real brief generation coming in Iteration 2.",
    }
