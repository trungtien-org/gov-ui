/**
 * @registry name="folder-deck" type="block" title="Electronic Archive Folder Deck" description="Archival dossier folder grid organized by academic year or administrative term with document count and status." dependencies=""
 */
import * as React from "react";
import { cn } from "../lib/cn";
import { Badge } from "../components/badge";
import { Card, CardContent, CardHeader, CardTitle } from "../components/card";
import { ArchiveBoxIcon } from "../icons/GovIcon";

const FOLDERS = [
  { id: "f1", code: "HS-2026-DT", title: "Hồ sơ Tuyển sinh & Đào tạo 2026", count: 142, tag: "Lưu vĩnh viễn" },
  { id: "f2", code: "HS-2026-VB", title: "Quyết định & Nghị quyết Ban hành", count: 89, tag: "Đã ký số CA" },
  { id: "f3", code: "HS-2026-TC", title: "Quyết toán Học phí & Ngân sách", count: 64, tag: "Lưu 20 năm" },
];

export interface FolderDeckProps {
  className?: string;
}

export function FolderDeck({ className }: FolderDeckProps) {
  const [selected, setSelected] = React.useState(FOLDERS[0].id);

  return (
    <Card className={cn("w-full", className)}>
      <CardHeader shaded>
        <CardTitle>Tập Hồ sơ Lưu trữ Điện tử (Theo Năm học / Nhiệm kỳ)</CardTitle>
      </CardHeader>
      <CardContent className="grid sm:grid-cols-3 gap-3">
        {FOLDERS.map((folder) => (
          <button
            key={folder.id}
            type="button"
            onClick={() => setSelected(folder.id)}
            className={cn(
              "text-left p-3.5 rounded-[var(--gov-radius-sm)] border cursor-pointer space-y-2 transition-colors",
              selected === folder.id
                ? "border-[var(--gov-primary)] bg-[var(--gov-primary-soft)]"
                : "border-[var(--gov-border)] bg-[var(--gov-surface-alt)]/40 hover:bg-[var(--gov-surface)]",
            )}
          >
            <div className="flex items-center justify-between gap-2">
              <ArchiveBoxIcon size={18} className="text-[var(--gov-primary)]" />
              <Badge size="sm" variant="outline">
                {folder.count} tệp
              </Badge>
            </div>
            <div className="font-mono text-[0.6875rem] font-semibold text-[var(--gov-muted)]">
              {folder.code}
            </div>
            <div className="text-sm font-semibold text-[var(--gov-text)] leading-snug">
              {folder.title}
            </div>
            <div className="text-[0.6875rem] text-[var(--gov-muted)]">{folder.tag}</div>
          </button>
        ))}
      </CardContent>
    </Card>
  );
}
