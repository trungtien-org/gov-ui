import { Button, useGov } from "@trungtien-org/gov-ui";
import { SHOWCASE_BLOCK_ITEMS } from "../data/showcase-blocks";
import { ShowcaseCard } from "../components/ShowcaseCard";
import type { Locale } from "../i18n";

export function TemplatesSection({
  locale,
  onNavigatePath,
}: {
  locale: Locale;
  onNavigatePath?: (path: string) => void;
}) {
  const { setTheme } = useGov();
  const templates = SHOWCASE_BLOCK_ITEMS.filter((i) => i.kind === "template");

  return (
    <section className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-1">
          <h1 className="text-[20px] sm:text-[22px] font-semibold tracking-tight text-[var(--gov-text)]">
            {locale === "vi"
              ? "3 Mẫu Ứng dụng Hoàn chỉnh"
              : "3 Full-App Interactive Templates"}
          </h1>
          <p className="text-[13px] text-[var(--gov-muted)] max-w-[65ch]">
            {locale === "vi"
              ? "Cổng Dịch vụ công Minh họa, Cổng Thông tin Sinh viên Đại học Minh họa và Hệ thống Quản lý Văn bản QLVB."
              : "Example Public Service Portal, Example University Student Portal, and Internal Document Management (QLVB)."}
          </p>
        </div>
        <div className="flex flex-wrap gap-1.5">
          <Button variant="outline" size="sm" onClick={() => setTheme("gov-portal")}>
            gov-portal
          </Button>
          <Button variant="outline" size="sm" onClick={() => setTheme("university")}>
            university
          </Button>
          <Button variant="outline" size="sm" onClick={() => setTheme("admin-ops")}>
            admin-ops
          </Button>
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
