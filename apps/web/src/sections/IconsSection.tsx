import * as React from "react";
import {
  Badge,
  Button,
  EmptyState,
  FilterChipBar,
  GOV_ICONS,
  GOV_ICON_META,
  GOV_ICON_NAMES,
  Input,
  type GovIconCategory,
} from "@trungtien-org/gov-ui";
import type { Locale } from "../i18n";

const CATEGORIES: Array<{ id: "all" | GovIconCategory; vi: string; en: string }> = [
  { id: "all", vi: "Tất cả", en: "All" },
  { id: "governance", vi: "Cơ quan & Hành chính", en: "Governance" },
  { id: "academic", vi: "Đại học & Đào tạo", en: "Academic" },
  { id: "documents", vi: "Văn bản NĐ30 & CA", en: "Documents & CA" },
  { id: "accessibility", vi: "Trợ năng WCAG", en: "Accessibility" },
  { id: "workflow", vi: "Quy trình & Tra cứu", en: "Workflow" },
  { id: "interface", vi: "Giao diện Cổng", en: "Interface" },
];

export function IconsSection({ locale }: { locale: Locale }) {
  const [query, setQuery] = React.useState("");
  const [cat, setCat] = React.useState<"all" | GovIconCategory>("all");
  const [copied, setCopied] = React.useState<string | null>(null);

  const filtered = GOV_ICON_NAMES.filter((name) => {
    const meta = GOV_ICON_META[name];
    if (cat !== "all" && meta.category !== cat) return false;
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return (
      name.toLowerCase().includes(q) ||
      meta.labelVi.toLowerCase().includes(q) ||
      meta.labelEn.toLowerCase().includes(q)
    );
  });

  const countFor = (id: "all" | GovIconCategory) =>
    id === "all"
      ? GOV_ICON_NAMES.length
      : GOV_ICON_NAMES.filter((name) => GOV_ICON_META[name].category === id).length;

  return (
    <section className="space-y-6">
      <div className="space-y-4">
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <div className="space-y-1">
            <h1 className="text-xl sm:text-[1.375rem] font-semibold tracking-tight text-[var(--gov-text)]">
              {locale === "vi"
                ? "68 Biểu tượng Hành chính & Học thuật"
                : "68 Civic & Academic Vector Icons"}
            </h1>
            <p className="text-[0.8125rem] text-[var(--gov-muted)] max-w-[65ch]">
              {locale === "vi"
                ? "Nét mảnh chuẩn mực, đồng nhất quang học — nhấp vào bất kỳ biểu tượng nào để sao chép thẻ JSX."
                : "Crisp optically balanced institutional SVG icons — click any icon to copy its JSX snippet."}
            </p>
          </div>
          <Badge variant="default" size="sm" className="gov-tabular font-mono">
            {filtered.length} / {GOV_ICON_NAMES.length}
          </Badge>
        </div>

        <div className="flex flex-col md:flex-row gap-2.5 items-stretch md:items-center justify-between">
          <Input
            aria-label={locale === "vi" ? "Tìm kiếm biểu tượng" : "Search icons"}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={
              locale === "vi"
                ? "Tìm biểu tượng (VD: dấu, văn bằng, SSO)..."
                : "Search icons (e.g. seal, diploma, SSO)..."
            }
            className="md:max-w-xs"
          />
          <FilterChipBar
            ariaLabel={locale === "vi" ? "Lọc nhóm biểu tượng" : "Filter icon category"}
            value={cat}
            onValueChange={(next) => setCat(String(next) as "all" | GovIconCategory)}
            onReset={
              cat !== "all" || query.trim() !== ""
                ? () => {
                    setQuery("");
                    setCat("all");
                  }
                : undefined
            }
            resetLabel={locale === "vi" ? "Đặt lại" : "Reset"}
            liveSummary={
              locale === "vi"
                ? `Hiển thị ${filtered.length} biểu tượng`
                : `Showing ${filtered.length} icons`
            }
            options={CATEGORIES.map((c) => ({
              value: c.id,
              label: locale === "vi" ? c.vi : c.en,
              count: countFor(c.id),
            }))}
          />
        </div>
      </div>

      <span role="status" aria-live="polite" className="sr-only">
        {copied
          ? locale === "vi"
            ? `Đã sao chép <${copied} size={20} />`
            : `Copied <${copied} size={20} />`
          : ""}
      </span>

      {filtered.length === 0 ? (
        <EmptyState
          title={
            locale === "vi"
              ? "Không tìm thấy biểu tượng phù hợp."
              : "No matching icons found."
          }
          description={
            locale === "vi"
              ? "Thử từ khóa khác hoặc đặt lại bộ lọc nhóm biểu tượng."
              : "Try another keyword or reset the icon category filter."
          }
          action={
            <Button
              size="sm"
              variant="outline"
              onClick={() => {
                setQuery("");
                setCat("all");
              }}
            >
              {locale === "vi" ? "Đặt lại bộ lọc" : "Reset filters"}
            </Button>
          }
        />
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
          {filtered.map((name) => {
            const Icon = GOV_ICONS[name];
            const meta = GOV_ICON_META[name];
            const isCopied = copied === name;
            return (
              <button
                key={name}
                type="button"
                onClick={async () => {
                  try {
                    await navigator.clipboard.writeText(`<${name} size={20} />`);
                  } catch {
                    // ignore
                  }
                  setCopied(name);
                  window.setTimeout(() => setCopied(null), 1500);
                }}
                className="gov-card p-3.5 flex flex-col items-center justify-center gap-2 text-center hover:border-[var(--gov-border-strong)] cursor-pointer transition-colors duration-[var(--gov-dur-fast)] ease-[var(--gov-ease-out)]"
              >
                <Icon size={20} className="text-[var(--gov-text)]" />
                <div className="text-xs font-medium text-[var(--gov-text)] leading-tight">
                  {isCopied
                    ? locale === "vi"
                      ? "✓ Đã chép"
                      : "✓ Copied"
                    : locale === "vi"
                      ? meta.labelVi
                      : meta.labelEn}
                </div>
                <div className="font-mono text-[0.625rem] text-[var(--gov-muted)] truncate max-w-full">
                  {name}
                </div>
              </button>
            );
          })}
        </div>
      )}
    </section>
  );
}
