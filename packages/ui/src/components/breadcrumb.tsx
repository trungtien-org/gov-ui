/**
 * @registry name="breadcrumb" type="ui" title="Breadcrumb" description="Accessible hierarchical breadcrumb trail (GOV.UK / DSFR Fil d'Ariane style) for deep public service and faculty portals." dependencies=""
 */
import * as React from "react";
import { cn } from "../lib/cn";

export interface BreadcrumbItem {
  label: string;
  href?: string;
  onClick?: () => void;
}

export interface BreadcrumbProps extends React.HTMLAttributes<HTMLElement> {
  items: BreadcrumbItem[];
  separator?: string;
}

export function Breadcrumb({
  items,
  separator = "/",
  className,
  ...props
}: BreadcrumbProps) {
  return (
    <nav aria-label="Đường dẫn điều hướng" className={cn("text-sm", className)} {...props}>
      <ol className="flex flex-wrap items-center gap-1.5 text-[var(--gov-muted)]">
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={`${item.label}-${idx}`} className="inline-flex items-center gap-1.5">
              {idx > 0 && (
                <span aria-hidden="true" className="opacity-60">
                  {separator}
                </span>
              )}
              {isLast ? (
                <span aria-current="page" className="font-semibold text-[var(--gov-text)]">
                  {item.label}
                </span>
              ) : item.href ? (
                <a
                  href={item.href}
                  onClick={(e) => {
                    if (item.onClick) {
                      e.preventDefault();
                      item.onClick();
                    }
                  }}
                  className="text-[var(--gov-link)] underline underline-offset-4 hover:opacity-80"
                >
                  {item.label}
                </a>
              ) : (
                <button
                  type="button"
                  onClick={item.onClick}
                  className="text-[var(--gov-link)] underline underline-offset-4 hover:opacity-80 cursor-pointer"
                >
                  {item.label}
                </button>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

export const Breadcrumbs = Breadcrumb;
