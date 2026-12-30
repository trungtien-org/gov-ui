import { SHOWCASE_BLOCK_ITEMS } from "../data/showcase-blocks";
import { CatalogExplorer } from "../components/CatalogExplorer";
import type { Locale } from "../i18n";

export function BlocksSection({
  locale,
  onNavigatePath,
}: {
  locale: Locale;
  onNavigatePath?: (path: string) => void;
}) {
  const blocksOnly = SHOWCASE_BLOCK_ITEMS.filter((i) => i.kind === "block");
  return (
    <CatalogExplorer
      items={blocksOnly}
      locale={locale}
      onNavigatePath={onNavigatePath}
      headingVi="Khối nghiệp vụ"
      headingEn="Service blocks"
      subtitleVi="Thử đặt lịch, tra cứu hồ sơ hoặc xem bảng điểm với dữ liệu hư cấu."
      subtitleEn="Try booking a visit, tracking a case or reviewing a transcript using fictional data. Some sample records are in Vietnamese."
    />
  );
}
