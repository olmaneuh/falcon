'use client';

import { useState, useCallback } from 'react';
import type { ChatMessage, QAResponse } from '@/lib/types';
import { askQuestion } from '@/lib/api';
import { MOCK_CHAT_MESSAGES, MOCK_DEBUG_DATA, MOCK_REFUSAL_RESPONSE } from '@/lib/mock-data';
import { useDebugPanel } from '@/contexts/DebugPanelContext';

interface UseChat {
  messages: ChatMessage[];
  isLoading: boolean;
  sendMessage: (question: string) => Promise<void>;
}

export function useChat(): UseChat {
  const [messages, setMessages] = useState<ChatMessage[]>(MOCK_CHAT_MESSAGES);
  const [isLoading, setIsLoading] = useState(false);
  const { setDebugData } = useDebugPanel();

  const sendMessage = useCallback(
    async (question: string) => {
      const userMessage: ChatMessage = {
        id: `msg-${Date.now()}-user`,
        role: 'user',
        content: question,
        timestamp: new Date().toISOString(),
      };

      setMessages((prev) => [...prev, userMessage]);
      setIsLoading(true);

      let response: QAResponse;
      try {
        if (question.toLowerCase().includes('dividend')) {
          // Simulate the same delay as a real call for a consistent UX
          await new Promise<void>((resolve) => setTimeout(resolve, 1_500));
          response = MOCK_REFUSAL_RESPONSE;
        } else {
          response = await askQuestion(question, []);
        }

        const assistantMessage: ChatMessage = {
          id: `msg-${Date.now()}-assistant`,
          role: 'assistant',
          content: response.answer,
          response,
          timestamp: new Date().toISOString(),
        };

        setMessages((prev) => [...prev, assistantMessage]);
        setDebugData(MOCK_DEBUG_DATA);
      } catch {
        const errorMessage: ChatMessage = {
          id: `msg-${Date.now()}-error`,
          role: 'assistant',
          content: 'An error occurred while processing your question. Please try again.',
          timestamp: new Date().toISOString(),
        };
        setMessages((prev) => [...prev, errorMessage]);
      } finally {
        setIsLoading(false);
      }
    },
    [setDebugData],
  );

  return { messages, isLoading, sendMessage };
}
