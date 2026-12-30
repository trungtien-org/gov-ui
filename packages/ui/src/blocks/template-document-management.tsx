/**
 * @registry name="template-document-management" type="block" title="Document Management & Operations Template (QLVB)" description="Full-density internal Government & University Document Operations workspace combining Incoming/Outgoing Dispatch Table, Kanban Routing, Decree 30 A4 Viewer, CA Signature, and Audit Trail." dependencies=""
 */
import { cn } from "../lib/cn";
import { Badge } from "../components/badge";
import { Tabs } from "../components/tabs";
import { AuditLogTerminal } from "./audit-log-terminal";
import { DataTable } from "./data-table";
import { DossierTimeline } from "./dossier-timeline";
import { KanbanBoard } from "./kanban-board";
import { OfficialDocumentViewer } from "./official-document-viewer";

export interface DocumentManagementTemplateProps {
  className?: string;
}

export function DocumentManagementTemplate({ className }: DocumentManagementTemplateProps) {
  return (
    <div
      className={cn(
        "rounded-[var(--gov-radius)] border border-[var(--gov-border-strong)] bg-[var(--gov-bg)] p-4 sm:p-5 space-y-4",
        className,
      )}
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--gov-border)] pb-3">
        <div>
          <div className="text-xs font-mono font-semibold uppercase text-[var(--gov-primary-soft-fg)]">
            QLVB · Hệ thống Quản lý Văn bản & Điều hành Nội bộ
          </div>
          <h2 className="text-lg font-semibold text-[var(--gov-text)]">
            Văn thư Điện tử, Luồng Trình ký & Chứng thực Chữ ký số CA
          </h2>
        </div>
        <div className="flex gap-2">
          <Badge variant="danger">2 Văn bản Hỏa tốc</Badge>
          <Badge variant="success">Trục liên thông: Trực tuyến</Badge>
        </div>
      </div>

      <Tabs
        items={[
          { value: "registry", label: "Sổ Văn bản Đến / Đi", content: <DataTable /> },
          { value: "kanban", label: "Luồng xử lý Kanban", content: <KanbanBoard /> },
          {
            value: "decree",
            label: "Xem NĐ30 & Ký số CA",
            content: (
              <div className="grid xl:grid-cols-[1fr_340px] gap-4 items-start">
                <OfficialDocumentViewer />
                <DossierTimeline title="Luồng trình ký 428/QĐ-MHU" />
              </div>
            ),
          },
          { value: "audit", label: "Nhật ký An toàn TT", content: <AuditLogTerminal /> },
        ]}
      />
    </div>
  );
}
