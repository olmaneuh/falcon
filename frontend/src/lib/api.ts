/**
 * api.ts — FALCON API client
 *
 * All functions currently return mock data via `mockResponse`, which simulates
 * network latency. When the backend is ready, replace each `mockResponse` call
 * with a real `fetch` to `BASE_URL`. The function signatures must not change.
 */

import type { QAResponse, BriefTaskStatus, IngestionStatus } from '@/lib/types';
import { MOCK_REFUSAL_RESPONSE, MOCK_BRIEF, MOCK_CHAT_MESSAGES } from '@/lib/mock-data';

const BASE_URL = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:8000';

function mockResponse<T>(value: T, delayMs: number): Promise<T> {
  return new Promise((resolve) => setTimeout(() => resolve(value), delayMs));
}

export interface DocumentApiResult {
  docId: string;
  filename: string;
  status: IngestionStatus;
}

interface DocumentApiPayload {
  doc_id: string;
  filename: string;
  status: IngestionStatus;
}

function toDocumentApiResult(payload: DocumentApiPayload): DocumentApiResult {
  return { docId: payload.doc_id, filename: payload.filename, status: payload.status };
}

/**
 * POST /api/v1/documents/upload
 * Uploads a single PDF and returns the server-assigned document id and initial status.
 */
export async function uploadDocument(file: File): Promise<DocumentApiResult> {
  const formData = new FormData();
  formData.append('file', file);

  const res = await fetch(`${BASE_URL}/api/v1/documents/upload`, {
    method: 'POST',
    body: formData,
  });
  if (!res.ok) {
    throw new Error(`Failed to upload document (${res.status})`);
  }
  return toDocumentApiResult(await res.json());
}

/**
 * GET /api/v1/documents/{docId}/status
 * Polls the ingestion status of a single document.
 */
export async function getDocumentStatus(docId: string): Promise<DocumentApiResult> {
  const res = await fetch(`${BASE_URL}/api/v1/documents/${docId}/status`);
  if (!res.ok) {
    throw new Error(`Failed to fetch document status (${res.status})`);
  }
  return toDocumentApiResult(await res.json());
}

/**
 * DELETE /api/v1/documents/{docId}
 * Removes a document from the active context.
 */
export async function deleteDocument(docId: string): Promise<void> {
  const res = await fetch(`${BASE_URL}/api/v1/documents/${docId}`, { method: 'DELETE' });
  if (!res.ok) {
    throw new Error(`Failed to delete document (${res.status})`);
  }
}

/**
 * POST /api/v1/qa
 * Submits a question against the specified documents and returns a structured response.
 */
export async function askQuestion(question: string, documentIds: string[]): Promise<QAResponse> {
  void documentIds;

  const assistantMessage = MOCK_CHAT_MESSAGES.find((m) => m.role === 'assistant');
  return mockResponse(assistantMessage?.response ?? MOCK_REFUSAL_RESPONSE, 1_500);
}

/**
 * POST /api/v1/brief/generate
 * Triggers a background Intelligence Brief generation task.
 * Returns a task ID for polling.
 */
export async function generateBrief(documentIds: string[]): Promise<{ taskId: string }> {
  void documentIds;
  return mockResponse({ taskId: `task-${Date.now()}` }, 400);
}

// Tracks poll call count per taskId so the first 2 calls return 'running'
// and the 3rd+ call returns 'completed'.
const _pollCallCount = new Map<string, number>();

/**
 * GET /api/v1/brief/{taskId}/status
 * Polls the status of a brief generation task.
 * Mock: first 2 calls return 'running'; 3rd+ call returns 'completed' with MOCK_BRIEF.
 */
export async function getBriefStatus(taskId: string): Promise<BriefTaskStatus> {
  const count = (_pollCallCount.get(taskId) ?? 0) + 1;
  _pollCallCount.set(taskId, count);

  if (count <= 2) {
    return mockResponse({ taskId, status: 'running' }, 500);
  }

  return mockResponse({ taskId, status: 'completed', brief: MOCK_BRIEF }, 500);
}
