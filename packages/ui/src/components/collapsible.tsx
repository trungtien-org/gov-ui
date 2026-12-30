/**
 * @registry name="collapsible" type="ui" title="Collapsible" description="Expandable disclosure section built on @base-ui/react (GOV.UK Details / USWDS disclosure pattern)." dependencies="@base-ui/react"
 */
import * as React from "react";
import { Collapsible as BaseCollapsible } from "@base-ui/react/collapsible";
import { cn } from "../lib/cn";

export interface CollapsibleProps {
  triggerLabel: string;
  defaultOpen?: boolean;
  children: React.ReactNode;
  className?: string;
}

export function Collapsible({
  triggerLabel,
  defaultOpen = false,
  children,
  className,
}: CollapsibleProps) {
  return (
    <BaseCollapsible.Root defaultOpen={defaultOpen} className={cn("w-full", className)}>
      <BaseCollapsible.Trigger className="group inline-flex items-center gap-2 text-sm font-semibold text-[var(--gov-link)] underline underline-offset-4 cursor-pointer">
        <span
          aria-hidden="true"
          className="inline-block transition-transform group-data-[panel-open]:rotate-90"
        >
          ▸
        </span>
        {triggerLabel}
      </BaseCollapsible.Trigger>
      <BaseCollapsible.Panel className="mt-2.5 border-l-2 border-[var(--gov-border)] pl-3.5 py-1 text-[0.8125rem] text-[var(--gov-muted)] leading-relaxed">
        {children}
      </BaseCollapsible.Panel>
    </BaseCollapsible.Root>
  );
}
