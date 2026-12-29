/**
 * @registry name="sheet" type="ui" title="Sheet" description="Side inspection panel built on @base-ui/react for viewing dossier attachments and component JSX code." dependencies="@base-ui/react"
 */
import * as React from "react";
import { Dialog as BaseDialog } from "@base-ui/react/dialog";
import { cn } from "../lib/cn";
import { Button } from "./button";

export interface SheetProps {
  trigger: React.ReactNode;
  title: string;
  description?: string;
  side?: "left" | "right";
  children: React.ReactNode;
}

export function Sheet({
  trigger,
  title,
  description,
  side = "right",
  children,
}: SheetProps) {
  return (
    <BaseDialog.Root>
      <BaseDialog.Trigger render={<span className="inline-flex">{trigger}</span>} />
      <BaseDialog.Portal>
        <BaseDialog.Backdrop className="fixed inset-0 z-50 bg-black/50" />
        <BaseDialog.Popup
          className={cn(
            "gov-card fixed inset-y-0 z-50 w-[min(92vw,440px)] bg-[var(--gov-surface)] overflow-y-auto rounded-none",
            side === "right" ? "right-0" : "left-0",
          )}
        >
          <div className="gov-card-header-surface px-5 py-3.5 flex items-center justify-between gap-3">
            <div>
              <BaseDialog.Title className="text-base font-semibold text-[var(--gov-text)]">
                {title}
              </BaseDialog.Title>
              {description && (
                <BaseDialog.Description className="text-xs text-[var(--gov-muted)]">
                  {description}
                </BaseDialog.Description>
              )}
            </div>
            <BaseDialog.Close
              render={<Button variant="ghost" size="sm" aria-label="Đóng">✕</Button>}
            />
          </div>
          <div className="p-5">{children}</div>
        </BaseDialog.Popup>
      </BaseDialog.Portal>
    </BaseDialog.Root>
  );
}
