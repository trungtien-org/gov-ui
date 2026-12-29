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
      headingVi="59 Thành phần Nền tảng & Base UI Primitives"
      headingEn="59 Foundation & Base UI Primitives"
      subtitleVi="Toàn bộ thành phần cơ bản xây dựng trên @base-ui/react, tương thích hoàn hảo 5 biến thể thể chế, điều hướng bàn phím WCAG 2.2 AA/AAA và dấu tiếng Việt."
      subtitleEn="Complete @base-ui/react primitive foundation adapting seamlessly across all 5 institutional themes with WCAG 2.2 AA/AAA keyboard support."
    />
  );
}
