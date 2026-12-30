/**
 * @registry name="alert-dialog" type="ui" title="Alert Dialog" description="Modal confirmation dialog built on @base-ui/react using flex centring (whole-pixel safe) for irreversible administrative approvals." dependencies="@base-ui/react"
 */
import * as React from "react";
import { AlertDialog as BaseAlertDialog } from "@base-ui/react/alert-dialog";
import { cn } from "../lib/cn";
import { Button } from "./button";

export interface AlertDialogProps {
  trigger: React.ReactNode;
  title: string;
  description: string;
  confirmLabel?: string;
  cancelLabel?: string;
  danger?: boolean;
  onConfirm?: () => void;
}

export function AlertDialog({
  trigger,
  title,
  description,
  confirmLabel = "Xác nhận",
  cancelLabel = "Hủy bỏ",
  danger = true,
  onConfirm,
}: AlertDialogProps) {
  return (
    <BaseAlertDialog.Root>
      <BaseAlertDialog.Trigger render={<span className="inline-flex">{trigger}</span>} />
      <BaseAlertDialog.Portal>
        <BaseAlertDialog.Backdrop className="fixed inset-0 z-50 bg-black/45 backdrop-blur-[2px]" />
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none">
          <BaseAlertDialog.Popup
            className={cn(
              "gov-card pointer-events-auto w-full max-w-[440px] p-5 shadow-[var(--gov-shadow-lg)]",
            )}
          >
            <BaseAlertDialog.Title className="text-[0.9375rem] font-semibold tracking-tight text-[var(--gov-text)]">
              {title}
            </BaseAlertDialog.Title>
            <BaseAlertDialog.Description className="mt-2 text-[0.8125rem] text-[var(--gov-muted)] leading-relaxed">
              {description}
            </BaseAlertDialog.Description>
            <div className="mt-5 flex justify-end gap-2">
              <BaseAlertDialog.Close
                render={<Button variant="outline">{cancelLabel}</Button>}
              />
              <BaseAlertDialog.Close
                render={
                  <Button variant={danger ? "danger" : "primary"} onClick={onConfirm}>
                    {confirmLabel}
                  </Button>
                }
              />
            </div>
          </BaseAlertDialog.Popup>
        </div>
      </BaseAlertDialog.Portal>
    </BaseAlertDialog.Root>
  );
}
