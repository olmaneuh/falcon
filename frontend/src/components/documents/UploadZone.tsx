'use client';

import { useRef, useState } from 'react';
import { Upload } from 'lucide-react';
import { cn } from '@/lib/utils';

interface UploadZoneProps {
  onFilesSelected: (files: File[]) => void;
}

export function UploadZone({ onFilesSelected }: Readonly<UploadZoneProps>) {
  const [isDragging, setIsDragging] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  /**
   * Filters the given files down to PDFs only, then passes them to `onFilesSelected`.
   * Does nothing if no PDFs are found.
   */
  function handleFiles(fileList: FileList | null) {
    if (!fileList) return;
    const pdfs = Array.from(fileList).filter((f) => f.type === 'application/pdf');
    if (pdfs.length > 0) onFilesSelected(pdfs);
  }

  /**
   * Allows dropping on this element and turns on the "dragging" visual state.
   * Fires repeatedly while a file is dragged over the drop zone.
   */
  function handleDragOver(e: React.DragEvent<HTMLButtonElement>) {
    e.preventDefault();
    setIsDragging(true);
  }

  /**
   * Allows dropping on this element and turns on the "dragging" visual state.
   * Fires once when a dragged file first enters the drop zone.
   */
  function handleDragEnter(e: React.DragEvent<HTMLButtonElement>) {
    e.preventDefault();
    setIsDragging(true);
  }

  /**
   * Turns off the "dragging" visual state.
   * Fires once when a dragged file leaves the drop zone without being dropped.
   */
  function handleDragLeave(e: React.DragEvent<HTMLButtonElement>) {
    e.preventDefault();
    setIsDragging(false);
  }

  /**
   * Prevents the browser from opening the dropped file, turns off the "dragging" visual
   * state, and passes the dropped files to `handleFiles`.
   * Fires once when the user releases a dragged file over the drop zone.
   */
  function handleDrop(e: React.DragEvent<HTMLButtonElement>) {
    e.preventDefault();
    setIsDragging(false);
    handleFiles(e.dataTransfer.files);
  }

  /**
   * Opens the native file picker by clicking the hidden file input.
   */
  function handleClick() {
    inputRef.current?.click();
  }

  /**
   * Passes the selected files to `handleFiles`, then clears the input so the
   * same file can be re-selected later.
   * Fires when the user picks files in the native file picker.
   */
  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    handleFiles(e.target.files);
    // Reset so the same file can be re-selected
    e.target.value = '';
  }

  return (
    <>
      <input
        ref={inputRef}
        type="file"
        accept=".pdf"
        multiple
        tabIndex={-1}
        aria-hidden="true"
        className="hidden"
        onChange={handleChange}
      />
      <button
        type="button"
        aria-label="Upload PDF files"
        className={cn(
          'w-full min-h-20 flex flex-col items-center justify-center gap-1 rounded-md border border-dashed px-3 py-2 text-center transition-colors cursor-pointer select-none',
          isDragging
            ? 'border-primary bg-primary/5 text-primary'
            : 'border-border text-muted-foreground hover:border-muted-foreground hover:text-foreground',
        )}
        onDragOver={handleDragOver}
        onDragEnter={handleDragEnter}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={handleClick}
      >
        <Upload className="h-5 w-5" />
        <span className="text-xs font-medium">Drop PDFs here or click to browse</span>
        <span className="text-[10px] text-muted-foreground">
          PDF files only · Multiple files supported
        </span>
      </button>
    </>
  );
}
