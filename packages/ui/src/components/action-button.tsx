/**
 * @registry name="action-button" type="ui" title="Action Button" description="Stateful async action button with pending, success, and error feedback for form submissions and digital signing." dependencies=""
 */
import * as React from "react";
import { Button, type ButtonProps } from "./button";

export interface ActionButtonProps extends Omit<ButtonProps, "onClick"> {
  onAction: () => Promise<void> | void;
  pendingLabel?: string;
  successLabel?: string;
  resetMs?: number;
}

export function ActionButton({
  onAction,
  pendingLabel = "Đang xử lý...",
  successLabel = "Đã hoàn tất",
  resetMs = 2200,
  children,
  ...props
}: ActionButtonProps) {
  const [status, setStatus] = React.useState<"idle" | "pending" | "success" | "error">("idle");

  const handleClick = async () => {
    if (status === "pending") return;
    setStatus("pending");
    try {
      await onAction();
      setStatus("success");
      window.setTimeout(() => setStatus("idle"), resetMs);
    } catch {
      setStatus("error");
      window.setTimeout(() => setStatus("idle"), resetMs);
    }
  };

  return (
    <Button
      {...props}
      loading={status === "pending"}
      onClick={handleClick}
      aria-live="polite"
    >
      {status === "pending"
        ? pendingLabel
        : status === "success"
          ? `✓ ${successLabel}`
          : status === "error"
            ? "Thử lại"
            : children}
    </Button>
  );
}
