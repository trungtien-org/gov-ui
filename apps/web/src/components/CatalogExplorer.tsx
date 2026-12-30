import * as React from "react";
import { Badge, Button, EmptyState, FilterChipBar, Input } from "@trungtien-org/gov-ui";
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

  const groupCounts = React.useMemo(() => {
    const map = new Map<string, { label: string; count: number }>();
    for (const item of items) {
      const existing = map.get(item.groupEn);
      if (existing) {
        existing.count += 1;
      } else {
        map.set(item.groupEn, {
          label: locale === "vi" ? item.groupVi : item.groupEn,
          count: 1,
        });
      }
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
            <h1 className="text-xl sm:text-[1.375rem] font-semibold tracking-tight text-[var(--gov-text)]">
              {locale === "vi" ? headingVi : headingEn}
            </h1>
            <p className="text-[0.8125rem] text-[var(--gov-muted)] max-w-[65ch]">
              {locale === "vi" ? subtitleVi : subtitleEn}
            </p>
          </div>
          <Badge variant="default" size="sm" className="gov-tabular font-mono">
            {filtered.length} / {items.length}
          </Badge>
        </div>

        {/* Single-row Toolbar powered by FilterChipBar */}
        <div className="flex flex-col gap-2.5 pt-1">
          <div className="flex flex-col md:flex-row gap-2.5 items-stretch md:items-center justify-between">
            <Input
              aria-label={t.searchPlaceholder}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t.searchPlaceholder}
              className="md:max-w-xs"
            />
            <FilterChipBar
              ariaLabel={locale === "vi" ? "Lọc theo nhóm thành phần" : "Filter by category"}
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
              resetLabel={locale === "vi" ? "Đặt lại" : "Reset"}
              liveSummary={
                locale === "vi"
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
