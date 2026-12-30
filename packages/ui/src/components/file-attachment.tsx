/**
 * @registry name="file-attachment" type="ui" title="FileAttachment" description="Compact single-row document attachment item displaying file format badge, tabular byte size, CA digital signature verification status, and touch-safe preview/download/remove actions." dependencies=""
 */
import {
  AttachmentClipIcon,
  DownloadFileIcon,
  EyeInspectIcon,
  StampVerifyIcon,
  XCircleIcon,
} from "../icons";
import { cn } from "../lib/cn";

export interface FileAttachmentProps {
  name: string;
  sizeBytes?: number;
  fileType?: "PDF" | "DOCX" | "XML" | "XLSX" | string;
  signedBy?: string;
  signedPrefix?: string;
  status?: "ready" | "uploading" | "error";
  statusLabel?: string;
  progress?: number;
  onPreview?: () => void;
  onDownload?: () => void;
  onRemove?: () => void;
  previewLabel?: string;
  downloadLabel?: string;
  removeLabel?: string;
  className?: string;
}

function formatBytes(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes < 0) return "0 B";
  if (bytes < 1024) return `${Math.round(bytes)} B`;
  const kb = bytes / 1024;
  if (kb < 1024) return `${Math.round(kb)} KB`;
  return `${(kb / 1024).toFixed(1)} MB`;
}

export function FileAttachment({
  name,
  sizeBytes,
  fileType,
  signedBy,
  signedPrefix = "Đã ký",
  status = "ready",
  statusLabel,
  progress,
  onPreview,
  onDownload,
  onRemove,
  previewLabel = "Xem trước",
  downloadLabel = "Tải xuống",
  removeLabel = "Gỡ tệp",
  className,
}: FileAttachmentProps) {
  const inferredType =
    fileType ??
    (name.includes(".") ? name.split(".").pop()?.toUpperCase().slice(0, 4) : "FILE") ??
    "FILE";

  const resolvedStatusLabel =
    statusLabel ??
    (status === "uploading"
      ? progress !== undefined
        ? `Đang tải ${Math.round(progress)}%`
        : "Đang tải lên..."
      : status === "error"
        ? "Tải lên thất bại"
        : "");

  return (
    <div
      className={cn(
        "w-full min-w-0 gov-concentric-inner bg-[var(--gov-surface-alt)]/60 px-3 py-2.5 flex flex-wrap sm:flex-nowrap items-center justify-between gap-3 transition-colors duration-[var(--gov-dur-fast)] ease-[var(--gov-ease-out)]",
        status === "error" && "bg-[var(--gov-danger-soft)]",
        className,
      )}
    >
      <div className="flex items-center gap-2.5 min-w-0 flex-1">
        <span
          aria-hidden="true"
          className="inline-flex w-12 h-8 shrink-0 items-center justify-center rounded-[var(--gov-radius-sm)] bg-[var(--gov-surface)] text-[0.6875rem] font-mono font-semibold text-[var(--gov-text)] shadow-xs"
        >
          {inferredType}
        </span>

        <div className="min-w-0 flex-1 space-y-0.5">
          <div className="flex items-center gap-1.5 min-w-0">
            <AttachmentClipIcon size={13} className="shrink-0 text-[var(--gov-muted)]" />
            <span className="truncate text-[0.8125rem] font-medium text-[var(--gov-text)]">
              {name}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-0.5 text-[0.6875rem] text-[var(--gov-muted)] gov-tabular">
            {sizeBytes !== undefined && <span>{formatBytes(sizeBytes)}</span>}
            {signedBy && (
              <span className="inline-flex items-center gap-1 font-medium text-[var(--gov-success-fg)]">
                <StampVerifyIcon size={12} className="shrink-0" />
                <span>
                  {signedPrefix} {signedBy}
                </span>
              </span>
            )}
            {resolvedStatusLabel && (
              <span
                className={cn(
                  "font-medium",
                  status === "error" ? "text-[var(--gov-danger-fg)]" : "text-[var(--gov-info-fg)]",
                )}
              >
                {resolvedStatusLabel}
              </span>
            )}
          </div>

          {status === "uploading" && progress !== undefined && (
            <div
              role="progressbar"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={Math.min(100, Math.max(0, Math.round(progress)))}
              aria-label={`${name} ${Math.round(progress)}%`}
              className="mt-1 h-1 w-full rounded-full bg-[var(--gov-border)] overflow-hidden"
            >
              <div
                className="h-full rounded-full bg-[var(--gov-info)] transition-[width] duration-[var(--gov-dur)] ease-[var(--gov-ease-out)] motion-reduce:transition-none"
                style={{ width: `${Math.min(100, Math.max(0, progress))}%` }}
              />
            </div>
          )}
        </div>
      </div>

      {(onPreview || onDownload || onRemove) && (
        <div className="flex items-center gap-1 shrink-0">
          {onPreview && (
            <button
              type="button"
              onClick={onPreview}
              aria-label={`${previewLabel}: ${name}`}
              className="gov-touch-target inline-flex h-[var(--gov-ctrl-h-sm)] w-[var(--gov-ctrl-h-sm)] items-center justify-center rounded-[var(--gov-radius-control)] bg-[var(--gov-surface)] text-[var(--gov-muted)] hover:text-[var(--gov-text)] shadow-xs cursor-pointer transition-colors duration-[var(--gov-dur-fast)] ease-[var(--gov-ease-out)]"
            >
              <EyeInspectIcon size={15} />
            </button>
          )}
          {onDownload && (
            <button
              type="button"
              onClick={onDownload}
              aria-label={`${downloadLabel}: ${name}`}
              className="gov-touch-target inline-flex h-[var(--gov-ctrl-h-sm)] w-[var(--gov-ctrl-h-sm)] items-center justify-center rounded-[var(--gov-radius-control)] bg-[var(--gov-surface)] text-[var(--gov-muted)] hover:text-[var(--gov-primary)] shadow-xs cursor-pointer transition-colors duration-[var(--gov-dur-fast)] ease-[var(--gov-ease-out)]"
            >
              <DownloadFileIcon size={15} />
            </button>
          )}
          {onRemove && (
            <button
              type="button"
              onClick={onRemove}
              aria-label={`${removeLabel}: ${name}`}
              className="gov-touch-target inline-flex h-[var(--gov-ctrl-h-sm)] w-[var(--gov-ctrl-h-sm)] items-center justify-center rounded-[var(--gov-radius-control)] bg-[var(--gov-surface)] text-[var(--gov-muted)] hover:text-[var(--gov-danger-fg)] shadow-xs cursor-pointer transition-colors duration-[var(--gov-dur-fast)] ease-[var(--gov-ease-out)]"
            >
              <XCircleIcon size={15} />
            </button>
          )}
        </div>
      )}
    </div>
  );
}
