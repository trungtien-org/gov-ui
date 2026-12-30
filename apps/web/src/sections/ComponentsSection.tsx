import { SHOWCASE_UI_ITEMS } from "../data/showcase-ui";
import { CatalogExplorer } from "../components/CatalogExplorer";
import type { Locale } from "../i18n";

export function ComponentsSection({
  locale,
  onNavigatePath,
}: {
  locale: Locale;
  onNavigatePath?: (path: string) => void;
}) {
  return (
    <CatalogExplorer
      items={SHOWCASE_UI_ITEMS}
      locale={locale}
      onNavigatePath={onNavigatePath}
      headingVi="74 Thành phần Nền tảng, Base UI & Vi thành phần Công vụ"
      headingEn="74 Foundation, Base UI & Civic Micro-Components"
      subtitleVi="Toàn bộ thành phần cơ bản xây dựng trên @base-ui/react cùng 15 vi thành phần hành chính/đại học, tương thích hoàn hảo 5 biến thể thể chế, WCAG 2.2 AA/AAA và dấu tiếng Việt."
      subtitleEn="Complete @base-ui/react primitive foundation plus 15 institutional micro-components adapting seamlessly across all 5 institutional themes with WCAG 2.2 AA/AAA keyboard support."
    />
  );
}
