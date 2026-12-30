/**
 * @registry name="drawer" type="ui" title="Drawer" description="Bottom or side slide-over drawer built on @base-ui/react for mobile service filters and quick dossier inspection." dependencies="@base-ui/react"
 */
import * as React from "react";
import { Dialog as BaseDialog } from "@base-ui/react/dialog";
import { cn } from "../lib/cn";
import { Button } from "./button";

export interface DrawerProps {
  trigger: React.ReactNode;
  title: string;
  description?: string;
  side?: "bottom" | "right";
  children: React.ReactNode;
}

export function Drawer({
  trigger,
  title,
  description,
  side = "bottom",
  children,
}: DrawerProps) {
  return (
    <BaseDialog.Root>
      <BaseDialog.Trigger render={<span className="inline-flex">{trigger}</span>} />
      <BaseDialog.Portal>
        <BaseDialog.Backdrop className="fixed inset-0 z-50 bg-black/50 transition-opacity duration-[var(--gov-dur)] ease-[var(--gov-ease-out)] data-[starting-style]:opacity-0 data-[ending-style]:opacity-0 data-[ending-style]:duration-[var(--gov-dur-fast)] motion-reduce:transition-none" />
        <BaseDialog.Popup
          className={cn(
            "gov-card fixed z-50 bg-[var(--gov-surface)] overflow-y-auto transition-[opacity,transform] duration-[var(--gov-dur)] ease-[var(--gov-ease-out)] data-[starting-style]:opacity-0 data-[ending-style]:opacity-0 data-[ending-style]:duration-[var(--gov-dur-fast)] motion-reduce:transition-none",
            side === "bottom"
              ? "inset-x-0 bottom-0 max-h-[80vh] max-h-[80dvh] rounded-b-none data-[starting-style]:translate-y-4 data-[ending-style]:translate-y-4"
              : "inset-y-0 right-0 w-[min(92vw,420px)] rounded-r-none data-[starting-style]:translate-x-4 data-[ending-style]:translate-x-4",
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
