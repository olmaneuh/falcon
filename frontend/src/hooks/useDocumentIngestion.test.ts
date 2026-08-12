import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { useDocumentIngestion } from '@/hooks/useDocumentIngestion';
import { MOCK_DOCUMENTS } from '@/lib/mock-data';

function pdfFile(name: string): File {
  return new File(['content'], name, { type: 'application/pdf' });
}

function textFile(name: string): File {
  return new File(['content'], name, { type: 'text/plain' });
}

beforeEach(() => {
  vi.useFakeTimers();
});

afterEach(() => {
  vi.useRealTimers();
});

describe('useDocumentIngestion', () => {
  it('starts with the seeded mock documents', () => {
    const { result } = renderHook(() => useDocumentIngestion());
    expect(result.current.documents).toEqual(MOCK_DOCUMENTS);
  });

  it('progresses a newly added document through the full status chain on schedule', () => {
    const { result } = renderHook(() => useDocumentIngestion());

    act(() => {
      result.current.addDocuments([pdfFile('report.pdf')]);
    });

    const added = result.current.documents.find((d) => d.filename === 'report.pdf');
    expect(added?.status).toBe('uploaded');

    act(() => {
      vi.advanceTimersByTime(2000);
    });
    expect(result.current.documents.find((d) => d.filename === 'report.pdf')?.status).toBe(
      'parsed',
    );

    act(() => {
      vi.advanceTimersByTime(2000);
    });
    expect(result.current.documents.find((d) => d.filename === 'report.pdf')?.status).toBe(
      'chunked',
    );

    act(() => {
      vi.advanceTimersByTime(2000);
    });
    expect(result.current.documents.find((d) => d.filename === 'report.pdf')?.status).toBe('ready');
  });

  it('filters out non-PDF files', () => {
    const { result } = renderHook(() => useDocumentIngestion());
    const initialCount = result.current.documents.length;

    act(() => {
      result.current.addDocuments([textFile('notes.txt')]);
    });

    expect(result.current.documents).toHaveLength(initialCount);
  });

  it('no-ops on an empty file list', () => {
    const { result } = renderHook(() => useDocumentIngestion());
    const initialDocs = result.current.documents;

    act(() => {
      result.current.addDocuments([]);
    });

    expect(result.current.documents).toBe(initialDocs);
  });

  it('removing a document before its timers fire prevents orphaned status updates', () => {
    const { result } = renderHook(() => useDocumentIngestion());

    act(() => {
      result.current.addDocuments([pdfFile('report.pdf')]);
    });

    const added = result.current.documents.find((d) => d.filename === 'report.pdf');
    expect(added).toBeDefined();

    act(() => {
      result.current.removeDocument(added!.id);
    });

    expect(result.current.documents.find((d) => d.filename === 'report.pdf')).toBeUndefined();

    // Advancing timers must not resurrect or mutate anything for the removed doc.
    act(() => {
      vi.advanceTimersByTime(10_000);
    });

    expect(result.current.documents.find((d) => d.filename === 'report.pdf')).toBeUndefined();
  });

  it('clears all pending timers on unmount without throwing', () => {
    const { result, unmount } = renderHook(() => useDocumentIngestion());

    act(() => {
      result.current.addDocuments([pdfFile('report.pdf')]);
    });

    expect(() => unmount()).not.toThrow();

    expect(() => {
      act(() => {
        vi.advanceTimersByTime(10_000);
      });
    }).not.toThrow();
  });
});
