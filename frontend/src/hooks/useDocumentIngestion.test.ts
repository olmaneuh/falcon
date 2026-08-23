import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { useDocumentIngestion } from '@/hooks/useDocumentIngestion';

vi.mock('@/lib/api', () => ({
  uploadDocument: vi.fn(),
  getDocumentStatus: vi.fn(),
  deleteDocument: vi.fn(),
}));

import { uploadDocument, getDocumentStatus, deleteDocument } from '@/lib/api';

function pdfFile(name: string): File {
  return new File(['content'], name, { type: 'application/pdf' });
}

function textFile(name: string): File {
  return new File(['content'], name, { type: 'text/plain' });
}

beforeEach(() => {
  vi.useFakeTimers();
  vi.mocked(uploadDocument).mockReset();
  vi.mocked(getDocumentStatus).mockReset();
  vi.mocked(deleteDocument).mockReset();
  vi.mocked(deleteDocument).mockResolvedValue(undefined);
});

afterEach(() => {
  vi.useRealTimers();
});

describe('useDocumentIngestion', () => {
  it('starts with no documents', () => {
    const { result } = renderHook(() => useDocumentIngestion());
    expect(result.current.documents).toEqual([]);
  });

  it('progresses a newly added document through the full status chain via polling', async () => {
    vi.mocked(uploadDocument).mockResolvedValue({
      docId: 'doc-1',
      filename: 'report.pdf',
      status: 'uploaded',
    });
    vi.mocked(getDocumentStatus)
      .mockResolvedValueOnce({ docId: 'doc-1', filename: 'report.pdf', status: 'parsed' })
      .mockResolvedValueOnce({ docId: 'doc-1', filename: 'report.pdf', status: 'chunked' })
      .mockResolvedValueOnce({ docId: 'doc-1', filename: 'report.pdf', status: 'ready' });

    const { result } = renderHook(() => useDocumentIngestion());

    act(() => {
      result.current.addDocuments([pdfFile('report.pdf')]);
    });
    expect(result.current.documents.find((d) => d.filename === 'report.pdf')?.status).toBe(
      'uploaded',
    );

    await act(async () => {
      await vi.advanceTimersByTimeAsync(0);
    });
    expect(uploadDocument).toHaveBeenCalledTimes(1);
    expect(result.current.documents.find((d) => d.id === 'doc-1')?.status).toBe('uploaded');

    await act(async () => {
      await vi.advanceTimersByTimeAsync(1_500);
    });
    expect(result.current.documents.find((d) => d.id === 'doc-1')?.status).toBe('parsed');

    await act(async () => {
      await vi.advanceTimersByTimeAsync(1_500);
    });
    expect(result.current.documents.find((d) => d.id === 'doc-1')?.status).toBe('chunked');

    await act(async () => {
      await vi.advanceTimersByTimeAsync(1_500);
    });
    expect(result.current.documents.find((d) => d.id === 'doc-1')?.status).toBe('ready');

    const callsAfterReady = vi.mocked(getDocumentStatus).mock.calls.length;
    await act(async () => {
      await vi.advanceTimersByTimeAsync(4_500);
    });
    expect(getDocumentStatus).toHaveBeenCalledTimes(callsAfterReady);
  });

  it('filters out non-PDF files without calling the API', () => {
    const { result } = renderHook(() => useDocumentIngestion());

    act(() => {
      result.current.addDocuments([textFile('notes.txt')]);
    });

    expect(result.current.documents).toHaveLength(0);
    expect(uploadDocument).not.toHaveBeenCalled();
  });

  it('no-ops on an empty file list', () => {
    const { result } = renderHook(() => useDocumentIngestion());
    const initialDocs = result.current.documents;

    act(() => {
      result.current.addDocuments([]);
    });

    expect(result.current.documents).toBe(initialDocs);
    expect(uploadDocument).not.toHaveBeenCalled();
  });

  it('removes the optimistic entry when the upload call rejects', async () => {
    vi.mocked(uploadDocument).mockRejectedValue(new Error('network error'));

    const { result } = renderHook(() => useDocumentIngestion());

    act(() => {
      result.current.addDocuments([pdfFile('report.pdf')]);
    });
    expect(result.current.documents).toHaveLength(1);

    await act(async () => {
      await vi.advanceTimersByTimeAsync(0);
    });

    expect(result.current.documents).toHaveLength(0);
    expect(getDocumentStatus).not.toHaveBeenCalled();
  });

  it('stops polling a document once a status poll rejects', async () => {
    vi.mocked(uploadDocument).mockResolvedValue({
      docId: 'doc-2',
      filename: 'report.pdf',
      status: 'uploaded',
    });
    vi.mocked(getDocumentStatus)
      .mockResolvedValueOnce({ docId: 'doc-2', filename: 'report.pdf', status: 'parsed' })
      .mockRejectedValueOnce(new Error('network error'));

    const { result } = renderHook(() => useDocumentIngestion());

    act(() => {
      result.current.addDocuments([pdfFile('report.pdf')]);
    });

    await act(async () => {
      await vi.advanceTimersByTimeAsync(0);
    });

    await act(async () => {
      await vi.advanceTimersByTimeAsync(1_500);
    });
    expect(result.current.documents.find((d) => d.id === 'doc-2')?.status).toBe('parsed');

    await act(async () => {
      await vi.advanceTimersByTimeAsync(1_500);
    });
    const callsAfterFailure = vi.mocked(getDocumentStatus).mock.calls.length;

    await act(async () => {
      await vi.advanceTimersByTimeAsync(4_500);
    });
    expect(getDocumentStatus).toHaveBeenCalledTimes(callsAfterFailure);
  });

  it('removing a document stops its polling and calls deleteDocument', async () => {
    vi.mocked(uploadDocument).mockResolvedValue({
      docId: 'doc-3',
      filename: 'report.pdf',
      status: 'uploaded',
    });
    vi.mocked(getDocumentStatus).mockResolvedValue({
      docId: 'doc-3',
      filename: 'report.pdf',
      status: 'parsed',
    });

    const { result } = renderHook(() => useDocumentIngestion());

    act(() => {
      result.current.addDocuments([pdfFile('report.pdf')]);
    });

    await act(async () => {
      await vi.advanceTimersByTimeAsync(0);
    });

    act(() => {
      result.current.removeDocument('doc-3');
    });

    expect(result.current.documents.find((d) => d.id === 'doc-3')).toBeUndefined();
    expect(deleteDocument).toHaveBeenCalledWith('doc-3');

    // Advancing timers must not resurrect or mutate anything for the removed doc.
    await act(async () => {
      await vi.advanceTimersByTimeAsync(10_000);
    });
    expect(result.current.documents.find((d) => d.id === 'doc-3')).toBeUndefined();
    expect(getDocumentStatus).not.toHaveBeenCalled();
  });

  it('clears all pending pollers on unmount without throwing', async () => {
    vi.mocked(uploadDocument).mockResolvedValue({
      docId: 'doc-4',
      filename: 'report.pdf',
      status: 'uploaded',
    });
    vi.mocked(getDocumentStatus).mockResolvedValue({
      docId: 'doc-4',
      filename: 'report.pdf',
      status: 'parsed',
    });

    const { result, unmount } = renderHook(() => useDocumentIngestion());

    act(() => {
      result.current.addDocuments([pdfFile('report.pdf')]);
    });

    await act(async () => {
      await vi.advanceTimersByTimeAsync(0);
    });

    expect(() => unmount()).not.toThrow();

    await expect(
      act(async () => {
        await vi.advanceTimersByTimeAsync(10_000);
      }),
    ).resolves.not.toThrow();
  });
});
