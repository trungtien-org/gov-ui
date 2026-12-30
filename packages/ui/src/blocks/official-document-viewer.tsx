/**
 * @registry name="official-document-viewer" type="block" title="Official Document Viewer (Nghị định 30)" description="Authentic Vietnamese administrative document viewer compliant with Decree 30/2020/ND-CP: National Title, Motto, Agency Header, Doc Number, Subject, Body, Recipients, CA Digital Signature & Print A4." dependencies=""
 */
import { cn } from "../lib/cn";
import { Button } from "../components/button";
import { DigitalSignatureBadge } from "./digital-signature-badge";

export interface OfficialDocumentData {
  parentAgency: string;
  issuingAgency: string;
  docNumber: string;
  placeAndDate: string;
  docType: string;
  subject: string;
  paragraphs: string[];
  recipients: string[];
  signerRole: string;
  signerName: string;
  caProvider?: string;
  signedAt?: string;
}

export const SAMPLE_DECREE_DOC: OfficialDocumentData = {
  parentAgency: "CƠ QUAN CHỦ QUẢN MINH HỌA",
  issuingAgency: "TRƯỜNG ĐẠI HỌC MINH HỌA (MHU)",
  docNumber: "Số: 428/QĐ-MHU",
  placeAndDate: "Địa danh mẫu, ngày 29 tháng 12 năm 2026",
  docType: "QUYẾT ĐỊNH",
  subject: "Về việc ban hành Quy chuẩn Giao diện Dịch vụ công và Cổng thông tin Đào tạo số (Dữ liệu mẫu)",
  paragraphs: [
    "Căn cứ thể thức trình bày văn bản hành chính tham chiếu theo Nghị định 30/2020/NĐ-CP;",
    "Căn cứ yêu cầu chuyển đổi số đại học và bảo đảm khả năng tiếp cận thông tin WCAG 2.2 AA/AAA cho sinh viên, giảng viên và công dân;",
    "Điều 1. Ban hành kèm theo Quyết định mẫu này Bộ Quy chuẩn Giao diện Điện tử thống nhất áp dụng trên Cổng Thông tin Sinh viên, Hệ thống Quản lý Văn bản (QLVB) và Bộ phận Một cửa điện tử.",
    "Điều 2. Văn bản này chỉ dùng để minh họa bố cục giao diện gov-ui và không có giá trị pháp lý thực tế.",
  ],
  recipients: [
    "Như Điều 2;",
    "Cơ quan Chủ quản Minh họa (để b/c);",
    "Lưu: VT, CNTT.",
  ],
  signerRole: "KT. HIỆU TRƯỞNG\nPHÓ HIỆU TRƯỞNG",
  signerName: "GS.TS. Nguyễn Văn Mẫu",
  caProvider: "Tổ chức Chứng thực Số Mẫu (Demo-CA)",
  signedAt: "29/12/2026 09:42:15 +07:00",
};

export interface OfficialDocumentViewerProps {
  doc?: OfficialDocumentData;
  showPrintButton?: boolean;
  className?: string;
}

export function OfficialDocumentViewer({
  doc = SAMPLE_DECREE_DOC,
  showPrintButton = true,
  className,
}: OfficialDocumentViewerProps) {
  return (
    <div className={cn("space-y-3", className)}>
      {showPrintButton && (
        <div className="flex flex-wrap items-center justify-between gap-2 gov-no-print">
          <div className="text-xs font-medium text-[var(--gov-muted)]">
            Thể thức chuẩn Phụ lục I — Nghị định 30/2020/NĐ-CP · Khổ giấy A4
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              if (typeof window !== "undefined") window.print();
            }}
          >
            In văn bản A4 / PDF
          </Button>
        </div>
      )}

      <article
        data-gov-print-target="true"
        className="gov-a4-sheet p-6 sm:p-10 rounded-[var(--gov-radius-sm)] text-sm leading-relaxed"
      >
        {/* Quốc hiệu - Tiêu ngữ & Cơ quan ban hành */}
        <div className="grid sm:grid-cols-2 gap-6 text-center gov-decree-rule pb-4">
          <div className="space-y-0.5">
            <div className="text-xs uppercase tracking-wide font-normal text-[var(--gov-doc-muted)]">
              {doc.parentAgency}
            </div>
            <div className="text-[0.8125rem] uppercase font-semibold text-[var(--gov-doc-ink)]">
              {doc.issuingAgency}
            </div>
            <div className="mx-auto mt-1 h-px w-24 bg-[var(--gov-doc-ink)]" />
            <div className="pt-2 text-[0.8125rem] font-normal text-[var(--gov-doc-ink)] gov-tabular">
              {doc.docNumber}
            </div>
          </div>

          <div className="space-y-0.5">
            <div className="text-xs uppercase font-semibold tracking-tight text-[var(--gov-doc-ink)]">
              CỘNG HÒA XÃ HỘI CHỦ NGHĨA VIỆT NAM
            </div>
            <div className="text-[0.8125rem] font-semibold text-[var(--gov-doc-ink)]">
              Độc lập - Tự do - Hạnh phúc
            </div>
            <div className="mx-auto mt-1 h-px w-40 bg-[var(--gov-doc-ink)]" />
            <div className="pt-2 text-[0.8125rem] italic text-[var(--gov-doc-muted)]">{doc.placeAndDate}</div>
          </div>
        </div>

        {/* Tên loại & Trích yếu */}
        <div className="mt-6 text-center space-y-1.5">
          <h3 className="text-[0.9375rem] font-semibold uppercase tracking-wide text-[var(--gov-doc-ink)]">
            {doc.docType}
          </h3>
          <p className="text-sm font-semibold text-[var(--gov-doc-ink)] max-w-xl mx-auto">
            {doc.subject}
          </p>
          <div className="mx-auto mt-2 h-px w-36 bg-[var(--gov-doc-ink)]" />
        </div>

        {/* Nội dung văn bản */}
        <div className="mt-6 space-y-3 text-justify text-[var(--gov-doc-ink)]">
          {doc.paragraphs.map((p, idx) => (
            <p key={idx} className="indent-6">
              {p}
            </p>
          ))}
        </div>

        {/* Nơi nhận & Chữ ký số CA */}
        <div className="mt-8 grid sm:grid-cols-2 gap-6 items-start">
          <div className="text-xs text-[var(--gov-doc-muted)]">
            <div className="font-semibold italic mb-1 text-[var(--gov-doc-ink)]">Nơi nhận:</div>
            <ul className="space-y-0.5">
              {doc.recipients.map((r, i) => (
                <li key={i}>- {r}</li>
              ))}
            </ul>
          </div>

          <div className="text-center space-y-3">
            <div className="text-[0.8125rem] font-semibold uppercase whitespace-pre-line text-[var(--gov-doc-ink)]">
              {doc.signerRole}
            </div>
            <DigitalSignatureBadge
              compact
              signer={doc.signerName}
              organization={doc.issuingAgency}
              caProvider={doc.caProvider ?? "Tổ chức Chứng thực Số Mẫu (Demo-CA)"}
              signedAt={doc.signedAt ?? "29/12/2026 09:42:15 +07:00"}
            />
            <div className="text-[0.8125rem] font-semibold text-[var(--gov-doc-ink)]">{doc.signerName}</div>
          </div>
        </div>
      </article>
    </div>
  );
}
