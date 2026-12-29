/**
 * @registry name="gov-identifier" type="block" title="Government & University Identifier Footer" description="Quiet USWDS/VN-inspired parent agency identifier footer displaying managing authority, mandatory accessibility/privacy links, citizen hotline, and open-source example disclaimer." dependencies=""
 */
import { cn } from "../lib/cn";
import { GovBuildingIcon, HotlinePhoneIcon } from "../icons/GovIcon";

export interface GovIdentifierProps {
  agencyName?: string;
  parentAuthority?: string;
  domain?: string;
  hotline?: string;
  disclaimer?: string;
  className?: string;
}

export function GovIdentifier({
  agencyName = "Cổng Thông tin Dịch vụ công & Đào tạo Minh họa",
  parentAuthority = "Cơ quan chủ quản: Cơ quan Chủ quản Minh họa · Sở Hành chính Mẫu",
  domain = "dvc-mau.example.vn · daotao-mau.example.vn",
  hotline = "1800 0000 (Số mẫu)",
  disclaimer = "Giao diện & dữ liệu minh họa mã nguồn mở (gov-ui) — không đại diện cho cơ quan nhà nước hay trường đại học thực tế.",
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
      aria-label="Thông tin định danh cơ quan chủ quản minh họa"
      className={cn(
        "rounded-[var(--gov-radius)] border border-[var(--gov-border)] bg-[var(--gov-surface)] text-[var(--gov-text)] p-5 space-y-4",
        className,
      )}
    >
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="flex items-start gap-3">
          <div className="h-9 w-9 rounded-[var(--gov-radius-control)] border border-[var(--gov-border)] bg-[var(--gov-surface-alt)] text-[var(--gov-primary)] inline-flex items-center justify-center shrink-0">
            <GovBuildingIcon size={18} />
          </div>
          <div>
            <div className="text-[14px] font-semibold tracking-tight">{agencyName}</div>
            <div className="text-[12px] text-[var(--gov-muted)] mt-0.5">{parentAuthority}</div>
            <div className="text-[12px] font-mono text-[var(--gov-muted)] mt-1">{domain}</div>
          </div>
        </div>
        <div className="inline-flex items-center gap-2 px-3 h-8 rounded-[var(--gov-radius-control)] border border-[var(--gov-border)] bg-[var(--gov-surface-alt)]/60 text-[12px] font-medium">
          <HotlinePhoneIcon size={14} className="text-[var(--gov-primary)]" />
          <span className="text-[var(--gov-muted)]">Tổng đài:</span>
          <span className="font-semibold text-[var(--gov-text)] gov-tabular">{hotline}</span>
        </div>
      </div>

      <ul className="grid grid-cols-2 sm:grid-cols-3 gap-y-2 gap-x-4 pt-3.5 border-t border-[var(--gov-border)] text-[12px]">
        {links.map((label) => (
          <li key={label}>
            <a
              href="#top"
              onClick={(e) => e.preventDefault()}
              className="text-[var(--gov-muted)] hover:text-[var(--gov-text)] hover:underline underline-offset-4 transition-colors duration-[var(--gov-dur-fast)] ease-[var(--gov-ease-out)]"
            >
              {label}
            </a>
          </li>
        ))}
      </ul>

      {disclaimer && (
        <p className="pt-3 border-t border-[var(--gov-border)] text-[11px] text-[var(--gov-muted)] leading-relaxed">
          {disclaimer}
        </p>
      )}
    </footer>
  );
}
