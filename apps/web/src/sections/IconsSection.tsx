import * as React from "react";
import {
  Badge,
  GOV_ICONS,
  GOV_ICON_META,
  GOV_ICON_NAMES,
  Input,
  type GovIconCategory,
} from "gov-ui";
import type { Locale } from "../i18n";

const CATEGORIES: Array<{ id: "all" | GovIconCategory; vi: string; en: string }> = [
  { id: "all", vi: "Tất cả (68)", en: "All (68)" },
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

  return (
    <section className="space-y-5">
      <div className="gov-card p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-xl font-bold text-[var(--gov-text)]">
              {locale === "vi"
                ? `68 Biểu tượng Hành chính & Học thuật (gov-ui/icons)`
                : `68 Custom Civic & Academic Vector Icons (gov-ui/icons)`}
            </h2>
            <p className="text-sm text-[var(--gov-muted)] mt-1">
              {locale === "vi"
                ? "Nét 1.75px chuẩn mực, không rối mắt — nhấp vào bất kỳ biểu tượng nào để sao chép thẻ JSX."
                : "Crisp 1.75px stroke institutional SVG icons — click any icon to copy its JSX snippet."}
            </p>
          </div>
          <Badge variant="primary" className="gov-tabular">
            {filtered.length} / {GOV_ICON_NAMES.length}
          </Badge>
        </div>

        <div className="flex flex-col md:flex-row gap-3 justify-between">
          <Input
            aria-label="Tìm kiếm biểu tượng"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={locale === "vi" ? "Tìm biểu tượng (VD: dấu, văn bằng, VNeID)..." : "Search icons..."}
            className="md:max-w-sm"
          />
          <div className="flex flex-wrap gap-1.5">
            {CATEGORIES.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => setCat(c.id)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-[var(--gov-radius-sm)] border cursor-pointer ${
                  cat === c.id
                    ? "bg-[var(--gov-primary)] text-[var(--gov-primary-fg)] border-[var(--gov-primary)]"
                    : "bg-[var(--gov-surface)] text-[var(--gov-text)] border-[var(--gov-border)] hover:bg-[var(--gov-surface-alt)]"
                }`}
              >
                {locale === "vi" ? c.vi : c.en}
              </button>
            ))}
          </div>
        </div>
      </div>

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
              className="gov-card p-3.5 text-left flex flex-col items-center justify-center gap-2 text-center hover:border-[var(--gov-primary)] cursor-pointer transition-colors"
            >
              <Icon size={24} className="text-[var(--gov-primary)]" />
              <div className="text-xs font-bold text-[var(--gov-text)] leading-tight">
                {isCopied ? "✓ Đã chép JSX" : locale === "vi" ? meta.labelVi : meta.labelEn}
              </div>
              <div className="font-mono text-[10px] text-[var(--gov-muted)] truncate max-w-full">
                {name}
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
