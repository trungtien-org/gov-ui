/**
 * @registry name="pagination" type="ui" title="Pagination" description="Accessible numeric pagination control for public document repositories, notices, and administrative tables." dependencies=""
 */
import { cn } from "../lib/cn";

export interface PaginationProps {
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  className?: string;
}

export function Pagination({
  page,
  totalPages,
  onPageChange,
  className,
}: PaginationProps) {
  const pages = Array.from({ length: Math.max(1, totalPages) }, (_, i) => i + 1);

  return (
    <nav
      aria-label="Phân trang"
      className={cn("inline-flex flex-wrap items-center gap-1.5 gov-tabular", className)}
    >
      <button
        type="button"
        disabled={page <= 1}
        onClick={() => onPageChange(page - 1)}
        className="h-9 px-3 text-xs font-semibold rounded-[var(--gov-radius-sm)] border border-[var(--gov-border-strong)] bg-[var(--gov-surface)] text-[var(--gov-text)] disabled:opacity-40 cursor-pointer"
      >
        ← Trước
      </button>
      {pages.map((p) => (
        <button
          key={p}
          type="button"
          aria-current={p === page ? "page" : undefined}
          onClick={() => onPageChange(p)}
          className={cn(
            "h-9 min-w-9 px-2.5 text-xs font-semibold rounded-[var(--gov-radius-sm)] border cursor-pointer",
            p === page
              ? "bg-[var(--gov-primary)] text-[var(--gov-primary-fg)] border-[var(--gov-primary)]"
              : "bg-[var(--gov-surface)] text-[var(--gov-text)] border-[var(--gov-border)] hover:bg-[var(--gov-surface-alt)]",
          )}
        >
          {p}
        </button>
      ))}
      <button
        type="button"
        disabled={page >= totalPages}
        onClick={() => onPageChange(page + 1)}
        className="h-9 px-3 text-xs font-semibold rounded-[var(--gov-radius-sm)] border border-[var(--gov-border-strong)] bg-[var(--gov-surface)] text-[var(--gov-text)] disabled:opacity-40 cursor-pointer"
      >
        Sau →
      </button>
    </nav>
  );
}
