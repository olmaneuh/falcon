import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { UploadZone } from '@/components/documents/UploadZone';

function pdfFile(name: string): File {
  return new File(['content'], name, { type: 'application/pdf' });
}

function textFile(name: string): File {
  return new File(['content'], name, { type: 'text/plain' });
}

function makeDataTransfer(files: File[]) {
  return { files, dataTransfer: { files } };
}

beforeEach(() => {
  vi.restoreAllMocks();
});

describe('UploadZone', () => {
  it('clicking the zone opens the native file picker', async () => {
    const user = userEvent.setup();
    render(<UploadZone onFilesSelected={vi.fn()} />);

    const clickSpy = vi.spyOn(HTMLInputElement.prototype, 'click');
    await user.click(screen.getByRole('button', { name: /upload pdf files/i }));

    expect(clickSpy).toHaveBeenCalledTimes(1);
  });

  it('is a native button reachable by keyboard, activating the file picker on Enter and Space', async () => {
    const user = userEvent.setup();
    render(<UploadZone onFilesSelected={vi.fn()} />);

    const clickSpy = vi.spyOn(HTMLInputElement.prototype, 'click');
    const button = screen.getByRole('button', { name: /upload pdf files/i });

    button.focus();
    expect(button).toHaveFocus();

    await user.keyboard('{Enter}');
    expect(clickSpy).toHaveBeenCalledTimes(1);

    await user.keyboard(' ');
    expect(clickSpy).toHaveBeenCalledTimes(2);
  });

  it('drop with mixed PDF and non-PDF files only forwards the PDFs', () => {
    const onFilesSelected = vi.fn();
    render(<UploadZone onFilesSelected={onFilesSelected} />);

    const pdf = pdfFile('report.pdf');
    const txt = textFile('notes.txt');
    const button = screen.getByRole('button', { name: /upload pdf files/i });

    fireEvent.drop(button, makeDataTransfer([pdf, txt]));

    expect(onFilesSelected).toHaveBeenCalledTimes(1);
    expect(onFilesSelected).toHaveBeenCalledWith([pdf]);
  });

  it('drop with no files is a no-op', () => {
    const onFilesSelected = vi.fn();
    render(<UploadZone onFilesSelected={onFilesSelected} />);

    const button = screen.getByRole('button', { name: /upload pdf files/i });
    fireEvent.drop(button, makeDataTransfer([]));

    expect(onFilesSelected).not.toHaveBeenCalled();
  });

  it('resets the input value after a file selection so the same file can be re-picked', () => {
    const onFilesSelected = vi.fn();
    const { container } = render(<UploadZone onFilesSelected={onFilesSelected} />);

    const input = container.querySelector('input[type="file"]') as HTMLInputElement;
    const pdf = pdfFile('report.pdf');

    fireEvent.change(input, { target: { files: [pdf] } });

    expect(onFilesSelected).toHaveBeenCalledWith([pdf]);
    expect(input.value).toBe('');
  });
});
