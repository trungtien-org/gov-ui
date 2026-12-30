import { Button, GOV_THEME_META, useGov, type GovTheme } from "@trungtien-org/gov-ui";
import { SHOWCASE_BLOCK_ITEMS } from "../data/showcase-blocks";
import { ShowcaseCard } from "../components/ShowcaseCard";
import type { Locale } from "../i18n";

const TEMPLATE_THEMES: GovTheme[] = ["gov-portal", "university", "admin-ops"];

export function TemplatesSection({
  locale,
  onNavigatePath,
}: {
  locale: Locale;
  onNavigatePath?: (path: string) => void;
}) {
  const { theme, setTheme } = useGov();
  const templates = SHOWCASE_BLOCK_ITEMS.filter((i) => i.kind === "template");

  return (
    <section className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-1">
          <h1 className="text-xl sm:text-[1.375rem] font-semibold tracking-tight text-[var(--gov-text)]">
            {locale === "vi"
              ? "3 Mẫu Ứng dụng Hoàn chỉnh"
              : "3 Full-App Interactive Templates"}
          </h1>
          <p className="text-[0.8125rem] text-[var(--gov-muted)] max-w-[65ch]">
            {locale === "vi"
              ? "Cổng Dịch vụ công Minh họa, Cổng Thông tin Sinh viên Đại học Minh họa và Hệ thống Quản lý Văn bản QLVB."
              : "Example Public Service Portal, Example University Student Portal, and Internal Document Management (QLVB)."}
          </p>
        </div>
        <div
          role="group"
          aria-label={locale === "vi" ? "Chọn biến thể cho mẫu ứng dụng" : "Select template theme"}
          className="flex flex-wrap gap-1.5"
        >
          {TEMPLATE_THEMES.map((id) => {
            const active = theme === id;
            const meta = GOV_THEME_META[id];
            return (
              <Button
                key={id}
                variant={active ? "primary" : "outline"}
                size="sm"
                aria-pressed={active}
                onClick={() => setTheme(id)}
              >
                {locale === "vi" ? meta.labelVi : meta.labelEn}
              </Button>
            );
          })}
        </div>
      </div>

      <div className="space-y-6">
        {templates.map((entry) => (
          <ShowcaseCard
            key={entry.slug}
            entry={entry}
            locale={locale}
            onNavigatePath={onNavigatePath}
          />
        ))}
      </div>
    </section>
  );
}
