/**
 * @registry name="stat-bar" type="block" title="Institutional Stat Bar" description="Quiet executive KPI strip with 12px muted labels, 22px semibold tabular numbers, and hairline dividers." dependencies=""
 */
import { cn } from "../lib/cn";

export interface StatBarItem {
  label: string;
  value: string;
  note?: string;
}

const DEFAULT_ITEMS: StatBarItem[] = [
  { label: "Thủ tục trực tuyến", value: "1.428", note: "Mức độ 4" },
  { label: "Sinh viên đang theo học", value: "38.650", note: "12 Trường / Khoa" },
  { label: "Văn bản ký số CA", value: "98,7%", note: "Nghị định 30" },
  { label: "Tiếp cận WCAG", value: "AA / AAA", note: "Đã kiểm định" },
];

export interface StatBarProps {
  items?: StatBarItem[];
  className?: string;
}

export function StatBar({ items = DEFAULT_ITEMS, className }: StatBarProps) {
  return (
    <div
      className={cn(
        "gov-card grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-[var(--gov-border)]",
        className,
      )}
    >
      {items.map((item) => (
        <div key={item.label} className="px-5 py-4">
          <div className="text-xs font-medium text-[var(--gov-muted)]">{item.label}</div>
          <div className="text-[1.375rem] font-semibold tracking-tight text-[var(--gov-text)] mt-1 gov-tabular leading-tight">
            {item.value}
          </div>
          {item.note && (
            <div className="text-[0.6875rem] text-[var(--gov-muted)] mt-1">{item.note}</div>
          )}
        </div>
      ))}
    </div>
  );
}
