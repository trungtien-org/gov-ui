/**
 * @registry name="accordion" type="ui" title="Accordion" description="Accessible collapsible FAQ and administrative guidance accordion built on @base-ui/react." dependencies="@base-ui/react"
 */
import * as React from "react";
import { Accordion as BaseAccordion } from "@base-ui/react/accordion";
import { cn } from "../lib/cn";

export interface AccordionItemData {
  value: string;
  title: string;
  content: React.ReactNode;
}

export interface AccordionProps {
  items: AccordionItemData[];
  defaultValue?: string[];
  multiple?: boolean;
  className?: string;
}

export function Accordion({
  items,
  defaultValue,
  multiple = false,
  className,
}: AccordionProps) {
  return (
    <BaseAccordion.Root
      defaultValue={defaultValue}
      multiple={multiple}
      className={cn(
        "divide-y divide-[var(--gov-border)] border border-[var(--gov-border)] rounded-[var(--gov-radius-sm)] bg-[var(--gov-surface)]",
        className,
      )}
    >
      {items.map((item) => (
        <BaseAccordion.Item key={item.value} value={item.value}>
          <BaseAccordion.Header>
            <BaseAccordion.Trigger className="group flex w-full items-center justify-between gap-3 px-4 py-3.5 text-left text-sm font-semibold text-[var(--gov-text)] hover:bg-[var(--gov-surface-alt)] cursor-pointer">
              <span>{item.title}</span>
              <span
                aria-hidden="true"
                className="text-[var(--gov-muted)] transition-transform group-data-[panel-open]:rotate-180"
              >
                ▾
              </span>
            </BaseAccordion.Trigger>
          </BaseAccordion.Header>
          <BaseAccordion.Panel
            keepMounted
            className="gov-fold data-[open]:grid-rows-[1fr] data-[open]:opacity-100"
            data-open={undefined}
          >
            <div>
              <div className="px-4 pb-4 pt-1 text-sm text-[var(--gov-muted)] leading-relaxed">
                {item.content}
              </div>
            </div>
          </BaseAccordion.Panel>
        </BaseAccordion.Item>
      ))}
    </BaseAccordion.Root>
  );
}
