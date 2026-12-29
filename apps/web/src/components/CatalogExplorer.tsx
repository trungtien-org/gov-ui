import * as React from "react";
import { Badge, Input } from "gov-ui";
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
}

export function CatalogExplorer({
  items,
  locale,
  headingVi,
  headingEn,
  subtitleVi,
  subtitleEn,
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
    <section className="space-y-5">
      <div className="gov-card p-5 space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h2 className="text-xl font-bold text-[var(--gov-text)]">
              {locale === "vi" ? headingVi : headingEn}
            </h2>
            <p className="text-sm text-[var(--gov-muted)] mt-1">
              {locale === "vi" ? subtitleVi : subtitleEn}
            </p>
          </div>
          <Badge variant="primary" className="gov-tabular">
            {filtered.length} / {items.length}
          </Badge>
        </div>

        <div className="flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between">
          <Input
            aria-label={t.searchPlaceholder}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t.searchPlaceholder}
            className="md:max-w-sm"
          />
          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => setActiveGroup("ALL")}
              className={`px-3 py-1.5 text-xs font-semibold rounded-[var(--gov-radius-sm)] border cursor-pointer ${
                activeGroup === "ALL"
                  ? "bg-[var(--gov-primary)] text-[var(--gov-primary-fg)] border-[var(--gov-primary)]"
                  : "bg-[var(--gov-surface)] text-[var(--gov-text)] border-[var(--gov-border)] hover:bg-[var(--gov-surface-alt)]"
              }`}
            >
              {t.allGroups}
            </button>
            {groups.map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => setActiveGroup(key)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-[var(--gov-radius-sm)] border cursor-pointer ${
                  activeGroup === key
                    ? "bg-[var(--gov-primary)] text-[var(--gov-primary-fg)] border-[var(--gov-primary)]"
                    : "bg-[var(--gov-surface)] text-[var(--gov-text)] border-[var(--gov-border)] hover:bg-[var(--gov-surface-alt)]"
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="gov-card p-8 text-center text-sm text-[var(--gov-muted)]">
          {t.noResults}
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 items-start">
          {filtered.map((entry) => (
            <ShowcaseCard key={entry.slug} entry={entry} locale={locale} />
          ))}
        </div>
      )}
    </section>
  );
}
