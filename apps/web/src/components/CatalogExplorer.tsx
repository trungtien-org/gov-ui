import * as React from "react";
import { Badge, Button, EmptyState, Input } from "@trungtien-org/gov-ui";
import { COPY, type Locale } from "../i18n";
import type { ShowcaseEntry } from "../data/types";
import { ShowcaseCard } from "./ShowcaseCard";

export interface CatalogExplorerProps {
  items: ShowcaseEntry[];
  locale: Locale;
  headingVi: string;
  headingEn: string;
  subtitleVi: string;
  subtitleEn: string;
  onNavigatePath?: (path: string) => void;
}

export function CatalogExplorer({
  items,
  locale,
  headingVi,
  headingEn,
  subtitleVi,
  subtitleEn,
  onNavigatePath,
}: CatalogExplorerProps) {
  const [query, setQuery] = React.useState("");
  const [activeGroup, setActiveGroup] = React.useState("ALL");
  const t = COPY[locale];

  const groups = React.useMemo(() => {
    const map = new Map<string, string>();
    for (const item of items) {
      map.set(item.groupEn, locale === "vi" ? item.groupVi : item.groupEn);
    }
    return Array.from(map.entries());
  }, [items, locale]);

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((item) => {
      if (activeGroup !== "ALL" && item.groupEn !== activeGroup) return false;
      if (!q) return true;
      return (
        item.slug.toLowerCase().includes(q) ||
        item.titleVi.toLowerCase().includes(q) ||
        item.titleEn.toLowerCase().includes(q) ||
        item.descriptionVi.toLowerCase().includes(q) ||
        item.descriptionEn.toLowerCase().includes(q)
      );
    });
  }, [items, query, activeGroup]);

  return (
    <section className="space-y-6">
      {/* Clean Open Page Header (No redundant outer box) */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <div className="space-y-1">
            <h1 className="text-[20px] sm:text-[22px] font-semibold tracking-tight text-[var(--gov-text)]">
              {locale === "vi" ? headingVi : headingEn}
            </h1>
            <p className="text-[13px] text-[var(--gov-muted)] max-w-[65ch]">
              {locale === "vi" ? subtitleVi : subtitleEn}
            </p>
          </div>
          <Badge variant="default" size="sm" className="gov-tabular font-mono">
            {filtered.length} / {items.length}
          </Badge>
        </div>

        {/* Single-row 32px Toolbar */}
        <div className="flex flex-col md:flex-row gap-2.5 items-stretch md:items-center justify-between pt-1">
          <Input
            aria-label={t.searchPlaceholder}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t.searchPlaceholder}
            className="md:max-w-xs"
          />
          <div className="flex flex-wrap gap-1">
            <button
              type="button"
              onClick={() => setActiveGroup("ALL")}
              className={`h-8 px-3 text-[12px] font-medium rounded-[var(--gov-radius-control)] border cursor-pointer transition-colors duration-[var(--gov-dur-fast)] ease-[var(--gov-ease-out)] ${
                activeGroup === "ALL"
                  ? "bg-[var(--gov-primary)] text-[var(--gov-primary-fg)] border-[var(--gov-primary)]"
                  : "bg-[var(--gov-surface)] text-[var(--gov-muted)] border-[var(--gov-border)] hover:text-[var(--gov-text)] hover:bg-[var(--gov-surface-alt)]"
              }`}
            >
              {t.allGroups}
            </button>
            {groups.map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => setActiveGroup(key)}
                className={`h-8 px-3 text-[12px] font-medium rounded-[var(--gov-radius-control)] border cursor-pointer transition-colors duration-[var(--gov-dur-fast)] ease-[var(--gov-ease-out)] ${
                  activeGroup === key
                    ? "bg-[var(--gov-primary)] text-[var(--gov-primary-fg)] border-[var(--gov-primary)]"
                    : "bg-[var(--gov-surface)] text-[var(--gov-muted)] border-[var(--gov-border)] hover:text-[var(--gov-text)] hover:bg-[var(--gov-surface-alt)]"
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          title={t.noResults}
          description={
            locale === "vi"
              ? "Thử từ khóa khác hoặc đặt lại bộ lọc nhóm thành phần."
              : "Try another keyword or reset the active category filter."
          }
          action={
            <Button
              size="sm"
              variant="outline"
              onClick={() => {
                setQuery("");
                setActiveGroup("ALL");
              }}
            >
              {locale === "vi" ? "Đặt lại bộ lọc" : "Reset filters"}
            </Button>
          }
        />
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 items-start">
          {filtered.map((entry) => (
            <ShowcaseCard
              key={entry.slug}
              entry={entry}
              locale={locale}
              onNavigatePath={onNavigatePath}
            />
          ))}
        </div>
      )}
    </section>
  );
}
