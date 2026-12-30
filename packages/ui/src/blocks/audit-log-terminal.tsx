/**
 * @registry name="audit-log-terminal" type="block" title="Security & Audit Log Terminal" description="Read-only high-clarity system audit log viewer for CA signature verification, SSO demo logins, and Decree 30 dispatch integrity." dependencies=""
 */
import * as React from "react";
import { cn } from "../lib/cn";
import { Badge } from "../components/badge";
import { Card, CardContent, CardHeader, CardTitle } from "../components/card";

const LOGS = [
  { ts: "2026-12-29 09:42:15", level: "INFO", actor: "DEMO-CA", msg: "Verified sample CA signature DEMO-CA-2026-0001 on 428/QĐ-MHU (SHA256 OK)" },
  { ts: "2026-12-29 09:40:02", level: "INFO", actor: "DEMO-SSO", msg: "Authenticated sample session #000000****01 (SSO Demo · OTP verified)" },
  { ts: "2026-12-29 09:36:48", level: "WARN", actor: "SLA-WATCH", msg: "Dossier H29.26-004905 requires supplement within 24h window" },
  { ts: "2026-12-29 09:31:10", level: "INFO", actor: "AXIS-SYNC", msg: "Dispatched XML sample package to Document Interoperability Axis (Demo)" },
];

export interface AuditLogTerminalProps {
  className?: string;
}

export function AuditLogTerminal({ className }: AuditLogTerminalProps) {
  const [filter, setFilter] = React.useState<"ALL" | "INFO" | "WARN">("ALL");
  const visible = LOGS.filter((l) => (filter === "ALL" ? true : l.level === filter));

  return (
    <Card className={cn("w-full", className)}>
      <CardHeader shaded>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <CardTitle>Nhật ký Hệ thống & An toàn Thông tin (Audit Log)</CardTitle>
          <div className="flex gap-1.5">
            {(["ALL", "INFO", "WARN"] as const).map((lvl) => (
              <button
                key={lvl}
                type="button"
                onClick={() => setFilter(lvl)}
                className={cn(
                  "px-2 py-0.5 text-[0.6875rem] font-mono font-semibold rounded-[var(--gov-radius-sm)] border cursor-pointer",
                  filter === lvl
                    ? "bg-[var(--gov-primary)] text-[var(--gov-primary-fg)] border-[var(--gov-primary)]"
                    : "bg-[var(--gov-surface)] text-[var(--gov-text)] border-[var(--gov-border)]",
                )}
              >
                {lvl}
              </button>
            ))}
          </div>
        </div>
      </CardHeader>
      <CardContent className="p-0">
        <div className="bg-[var(--gov-terminal-bg)] text-[var(--gov-terminal-fg)] font-mono text-xs p-4 space-y-2 overflow-x-auto gov-tabular">
          {visible.map((log, i) => (
            <div key={i} className="flex flex-wrap sm:flex-nowrap items-baseline gap-2.5 leading-relaxed">
              <span className="text-[var(--gov-terminal-muted)] shrink-0">{log.ts}</span>
              <Badge
                size="sm"
                variant={log.level === "WARN" ? "warning" : "info"}
                className="shrink-0"
              >
                {log.level}
              </Badge>
              <span className="text-[var(--gov-info)] font-medium shrink-0">[{log.actor}]</span>
              <span className="text-[var(--gov-terminal-fg)]">{log.msg}</span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
