/**
 * @registry name="alert-dialog" type="ui" title="Alert Dialog" description="Modal confirmation dialog built on @base-ui/react for irreversible administrative approvals and withdrawals." dependencies="@base-ui/react"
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
        <BaseAlertDialog.Backdrop className="fixed inset-0 z-50 bg-black/50 backdrop-blur-[1px]" />
        <BaseAlertDialog.Popup
          className={cn(
            "gov-card fixed left-1/2 top-1/2 z-50 w-[min(92vw,460px)] -translate-x-1/2 -translate-y-1/2 p-5",
          )}
        >
          <BaseAlertDialog.Title className="text-base font-bold text-[var(--gov-text)]">
            {title}
          </BaseAlertDialog.Title>
          <BaseAlertDialog.Description className="mt-2 text-sm text-[var(--gov-muted)] leading-relaxed">
            {description}
          </BaseAlertDialog.Description>
          <div className="mt-5 flex justify-end gap-2.5">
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
      </BaseAlertDialog.Portal>
    </BaseAlertDialog.Root>
  );
}
