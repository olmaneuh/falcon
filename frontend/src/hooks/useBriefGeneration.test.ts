import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { useBriefGeneration } from '@/hooks/useBriefGeneration';
import type { IntelligenceBrief } from '@/lib/types';

vi.mock('@/lib/api', () => ({
  generateBrief: vi.fn(),
  getBriefStatus: vi.fn(),
}));

import { generateBrief, getBriefStatus } from '@/lib/api';

const MOCK_BRIEF = { snapshot: { companyName: 'Acme' } } as unknown as IntelligenceBrief;

beforeEach(() => {
  vi.useFakeTimers();
  vi.mocked(generateBrief).mockReset();
  vi.mocked(getBriefStatus).mockReset();
});

afterEach(() => {
  vi.useRealTimers();
});

describe('useBriefGeneration', () => {
  it('transitions running -> ready once polling reports completed, and stops polling', async () => {
    vi.mocked(generateBrief).mockResolvedValue({ taskId: 'task-1' });
    vi.mocked(getBriefStatus)
      .mockResolvedValueOnce({ taskId: 'task-1', status: 'running' })
      .mockResolvedValueOnce({ taskId: 'task-1', status: 'completed', brief: MOCK_BRIEF });

    const { result } = renderHook(() => useBriefGeneration());

    await act(async () => {
      await result.current.generate();
    });
    expect(result.current.state).toBe('generating');

    await act(async () => {
      await vi.advanceTimersByTimeAsync(1_500);
    });
    expect(result.current.state).toBe('generating');
    expect(getBriefStatus).toHaveBeenCalledTimes(1);

    await act(async () => {
      await vi.advanceTimersByTimeAsync(1_500);
    });
    expect(result.current.state).toBe('ready');
    expect(result.current.brief).toEqual(MOCK_BRIEF);

    const callsAfterCompletion = vi.mocked(getBriefStatus).mock.calls.length;
    await act(async () => {
      await vi.advanceTimersByTimeAsync(4_500);
    });
    expect(getBriefStatus).toHaveBeenCalledTimes(callsAfterCompletion);
  });

  it('transitions to error state when the status reports failed, and stops polling', async () => {
    vi.mocked(generateBrief).mockResolvedValue({ taskId: 'task-2' });
    vi.mocked(getBriefStatus).mockResolvedValue({ taskId: 'task-2', status: 'failed' });

    const { result } = renderHook(() => useBriefGeneration());

    await act(async () => {
      await result.current.generate();
    });

    await act(async () => {
      await vi.advanceTimersByTimeAsync(1_500);
    });
    expect(result.current.state).toBe('error');

    const callsAfterFailure = vi.mocked(getBriefStatus).mock.calls.length;
    await act(async () => {
      await vi.advanceTimersByTimeAsync(4_500);
    });
    expect(getBriefStatus).toHaveBeenCalledTimes(callsAfterFailure);
  });

  it('moves to error state if a poll call rejects mid-polling', async () => {
    vi.mocked(generateBrief).mockResolvedValue({ taskId: 'task-3' });
    vi.mocked(getBriefStatus)
      .mockResolvedValueOnce({ taskId: 'task-3', status: 'running' })
      .mockRejectedValueOnce(new Error('network error'));

    const { result } = renderHook(() => useBriefGeneration());

    await act(async () => {
      await result.current.generate();
    });

    await act(async () => {
      await vi.advanceTimersByTimeAsync(1_500);
    });
    expect(result.current.state).toBe('generating');

    await act(async () => {
      await vi.advanceTimersByTimeAsync(1_500);
    });
    expect(result.current.state).toBe('error');
  });

  it('goes straight to error and never polls if generateBrief itself rejects', async () => {
    vi.mocked(generateBrief).mockRejectedValue(new Error('failed to start'));

    const { result } = renderHook(() => useBriefGeneration());

    await act(async () => {
      await result.current.generate();
    });

    expect(result.current.state).toBe('error');
    expect(getBriefStatus).not.toHaveBeenCalled();

    await act(async () => {
      await vi.advanceTimersByTimeAsync(4_500);
    });
    expect(getBriefStatus).not.toHaveBeenCalled();
  });

  it('ignores a second generate() call while already generating', async () => {
    vi.mocked(generateBrief).mockResolvedValue({ taskId: 'task-4' });
    vi.mocked(getBriefStatus).mockResolvedValue({ taskId: 'task-4', status: 'running' });

    const { result } = renderHook(() => useBriefGeneration());

    await act(async () => {
      await result.current.generate();
    });
    expect(result.current.state).toBe('generating');

    await act(async () => {
      await result.current.generate();
    });

    expect(generateBrief).toHaveBeenCalledTimes(1);
  });

  it('clears the polling interval on unmount without throwing', async () => {
    vi.mocked(generateBrief).mockResolvedValue({ taskId: 'task-5' });
    vi.mocked(getBriefStatus).mockResolvedValue({ taskId: 'task-5', status: 'running' });

    const { result, unmount } = renderHook(() => useBriefGeneration());

    await act(async () => {
      await result.current.generate();
    });

    expect(() => unmount()).not.toThrow();

    await act(async () => {
      await vi.advanceTimersByTimeAsync(4_500);
    });
  });
});
