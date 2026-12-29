import { Button, useGov } from "gov-ui";
import { SHOWCASE_BLOCK_ITEMS } from "../data/showcase-blocks";
import { ShowcaseCard } from "../components/ShowcaseCard";
import type { Locale } from "../i18n";

export function TemplatesSection({ locale }: { locale: Locale }) {
  const { setTheme } = useGov();
  const templates = SHOWCASE_BLOCK_ITEMS.filter((i) => i.kind === "template");

  return (
    <section className="space-y-5">
      <div className="gov-card p-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-[var(--gov-text)]">
            {locale === "vi"
              ? "3 Mẫu Ứng dụng Hoàn chỉnh (Full-App Templates)"
              : "3 Full-App Interactive Templates"}
          </h2>
          <p className="text-sm text-[var(--gov-muted)] mt-1">
            {locale === "vi"
              ? "Cổng Dịch vụ công Trực tuyến, Cổng Thông tin Sinh viên Đại học và Hệ thống Quản lý Văn bản QLVB."
              : "Online Public Service Portal, University Student Portal, and Internal Document Management (QLVB)."}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button variant="outline" size="sm" onClick={() => setTheme("gov-portal")}>
            Chế độ gov-portal
          </Button>
          <Button variant="outline" size="sm" onClick={() => setTheme("university")}>
            Chế độ university
          </Button>
          <Button variant="outline" size="sm" onClick={() => setTheme("admin-ops")}>
            Chế độ admin-ops
          </Button>
        </div>
      </div>

      <div className="space-y-6">
        {templates.map((entry) => (
          <ShowcaseCard key={entry.slug} entry={entry} locale={locale} />
        ))}
      </div>
    </section>
  );
}
