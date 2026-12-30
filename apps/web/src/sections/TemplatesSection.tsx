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
  const vi = locale === "vi";

  return (
    <section className="space-y-8">
      <div className="gov-page-rule pb-5 flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-1.5">
          <h1 className="text-2xl sm:text-[1.75rem] font-semibold tracking-tight text-[var(--gov-text)]">
            {vi ? "3 Mẫu Ứng dụng Hoàn chỉnh" : "3 Full-App Interactive Templates"}
          </h1>
          <p className="text-sm leading-relaxed text-[var(--gov-muted)] max-w-[68ch]">
            {vi
              ? "Cổng Dịch vụ công Minh họa, Cổng Thông tin Sinh viên Đại học Minh họa và Hệ thống Quản lý Văn bản QLVB."
              : "Example Public Service Portal, Example University Student Portal, and Internal Document Management (QLVB)."}
          </p>
        </div>

        <div
          role="group"
          aria-label={vi ? "Chọn biến thể cho mẫu ứng dụng" : "Select template theme"}
          className="flex flex-wrap gap-2"
        >
          {TEMPLATE_THEMES.map((id) => {
            const active = theme === id;
            const meta = GOV_THEME_META[id];
            return (
              <Button
                key={id}
                variant={active ? "primary" : "outline"}
                size="sm"
                className="min-h-[44px]"
                aria-pressed={active}
                onClick={() => setTheme(id)}
              >
                {vi ? meta.labelVi : meta.labelEn}
              </Button>
            );
          })}
        </div>
      </div>

      <div className="space-y-10">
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
