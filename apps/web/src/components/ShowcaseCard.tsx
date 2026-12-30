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
  const docPath = `/docs/${entry.slug}`;
  const title = locale === "vi" ? entry.titleVi : entry.titleEn;
  const description = locale === "vi" ? entry.descriptionVi : entry.descriptionEn;
  const handleDocLink = (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (!onNavigatePath || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    history.replaceState({ ...history.state, returnId: event.currentTarget.id }, "");
    onNavigatePath(docPath);
  };

  return (
    <article className={`gov-card min-w-0 p-4 sm:p-5 space-y-4 ${entry.wide ? "lg:col-span-2" : ""}`}>
      <header className="space-y-1">
        <h2 className="font-semibold">
          <a id={`title-${entry.slug}`} href={buildHref(docPath)} onClick={handleDocLink} className="hover:underline underline-offset-4">{title}</a>
        </h2>
        <p className="text-sm text-[var(--gov-muted)] leading-relaxed">{description}</p>
      </header>
      <div className="overflow-auto p-1.5">{entry.render(locale)}</div>
      <div className="flex flex-wrap items-center gap-3 text-sm">
        <a id={`docs-${entry.slug}`} href={buildHref(docPath)} onClick={handleDocLink} className="inline-flex items-center min-h-[44px] underline underline-offset-4 mr-auto">{t.viewDocs} →</a>
        <Dialog trigger={<Button variant="outline" size="sm">{t.inspectCode}</Button>} title={title} description={entry.slug}>
          <div className="space-y-4">
            <CodeBlock title="shadcn" language="bash" wrap copyLabel={t.copyCli} copiedLabel={t.copied}
              code={`npx shadcn@latest add https://trungtien-org.github.io/gov-ui/r/${entry.slug}.json`} />
            <CodeBlock title="JSX" language="tsx" wrap copyLabel={t.copyCli} copiedLabel={t.copied} code={entry.code} />
          </div>
        </Dialog>
        <Dialog trigger={<Button variant="ghost" size="sm">{t.expandPreview}</Button>} title={title}
          description={description} className="w-full max-w-full sm:max-w-[920px]">
          <div className="overflow-auto p-2">{entry.render(locale)}</div>
        </Dialog>
      </div>
    </article>
  );
}
