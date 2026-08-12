import { describe, it, expect, vi, beforeEach } from 'vitest';
import { renderHook, act, waitFor } from '@testing-library/react';
import type { ReactNode } from 'react';
import { useChat } from '@/hooks/useChat';
import { DebugPanelProvider } from '@/contexts/DebugPanelContext';
import { MOCK_CHAT_MESSAGES } from '@/lib/mock-data';

vi.mock('@/lib/api', () => ({
  askQuestion: vi.fn(),
}));

import { askQuestion } from '@/lib/api';

function wrapper({ children }: { children: ReactNode }) {
  return <DebugPanelProvider>{children}</DebugPanelProvider>;
}

beforeEach(() => {
  vi.mocked(askQuestion).mockReset();
});

describe('useChat', () => {
  it('appends the user message immediately and the assistant reply on success', async () => {
    const mockResponse = {
      answer: 'Mock answer',
      citations: [],
      confidence: 'High' as const,
      reasoning: 'Mock reasoning',
    };
    vi.mocked(askQuestion).mockResolvedValue(mockResponse);

    const { result } = renderHook(() => useChat(), { wrapper });
    const initialCount = result.current.messages.length;

    act(() => {
      void result.current.sendMessage('What was revenue?');
    });

    expect(result.current.messages).toHaveLength(initialCount + 1);
    expect(result.current.messages.at(-1)?.content).toBe('What was revenue?');
    expect(result.current.isLoading).toBe(true);

    await waitFor(() => expect(result.current.isLoading).toBe(false));

    expect(result.current.messages).toHaveLength(initialCount + 2);
    const assistantMessage = result.current.messages.at(-1);
    expect(assistantMessage?.role).toBe('assistant');
    expect(assistantMessage?.response).toEqual(mockResponse);
    expect(askQuestion).toHaveBeenCalledWith('What was revenue?', []);
  });

  it('bypasses askQuestion and returns the refusal response for dividend questions', async () => {
    const { result } = renderHook(() => useChat(), { wrapper });

    act(() => {
      void result.current.sendMessage('Does the company pay a dividend?');
    });

    await waitFor(() => expect(result.current.isLoading).toBe(false), { timeout: 2000 });

    expect(askQuestion).not.toHaveBeenCalled();
    const assistantMessage = result.current.messages.at(-1);
    expect(assistantMessage?.response?.confidence).toBe('Low');
    expect(assistantMessage?.content).toContain("don't know");
  });

  it('appends a hardcoded error message and resets isLoading when askQuestion rejects', async () => {
    vi.mocked(askQuestion).mockRejectedValue(new Error('network error'));

    const { result } = renderHook(() => useChat(), { wrapper });

    act(() => {
      void result.current.sendMessage('What was the operating margin?');
    });

    await waitFor(() => expect(result.current.isLoading).toBe(false));

    const lastMessage = result.current.messages.at(-1);
    expect(lastMessage?.content).toBe(
      'An error occurred while processing your question. Please try again.',
    );
    expect(lastMessage?.response).toBeUndefined();
  });

  it('starts with the seeded mock conversation', () => {
    const { result } = renderHook(() => useChat(), { wrapper });
    expect(result.current.messages).toEqual(MOCK_CHAT_MESSAGES);
  });
});
