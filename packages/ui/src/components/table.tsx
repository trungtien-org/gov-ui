/**
 * @registry name="table" type="ui" title="Table" description="Clean authoritative HTML table primitives with 40px default rows (32px compact in admin-ops), tabular numerals, and quiet neutral headers." dependencies=""
 */
import * as React from "react";
import { cn } from "../lib/cn";

export function Table({ className, ...props }: React.TableHTMLAttributes<HTMLTableElement>) {
  return (
    <div className="w-full overflow-x-auto rounded-[var(--gov-radius-control)] border border-[var(--gov-border)] bg-[var(--gov-surface)]">
      <table
        className={cn("w-full border-collapse text-left text-[0.8125rem] gov-tabular", className)}
        {...props}
      />
    </div>
  );
}

export function TableHeader({
  className,
  ...props
}: React.HTMLAttributes<HTMLTableSectionElement>) {
  return (
    <thead
      className={cn(
        "bg-[var(--gov-surface-alt)]/55 border-b border-[var(--gov-border)] text-xs font-medium text-[var(--gov-muted)]",
        className,
      )}
      {...props}
    />
  );
}

export function TableBody({
  className,
  ...props
}: React.HTMLAttributes<HTMLTableSectionElement>) {
  return <tbody className={cn("divide-y divide-[var(--gov-border)]", className)} {...props} />;
}

export function TableRow({ className, ...props }: React.HTMLAttributes<HTMLTableRowElement>) {
  return (
    <tr
      className={cn(
        "h-[var(--gov-row-h)] hover:bg-[var(--gov-surface-alt)]/45 transition-colors duration-[var(--gov-dur-fast)] ease-[var(--gov-ease-out)]",
        className,
      )}
      {...props}
    />
  );
}

export function TableHead({ className, ...props }: React.ThHTMLAttributes<HTMLTableCellElement>) {
  return <th className={cn("px-3.5 py-2 font-medium whitespace-nowrap", className)} {...props} />;
}

export function TableCell({ className, ...props }: React.TdHTMLAttributes<HTMLTableCellElement>) {
  return <td className={cn("px-3.5 py-2 text-[var(--gov-text)] align-middle", className)} {...props} />;
}
