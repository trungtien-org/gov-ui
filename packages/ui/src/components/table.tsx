/**
 * @registry name="table" type="ui" title="Table" description="Clean authoritative HTML table primitives with tabular numerals, shaded institutional headers, and horizontal overflow protection." dependencies=""
 */
import * as React from "react";
import { cn } from "../lib/cn";

export function Table({ className, ...props }: React.TableHTMLAttributes<HTMLTableElement>) {
  return (
    <div className="w-full overflow-x-auto rounded-[var(--gov-radius-sm)] border border-[var(--gov-border)] bg-[var(--gov-surface)]">
      <table
        className={cn("w-full border-collapse text-left text-sm gov-tabular", className)}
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
      className={cn("gov-card-header-surface text-xs font-bold text-[var(--gov-text)]", className)}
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
      className={cn("hover:bg-[var(--gov-surface-alt)]/60 transition-colors", className)}
      {...props}
    />
  );
}

export function TableHead({ className, ...props }: React.ThHTMLAttributes<HTMLTableCellElement>) {
  return <th className={cn("px-3.5 py-2.5 font-bold whitespace-nowrap", className)} {...props} />;
}

export function TableCell({ className, ...props }: React.TdHTMLAttributes<HTMLTableCellElement>) {
  return <td className={cn("px-3.5 py-2.5 text-[var(--gov-text)] align-middle", className)} {...props} />;
}
