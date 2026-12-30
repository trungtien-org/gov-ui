/**
 * @registry name="dropdown-menu" type="ui" title="Dropdown Menu" description="Accessible action dropdown menu built on @base-ui/react for official portal toolbars and user menus." dependencies="@base-ui/react"
 */
import * as React from "react";
import { Menu } from "@base-ui/react/menu";
import { cn } from "../lib/cn";

export interface DropdownMenuItemData {
  id: string;
  label: string;
  danger?: boolean;
  onSelect?: () => void;
}

export interface DropdownMenuProps {
  trigger: React.ReactNode;
  items: DropdownMenuItemData[];
}

export function DropdownMenu({ trigger, items }: DropdownMenuProps) {
  return (
    <Menu.Root>
      <Menu.Trigger render={<span className="inline-flex">{trigger}</span>} />
      <Menu.Portal>
        <Menu.Positioner sideOffset={6} className="z-50">
          <Menu.Popup className="min-w-[210px] rounded-[var(--gov-radius-sm)] border border-[var(--gov-border-strong)] bg-[var(--gov-surface)] p-1 shadow-[var(--gov-shadow-lg)]">
            {items.map((item) => (
              <Menu.Item
                key={item.id}
                onClick={item.onSelect}
                className={cn(
                  "flex w-full items-center px-3 py-1.5 text-[0.8125rem] rounded-[var(--gov-radius-sm)] cursor-pointer focus-visible:outline-2 focus-visible:outline-[var(--gov-primary)] data-[highlighted]:bg-[var(--gov-surface-alt)]",
                  item.danger ? "text-[var(--gov-danger)] font-medium" : "text-[var(--gov-text)]",
                )}
              >
                {item.label}
              </Menu.Item>
            ))}
          </Menu.Popup>
        </Menu.Positioner>
      </Menu.Portal>
    </Menu.Root>
  );
}
