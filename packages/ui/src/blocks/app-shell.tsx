/**
 * @registry name="app-shell" type="block" title="Portal App Shell" description="Authoritative government and university application frame with sidebar navigation, masthead, and main workspace region." dependencies=""
 */
import * as React from "react";
import { cn } from "../lib/cn";
import { Badge } from "../components/badge";

export interface AppShellNavItem {
  id: string;
  label: string;
  badge?: string;
}

const DEFAULT_NAV: AppShellNavItem[] = [
  { id: "overview", label: "Tổng quan Dịch vụ công" },
  { id: "dossiers", label: "Hồ sơ Một cửa", badge: "12" },
  { id: "dispatches", label: "Văn bản Đến / Đi", badge: "4" },
  { id: "directory", label: "Danh bạ Đơn vị" },
];

export interface AppShellProps {
  brand?: string;
  navItems?: AppShellNavItem[];
  children?: React.ReactNode;
  className?: string;
}

export function AppShell({
  brand = "Cổng Điều hành Trực tuyến",
  navItems = DEFAULT_NAV,
  children,
  className,
}: AppShellProps) {
  const [active, setActive] = React.useState(navItems[0]?.id ?? "overview");

  return (
    <div
      className={cn(
        "gov-card overflow-hidden grid md:grid-cols-[220px_1fr] min-h-[260px]",
        className,
      )}
    >
      <aside className="border-b md:border-b-0 md:border-r border-[var(--gov-border)] bg-[var(--gov-surface-alt)]/70 p-3 space-y-2">
        <div className="px-2.5 py-2 border-b border-[var(--gov-border)] text-xs font-semibold uppercase tracking-wide text-[var(--gov-primary-soft-fg)]">
          {brand}
        </div>
        <nav aria-label="Điều hướng phân hệ" className="space-y-1">
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              aria-current={active === item.id ? "page" : undefined}
              onClick={() => setActive(item.id)}
              className={cn(
                "w-full flex items-center justify-between px-2.5 py-2 text-xs font-semibold rounded-[var(--gov-radius-sm)] cursor-pointer text-left",
                active === item.id
                  ? "bg-[var(--gov-primary)] text-[var(--gov-primary-fg)]"
                  : "text-[var(--gov-text)] hover:bg-[var(--gov-surface)]",
              )}
            >
              <span>{item.label}</span>
              {item.badge && (
                <Badge size="sm" variant={active === item.id ? "accent" : "default"}>
                  {item.badge}
                </Badge>
              )}
            </button>
          ))}
        </nav>
      </aside>
      <main className="p-4 bg-[var(--gov-surface)]">
        {children ?? (
          <div className="space-y-2">
            <div className="text-xs font-mono text-[var(--gov-muted)] uppercase">
              Phân hệ đang mở: {active}
            </div>
            <div className="text-sm font-semibold text-[var(--gov-text)]">
              {navItems.find((n) => n.id === active)?.label}
            </div>
            <p className="text-xs text-[var(--gov-muted)] leading-relaxed">
              Khung ứng dụng chuẩn hóa thanh điều hướng cố định, hỗ trợ đọc bằng bàn phím và thích ứng
              toàn bộ 5 biến thể thể chế của Gov UI.
            </p>
          </div>
        )}
      </main>
    </div>
  );
}
