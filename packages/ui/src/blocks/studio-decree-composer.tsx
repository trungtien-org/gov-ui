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
  const [copyState, setCopyState] = React.useState<"idle" | "copied" | "error">("idle");
  const timerRef = React.useRef<number | null>(null);

  React.useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  const update = <K extends keyof OfficialDocumentData>(key: K, val: OfficialDocumentData[K]) => {
    setDoc((prev) => ({ ...prev, [key]: val }));
  };

  const jsonPayload = React.useMemo(() => JSON.stringify(doc, null, 2), [doc]);

  const handleCopyJson = async () => {
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    try {
      if (!navigator.clipboard?.writeText) throw new Error("Clipboard unavailable");
      await navigator.clipboard.writeText(jsonPayload);
      setCopyState("copied");
      timerRef.current = window.setTimeout(() => setCopyState("idle"), 1800);
    } catch {
      setCopyState("error");
    }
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
            <Button variant="outline" size="sm" onClick={handleCopyJson}>
              {copyState === "copied"
                ? "✓ Đã sao chép JSON"
                : copyState === "error"
                  ? "Thử sao chép lại"
                  : "Sao chép JSON NĐ30"}
            </Button>
          </div>
          {copyState === "error" && (
            <div role="status" className="space-y-1.5 text-xs text-[var(--gov-danger-fg)]">
              <p>Không thể sao chép tự động vào bộ nhớ tạm. Chọn khối JSON bên dưới để sao chép tay:</p>
              <pre className="max-h-28 overflow-auto rounded-[var(--gov-radius-sm)] border border-[var(--gov-border)] bg-[var(--gov-surface)] p-2 font-mono text-[0.6875rem] text-[var(--gov-text)] select-all">
                {jsonPayload}
              </pre>
            </div>
          )}
        </div>
      </section>

      <OfficialDocumentViewer doc={doc} showPrintButton={false} />
    </div>
  );
}
