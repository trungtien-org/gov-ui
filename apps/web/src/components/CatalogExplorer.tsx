import * as React from "react";
import { Button, EmptyState, FilterChipBar, Input } from "@trungtien-org/gov-ui";
import { COPY, type Locale } from "../i18n";
import type { ShowcaseEntry } from "../data/types";
import { ShowcaseCard } from "./ShowcaseCard";
import { searchCatalog } from "../data/search";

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
  const [query, setQuery] = React.useState<string>(() => history.state?.query ?? "");
  const [activeGroup, setActiveGroup] = React.useState<string>(() => history.state?.group ?? "ALL");

  React.useEffect(() => {
    history.replaceState({ ...history.state, query, group: activeGroup }, "");
  }, [query, activeGroup]);

  const t = COPY[locale];
  const vi = locale === "vi";

  const groupCounts = React.useMemo(() => {
    const map = new Map<string, { label: string; count: number }>();
    for (const item of items) {
      const existing = map.get(item.groupEn);
      if (existing) {
        existing.count += 1;
      } else {
        map.set(item.groupEn, {
          label: vi ? item.groupVi : item.groupEn,
          count: 1,
        });
      }
    }
    return Array.from(map.entries());
  }, [items, vi]);

  const filtered = React.useMemo(() => searchCatalog(items, query, activeGroup), [items, query, activeGroup]);

  return (
    <section className="space-y-6">
      {/* Authoritative Editorial Catalog Header */}
      <div className="gov-page-rule pb-5 space-y-4">
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <div className="space-y-1.5">
            <h1 className="text-2xl sm:text-[1.75rem] font-semibold tracking-tight text-[var(--gov-text)]">
              {vi ? headingVi : headingEn}
            </h1>
            <p className="text-sm leading-relaxed text-[var(--gov-muted)] max-w-[68ch]">
              {vi ? subtitleVi : subtitleEn}
            </p>
          </div>
          <span className="font-mono text-sm font-semibold text-[var(--gov-muted)] gov-tabular">
            {filtered.length} / {items.length}
          </span>
        </div>

        {/* Search & Category Filter Bar */}
        <div className="flex flex-col lg:flex-row gap-3 items-stretch lg:items-center justify-between pt-1">
          <Input
            aria-label={t.searchPlaceholder}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t.searchPlaceholder}
            className="lg:max-w-xs min-h-[44px]"
          />
          <FilterChipBar
            ariaLabel={vi ? "Lọc theo nhóm thành phần" : "Filter by category"}
            value={activeGroup}
            onValueChange={(next) => setActiveGroup(String(next))}
            onReset={
              activeGroup !== "ALL" || query.trim() !== ""
                ? () => {
                    setQuery("");
                    setActiveGroup("ALL");
                  }
                : undefined
            }
            resetLabel={vi ? "Đặt lại" : "Reset"}
            liveSummary={
              vi
                ? `Hiển thị ${filtered.length} trên ${items.length} mục`
                : `Showing ${filtered.length} of ${items.length} items`
            }
            options={[
              { value: "ALL", label: t.allGroups, count: items.length },
              ...groupCounts.map(([key, meta]) => ({
                value: key,
                label: meta.label,
                count: meta.count,
              })),
            ]}
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="border-y border-[var(--gov-border)] bg-[var(--gov-surface)] py-8">
          <EmptyState
            title={t.noResults}
            description={
              vi
                ? "Thử từ khóa khác hoặc đặt lại bộ lọc nhóm thành phần."
                : "Try another keyword or reset the active category filter."
            }
            action={
              <Button
                size="sm"
                variant="outline"
                className="min-h-[44px]"
                onClick={() => {
                  setQuery("");
                  setActiveGroup("ALL");
                }}
              >
                {vi ? "Đặt lại bộ lọc" : "Reset filters"}
              </Button>
            }
          />
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-8 gap-y-8 items-start">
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
