/**
 * @registry name="scroll-area" type="ui" title="Scroll Area" description="Accessible scrollable container built on @base-ui/react for long legal decrees and academic syllabi." dependencies="@base-ui/react"
 */
import * as React from "react";
import { ScrollArea as BaseScrollArea } from "@base-ui/react/scroll-area";
import { cn } from "../lib/cn";

export interface ScrollAreaProps {
  children: React.ReactNode;
  className?: string;
}

export function ScrollArea({ children, className }: ScrollAreaProps) {
  return (
    <BaseScrollArea.Root
      className={cn(
        "relative overflow-hidden rounded-[var(--gov-radius-sm)] border border-[var(--gov-border)] bg-[var(--gov-surface)]",
        className,
      )}
    >
      <BaseScrollArea.Viewport className="h-full w-full p-3.5">
        {children}
      </BaseScrollArea.Viewport>
      <BaseScrollArea.Scrollbar
        orientation="vertical"
        className="flex w-2 touch-none p-0.5 bg-[var(--gov-surface-alt)]"
      >
        <BaseScrollArea.Thumb className="flex-1 rounded-full bg-[var(--gov-border-strong)]" />
      </BaseScrollArea.Scrollbar>
    </BaseScrollArea.Root>
  );
}
