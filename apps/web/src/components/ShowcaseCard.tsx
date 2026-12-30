import * as React from "react";
import { Button, CodeBlock, Dialog } from "@trungtien-org/gov-ui";
import { COPY, type Locale } from "../i18n";
import type { ShowcaseEntry } from "../data/types";
import { buildHref } from "../router";

export interface ShowcaseCardProps {
  entry: ShowcaseEntry;
  locale: Locale;
  onNavigatePath?: (path: string) => void;
}

export function ShowcaseCard({ entry, locale, onNavigatePath }: ShowcaseCardProps) {
  const t = COPY[locale];
  const vi = locale === "vi";
  const docPath = `/docs/${entry.slug}`;
  const title = vi ? entry.titleVi : entry.titleEn;
  const description = vi ? entry.descriptionVi : entry.descriptionEn;
  const groupLabel = vi ? entry.groupVi : entry.groupEn;

  const handleDocLink = (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (!onNavigatePath || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    history.replaceState({ ...history.state, returnId: event.currentTarget.id }, "");
    onNavigatePath(docPath);
  };

  return (
    <article
      className={`min-w-0 border-t border-[var(--gov-border)] pt-4 space-y-3.5 ${entry.wide ? "lg:col-span-2" : ""}`}
    >
      <header className="space-y-1">
        <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
          <h2 className="text-base font-semibold tracking-tight text-[var(--gov-text)]">
            <a
              id={`title-${entry.slug}`}
              href={buildHref(docPath)}
              onClick={handleDocLink}
              className="hover:underline underline-offset-4"
            >
              {title}
            </a>
          </h2>
          <span className="text-xs text-[var(--gov-muted)] shrink-0">{groupLabel}</span>
        </div>
        <p className="text-sm text-[var(--gov-muted)] leading-relaxed">{description}</p>
      </header>

      <div className="gov-specimen-stage overflow-auto p-4 sm:p-5">{entry.render(locale)}</div>

      <div className="flex flex-wrap items-center gap-2.5 text-sm">
        <a
          id={`docs-${entry.slug}`}
          href={buildHref(docPath)}
          onClick={handleDocLink}
          className="inline-flex items-center min-h-[44px] font-medium text-[var(--gov-link)] hover:underline underline-offset-4 mr-auto"
        >
          {t.viewDocs} →
        </a>
        <Dialog
          trigger={
            <Button variant="outline" size="sm" className="min-h-[36px]">
              {t.inspectCode}
            </Button>
          }
          title={title}
          description={entry.slug}
        >
          <div className="space-y-4">
            <CodeBlock
              title="shadcn"
              language="bash"
              wrap
              copyLabel={t.copyCli}
              copiedLabel={t.copied}
              code={`npx shadcn@latest add https://trungtien-org.github.io/gov-ui/r/${entry.slug}.json`}
            />
            <CodeBlock
              title="JSX"
              language="tsx"
              wrap
              copyLabel={t.copyCli}
              copiedLabel={t.copied}
              code={entry.code}
            />
          </div>
        </Dialog>
        <Dialog
          trigger={
            <Button variant="ghost" size="sm" className="min-h-[36px]">
              {t.expandPreview}
            </Button>
          }
          title={title}
          description={description}
          className="w-full max-w-full sm:max-w-[920px]"
        >
          <div className="overflow-auto p-2">{entry.render(locale)}</div>
        </Dialog>
      </div>
    </article>
  );
}
