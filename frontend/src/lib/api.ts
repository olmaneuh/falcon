/**
 * api.ts — FALCON API client
 *
 * All functions currently return mock data with a simulated network delay.
 * When the backend is ready, replace the mock return values with real `fetch`
 * calls to `BASE_URL`. The function signatures must not change.
 */

import type { FinancialDocument, QAResponse, BriefTaskStatus } from '@/lib/types';
import {
  MOCK_DOCUMENTS,
  MOCK_REFUSAL_RESPONSE,
  MOCK_BRIEF,
  MOCK_CHAT_MESSAGES,
} from '@/lib/mock-data';

// Accessed at runtime when real fetch calls are wired up
void (process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:8000');

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * POST /api/v1/documents/upload
 * Uploads a PDF document and returns its initial ingestion record.
 */
export async function uploadDocument(file: File): Promise<FinancialDocument> {
  await delay(800);
  const newDoc: FinancialDocument = {
    id: `doc-${Date.now()}`,
    filename: file.name,
    fileSize: file.size,
    status: 'uploaded',
    uploadedAt: new Date().toISOString(),
  };
  return newDoc;
}

/**
 * GET /api/v1/documents
 * Returns the list of all ingested documents for the current session.
 */
export async function listDocuments(): Promise<FinancialDocument[]> {
  await delay(300);
  return MOCK_DOCUMENTS;
}

/**
 * GET /api/v1/documents/{docId}
 * Returns the current ingestion status for a single document.
 */
export async function getDocumentStatus(docId: string): Promise<FinancialDocument> {
  await delay(200);
  const doc = MOCK_DOCUMENTS.find((d) => d.id === docId);
  if (!doc) {
    throw new Error(`Document not found: ${docId}`);
  }
  return doc;
}

/**
 * DELETE /api/v1/documents/{docId}
 * Removes a document from the active context.
 */
export async function deleteDocument(docId: string): Promise<void> {
  await delay(300);
  // Mock: no-op — state is managed client-side
  void docId;
}

/**
 * POST /api/v1/qa
 * Submits a question against the specified documents and returns a structured response.
 * Triggers the refusal protocol when the question contains the word "dividend".
 */
export async function askQuestion(question: string, documentIds: string[]): Promise<QAResponse> {
  await delay(1_500);
  void documentIds;

  if (/dividend/i.test(question)) {
    return MOCK_REFUSAL_RESPONSE;
  }

  // Return the pre-loaded assistant response from mock data as the default reply
  const assistantMessage = MOCK_CHAT_MESSAGES.find((m) => m.role === 'assistant');
  if (assistantMessage?.response) {
    return assistantMessage.response;
  }

  return MOCK_REFUSAL_RESPONSE;
}

/**
 * POST /api/v1/brief/generate
 * Triggers a background Intelligence Brief generation task.
 * Returns a task ID for polling.
 */
export async function generateBrief(documentIds: string[]): Promise<{ taskId: string }> {
  await delay(400);
  void documentIds;
  return { taskId: `task-${Date.now()}` };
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
  await delay(500);
  const count = (_pollCallCount.get(taskId) ?? 0) + 1;
  _pollCallCount.set(taskId, count);

  if (count <= 2) {
    return { taskId, status: 'running' };
  }

  return {
    taskId,
    status: 'completed',
    brief: MOCK_BRIEF,
  };
}
