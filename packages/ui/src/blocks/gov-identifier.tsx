/**
 * @registry name="gov-identifier" type="block" title="Government & University Identifier Footer" description="USWDS/VN-inspired parent agency identifier footer displaying managing authority, mandatory accessibility/privacy links, and citizen hotline." dependencies=""
 */
import { cn } from "../lib/cn";
import { GovBuildingIcon, HotlinePhoneIcon } from "../icons/GovIcon";

export interface GovIdentifierProps {
  agencyName?: string;
  parentAuthority?: string;
  domain?: string;
  hotline?: string;
  className?: string;
}

export function GovIdentifier({
  agencyName = "Cổng Thông tin Dịch vụ công & Đào tạo Số",
  parentAuthority = "Cơ quan chủ quản: Bộ Giáo dục & Đào tạo · Văn phòng Chính phủ",
  domain = "dichvucong.gov.vn · daotao.edu.vn",
  hotline = "1800 1096",
  className,
}: GovIdentifierProps) {
  const links = [
    "Công khai thông tin",
    "Tuyên bố tiếp cận WCAG 2.2 AA/AAA",
    "Chính sách bảo vệ dữ liệu cá nhân (NĐ 13/2023)",
    "Nghị định 30/2020/NĐ-CP",
    "Phản ánh kiến nghị",
    "Bản đồ trang web",
  ];

  return (
    <footer
      aria-label="Thông tin định danh cơ quan chủ quản"
      className={cn(
        "rounded-[var(--gov-radius-sm)] border-t-4 border-[var(--gov-primary)] bg-[var(--gov-surface-alt)] text-[var(--gov-text)] p-5 space-y-4",
        className,
      )}
    >
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="flex items-start gap-3">
          <div className="p-2 rounded-[var(--gov-radius-sm)] bg-[var(--gov-primary)] text-[var(--gov-primary-fg)]">
            <GovBuildingIcon size={20} />
          </div>
          <div>
            <div className="text-sm font-bold">{agencyName}</div>
            <div className="text-xs text-[var(--gov-muted)] mt-0.5">{parentAuthority}</div>
            <div className="text-xs font-mono text-[var(--gov-primary)] mt-1">{domain}</div>
          </div>
        </div>
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-[var(--gov-radius-sm)] border border-[var(--gov-border-strong)] bg-[var(--gov-surface)] text-xs font-semibold">
          <HotlinePhoneIcon size={14} className="text-[var(--gov-primary)]" />
          <span>Tổng đài hỗ trợ:</span>
          <strong className="font-mono text-[var(--gov-primary)] gov-tabular">{hotline}</strong>
        </div>
      </div>

      <ul className="grid grid-cols-2 sm:grid-cols-3 gap-2 pt-3 border-t border-[var(--gov-border)] text-xs">
        {links.map((label) => (
          <li key={label}>
            <a
              href="#top"
              onClick={(e) => e.preventDefault()}
              className="text-[var(--gov-link)] underline underline-offset-4 hover:opacity-80"
            >
              {label}
            </a>
          </li>
        ))}
      </ul>
    </footer>
  );
}
