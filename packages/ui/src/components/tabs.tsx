/**
 * @registry name="tabs" type="ui" title="Tabs" description="Accessible tabbed navigation built on @base-ui/react for portal sections, semester records, and dispatch queues." dependencies="@base-ui/react"
 */
import * as React from "react";
import { Tabs as BaseTabs } from "@base-ui/react/tabs";
import { cn } from "../lib/cn";

export interface TabItem {
  value: string;
  label: string;
  content: React.ReactNode;
}

export interface TabsProps {
  items: TabItem[];
  defaultValue?: string;
  value?: string;
  onValueChange?: (value: string) => void;
  className?: string;
}

export function Tabs({
  items,
  defaultValue,
  value,
  onValueChange,
  className,
}: TabsProps) {
  const initial = defaultValue ?? items[0]?.value;

  return (
    <BaseTabs.Root
      defaultValue={initial}
      value={value}
      onValueChange={(val) => onValueChange?.(String(val))}
      className={cn("w-full", className)}
    >
      <BaseTabs.List className="flex flex-wrap border-b-2 border-[var(--gov-border)] gap-1">
        {items.map((item) => (
          <BaseTabs.Tab
            key={item.value}
            value={item.value}
            className="px-4 py-2.5 text-sm font-semibold text-[var(--gov-muted)] cursor-pointer border-b-2 -mb-[2px] border-transparent hover:text-[var(--gov-text)] data-[selected]:border-[var(--gov-primary)] data-[selected]:text-[var(--gov-primary)] data-[selected]:bg-[var(--gov-surface)]"
          >
            {item.label}
          </BaseTabs.Tab>
        ))}
      </BaseTabs.List>
      {items.map((item) => (
        <BaseTabs.Panel key={item.value} value={item.value} className="pt-4">
          {item.content}
        </BaseTabs.Panel>
      ))}
    </BaseTabs.Root>
  );
}
