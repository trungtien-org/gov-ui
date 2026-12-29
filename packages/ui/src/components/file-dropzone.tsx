/**
 * @registry name="file-dropzone" type="ui" title="File Dropzone" description="Accessible dossier attachment upload zone supporting PDF/DOCX/XML signed document verification." dependencies=""
 */
import * as React from "react";
import { cn } from "../lib/cn";

export interface UploadedFileItem {
  name: string;
  sizeLabel: string;
}

export interface FileDropzoneProps {
  accept?: string;
  maxSizeNote?: string;
  initialFiles?: UploadedFileItem[];
  onFilesChange?: (files: UploadedFileItem[]) => void;
  className?: string;
}

export function FileDropzone({
  accept = ".pdf,.docx,.jpg,.png,.xml",
  maxSizeNote = "Chấp nhận PDF, DOCX, JPG, XML ký số — tối đa 15 MB/tệp",
  initialFiles = [],
  onFilesChange,
  className,
}: FileDropzoneProps) {
  const [files, setFiles] = React.useState<UploadedFileItem[]>(initialFiles);
  const inputRef = React.useRef<HTMLInputElement>(null);

  const addFileList = (list: FileList | null) => {
    if (!list || list.length === 0) return;
    const added: UploadedFileItem[] = Array.from(list).map((f) => ({
      name: f.name,
      sizeLabel: `${Math.max(1, Math.round(f.size / 1024))} KB`,
    }));
    const next = [...files, ...added];
    setFiles(next);
    onFilesChange?.(next);
  };

  return (
    <div className={cn("space-y-2.5", className)}>
      <div
        onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => {
          e.preventDefault();
          addFileList(e.dataTransfer.files);
        }}
        className="rounded-[var(--gov-radius-control)] border border-dashed border-[var(--gov-border-strong)] bg-[var(--gov-surface-alt)]/50 p-5 text-center"
      >
        <input
          ref={inputRef}
          type="file"
          accept={accept}
          multiple
          className="sr-only"
          onChange={(e) => addFileList(e.target.files)}
        />
        <div className="text-sm font-semibold text-[var(--gov-text)]">
          Kéo thả tài liệu hồ sơ vào đây hoặc chọn từ máy tính
        </div>
        <div className="text-xs text-[var(--gov-muted)] mt-1">{maxSizeNote}</div>
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          className="mt-3 px-3.5 py-1.5 text-xs font-semibold rounded-[var(--gov-radius-sm)] border border-[var(--gov-border-strong)] bg-[var(--gov-surface)] text-[var(--gov-text)] hover:bg-[var(--gov-surface-alt)] cursor-pointer"
        >
          Chọn tệp đính kèm
        </button>
      </div>
      {files.length > 0 && (
        <ul className="divide-y divide-[var(--gov-border)] rounded-[var(--gov-radius-sm)] border border-[var(--gov-border)] bg-[var(--gov-surface)] text-xs">
          {files.map((f, idx) => (
            <li
              key={`${f.name}-${idx}`}
              className="flex items-center justify-between gap-2 px-3 py-2"
            >
              <span className="font-medium text-[var(--gov-text)] truncate">{f.name}</span>
              <div className="flex items-center gap-2 shrink-0">
                <span className="font-mono text-[var(--gov-muted)]">{f.sizeLabel}</span>
                <button
                  type="button"
                  onClick={() => {
                    const next = files.filter((_, i) => i !== idx);
                    setFiles(next);
                    onFilesChange?.(next);
                  }}
                  aria-label={`Xóa ${f.name}`}
                  className="text-[var(--gov-danger)] font-semibold cursor-pointer"
                >
                  ✕
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
