import * as React from "react";
import {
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
  const [copyError, setCopyError] = React.useState<string | null>(null);
  const timerRef = React.useRef<number | null>(null);
  const vi = locale === "vi";

  React.useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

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
      <div className="gov-page-rule pb-5 space-y-4">
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <div className="space-y-1.5">
            <h1 className="text-2xl sm:text-[1.75rem] font-semibold tracking-tight text-[var(--gov-text)]">
              {vi ? "68 Biểu tượng Hành chính & Học thuật" : "68 Civic & Academic Vector Icons"}
            </h1>
            <p className="text-sm leading-relaxed text-[var(--gov-muted)] max-w-[68ch]">
              {vi
                ? "Nét mảnh chuẩn mực, đồng nhất quang học — nhấp vào bất kỳ biểu tượng nào để sao chép thẻ JSX."
                : "Crisp optically balanced institutional SVG icons — click any icon to copy its JSX snippet."}
            </p>
          </div>
          <span className="font-mono text-sm font-semibold text-[var(--gov-muted)] gov-tabular">
            {filtered.length} / {GOV_ICON_NAMES.length}
          </span>
        </div>

        <div className="flex flex-col lg:flex-row gap-3 items-stretch lg:items-center justify-between pt-1">
          <Input
            aria-label={vi ? "Tìm kiếm biểu tượng" : "Search icons"}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={
              vi ? "Tìm biểu tượng (VD: dấu, văn bằng, SSO)..." : "Search icons (e.g. seal, diploma, SSO)..."
            }
            className="lg:max-w-xs min-h-[44px]"
          />
          <FilterChipBar
            ariaLabel={vi ? "Lọc nhóm biểu tượng" : "Filter icon category"}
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
            resetLabel={vi ? "Đặt lại" : "Reset"}
            liveSummary={vi ? `Hiển thị ${filtered.length} biểu tượng` : `Showing ${filtered.length} icons`}
            options={CATEGORIES.map((c) => ({
              value: c.id,
              label: vi ? c.vi : c.en,
              count: countFor(c.id),
            }))}
          />
        </div>
      </div>

      <span role="status" aria-live="polite" className="sr-only">
        {copied
          ? vi
            ? `Đã sao chép <${copied} size={20} />`
            : `Copied <${copied} size={20} />`
          : copyError
            ? vi
              ? `Không thể sao chép tự động <${copyError} size={20} />`
              : `Clipboard unavailable for <${copyError} size={20} />`
            : ""}
      </span>

      {filtered.length === 0 ? (
        <div className="border-y border-[var(--gov-border)] bg-[var(--gov-surface)] py-8">
          <EmptyState
            title={vi ? "Không tìm thấy biểu tượng phù hợp." : "No matching icons found."}
            description={
              vi
                ? "Thử từ khóa khác hoặc đặt lại bộ lọc nhóm biểu tượng."
                : "Try another keyword or reset the icon category filter."
            }
            action={
              <Button
                size="sm"
                variant="outline"
                className="min-h-[44px]"
                onClick={() => {
                  setQuery("");
                  setCat("all");
                }}
              >
                {vi ? "Đặt lại bộ lọc" : "Reset filters"}
              </Button>
            }
          />
        </div>
      ) : (
        /* Architectural symbol matrix (hairline grid, zero card-wall shadows) */
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 border-t border-l border-[var(--gov-border)] bg-[var(--gov-surface)]">
          {filtered.map((name) => {
            const Icon = GOV_ICONS[name];
            const meta = GOV_ICON_META[name];
            const isCopied = copied === name;
            return (
              <button
                key={name}
                type="button"
                onClick={async () => {
                  if (timerRef.current !== null) window.clearTimeout(timerRef.current);
                  try {
                    if (!navigator.clipboard?.writeText) throw new Error("Clipboard unavailable");
                    await navigator.clipboard.writeText(`<${name} size={20} />`);
                    setCopyError(null);
                    setCopied(name);
                    timerRef.current = window.setTimeout(() => setCopied(null), 1500);
                  } catch {
                    setCopied(null);
                    setCopyError(name);
                  }
                }}
                className="min-h-[92px] p-3.5 border-r border-b border-[var(--gov-border)] flex flex-col items-center justify-center gap-2 text-center hover:bg-[var(--gov-surface-alt)] cursor-pointer transition-colors duration-[var(--gov-dur-fast)] ease-[var(--gov-ease-out)]"
              >
                <Icon size={22} className="text-[var(--gov-text)]" />
                <div className="text-xs font-medium text-[var(--gov-text)] leading-tight">
                  {isCopied
                    ? vi
                      ? "✓ Đã chép"
                      : "✓ Copied"
                    : copyError === name
                      ? vi
                        ? "Lỗi chép"
                        : "Copy failed"
                      : vi
                        ? meta.labelVi
                        : meta.labelEn}
                </div>
                <div className="font-mono text-[0.6875rem] text-[var(--gov-muted)] truncate max-w-full">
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
