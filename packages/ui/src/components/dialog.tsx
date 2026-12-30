/**
 * @registry name="dialog" type="ui" title="Dialog" description="Accessible modal dialog built on @base-ui/react using flex centring (whole-pixel safe) for official detail views and decree previews." dependencies="@base-ui/react"
 */
import * as React from "react";
import { Dialog as BaseDialog } from "@base-ui/react/dialog";
import { cn } from "../lib/cn";
import { Button } from "./button";

export interface DialogProps {
  trigger?: React.ReactNode;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  title: string;
  description?: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
  className?: string;
}

export function Dialog({
  trigger,
  open,
  onOpenChange,
  title,
  description,
  children,
  footer,
  className,
}: DialogProps) {
  return (
    <BaseDialog.Root open={open} onOpenChange={onOpenChange}>
      {trigger && (
        <BaseDialog.Trigger render={<span className="inline-flex">{trigger}</span>} />
      )}
      <BaseDialog.Portal>
        <BaseDialog.Backdrop className="fixed inset-0 z-50 bg-black/45 backdrop-blur-[2px] transition-opacity duration-[var(--gov-dur)] ease-[var(--gov-ease-out)] data-[starting-style]:opacity-0 data-[ending-style]:opacity-0 data-[ending-style]:duration-[var(--gov-dur-fast)] motion-reduce:transition-none" />
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none">
          <BaseDialog.Popup
            className={cn(
              "gov-card pointer-events-auto w-full max-w-[640px] max-h-[86vh] max-h-[86dvh] overflow-y-auto shadow-[var(--gov-shadow-lg)] transition-[opacity,transform] duration-[var(--gov-dur)] ease-[var(--gov-ease-out)] data-[starting-style]:opacity-0 data-[starting-style]:scale-[0.96] data-[ending-style]:opacity-0 data-[ending-style]:scale-[0.96] data-[ending-style]:duration-[var(--gov-dur-fast)] motion-reduce:transition-none",
              className,
            )}
          >
            <div className="px-5 py-3.5 border-b border-[var(--gov-border)] flex items-start justify-between gap-3">
              <div>
                <BaseDialog.Title className="text-[0.9375rem] font-semibold tracking-tight text-[var(--gov-text)]">
                  {title}
                </BaseDialog.Title>
                {description && (
                  <BaseDialog.Description className="text-xs text-[var(--gov-muted)] mt-0.5">
                    {description}
                  </BaseDialog.Description>
                )}
              </div>
              <BaseDialog.Close
                render={
                  <Button variant="ghost" size="sm" aria-label="Đóng hộp thoại">
                    ✕
                  </Button>
                }
              />
            </div>
            <div className="p-5">{children}</div>
            {footer && (
              <div className="px-5 py-3 border-t border-[var(--gov-border)] bg-[var(--gov-surface-alt)]/45 flex justify-end gap-2">
                {footer}
              </div>
            )}
          </BaseDialog.Popup>
        </div>
      </BaseDialog.Portal>
    </BaseDialog.Root>
  );
}
