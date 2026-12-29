/**
 * @registry name="tooltip" type="ui" title="Tooltip" description="Accessible tooltip built on @base-ui/react for explaining administrative acronyms and toolbar actions." dependencies="@base-ui/react"
 */
import * as React from "react";
import { Tooltip as BaseTooltip } from "@base-ui/react/tooltip";
import { cn } from "../lib/cn";

export interface TooltipProps {
  content: string;
  children: React.ReactElement;
  className?: string;
}

export function Tooltip({ content, children, className }: TooltipProps) {
  return (
    <BaseTooltip.Provider delay={150}>
      <BaseTooltip.Root>
        <BaseTooltip.Trigger render={children} />
        <BaseTooltip.Portal>
          <BaseTooltip.Positioner sideOffset={6} className="z-50">
            <BaseTooltip.Popup
              className={cn(
                "max-w-xs rounded-[var(--gov-radius-sm)] bg-[var(--gov-text)] text-[var(--gov-bg)] px-2.5 py-1.5 text-xs font-medium shadow-md",
                className,
              )}
            >
              {content}
            </BaseTooltip.Popup>
          </BaseTooltip.Positioner>
        </BaseTooltip.Portal>
      </BaseTooltip.Root>
    </BaseTooltip.Provider>
  );
}
