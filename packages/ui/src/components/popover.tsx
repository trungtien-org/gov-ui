/**
 * @registry name="popover" type="ui" title="Popover" description="Accessible floating panel built on @base-ui/react for inline verification info and filter menus." dependencies="@base-ui/react"
 */
import * as React from "react";
import { Popover as BasePopover } from "@base-ui/react/popover";
import { cn } from "../lib/cn";

export interface PopoverProps {
  trigger: React.ReactNode;
  title?: string;
  children: React.ReactNode;
  className?: string;
}

export function Popover({ trigger, title, children, className }: PopoverProps) {
  return (
    <BasePopover.Root>
      <BasePopover.Trigger render={<span className="inline-flex">{trigger}</span>} />
      <BasePopover.Portal>
        <BasePopover.Positioner sideOffset={8} className="z-50">
          <BasePopover.Popup
            className={cn("gov-card w-72 p-4 shadow-[var(--gov-shadow-lg)]", className)}
          >
            {title && (
              <BasePopover.Title className="text-sm font-semibold text-[var(--gov-text)] mb-1.5">
                {title}
              </BasePopover.Title>
            )}
            <div className="text-xs text-[var(--gov-muted)] leading-relaxed">{children}</div>
          </BasePopover.Popup>
        </BasePopover.Positioner>
      </BasePopover.Portal>
    </BasePopover.Root>
  );
}
