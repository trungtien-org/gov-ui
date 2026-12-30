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
      headingVi="Thành phần UI và nền tảng"
      headingEn="UI components and foundations"
      subtitleVi="Thử trực tiếp, rồi mở tài liệu để xem mã và cách cài đặt."
      subtitleEn="Try a control, then open its documentation for code and installation. Examples may include Vietnamese sample data."
    />
  );
}
