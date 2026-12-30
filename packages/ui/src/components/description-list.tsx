/**
 * @registry name="description-list" type="ui" title="DescriptionList" description="Accessible key-value metadata summary list (<dl>/<dt>/<dd>) for dossiers, decrees, and student records with tabular numerals, responsive columns, and optional one-click copy." dependencies=""
 */
import * as React from "react";
import { CheckCircleIcon, CopyCodeIcon } from "../icons";
import { cn } from "../lib/cn";

export interface DescriptionItem {
  label: string;
  value: React.ReactNode;
  copyValue?: string;
  mono?: boolean;
  span?: 1 | 2;
}

export interface DescriptionListProps extends React.HTMLAttributes<HTMLDListElement> {
  items: DescriptionItem[];
  columns?: 1 | 2 | 3;
  layout?: "stacked" | "horizontal";
  divided?: boolean;
  compact?: boolean;
  copyLabel?: string;
  copiedLabel?: string;
}

const COLUMN_CLASSES: Record<1 | 2 | 3, string> = {
  1: "grid-cols-1",
  2: "grid-cols-1 sm:grid-cols-2",
  3: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3",
};

export function DescriptionList({
  items,
  columns = 2,
  layout = "stacked",
  divided = true,
  compact = false,
  copyLabel = "Sao chép",
  copiedLabel = "Đã chép",
  className,
  ...props
}: DescriptionListProps) {
  const [copiedKey, setCopiedKey] = React.useState<string | null>(null);
  const [copyError, setCopyError] = React.useState(false);
  const timerRef = React.useRef<number | null>(null);

  React.useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  const handleCopy = async (key: string, text: string) => {
    try {
      if (!navigator.clipboard?.writeText) throw new Error("Clipboard unavailable");
      await navigator.clipboard.writeText(text);
      setCopyError(false);
      setCopiedKey(key);
    } catch {
      setCopiedKey(null);
      setCopyError(true);
    }
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => {
      setCopiedKey(null);
      setCopyError(false);
    }, 1800);
  };

  return (
    <>
      <dl
        className={cn(
          "grid w-full min-w-0",
          COLUMN_CLASSES[columns],
          divided ? "divide-y divide-[var(--gov-border)] sm:divide-y-0 sm:gap-y-0" : compact ? "gap-3" : "gap-4",
          className,
        )}
        {...props}
      >
        {items.map((item, idx) => {
          const itemKey = `${item.label}-${idx}`;
          const isCopied = copiedKey === itemKey;
          const spanClass =
            item.span === 2 && columns >= 2 ? "sm:col-span-2" : undefined;

          return (
            <div
              key={itemKey}
              className={cn(
                "min-w-0",
                divided && "border-b border-[var(--gov-border)]/70 last:border-b-0 sm:border-b sm:pr-4",
                compact ? "py-2" : "py-2.5",
                layout === "horizontal"
                  ? "flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 sm:gap-4"
                  : "space-y-0.5",
                spanClass,
              )}
            >
              <dt className="text-xs font-medium text-[var(--gov-muted)] shrink-0">
                {item.label}
              </dt>
              <dd
                className={cn(
                  "min-w-0 flex items-center gap-1.5 text-[0.8125rem] font-medium text-[var(--gov-text)] break-words",
                  item.mono && "font-mono gov-tabular",
                  layout === "horizontal" && "sm:justify-end sm:text-right",
                )}
              >
                <span className="min-w-0 break-words">{item.value}</span>
                {item.copyValue && (
                  <button
                    type="button"
                    onClick={() => handleCopy(itemKey, item.copyValue!)}
                    aria-label={`${copyLabel} ${item.label}`}
                    className={cn(
                      "gov-touch-target inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-[var(--gov-radius-sm)] cursor-pointer transition-colors duration-[var(--gov-dur-fast)] ease-[var(--gov-ease-out)]",
                      isCopied
                        ? "bg-[var(--gov-success-soft)] text-[var(--gov-success-fg)]"
                        : "text-[var(--gov-muted)] hover:bg-[var(--gov-surface-alt)] hover:text-[var(--gov-text)]",
                    )}
                  >
                    {isCopied ? (
                      <CheckCircleIcon size={13} />
                    ) : (
                      <CopyCodeIcon size={13} />
                    )}
                  </button>
                )}
              </dd>
            </div>
          );
        })}
      </dl>
      <span role="status" aria-live="polite" className="sr-only">
        {copiedKey ? copiedLabel : copyError ? "Không thể sao chép vào bộ nhớ tạm" : ""}
      </span>
    </>
  );
}
