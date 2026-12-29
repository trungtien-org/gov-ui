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
      headingVi="41 Khối Chuyên ngành Công lập, Đại học & Điều hành"
      headingEn="41 Public-Sector, University & Enterprise Ops Blocks"
      subtitleVi="17 khối đặc trưng cho Cổng Dịch vụ công, Nghị định 30/2020/NĐ-CP và Đại học kết hợp 24 khối Dữ liệu, AI & Quản trị chuẩn cơ quan."
      subtitleEn="17 signature e-Government, Decree 30, and University blocks paired with 24 Data, AI & Workspace operations blocks."
    />
  );
}
