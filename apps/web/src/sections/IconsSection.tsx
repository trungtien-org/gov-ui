import * as React from "react";
import {
  Badge,
  GOV_ICONS,
  GOV_ICON_META,
  GOV_ICON_NAMES,
  Input,
  type GovIconCategory,
} from "@trungtien-org/gov-ui";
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
    <section className="space-y-6">
      <div className="space-y-4">
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <div className="space-y-1">
            <h1 className="text-[20px] sm:text-[22px] font-semibold tracking-tight text-[var(--gov-text)]">
              {locale === "vi"
                ? "68 Biểu tượng Hành chính & Học thuật"
                : "68 Civic & Academic Vector Icons"}
            </h1>
            <p className="text-[13px] text-[var(--gov-muted)] max-w-[65ch]">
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
            placeholder={locale === "vi" ? "Tìm biểu tượng (VD: dấu, văn bằng, SSO)..." : "Search icons..."}
            className="md:max-w-xs"
          />
          <div className="flex flex-wrap gap-1">
            {CATEGORIES.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => setCat(c.id)}
                className={`h-8 px-3 text-[12px] font-medium rounded-[var(--gov-radius-control)] border cursor-pointer transition-colors duration-[var(--gov-dur-fast)] ease-[var(--gov-ease-out)] ${
                  cat === c.id
                    ? "bg-[var(--gov-primary)] text-[var(--gov-primary-fg)] border-[var(--gov-primary)]"
                    : "bg-[var(--gov-surface)] text-[var(--gov-muted)] border-[var(--gov-border)] hover:text-[var(--gov-text)] hover:bg-[var(--gov-surface-alt)]"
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
              className="gov-card p-3.5 flex flex-col items-center justify-center gap-2 text-center hover:border-[var(--gov-border-strong)] cursor-pointer transition-colors duration-[var(--gov-dur-fast)] ease-[var(--gov-ease-out)]"
            >
              <Icon size={20} className="text-[var(--gov-text)]" />
              <div className="text-[12px] font-medium text-[var(--gov-text)] leading-tight">
                {isCopied ? "✓ Đã chép" : locale === "vi" ? meta.labelVi : meta.labelEn}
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
