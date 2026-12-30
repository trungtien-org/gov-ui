import { SHOWCASE_BLOCK_ITEMS } from "../data/showcase-blocks";
import { ShowcaseCard } from "../components/ShowcaseCard";
import type { Locale } from "../i18n";

export function StudiosSection({
  locale,
  onNavigatePath,
}: {
  locale: Locale;
  onNavigatePath?: (path: string) => void;
}) {
  const studios = SHOWCASE_BLOCK_ITEMS.filter((i) => i.kind === "studio");
  const vi = locale === "vi";

  return (
    <section className="space-y-8">
      <div className="gov-page-rule pb-5 space-y-1.5">
        <h1 className="text-2xl sm:text-[1.75rem] font-semibold tracking-tight text-[var(--gov-text)]">
          {vi ? "3 Xưởng Tương tác Chuyên ngành" : "3 Interactive Institutional Studios"}
        </h1>
        <p className="text-sm leading-relaxed text-[var(--gov-muted)] max-w-[68ch]">
          {vi
            ? "Soạn thảo văn bản Nghị định 30/2020/NĐ-CP & in A4, dựng quy trình Một cửa điện tử và kiểm định tương phản WCAG 2.2 AAA trực tiếp trên trình duyệt."
            : "Compose Decree 30 A4 documents, configure one-stop service workflows, and audit WCAG 2.2 AAA contrast & keyboard focus live."}
        </p>
      </div>

      <div className="space-y-10">
        {studios.map((entry) => (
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
