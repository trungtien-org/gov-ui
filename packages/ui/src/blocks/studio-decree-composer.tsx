/**
 * @registry name="studio-decree-composer" type="block" title="Decree 30 & CA Signature Studio" description="Interactive studio for composing official Vietnamese administrative documents per Decree 30/2020/ND-CP with live A4 preview, CA signature badge, and print-to-PDF export." dependencies=""
 */
import * as React from "react";
import { cn } from "../lib/cn";
import { Button } from "../components/button";
import { FormField } from "../components/form-field";
import { Input } from "../components/input";
import { Select } from "../components/select";
import { Textarea } from "../components/textarea";
import {
  OfficialDocumentViewer,
  SAMPLE_DECREE_DOC,
  type OfficialDocumentData,
} from "./official-document-viewer";

export interface DecreeComposerStudioProps {
  className?: string;
}

export function DecreeComposerStudio({ className }: DecreeComposerStudioProps) {
  const [doc, setDoc] = React.useState<OfficialDocumentData>(SAMPLE_DECREE_DOC);
  const [copied, setCopied] = React.useState(false);

  const update = <K extends keyof OfficialDocumentData>(key: K, val: OfficialDocumentData[K]) => {
    setDoc((prev) => ({ ...prev, [key]: val }));
  };

  return (
    <div className={cn("grid lg:grid-cols-[360px_1fr] gap-5 items-start", className)}>
      <section className="gov-concentric-inner bg-[var(--gov-surface-alt)]/45 overflow-hidden">
        <div className="px-4 py-3 border-b border-[var(--gov-border)] bg-[var(--gov-header-bg)]/60">
          <h3 className="text-sm font-semibold text-[var(--gov-text)]">
            Trình Soạn Văn bản Nghị định 30 & Ký số CA
          </h3>
        </div>
        <div className="p-4 space-y-3.5">
          <FormField htmlFor="decree-parent" label="Cơ quan chủ quản">
            <Input
              id="decree-parent"
              value={doc.parentAgency}
              onChange={(e) => update("parentAgency", e.target.value)}
            />
          </FormField>
          <FormField htmlFor="decree-agency" label="Cơ quan ban hành">
            <Input
              id="decree-agency"
              value={doc.issuingAgency}
              onChange={(e) => update("issuingAgency", e.target.value)}
            />
          </FormField>
          <div className="grid grid-cols-2 gap-2.5">
            <FormField htmlFor="decree-num" label="Số / Ký hiệu">
              <Input
                id="decree-num"
                value={doc.docNumber}
                onChange={(e) => update("docNumber", e.target.value)}
                className="text-xs gov-tabular"
              />
            </FormField>
            <FormField label="Loại văn bản">
              <Select
                ariaLabel="Loại văn bản"
                value={doc.docType}
                onValueChange={(v) => update("docType", v)}
                options={[
                  { value: "QUYẾT ĐỊNH", label: "Quyết định" },
                  { value: "THÔNG BÁO", label: "Thông báo" },
                  { value: "CÔNG VĂN", label: "Công văn" },
                  { value: "TỜ TRÌNH", label: "Tờ trình" },
                ]}
              />
            </FormField>
          </div>
          <FormField htmlFor="decree-subject" label="Trích yếu nội dung">
            <Textarea
              id="decree-subject"
              rows={2}
              value={doc.subject}
              onChange={(e) => update("subject", e.target.value)}
            />
          </FormField>
          <FormField htmlFor="decree-signer" label="Người ký & Chứng thực CA">
            <Input
              id="decree-signer"
              value={doc.signerName}
              onChange={(e) => update("signerName", e.target.value)}
            />
          </FormField>
          <div className="flex flex-wrap gap-2 pt-1">
            <Button
              variant="primary"
              size="sm"
              onClick={() => {
                if (typeof window !== "undefined") window.print();
              }}
            >
              In bản A4 / PDF
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={async () => {
                try {
                  await navigator.clipboard.writeText(JSON.stringify(doc, null, 2));
                } catch {
                  // ignore
                }
                setCopied(true);
                window.setTimeout(() => setCopied(false), 1600);
              }}
            >
              {copied ? "✓ Đã sao chép JSON" : "Sao chép JSON NĐ30"}
            </Button>
          </div>
        </div>
      </section>

      <OfficialDocumentViewer doc={doc} showPrintButton={false} />
    </div>
  );
}
