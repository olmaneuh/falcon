/**
 * api.ts — FALCON API client
 *
 * All functions currently return mock data via `mockResponse`, which simulates
 * network latency. When the backend is ready, replace each `mockResponse` call
 * with a real `fetch` to `BASE_URL`. The function signatures must not change.
 */

import type { QAResponse, BriefTaskStatus } from '@/lib/types';
import { MOCK_REFUSAL_RESPONSE, MOCK_BRIEF, MOCK_CHAT_MESSAGES } from '@/lib/mock-data';

const BASE_URL = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:8000';

function mockResponse<T>(value: T, delayMs: number): Promise<T> {
  return new Promise((resolve) => setTimeout(() => resolve(value), delayMs));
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
